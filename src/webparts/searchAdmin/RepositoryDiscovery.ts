import { SPHttpClient } from '@microsoft/sp-http';
import { hasSearchAdminAccess } from './AdminAccess';

export interface DiscoverableRepository { id:string; title:string; type:'List' | 'DocumentLibrary' }
export interface DiscoverableField { internalName:string; title:string; type:string; indexed:boolean }

/** Read every page from one SharePoint REST collection without following untrusted continuations. */
async function readPages(client:SPHttpClient, endpoint:string, query:string):Promise<Record<string,unknown>[]> {
  const expected=new URL(endpoint); let next:string | undefined=endpoint+query; const seen=new Set<string>(); const rows:Record<string,unknown>[]=[];
  while(next) {
    const url=new URL(next,endpoint);
    if(url.origin!==expected.origin || url.pathname!==expected.pathname || url.username || url.password || url.hash || seen.has(url.href) || seen.size>=100) throw new Error('Invalid discovery continuation.');
    seen.add(url.href);
    const response=await client.get(url.href,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}});
    if(!response.ok) throw new Error('Repository discovery is unavailable.');
    const page=await response.json() as {value?:unknown;'@odata.nextLink'?:unknown;'odata.nextLink'?:unknown};
    if(!Array.isArray(page.value) || page.value.some(row=>!row || typeof row!=='object' || Array.isArray(row))) throw new Error('Invalid discovery response.');
    rows.push(...page.value as Record<string,unknown>[]);
    const link=page['@odata.nextLink'] ?? page['odata.nextLink'];
    if(link!==undefined && (typeof link!=='string' || !link)) throw new Error('Invalid discovery continuation.');
    next=link as string | undefined;
  }
  return rows;
}

/** Discover visible lists and libraries for a currently authorized administrator. */
export async function discoverRepositories(client:SPHttpClient,webUrl:string):Promise<DiscoverableRepository[]> {
  if(!await hasSearchAdminAccess(client,webUrl)) throw new Error('Search administration access denied.');
  const endpoint=webUrl.replace(/\/$/,'')+'/_api/web/lists';
  const rows=await readPages(client,endpoint,'?$select=Id,Title,BaseType,Hidden&$top=500');
  const repositories:DiscoverableRepository[]=[]; const ids=new Set<string>();
  for(const row of rows) {
    if(typeof row.Id!=='string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(row.Id) || typeof row.Title!=='string' || !row.Title.trim() || typeof row.Hidden!=='boolean' || typeof row.BaseType!=='number') throw new Error('Invalid repository discovery response.');
    if(row.Hidden || (row.BaseType!==0 && row.BaseType!==1)) continue;
    const id=row.Id.toLowerCase(); if(ids.has(id)) throw new Error('Duplicate repository discovery response.'); ids.add(id);
    repositories.push({id,title:row.Title,type:row.BaseType===1?'DocumentLibrary':'List'});
  }
  return repositories.sort((a,b)=>a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
}

/** Discover field names and index flags; an index flag does not establish Search managed-property mapping. */
export async function discoverRepositoryFields(client:SPHttpClient,webUrl:string,listId:string):Promise<DiscoverableField[]> {
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(listId)) throw new Error('Invalid repository ID.');
  if(!await hasSearchAdminAccess(client,webUrl)) throw new Error('Search administration access denied.');
  const endpoint=webUrl.replace(/\/$/,'')+"/_api/web/lists(guid'"+listId+"')/fields";
  const rows=await readPages(client,endpoint,'?$select=InternalName,Title,TypeAsString,Indexed,Hidden&$top=500');
  const fields:DiscoverableField[]=[];const names=new Set<string>();
  for(const row of rows) {
    if(typeof row.InternalName!=='string' || !row.InternalName || typeof row.Title!=='string' || typeof row.TypeAsString!=='string' || typeof row.Indexed!=='boolean' || typeof row.Hidden!=='boolean') throw new Error('Invalid field discovery response.');
    if(row.Hidden) continue;
    const name=row.InternalName.toLowerCase();if(names.has(name)) throw new Error('Duplicate field discovery response.');names.add(name);
    fields.push({internalName:row.InternalName,title:row.Title,type:row.TypeAsString,indexed:row.Indexed});
  }
  return fields.sort((a,b)=>a.title.localeCompare(b.title) || a.internalName.localeCompare(b.internalName));
}
