import { SPHttpClient } from '@microsoft/sp-http';
import { resolveMadaDocumentPreview } from 'mada-common';
import type { MadaDocumentPreviewOutcome } from 'mada-common';
import type { GlobalResult } from './GlobalSearchService';

const guid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const unavailable: MadaDocumentPreviewOutcome={kind:'unavailable',reason:'missingIdentity'};

/** Verify current-web library and item identities using the current user's SharePoint session. No evidence is cached. */
export async function resolvePreview(client:SPHttpClient,web:string,item:GlobalResult):Promise<MadaDocumentPreviewOutcome> {
  try {
    const repo=item.repository, settings=repo.documentPreview, p=item.properties;
    const type=typeof p.FileType==='string'?p.FileType.toLowerCase():'';
    const unique=typeof p.UniqueId==='string'?p.UniqueId.replace(/^\{|\}$/g,'').toLowerCase():'';
    const id=String(p.ListItemID || ''), path=typeof p.Path==='string'?p.Path:'';
    if(repo.resultType!=='Document' || !settings?.enabled || settings.supportedFileTypes.indexOf(type)<0 || !guid.test(repo.listId) || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)) || !path || (type!=='pdf' && !guid.test(unique)))return unavailable;
    const base=new URL(web);if(base.protocol!=='https:' || base.username || base.password || base.search || base.hash)return unavailable;
    const endpoint=base.href.replace(/\/$/,'');
    const get=async(url:string):Promise<Record<string,unknown>>=>{const response=await client.get(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}});if(!response.ok)throw new Error('Preview metadata unavailable');const value:unknown=await response.json();if(!value || typeof value!=='object' || Array.isArray(value))throw new Error('Invalid preview metadata');return value as Record<string,unknown>;};
    const [source,library]=await Promise.all([
      get(endpoint+'/_api/web?$select=Id,Url,ServerRelativeUrl'),
      get(endpoint+"/_api/web/lists(guid'"+repo.listId+"')?$select=Id,BaseTemplate,RootFolder/ServerRelativeUrl&$expand=RootFolder")
    ]);
    const root=library.RootFolder as Record<string,unknown> | undefined;
    if(typeof source.Id!=='string' || !guid.test(source.Id) || typeof source.Url!=='string' || typeof source.ServerRelativeUrl!=='string' || new URL(source.Url).href.replace(/\/$/,'')!==endpoint || new URL(source.Url).pathname.replace(/\/$/,'')!==source.ServerRelativeUrl.replace(/\/$/,'') || typeof library.Id!=='string' || library.Id.toLowerCase()!==repo.listId.toLowerCase() || library.BaseTemplate!==101 || !root || typeof root.ServerRelativeUrl!=='string' || !root.ServerRelativeUrl.startsWith('/'))return unavailable;
    const libraryRoot=new URL(root.ServerRelativeUrl,base.origin).href;
    // A list item lookup binds the indexed item to this exact configured library.
    const membership=await get(endpoint+"/_api/web/lists(guid'"+repo.listId+"')/items("+id+")?$select=File/UniqueId,File/ServerRelativeUrl,File/Exists&$expand=File");
    const file=membership.File as Record<string,unknown> | undefined;
    if(!file || file.Exists!==true || typeof file.UniqueId!=='string' || !guid.test(file.UniqueId) || typeof file.ServerRelativeUrl!=='string' || !file.ServerRelativeUrl.startsWith('/'))return unavailable;
    const verifiedPath=new URL(file.ServerRelativeUrl,base.origin).href;
    if(new URL(path).href!==verifiedPath || unique && unique!==file.UniqueId.toLowerCase())return unavailable;
    let verifiedDocument: {uniqueId:string;path:string} | undefined;
    if(type!=='pdf'){
      const byId=await get(endpoint+"/_api/web/GetFileById(guid'"+unique+"')?$select=UniqueId,ServerRelativeUrl,Exists");
      if(byId.Exists!==true || typeof byId.UniqueId!=='string' || byId.UniqueId.toLowerCase()!==unique || typeof byId.ServerRelativeUrl!=='string' || !byId.ServerRelativeUrl.startsWith('/') || new URL(byId.ServerRelativeUrl,base.origin).href!==verifiedPath)return unavailable;
      verifiedDocument={uniqueId:unique,path:verifiedPath};
    }
    return resolveMadaDocumentPreview({fileType:type,listId:repo.listId,uniqueId:unique || undefined,path,approvedOrigins:[base.origin],repository:{listId:library.Id,sourceWebUrl:source.Url,libraryRootUrl:libraryRoot,verifiedDocument}});
  } catch { return unavailable; }
}
