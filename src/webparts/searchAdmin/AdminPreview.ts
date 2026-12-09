import { SPHttpClient } from '@microsoft/sp-http';
import { AdminRegistry, validateRepositoryDraft } from './AdminConfiguration';
import { hasSearchAdminAccess } from './AdminAccess';
import { GlobalCriteria, searchGlobal } from '../madaCentralSearch/GlobalSearchService';

/** Preview at most five current-user indexed results in the draft repository scope. */
export async function previewRepository(client:SPHttpClient,web:string,registry:AdminRegistry,draft:Record<string,unknown>,text:string):Promise<{total:number;titles:string[];partial:boolean}> {
  if(!await hasSearchAdminAccess(client,web))throw new Error('Search administration access denied.');
  if(!text.trim())throw new Error('Enter keywords for the preview.');
  const config=validateRepositoryDraft(registry,draft);
  if(typeof draft.code!=='string')throw new Error('Invalid repository.');
  config.pageSize=5;
  const criteria:GlobalCriteria={text,category:draft.code,subject:'',subjectMode:'terms',from:'',to:'',sender:'',recipient:'',direction:'',communicationType:'',status:'',activityStatus:'',assignee:'',responsibleRM:'',categoryFilter:'',dueFrom:'',dueTo:'',sort:'relevance',page:0};
  const result=await searchGlobal(client,web,config,criteria);
  if(!result.response)throw new Error('Preview did not return a search response.');
  return {total:result.response.totalRows,titles:result.items.map(item=>String(item.properties.Title || 'Untitled')),partial:!!result.response.isPartial};
}
