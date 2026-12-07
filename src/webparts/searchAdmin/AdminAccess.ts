import { SPHttpClient } from '@microsoft/sp-http';
import { MadaConfigService, createMadaSharePointTransport } from 'mada-common';

/** Check the configured SharePoint group for the current user; missing or inaccessible evidence denies access. */
export async function hasSearchAdminAccess(client:SPHttpClient,webUrl:string):Promise<boolean> {
  try {
    const web=new URL(webUrl);
    if(web.protocol!=='https:' || web.username || web.password || web.search || web.hash) return false;
    const transport=createMadaSharePointTransport({get:url=>client.get(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}})});
    const config=new MadaConfigService({transport,webUrl:web.href,listTitle:'Application_Config'});
    const group=(await config.load('SEARCH',['Search.Admin.Group'])).getString('Search.Admin.Group');
    if(!group || group!==group.trim() || Array.from(group).some(ch=>ch.charCodeAt(0)<32 || ch.charCodeAt(0)===127))return false;
    const endpoint=web.href.replace(/\/$/,'')+'/_api/web/currentuser/groups';
    const base=new URL(endpoint);let next:string | undefined=endpoint+'?$select=Id,Title&$top=500';const seen=new Set<string>();let found=false;
    while(next){
      const url=new URL(next,endpoint);
      if(url.origin!==base.origin || url.pathname!==base.pathname || url.username || url.password || url.hash || seen.has(url.href) || seen.size>=100)return false;
      seen.add(url.href);
      const response=await client.get(url.href,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}});
      if(!response.ok)return false;
      const page=await response.json() as {value?:unknown;'@odata.nextLink'?:unknown;'odata.nextLink'?:unknown};
      if(!Array.isArray(page.value))return false;
      for(const row of page.value){if(!row || typeof row!=='object' || typeof (row as {Title?:unknown}).Title!=='string')return false;if((row as {Title:string}).Title.toLowerCase()===group.toLowerCase())found=true;}
      const continuation=page['@odata.nextLink'] ?? page['odata.nextLink'];
      if(continuation!==undefined && (typeof continuation!=='string' || !continuation))return false;
      next=continuation as string | undefined;
    }
    return found;
  } catch { return false; }
}
