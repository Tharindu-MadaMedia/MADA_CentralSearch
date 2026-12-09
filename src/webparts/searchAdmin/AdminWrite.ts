import { SPHttpClient } from '@microsoft/sp-http';
import { MadaLogger, createMadaSharePointLogProvider } from 'mada-common';
import { AdminRegistry, loadAdminRegistry, validateRepositoryDraft } from './AdminConfiguration';
import { hasSearchAdminAccess } from './AdminAccess';

interface Item { id:number; value:string; etag:string }
export interface SaveResult { auditRecorded:boolean }
const headers={Accept:'application/json;odata=nometadata'};

/** Read a unique SEARCH key and its exact current ETag; missing or ambiguous evidence fails closed. */
async function findItem(client:SPHttpClient,web:string,key:string):Promise<Item | undefined> {
  const base=web.replace(/\/$/,'')+"/_api/web/lists/getbytitle('Application_Config')/items";
  const query=new URLSearchParams({'$select':'Id,Title,ConfigKey,ConfigValue','$filter':"Title eq 'SEARCH' and ConfigKey eq '"+key.replace(/'/g,"''")+"'","$top":'2'});
  const response=await client.get(base+'?'+query.toString(),SPHttpClient.configurations.v1,{headers});
  if(!response.ok)throw new Error('Configuration lookup failed.');
  const page=await response.json() as {value?:unknown;'@odata.nextLink'?:unknown;'odata.nextLink'?:unknown};
  if(!Array.isArray(page.value) || page.value.length>1 || page['@odata.nextLink'] || page['odata.nextLink'])throw new Error('Duplicate or incomplete configuration lookup.');
  if(!page.value.length)return undefined;
  const row=page.value[0] as Record<string,unknown>;
  if(!Number.isSafeInteger(row.Id) || Number(row.Id)<1 || row.Title!=='SEARCH' || row.ConfigKey!==key || typeof row.ConfigValue!=='string')throw new Error('Invalid configuration lookup.');
  const itemResponse=await client.get(base+'('+String(row.Id)+')?$select=Id,Title,ConfigKey,ConfigValue',SPHttpClient.configurations.v1,{headers});
  if(!itemResponse.ok)throw new Error('Configuration item lookup failed.');
  const item=await itemResponse.json() as Record<string,unknown>,etag=itemResponse.headers.get('ETag');
  if(item.Id!==row.Id || item.Title!=='SEARCH' || item.ConfigKey!==key || item.ConfigValue!==row.ConfigValue || !etag || etag==='*')throw new Error('Configuration changed or lacks an exact ETag.');
  return {id:Number(row.Id),value:row.ConfigValue,etag};
}

/** Perform a current-user write after a fresh fail-closed group membership check. */
async function write(client:SPHttpClient,web:string,path:string,body:Record<string,unknown>,etag?:string):Promise<void> {
  if(!await hasSearchAdminAccess(client,web))throw new Error('Search administration access denied.');
  const response=await client.post(web.replace(/\/$/,'')+"/_api/web/lists/getbytitle('Application_Config')/items"+path,SPHttpClient.configurations.v1,{headers:{...headers,'Content-Type':'application/json;odata=nometadata',...(etag?{'IF-MATCH':etag,'X-HTTP-Method':'MERGE'}:{})},body:JSON.stringify(body)});
  if(!response.ok)throw new Error(response.status===412?'Configuration changed concurrently. Reload before trying again.':'Configuration write failed or its outcome is unknown. Reload and inspect before retrying.');
}

/** Send an audit without storing configuration values or masking the write outcome. */
async function audit(client:SPHttpClient,web:string,code:string,correlation:string,outcome:string):Promise<boolean> {
  try {
    const userResponse=await client.get(web.replace(/\/$/,'')+'/_api/web/currentuser?$select=Id',SPHttpClient.configurations.v1,{headers});
    if(!userResponse.ok)return false;
    const user=await userResponse.json() as {Id?:unknown};if(!Number.isSafeInteger(user.Id) || Number(user.Id)<1)return false;
    const provider=createMadaSharePointLogProvider({siteUrl:web,listTitle:'Application_Logs',getLogDate:()=>new Date(),getLoggedById:()=>Number(user.Id),post:async(url,body)=>{const response=await client.post(url,SPHttpClient.configurations.v1,{headers:{...headers,'Content-Type':'application/json;odata=nometadata'},body:JSON.stringify(body)});return {ok:response.ok,status:response.status};}});
    const result=await new MadaLogger({applicationId:'SEARCH',provider}).info('SearchAdmin','Repository configuration '+outcome,{stage:'configuration-write',correlationId:correlation,details:'Repository: '+code+'; key: Search.Global.Repository.'+code});
    return result.status==='written';
  } catch {return false;}
}

/** Save a validated existing record or create a disabled record before adding its code to the registry. */
export async function saveRepository(client:SPHttpClient,web:string,original:AdminRegistry,draft:Record<string,unknown>,isNew:boolean):Promise<SaveResult> {
  const code=draft.code;
  if(typeof code!=='string' || !/^[A-Z0-9_]{1,64}$/.test(code))throw new Error('Invalid repository code.');
  const correlation='SA-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
  let started=false;
  try {
    const latest=await loadAdminRegistry(client,web);
    if(latest.snapshot.getString('Search.Global.RepositoryCodes')!==original.snapshot.getString('Search.Global.RepositoryCodes'))throw new Error('Registry changed. Reload before saving.');
    if(isNew ? latest.codes.indexOf(code)>=0 : latest.codes.indexOf(code)<0)throw new Error('Repository registration changed. Reload before saving.');
    if(!isNew && latest.snapshot.getString('Search.Global.Repository.'+code)!==original.snapshot.getString('Search.Global.Repository.'+code))throw new Error('Repository changed. Reload before saving.');
    const candidate={...draft,enabled:isNew?false:draft.enabled};
    if(typeof candidate.enabled!=='boolean')throw new Error('Invalid repository enabled state.');
    validateRepositoryDraft(latest,candidate);
    if(!candidate.enabled)validateRepositoryDraft(latest,candidate,true);
    const key='Search.Global.Repository.'+code;
    const existing=await findItem(client,web,key);
    if(isNew){
      if(existing)throw new Error('Repository configuration already exists. Inspect before retrying.');
      const uniqueResponse=await client.get(web.replace(/\/$/,'')+"/_api/web/lists/getbytitle('Application_Config')/fields/getbyinternalnameortitle('ConfigKey')?$select=EnforceUniqueValues",SPHttpClient.configurations.v1,{headers});
      if(!uniqueResponse.ok || (await uniqueResponse.json() as {EnforceUniqueValues?:unknown}).EnforceUniqueValues!==true)throw new Error('SharePoint must enforce unique ConfigKey values before creating records.');
      const registryItem=await findItem(client,web,'Search.Global.RepositoryCodes');
      if(!registryItem || registryItem.value!==latest.snapshot.getString('Search.Global.RepositoryCodes'))throw new Error('Registry changed. Reload before saving.');
      started=true;
      await write(client,web,'',{Title:'SEARCH',ConfigKey:key,ConfigValue:JSON.stringify(candidate)});
      const created=await findItem(client,web,key);
      if(!created || created.value!==JSON.stringify(candidate))throw new Error('Disabled configuration creation needs administrator inspection.');
      await write(client,web,'('+registryItem.id+')',{ConfigValue:[...latest.codes,code].join(',')},registryItem.etag);
    } else {
      if(!existing || existing.value!==latest.snapshot.getString(key))throw new Error('Repository changed. Reload before saving.');
      started=true;
      await write(client,web,'('+existing.id+')',{ConfigValue:JSON.stringify(candidate)},existing.etag);
    }
    return {auditRecorded:await audit(client,web,code,correlation,'saved')};
  } catch(error) {
    const recorded=await audit(client,web,code,correlation,started?'failed or outcome unknown':'rejected');
    const reason=!started && error instanceof Error ? error.message+' ' : '';
    throw new Error(reason+'Save did not complete. Reload and inspect the repository and registry before retrying.'+(started && isNew?' A disabled unregistered record may need administrator recovery.':'')+(recorded?'':' Audit could not be confirmed.')+' Reference: '+correlation);
  }
}
