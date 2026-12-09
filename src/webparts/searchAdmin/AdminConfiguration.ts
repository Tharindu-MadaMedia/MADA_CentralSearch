import { SPHttpClient } from '@microsoft/sp-http';
import { MadaConfigService, MadaConfigSnapshot, createMadaSharePointTransport } from 'mada-common';
import { GlobalConfig, validateGlobalConfig } from '../madaCentralSearch/GlobalSearchService';
import { hasSearchAdminAccess } from './AdminAccess';

export interface AdminRegistry { snapshot:MadaConfigSnapshot; codes:string[]; repositories:Record<string,Record<string,unknown>> }

/** Load the exact current SEARCH configuration and reject duplicate or malformed registry entries. */
export async function loadAdminRegistry(client:SPHttpClient,webUrl:string):Promise<AdminRegistry> {
  if(!await hasSearchAdminAccess(client,webUrl))throw new Error('Search administration access denied.');
  const transport=createMadaSharePointTransport({get:url=>client.get(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}})});
  const snapshot=await new MadaConfigService({transport,webUrl,listTitle:'Application_Config'}).loadApplication('SEARCH');
  const codes=snapshot.getString('Search.Global.RepositoryCodes').split(',').map(value=>value.trim());
  if(!codes.length || codes.some(code=>!/^\w+$/.test(code) || code!==code.toUpperCase()) || new Set(codes).size!==codes.length)throw new Error('Invalid repository registry.');
  const repositories:Record<string,Record<string,unknown>>=Object.create(null) as Record<string,Record<string,unknown>>;
  for(const code of codes){const raw:unknown=JSON.parse(snapshot.getString('Search.Global.Repository.'+code));if(!raw || typeof raw!=='object' || Array.isArray(raw) || (raw as Record<string,unknown>).code!==code)throw new Error('Invalid repository configuration.');repositories[code]=raw as Record<string,unknown>;}
  return {snapshot,codes,repositories};
}

/** Validate an enabled candidate against all currently registered repositories without modifying SharePoint. */
export function validateRepositoryDraft(registry:AdminRegistry,draft:Record<string,unknown>,useActualEnabled=false):GlobalConfig {
  const code=draft.code;
  if(typeof code!=='string' || !/^\w+$/.test(code) || code!==code.toUpperCase())throw new Error('Enter a valid uppercase repository code.');
  const codes=registry.codes.indexOf(code)>=0?registry.codes:[...registry.codes,code];
  const key='Search.Global.Repository.'+code;
  const records=registry.snapshot.getRecords().filter(record=>record.key!==key && record.key!=='Search.Global.RepositoryCodes' && record.key!=='Search.Global.Enabled').map(record=>({...record}));
  records.push({application:'SEARCH',key:'Search.Global.Enabled',value:'true',description:null},{application:'SEARCH',key:'Search.Global.RepositoryCodes',value:codes.join(','),description:null},{application:'SEARCH',key,value:JSON.stringify({...draft,enabled:useActualEnabled?draft.enabled:true}),description:null});
  return validateGlobalConfig(new MadaConfigSnapshot(records));
}
