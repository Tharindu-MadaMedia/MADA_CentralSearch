import { SPHttpClient } from '@microsoft/sp-http';
import { MadaConfigService, MadaSearchService, MadaSearchError, MadaLogger, createMadaSharePointLogProvider, createMadaSharePointTransport, createMadaSearchTransport } from 'mada-common';
import type { IMadaSearchPropertyDefinition, IMadaSearchResponse, MadaSearchFilter, MadaSearchExpression } from 'mada-common';
import { isInvestorAmbiguous, Investor, libraryUrl } from '../communicationSearch/CommunicationService';

export interface Repository { code: string; displayName: string; displayOrder: number; repositoryType: 'DocumentLibrary' | 'List'; resultType: 'Communication' | 'Letter'; listId: string; managedProperties: Record<string,string>; filters: string[]; keywordSearchFields?: string[]; navigation: {mode: string; recordKey?: string; queryParameter?: string}; documentRoot?: string }
export interface GlobalConfig { enabled: boolean; logging: boolean; pageSize: number; trim: boolean; category: string; sort: 'relevance' | 'newest' | 'oldest'; repositories: Repository[]; letterUrl?: string }
export interface GlobalCriteria { text: string; category: string; investor?: Investor; subject: string; subjectMode: 'terms' | 'phrase' | 'any'; from: string; to: string; sender: string; recipient: string; direction: string; communicationType: string; status: string; activityStatus: string; assignee: string; responsibleRM: string; categoryFilter: string; dueFrom: string; dueTo: string; sort: GlobalConfig['sort']; page: number }
export interface GlobalResult { key: string; repository: Repository; properties: IMadaSearchResponse['results'][number]['properties']; summary?: IMadaSearchResponse['results'][number]['highlightedSummary']; url?: string }
export interface LetterStatus { code: string; title: string; type: 'Main' | 'Detail'; active: boolean }
const guid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const property = /^[A-Za-z][A-Za-z0-9_]*$/;
const allowed: Record<string,string[]> = { Communication:['investor','businessDate','sender','recipient','direction','communicationType'], Letter:['investor','businessDate','status','activityStatus','assignee','responsibleRM','category','dueDate'] };
const dateKeys = ['businessDate','dueDate'];

/** Read the authoritative status labels, including inactive historical values, using bounded safe pagination. */
export async function loadLetterStatuses(client:SPHttpClient,web:string): Promise<LetterStatus[]> {
  const endpoint=web.replace(/\/$/,'')+"/_api/web/lists/getbytitle('Letr-StatusConfig')/items"; const allowedUrl=new URL(endpoint); let next: string | undefined=endpoint+'?$select=Title,StatusCode,StatusType,IsActive&$top=500'; const seen=new Set<string>(); const codes=new Set<string>(); const result:LetterStatus[]=[];
  while(next){const url=new URL(next,endpoint);if(url.origin!==allowedUrl.origin || url.pathname.replace(/%27/gi,"'")!==allowedUrl.pathname.replace(/%27/gi,"'") || url.username || url.password || url.hash || seen.has(url.href) || seen.size>=100) throw new Error('Invalid status continuation.');seen.add(url.href);const response=await client.get(url.href,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}});if(!response.ok)throw new Error('Status configuration unavailable.');const page=await response.json() as {value?:Array<{Title:unknown;StatusCode:unknown;StatusType:unknown;IsActive:unknown}>;'odata.nextLink'?:unknown;'@odata.nextLink'?:unknown};if(!Array.isArray(page.value))throw new Error('Invalid status configuration.');for(const row of page.value){if(typeof row.Title!=='string' || !row.Title.trim() || typeof row.StatusCode!=='string' || !row.StatusCode.trim() || row.StatusCode!==row.StatusCode.trim() || (row.StatusType!=='Main' && row.StatusType!=='Detail') || typeof row.IsActive!=='boolean' || codes.has(row.StatusCode))throw new Error('Invalid status configuration.');codes.add(row.StatusCode);result.push({title:row.Title,code:row.StatusCode,type:row.StatusType,active:row.IsActive});}const link=page['@odata.nextLink'] || page['odata.nextLink'];if(link!==undefined && (typeof link!=='string' || !link))throw new Error('Invalid status continuation.');next=link as string | undefined;}
  return result;
}

/** Read the independently enabled global registry, rejecting invalid or unsafe configuration. */
export async function loadGlobalConfig(client: SPHttpClient, web: string): Promise<GlobalConfig> {
  const transport = createMadaSharePointTransport({get:url => client.get(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}})});
  const config = new MadaConfigService({transport,webUrl:web,listTitle:'Application_Config'});
  const snapshot = await config.loadApplication('SEARCH');
  const get = (key:string): string => snapshot.getString('Search.Global.'+key).trim();
  const bool = (key:string): boolean => { const value=get(key).toLowerCase(); if(value !== 'true' && value !== 'false') throw new Error('Invalid Global Search configuration: '+key); return value === 'true'; };
  const enabled=bool('Enabled');
  if (!enabled) return {enabled:false,logging:false,pageSize:20,trim:false,category:'ALL',sort:'relevance',repositories:[]};
  const logging=bool('LogEnabled'), trim=bool('TrimDuplicates'), pageSize=Number(get('PageSize'));
  if(!Number.isInteger(pageSize) || pageSize<1 || pageSize>500) throw new Error('Invalid Global Search page size.');
  const category=get('DefaultCategory').toUpperCase(), rawSort=get('DefaultSort').toLowerCase();
  if (rawSort!=='relevance' && rawSort!=='newest' && rawSort!=='oldest') throw new Error('Invalid Global Search sort.');
  const codes=get('RepositoryCodes').split(',').map(x=>x.trim());
  if(!codes.length || codes.some(x=>!/^\w+$/.test(x) || x!==x.toUpperCase()) || new Set(codes).size!==codes.length) throw new Error('Invalid repository codes.');
  const repositories: Repository[] = []; const ids=new Set<string>(); const definitions: Record<string,string> = {};
  for(const code of codes) {
    let raw: unknown; try { raw=JSON.parse(snapshot.getString('Search.Global.Repository.'+code)); } catch { throw new Error('Invalid repository configuration: '+code); }
    if(!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid repository configuration: '+code);
    const r=raw as Record<string,unknown>;
    if(r.schemaVersion!==1 || r.code!==code || typeof r.enabled!=='boolean') throw new Error('Invalid repository configuration: '+code);
    if(!r.enabled) continue;
    if(typeof r.listId!=='string' || !guid.test(r.listId) || ids.has(r.listId.toLowerCase()) || typeof r.displayName!=='string' || !r.displayName.trim() || !Number.isSafeInteger(r.displayOrder) || Number(r.displayOrder)<0 || !((r.resultType==='Communication' && r.repositoryType==='DocumentLibrary') || (r.resultType==='Letter' && r.repositoryType==='List'))) throw new Error('Invalid repository registration: '+code);
    ids.add(r.listId.toLowerCase());
    if(!r.managedProperties || typeof r.managedProperties!=='object' || Array.isArray(r.managedProperties) || !Array.isArray(r.filters) || !r.navigation || typeof r.navigation!=='object' || Array.isArray(r.navigation)) throw new Error('Invalid repository properties: '+code);
    const props=r.managedProperties as Record<string,unknown>; const filters=r.filters as unknown[]; const nav=r.navigation as Record<string,unknown>; const type=String(r.resultType);
    if(!['subject','investor','businessDate'].every(k=>typeof props[k]==='string') || filters.some(k=>typeof k!=='string' || allowed[type].indexOf(k)<0 || typeof props[k]!=='string') || new Set(filters).size!==filters.length) throw new Error('Unsupported repository filters: '+code);
    if((type==='Communication' && nav.mode!=='DocumentPath') || (type==='Letter' && (nav.mode!=='ApplicationRecord' || nav.recordKey!=='ListItemID' || nav.queryParameter!=='letterId'))) throw new Error('Invalid repository navigation: '+code);
    const keywordFields=r.keywordSearchFields; const keywordAllowed=type==='Communication'?['investor','subject']:['investor','subject','referenceNumber'];
    if(keywordFields!==undefined && (!Array.isArray(keywordFields) || keywordFields.some(k=>typeof k!=='string' || keywordAllowed.indexOf(k)<0 || typeof props[k]!=='string') || new Set(keywordFields).size!==keywordFields.length)) throw new Error('Invalid keyword fields: '+code);
    const localProperties=new Set<string>();
    for(const key of Object.keys(props)) { const value=props[key]; if(['subject','investor','businessDate','sender','recipient','direction','communicationType','recordGuid','referenceNumber','status','activityStatus','assignee','responsibleRM','dueDate','category','correspondenceGroup','initiative'].indexOf(key)<0 || typeof value!=='string' || !property.test(value)) throw new Error('Invalid managed property: '+code); const normalized=value.toLowerCase(); if(localProperties.has(normalized)) throw new Error('Duplicate repository property.'); localProperties.add(normalized); if(['listid','listitemid','docid','contentclass','isdocument','path','title','uniqueid','hithighlightedsummary','lastmodifiedtime','constructor','prototype'].indexOf(normalized)>=0) throw new Error('Reserved managed property.'); const kind=dateKeys.indexOf(key)>=0?'date':'string'; if(definitions[normalized] && definitions[normalized]!==kind) throw new Error('Conflicting managed property type.'); definitions[normalized]=kind; }
    repositories.push({code,displayName:r.displayName.trim(),displayOrder:Number(r.displayOrder),repositoryType:r.repositoryType as Repository['repositoryType'],resultType:r.resultType as Repository['resultType'],listId:r.listId.toLowerCase(),managedProperties:props as Record<string,string>,filters:filters as string[],keywordSearchFields:keywordFields as string[] | undefined,navigation:nav as unknown as Repository['navigation']});
  }
  if(!repositories.length || (category!=='ALL' && !repositories.some(r=>r.code===category))) throw new Error('No valid default repository.');
  repositories.sort((a,b)=>a.displayOrder-b.displayOrder || a.code.localeCompare(b.code));
  const libraries=repositories.filter(r=>r.resultType==='Communication');
  const roots=await Promise.all(libraries.map(async r=>{ try { return await libraryUrl(client,web,r.listId); } catch { return undefined; } }));
  libraries.forEach((r,i)=>{r.documentRoot=roots[i];});
  let letterUrl: string | undefined;
  if(repositories.some(r=>r.resultType==='Letter')) try { const value=(await config.load('LETTER',['Letter.Landingpage.Url'])).getString('Letter.Landingpage.Url').trim(); if(!value || Array.from(value).some(ch=>ch.charCodeAt(0)<=32 || ch==='\\') || value.startsWith('//')) throw new Error('Invalid letter URL.'); const u=new URL(value,web.replace(/\/$/,'')+'/'); const base=new URL(web); if(u.protocol==='https:' && u.origin===base.origin && !u.username && !u.password && u.pathname.startsWith(base.pathname.replace(/\/$/,'')+'/')) { u.hash=''; letterUrl=u.href; } } catch { /* Search remains available without a navigation link. */ }
  return {enabled,logging,pageSize,trim,category,sort:rawSort,repositories,letterUrl};
}

/** Preserve a Date Only value's indexed calendar date without applying a browser-timezone shift. Invalid or unsupported values are omitted. */
export function displayDateOnly(value: unknown): string {
  if(typeof value!=='string' || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)?$/.test(value)) return '';
  const calendar=value.slice(0,10); const parsed=new Date(calendar+'T00:00:00.000Z');
  if(!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10)!==calendar || (value.length>10 && (Number(value.slice(11,13))>23 || Number(value.slice(14,16))>59 || Number(value.slice(17,19))>59 || !Number.isFinite(Date.parse(value))))) return '';
  return calendar.slice(8,10)+'/'+calendar.slice(5,7)+'/'+calendar.slice(0,4);
}
/** Convert a Date Only calendar date to an unshifted inclusive or exclusive UTC boundary; index representation still requires live confirmation. */
function boundary(value: string, next: boolean): string { if(!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Invalid date.'); const d=new Date(value+'T00:00:00.000Z'); if(!Number.isFinite(d.getTime()) || d.toISOString().slice(0,10)!==value) throw new Error('Invalid date.'); return new Date(d.getTime()+(next?86400000:0)).toISOString(); }
/** Build one correctly scoped branch per eligible repository using public shared filters. */
export function globalRequest(config: GlobalConfig, c: GlobalCriteria): {repositories: Repository[]; filter: MadaSearchFilter; expression?: MadaSearchExpression; properties: Record<string,IMadaSearchPropertyDefinition>; select: string[]} | undefined {
  if(!config.enabled || !Number.isSafeInteger(c.page) || c.page<0 || !Number.isSafeInteger(c.page*config.pageSize) || ['relevance','newest','oldest'].indexOf(c.sort)<0 || ['terms','phrase','any'].indexOf(c.subjectMode)<0 || (c.from && c.to && c.from>c.to) || (c.dueFrom && c.dueTo && c.dueFrom>c.dueTo)) throw new Error('Invalid search criteria.');
  const requested = c.category==='ALL' ? config.repositories : config.repositories.filter(r=>r.code===c.category);
  if(!requested.length) throw new Error('Invalid search category.');
  const needed = [c.investor && 'investor',(c.from || c.to) && 'businessDate',c.sender && 'sender',c.recipient && 'recipient',c.direction && 'direction',c.communicationType && 'communicationType',c.status && 'status',c.activityStatus && 'activityStatus',c.assignee && 'assignee',c.responsibleRM && 'responsibleRM',c.categoryFilter && 'category',(c.dueFrom || c.dueTo) && 'dueDate'].filter(Boolean) as string[];
  const repositories=requested.filter(r=>needed.every(k=>r.filters.indexOf(k)>=0));
  if(!repositories.length) return undefined;
  const properties: Record<string,IMadaSearchPropertyDefinition> = {ListId:{type:'string',capabilities:['select','propertyText']},ListItemID:{type:'string',capabilities:['select']},DocId:{type:'string',capabilities:['select']},ContentClass:{type:'string',capabilities:['select','propertyText']},IsDocument:{type:'boolean',capabilities:['select','filter']},Path:{type:'string',capabilities:['select']},Title:{type:'string',capabilities:['select']},UniqueId:{type:'string',capabilities:['select']},HitHighlightedSummary:{type:'string',capabilities:['select']},LastModifiedTime:{type:'date',capabilities:['select','sort']}};
  // Letter list items can index guidelines; do not request native excerpts in a mixed or Letter query.
  if(repositories.some(r=>r.resultType==='Letter')) delete properties.HitHighlightedSummary;
  const branches: MadaSearchFilter[] = repositories.map(r=>{
    const p=r.managedProperties; for(const k of Object.keys(p)){ const name=p[k], type=dateKeys.indexOf(k)>=0?'date':'string'; const caps: IMadaSearchPropertyDefinition['capabilities']=type==='date'?['select','filter']:k==='subject' || k==='sender' || k==='recipient' || (r.keywordSearchFields || []).indexOf(k)>=0?['select','filter','propertyText']:['select','filter']; const old=properties[name]; properties[name]={type,capabilities:old ? Array.from(new Set([...old.capabilities,...caps])) : caps}; }
    const filters: MadaSearchFilter[]=[{kind:'propertyText',property:'ListId',mode:'phrase',value:r.listId},r.repositoryType==='DocumentLibrary'?{kind:'equals',property:'IsDocument',value:true}:{kind:'propertyText',property:'ContentClass',mode:'phrase',value:'STS_ListItem_GenericList'}];
    if(c.investor) filters.push({kind:'equals',property:p.investor,value:c.investor.name});
    if(c.subject.trim()) { const terms=c.subject.trim().split(/\s+/); filters.push(c.subjectMode==='any'?{kind:'or',filters:terms.map(value=>({kind:'propertyText' as const,property:p.subject,mode:'phrase' as const,value}))}:{kind:'propertyText',property:p.subject,mode:c.subjectMode,value:c.subject}); }
    for(const [key,value] of [['sender',c.sender],['recipient',c.recipient],['direction',c.direction],['communicationType',c.communicationType],['status',c.status],['activityStatus',c.activityStatus],['assignee',c.assignee],['responsibleRM',c.responsibleRM],['category',c.categoryFilter]]) if(value.trim()) filters.push(key==='sender' || key==='recipient'?{kind:'propertyText',property:p[key],mode:'terms',value}:{kind:'equals',property:p[key],value});
    if(c.from || c.to) filters.push({kind:'dateRange',property:p.businessDate,from:c.from?boundary(c.from,false):undefined,toExclusive:c.to?boundary(c.to,true):undefined});
    if(c.dueFrom || c.dueTo) filters.push({kind:'dateRange',property:p.dueDate,from:c.dueFrom?boundary(c.dueFrom,false):undefined,toExclusive:c.dueTo?boundary(c.dueTo,true):undefined});
    return {kind:'and',filters};
  });
  const expression: MadaSearchExpression | undefined = c.text.trim() && repositories.some(r=>r.keywordSearchFields && r.keywordSearchFields.length) ? {kind:'or',expressions:repositories.map((r,i)=>({kind:'and',expressions:[{kind:'filter',filter:branches[i]},{kind:'or',expressions:[{kind:'text',text:{mode:'terms',value:c.text}},...(r.keywordSearchFields || []).map(key=>({kind:'filter' as const,filter:{kind:'propertyText' as const,property:r.managedProperties[key],mode:'terms' as const,value:c.text}}))]}]}))} : undefined;
  return {repositories,filter:{kind:'or',filters:branches},expression,properties,select:Object.keys(properties)};
}

/** Execute one current-user Search REST request and fail closed on unexpected results. */
export async function searchGlobal(client:SPHttpClient,web:string,config:GlobalConfig,c:GlobalCriteria,options: {countOnly?:boolean; refiners?:boolean} = {}): Promise<{response?: IMadaSearchResponse; items:GlobalResult[]}> {
  const plan=globalRequest(config,c); if(!plan) return {items:[]};
  if(c.investor && await isInvestorAmbiguous(client,web,c.investor)) throw new Error('The selected investor name is ambiguous or unavailable.');
  const investorAliases=Array.from(new Set(plan.repositories.map(r=>r.managedProperties.investor.toLowerCase())));
  const refiner=options.refiners && investorAliases.length===1 ? plan.repositories[0].managedProperties.investor : undefined;
  if(refiner) plan.properties[refiner]={...plan.properties[refiner],capabilities:Array.from(new Set([...plan.properties[refiner].capabilities,'refine' as const]))};
  const transport=createMadaSearchTransport({post:(url,body)=>client.post(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=verbose','Content-Type':'application/json;odata=verbose','OData-Version':'3.0'},body})});
  const service=new MadaSearchService({webUrl:web,transport,repositoryIds:plan.repositories.map(r=>r.listId),properties:plan.properties});
  const started=Date.now(); let searchCorrelationId: string | undefined;
  const log=(message:string, stage:string, correlationId?:string, count?:number, level:'info' | 'warn' | 'error'='error'):void => { if(!config.logging)return; try { const provider=createMadaSharePointLogProvider({siteUrl:web,listTitle:'Application_Logs',post:async(url,body)=>{const r=await client.post(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata','Content-Type':'application/json;odata=nometadata'},body:JSON.stringify(body)});return {ok:r.ok,status:r.status};}}); const details='Duration ms: '+(Date.now()-started)+'; category: '+(c.category==='ALL'?'ALL':plan.repositories.some(r=>r.code===c.category)?c.category:'invalid')+'; page size: '+config.pageSize+(count===undefined?'':'; result count: '+count); new MadaLogger({applicationId:'SEARCH',provider})[level]('GlobalSearch',message,{stage,correlationId,details}).catch(()=>undefined); } catch { /* Diagnostics must not mask search failures. */ } };
  try {
    const response=await service.search({repositoryIds:plan.repositories.map(r=>r.listId),selectProperties:plan.select,filter:plan.expression ? undefined : plan.filter,expression:plan.expression,text:plan.expression ? undefined : {mode:'terms',value:c.text},rowLimit:options.countOnly ? 1 : config.pageSize,startRow:options.countOnly ? 0 : c.page*config.pageSize,refiners:refiner ? [refiner] : undefined,trimDuplicates:config.trim,sort:c.sort==='relevance'?[]:[{property:'LastModifiedTime',direction:c.sort==='newest'?'descending':'ascending'}]});
    searchCorrelationId=response.correlationId;
    if(response.rowCount!==response.results.length || response.results.length>(options.countOnly ? 1 : config.pageSize) || (response.results.length>0 && response.totalRows<response.startRow+response.results.length)) throw new Error('Inconsistent search result totals.');
    const seen=new Set<string>(); let unavailableLinks=0; const base=new URL(web); const sitePath=base.pathname.replace(/\/$/,'')+'/';
    const items=response.results.map(row=>{const p=row.properties; const list=String(p.ListId || '').replace(/[{}]/g,'').toLowerCase(); const repo=plan.repositories.find(r=>r.listId===list); const id=String(p.ListItemID || ''); if(!repo || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)) || typeof p.DocId!=='string' || !/^\d+$/.test(p.DocId)) throw new Error('Invalid search result identity.'); if(repo.repositoryType==='DocumentLibrary' && String(p.IsDocument).toLowerCase()!=='true') throw new Error('Invalid document search result.'); if(repo.repositoryType==='List' && String(p.ContentClass).toLowerCase()!=='sts_listitem_genericlist') throw new Error('Invalid list search result.'); const key=list+':'+id; if(seen.has(key)) throw new Error('Duplicate search result.'); seen.add(key); let url: string | undefined; try { const target=repo.resultType==='Letter' && config.letterUrl ? new URL(config.letterUrl) : repo.resultType==='Communication' ? new URL(String(p.Path)) : undefined; if(target && target.protocol==='https:' && target.origin===base.origin && target.pathname.startsWith(sitePath) && !target.username && !target.password && (repo.resultType==='Letter' || (!!repo.documentRoot && target.pathname.startsWith(new URL(repo.documentRoot).pathname.replace(/\/$/,'')+'/')))) { if(repo.resultType==='Letter') { target.searchParams.set('letterId',id); target.hash=''; } url=target.href; } } catch { /* An invalid link is omitted. */ } if(!url) unavailableLinks++; const safeProperties={...p}; if(repo.resultType==='Letter') delete safeProperties.HitHighlightedSummary; return {key,repository:repo,properties:safeProperties,summary:repo.resultType==='Communication' ? row.highlightedSummary : undefined,url}; });
    if(unavailableLinks) log('Search result navigation unavailable','navigation',response.correlationId,unavailableLinks,'warn');
    if(response.isPartial===true) log('Search returned partial results','partial',response.correlationId,response.results.length,'warn');
    else log('Search request completed','search',response.correlationId,response.results.length,'info');
    return {response:{...response,results:items.map(item=>({properties:item.properties,highlightedSummary:item.summary}))},items};
  } catch(error) { log('Search request failed','search',error instanceof MadaSearchError?error.correlationId:searchCorrelationId); throw error; }
}
