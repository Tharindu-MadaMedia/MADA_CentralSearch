import { SPHttpClient } from '@microsoft/sp-http';
import { MadaConfigService, MadaConfigSnapshot, MadaSearchService, MadaSearchError, MadaKeywordValidationError, analyzeMadaKeyword, MadaLogger, createMadaSharePointLogProvider, createMadaSharePointTransport, createMadaSearchTransport } from 'mada-common';
import type { IMadaSearchPropertyDefinition, IMadaSearchResponse, IMadaKeywordAnalysis, MadaSearchFilter, MadaAdvancedSearchExpression } from 'mada-common';
import { isInvestorAmbiguous, Investor, libraryUrl } from '../communicationSearch/CommunicationService';

export interface ResultDisplay { titleField: string; subtitleField?: string; fields: Array<{field: string; label: string; format: 'text' | 'number' | 'dateOnly'}> }
export interface CustomFilter { field:string; label:string; type:'text' | 'choice' | 'boolean' | 'dateRange'; options?:string[]; datePolicy?:'dateOnly' | 'dubaiDateTime' }
export interface CustomFilterCriteria { repository:string; values:Record<string,{value?:string;from?:string;to?:string}> }
export type ManagedPropertyType = 'string' | 'number' | 'boolean' | 'date';
export interface RepositoryAppearance { backgroundColor:string; textColor:string; accentColor:string }
export interface ContentPreview { enabled:boolean; maxLength:number; maxLines:number; highlightKeywords:boolean }
export interface DocumentPreview { enabled:boolean; trigger:'hover'; hoverDelayMs:number; width:number; height:number; supportedFileTypes:string[] }
export interface Repository { code: string; displayName: string; displayOrder: number; repositoryType: 'DocumentLibrary' | 'List'; resultType: 'Communication' | 'Letter' | 'ListItem' | 'Document'; listId: string; managedProperties: Record<string,string>; managedPropertyTypes?:Record<string,ManagedPropertyType>; filters: string[]; customFilters?:CustomFilter[]; keywordSearchFields?: string[]; navigation: {mode: string; recordKey?: string; queryParameter?: string; urlConfig?: {application:string;key:string}}; resultDisplay?: ResultDisplay; appearance?:RepositoryAppearance; icon?:'Mail' | 'Letter' | 'List' | 'Document' | 'Construction'; documentRoot?: string; applicationUrl?: string; contentPreview?:ContentPreview; documentPreview?:DocumentPreview }
export interface GlobalConfig { enabled: boolean; logging: boolean; pageSize: number; trim: boolean; category: string; sort: 'relevance' | 'newest' | 'oldest'; repositories: Repository[]; letterUrl?: string }
export interface GlobalCriteria { text: string; category: string; investor?: Investor; custom?:CustomFilterCriteria; subject: string; subjectMode: 'terms' | 'phrase' | 'any'; from: string; to: string; sender: string; recipient: string; direction: string; communicationType: string; status: string; activityStatus: string; assignee: string; responsibleRM: string; categoryFilter: string; dueFrom: string; dueTo: string; sort: GlobalConfig['sort']; page: number }
export interface GlobalResult { key: string; repository: Repository; properties: IMadaSearchResponse['results'][number]['properties']; summary?: IMadaSearchResponse['results'][number]['highlightedSummary']; url?: string }
export interface LetterStatus { code: string; title: string; type: 'Main' | 'Detail'; active: boolean }
const guid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const property = /^[A-Za-z][A-Za-z0-9_]*$/;
const safeLiteral = new RegExp("^[\\p{L}\\p{M}\\p{N} '&().@_/\\-]+$",'u');
const allowed: Record<string,string[]> = { Communication:['investor','businessDate','sender','recipient','direction','communicationType'], Letter:['investor','businessDate','status','activityStatus','assignee','responsibleRM','category','dueDate'] };
const dateKeys = ['businessDate','dueDate'];

/** Calculate WCAG relative luminance for an already validated six-digit sRGB color. */
function luminance(color:string):number { const channels=[1,3,5].map(start=>parseInt(color.slice(start,start+2),16)/255).map(value=>value<=0.04045 ? value/12.92 : Math.pow((value+0.055)/1.055,2.4));return 0.2126*channels[0]+0.7152*channels[1]+0.0722*channels[2]; }

/** Choose a repeatable accessible repository palette without identifying business status. */
function defaultAppearance(type:Repository['resultType'],code:string):RepositoryAppearance {
  const blue={backgroundColor:'#E8F1FC',textColor:'#24558C',accentColor:'#648FC5'};
  const green={backgroundColor:'#E6F3EB',textColor:'#276044',accentColor:'#68A585'};
  const amber={backgroundColor:'#FFF0DD',textColor:'#935A20',accentColor:'#D3A05E'};
  if(type==='Communication')return blue;if(type==='Letter')return green;
  const palettes=[blue,green,amber];let hash=0;for(const ch of code)hash=(hash*31+ch.charCodeAt(0))>>>0;return palettes[hash%palettes.length];
}

/** Read the authoritative status labels, including inactive historical values, using bounded safe pagination. */
export async function loadLetterStatuses(client:SPHttpClient,web:string): Promise<LetterStatus[]> {
  const endpoint=web.replace(/\/$/,'')+"/_api/web/lists/getbytitle('Letr-StatusConfig')/items"; const allowedUrl=new URL(endpoint); let next: string | undefined=endpoint+'?$select=Title,StatusCode,StatusType,IsActive&$top=500'; const seen=new Set<string>(); const codes=new Set<string>(); const result:LetterStatus[]=[];
  while(next){const url=new URL(next,endpoint);if(url.origin!==allowedUrl.origin || url.pathname.replace(/%27/gi,"'")!==allowedUrl.pathname.replace(/%27/gi,"'") || url.username || url.password || url.hash || seen.has(url.href) || seen.size>=100) throw new Error('Invalid status continuation.');seen.add(url.href);const response=await client.get(url.href,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}});if(!response.ok)throw new Error('Status configuration unavailable.');const page=await response.json() as {value?:Array<{Title:unknown;StatusCode:unknown;StatusType:unknown;IsActive:unknown}>;'odata.nextLink'?:unknown;'@odata.nextLink'?:unknown};if(!Array.isArray(page.value))throw new Error('Invalid status configuration.');for(const row of page.value){if(typeof row.Title!=='string' || !row.Title.trim() || typeof row.StatusCode!=='string' || !row.StatusCode.trim() || row.StatusCode!==row.StatusCode.trim() || (row.StatusType!=='Main' && row.StatusType!=='Detail') || typeof row.IsActive!=='boolean' || codes.has(row.StatusCode))throw new Error('Invalid status configuration.');codes.add(row.StatusCode);result.push({title:row.Title,code:row.StatusCode,type:row.StatusType,active:row.IsActive});}const link=page['@odata.nextLink'] || page['odata.nextLink'];if(link!==undefined && (typeof link!=='string' || !link))throw new Error('Invalid status continuation.');next=link as string | undefined;}
  return result;
}

/** Initialization failure with a non-sensitive reference for support. */
export class GlobalInitializationError extends Error {
  public readonly diagnosticReference:string;
  constructor(reference:string) { super('Global Search configuration could not be loaded.'); this.name='GlobalInitializationError'; this.diagnosticReference=reference; }
}
/** Indicates an invalid custom calendar range without exposing user input. */
export class CustomDateRangeError extends Error { constructor(){super('Enter a valid date range with the From date on or before the To date.');this.name='CustomDateRangeError';} }

/** Classify only known local validation messages; never copy configuration values or transport errors. */
function initializationDiagnostic(error:unknown): {code:string; repository?:string} {
  const message=error instanceof Error ? error.message : '';
  const reasons:Record<string,string>={'Invalid repository configuration':'REPOSITORY_CONFIGURATION','Invalid repository registration':'REPOSITORY_REGISTRATION','Invalid repository properties':'REPOSITORY_PROPERTIES','Invalid managed properties':'MANAGED_PROPERTIES','Invalid managed property types':'MANAGED_PROPERTY_TYPES','Invalid custom filters':'CUSTOM_FILTERS','Unsupported repository filters':'REPOSITORY_FILTERS','Invalid repository navigation':'REPOSITORY_NAVIGATION','Invalid keyword fields':'KEYWORD_FIELDS','Invalid managed property':'MANAGED_PROPERTY','Invalid result display':'RESULT_DISPLAY','Invalid result display field':'RESULT_DISPLAY_FIELD','Invalid repository appearance':'REPOSITORY_APPEARANCE'};
  const match=/^([A-Za-z ]+): ([A-Z0-9_]{1,64})$/.exec(message);
  if(match && Object.prototype.hasOwnProperty.call(reasons,match[1])) return {code:reasons[match[1]],repository:match[2]};
  return {code:'CONFIGURATION_UNAVAILABLE_OR_INVALID'};
}

/** Report initialization failures without logging configuration values, criteria or response bodies. */
function reportInitializationFailure(client:SPHttpClient,web:string,reference:string,diagnostic:{code:string;repository?:string},logging:boolean,stage:'initialization' | 'custom-filter' | 'search' | 'count' | 'refiner'='initialization'):void {
  const details='Code: '+diagnostic.code+(diagnostic.repository ? '; repository: '+diagnostic.repository+'; key: Search.Global.Repository.'+diagnostic.repository : '');
  const message=stage==='initialization'?'Global Search initialization failed':stage==='custom-filter'?'Global Search custom filter failed':'Global Search '+stage+' failed';
  const fallback=():void=>{try { console.error(message+'. Reference: '+reference+'; '+details); } catch { /* Diagnostics must not affect initialization. */ }};
  if(!logging) { fallback(); return; }
  try {
    const provider=createMadaSharePointLogProvider({siteUrl:web,listTitle:'Application_Logs',post:async(url,body)=>{const response=await client.post(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata','Content-Type':'application/json;odata=nometadata'},body:JSON.stringify(body)});return {ok:response.ok,status:response.status};}});
    new MadaLogger({applicationId:'SEARCH',provider}).error('GlobalSearch',message,{stage,correlationId:reference,details}).then(result=>{if(result.status!=='written')fallback();}).catch(fallback);
  } catch { fallback(); }
}

/** Load the Global Search registry and produce a safe diagnostic if initialization fails. */
export async function loadGlobalConfig(client:SPHttpClient,web:string):Promise<GlobalConfig> {
  let logging=false;
  try { return await readGlobalConfig(client,web,value=>{logging=value;}); }
  catch(error) { const reference='GS-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10); reportInitializationFailure(client,web,reference,initializationDiagnostic(error),logging); throw new GlobalInitializationError(reference); }
}

/** Read the independently enabled global registry, rejecting invalid or unsafe configuration. */
async function readGlobalConfig(client: SPHttpClient, web: string, setLogging:(enabled:boolean)=>void): Promise<GlobalConfig> {
  const transport = createMadaSharePointTransport({get:url => client.get(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}})});
  const config = new MadaConfigService({transport,webUrl:web,listTitle:'Application_Config'});
  const snapshot = await config.loadApplication('SEARCH');
  const result=validateGlobalConfig(snapshot,setLogging);
  if(!result.enabled)return result;
  const repositories=result.repositories;
  const libraries=repositories.filter(r=>r.repositoryType==='DocumentLibrary' || r.resultType==='ListItem');
  const roots=await Promise.all(libraries.map(async r=>{ try { return await libraryUrl(client,web,r.listId); } catch { return undefined; } }));
  libraries.forEach((r,i)=>{r.documentRoot=roots[i];});
  const applicationRepositories=repositories.filter(r=>r.resultType!=='Letter' && r.navigation.mode==='ApplicationRecord');
  const applicationUrls=await Promise.all(applicationRepositories.map(async r=>{try {const ref=r.navigation.urlConfig!;const value=(await config.load(ref.application,[ref.key])).getString(ref.key).trim();if(!value || Array.from(value).some(ch=>ch.charCodeAt(0)<=32 || ch==='\\') || value.startsWith('//'))return undefined;const target=new URL(value,web.replace(/\/$/,'')+'/');const base=new URL(web);if(target.protocol==='https:' && target.origin===base.origin && !target.username && !target.password && target.pathname.startsWith(base.pathname.replace(/\/$/,'')+'/')){target.hash='';return target.href;}}catch{/* A missing or unsafe destination leaves search results without links. */}return undefined;}));
  applicationRepositories.forEach((r,i)=>{r.applicationUrl=applicationUrls[i];});
  if(repositories.some(r=>r.resultType==='Letter')) try { const value=(await config.load('LETTER',['Letter.Landingpage.Url'])).getString('Letter.Landingpage.Url').trim(); if(!value || Array.from(value).some(ch=>ch.charCodeAt(0)<=32 || ch==='\\') || value.startsWith('//')) throw new Error('Invalid letter URL.'); const u=new URL(value,web.replace(/\/$/,'')+'/'); const base=new URL(web); if(u.protocol==='https:' && u.origin===base.origin && !u.username && !u.password && u.pathname.startsWith(base.pathname.replace(/\/$/,'')+'/')) result.letterUrl=u.href; } catch { /* Search remains available without a navigation link. */ }
  return result;
}

/** Validate a configuration snapshot using the same rules as live Global Search. */
export function validateGlobalConfig(snapshot:MadaConfigSnapshot,setLogging:(enabled:boolean)=>void=()=>undefined):GlobalConfig {
  const get = (key:string): string => snapshot.getString('Search.Global.'+key).trim();
  const bool = (key:string): boolean => { const value=get(key).toLowerCase(); if(value !== 'true' && value !== 'false') throw new Error('Invalid Global Search configuration: '+key); return value === 'true'; };
  const enabled=bool('Enabled');
  if (!enabled) return {enabled:false,logging:false,pageSize:20,trim:false,category:'ALL',sort:'relevance',repositories:[]};
  const logging=bool('LogEnabled'); setLogging(logging); const trim=bool('TrimDuplicates'), pageSize=Number(get('PageSize'));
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
    let contentPreview:ContentPreview | undefined;
    if(r.contentPreview!==undefined){
      if(!r.contentPreview || typeof r.contentPreview!=='object' || Array.isArray(r.contentPreview))throw new Error('Invalid repository configuration: '+code);
      const p=r.contentPreview as Record<string,unknown>;
      if(typeof p.enabled!=='boolean' || (p.maxLength!==undefined && (!Number.isSafeInteger(p.maxLength) || Number(p.maxLength)<50 || Number(p.maxLength)>1000)) || (p.maxLines!==undefined && (!Number.isSafeInteger(p.maxLines) || Number(p.maxLines)<1 || Number(p.maxLines)>6)) || (p.highlightKeywords!==undefined && typeof p.highlightKeywords!=='boolean') || Object.keys(p).some(k=>['enabled','maxLength','maxLines','highlightKeywords'].indexOf(k)<0))throw new Error('Invalid repository configuration: '+code);
      contentPreview={enabled:p.enabled,maxLength:Number(p.maxLength ?? 300),maxLines:Number(p.maxLines ?? 3),highlightKeywords:p.highlightKeywords===undefined?true:p.highlightKeywords as boolean};
    }
    let documentPreview:DocumentPreview | undefined;
    if(r.documentPreview!==undefined){
      if(!r.documentPreview || typeof r.documentPreview!=='object' || Array.isArray(r.documentPreview))throw new Error('Invalid repository configuration: '+code);
      const p=r.documentPreview as Record<string,unknown>; const range=(v:unknown,min:number,max:number):boolean=>v===undefined || Number.isSafeInteger(v) && Number(v)>=min && Number(v)<=max;
      const types=p.supportedFileTypes===undefined?['docx','pptx','pdf']:p.supportedFileTypes;
      if(typeof p.enabled!=='boolean' || p.trigger!==undefined && p.trigger!=='hover' || !range(p.hoverDelayMs,300,2000) || !range(p.width,280,800) || !range(p.height,240,800) || !Array.isArray(types) || types.some(t=>typeof t!=='string' || ['docx','pptx','pdf'].indexOf(t)<0) || new Set(types).size!==types.length || Object.keys(p).some(k=>['enabled','trigger','hoverDelayMs','width','height','supportedFileTypes'].indexOf(k)<0))throw new Error('Invalid repository configuration: '+code);
      documentPreview={enabled:p.enabled,trigger:'hover',hoverDelayMs:Number(p.hoverDelayMs ?? 700),width:Number(p.width ?? 420),height:Number(p.height ?? 480),supportedFileTypes:types as string[]};
    }
    if(typeof r.listId!=='string' || !guid.test(r.listId) || ids.has(r.listId.toLowerCase()) || typeof r.displayName!=='string' || !r.displayName.trim() || !Number.isSafeInteger(r.displayOrder) || Number(r.displayOrder)<0 || !(((r.resultType==='Communication' || r.resultType==='Document') && r.repositoryType==='DocumentLibrary') || ((r.resultType==='Letter' || r.resultType==='ListItem') && r.repositoryType==='List'))) throw new Error('Invalid repository registration: '+code);
    ids.add(r.listId.toLowerCase());
    if(!r.managedProperties || typeof r.managedProperties!=='object' || Array.isArray(r.managedProperties) || !Array.isArray(r.filters) || !r.navigation || typeof r.navigation!=='object' || Array.isArray(r.navigation)) throw new Error('Invalid repository properties: '+code);
    const generic=r.resultType==='ListItem' || r.resultType==='Document';
    const props={...(r.managedProperties as Record<string,unknown>)}; if(generic && props.subject===undefined) props.subject='Title'; const filters=r.filters as unknown[]; const nav=r.navigation as Record<string,unknown>; const type=String(r.resultType);
    if(Object.keys(props).length>32 || Object.keys(props).some(k=>Object.prototype.hasOwnProperty.call(Object.prototype,k) || (typeof props[k]==='string' && Object.getOwnPropertyNames(Object.prototype).some(name=>name.toLowerCase()===(props[k] as string).toLowerCase())))) throw new Error('Invalid managed properties: '+code);
    if((!generic && !['subject','investor','businessDate'].every(k=>typeof props[k]==='string')) || filters.some(k=>typeof k!=='string' || (generic ? k!=='investor' : allowed[type].indexOf(k)<0) || typeof props[k]!=='string') || new Set(filters).size!==filters.length) throw new Error('Unsupported repository filters: '+code);
    if((type==='Communication' && nav.mode!=='DocumentPath') || (type==='Document' && nav.mode!=='DocumentPath' && nav.mode!=='ApplicationRecord') || (type==='ListItem' && nav.mode!=='ListItemPath' && nav.mode!=='ApplicationRecord') || (type==='Letter' && (nav.mode!=='ApplicationRecord' || nav.recordKey!=='ListItemID' || nav.queryParameter!=='letterId'))) throw new Error('Invalid repository navigation: '+code);
    if(generic && nav.mode==='ApplicationRecord') { const reference=nav.urlConfig; if(!reference || typeof reference!=='object' || Array.isArray(reference) || nav.recordKey!=='ListItemID' || typeof nav.queryParameter!=='string' || !/^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(nav.queryParameter)) throw new Error('Invalid repository navigation: '+code); const ref=reference as Record<string,unknown>; if(typeof ref.application!=='string' || !/^[A-Z][A-Z0-9_]{0,63}$/.test(ref.application) || typeof ref.key!=='string' || !/^[A-Za-z][A-Za-z0-9_.]{0,127}$/.test(ref.key)) throw new Error('Invalid repository navigation: '+code); }
    const keywordFields=r.keywordSearchFields; const keywordAllowed=generic?Object.keys(props):type==='Communication'?['investor','subject']:['investor','subject','referenceNumber'];
    if(keywordFields!==undefined && (!Array.isArray(keywordFields) || keywordFields.some(k=>typeof k!=='string' || keywordAllowed.indexOf(k)<0 || typeof props[k]!=='string') || new Set(keywordFields).size!==keywordFields.length)) throw new Error('Invalid keyword fields: '+code);
    const customFilters:CustomFilter[]=[];
    if(r.customFilters!==undefined){
      if(!generic || !Array.isArray(r.customFilters) || r.customFilters.length>8)throw new Error('Invalid custom filters: '+code);
      const fields=new Set<string>();
      for(const raw of r.customFilters){
        if(!raw || typeof raw!=='object' || Array.isArray(raw))throw new Error('Invalid custom filters: '+code);
        const f=raw as Record<string,unknown>;
        if(typeof f.field!=='string' || !Object.prototype.hasOwnProperty.call(props,f.field) || fields.has(f.field) || typeof f.label!=='string' || !f.label.trim() || f.label.length>80 || Array.from(f.label).some(ch=>ch.charCodeAt(0)<32 || ch.charCodeAt(0)===127) || (f.type!=='text' && f.type!=='choice' && f.type!=='boolean' && f.type!=='dateRange'))throw new Error('Invalid custom filters: '+code);
        if((f.field==='subject' || f.field==='investor' || (keywordFields as string[] | undefined)?.indexOf(f.field)!==-1 && keywordFields!==undefined) && (f.type==='boolean' || f.type==='dateRange'))throw new Error('Invalid custom filters: '+code);
        if(dateKeys.indexOf(f.field)>=0 && f.type!=='dateRange')throw new Error('Invalid custom filters: '+code);
        if(f.type==='choice' && (!Array.isArray(f.options) || !f.options.length || f.options.length>50 || f.options.some(option=>typeof option!=='string' || option!==option.trim() || !option || option.length>100 || !safeLiteral.test(option)) || new Set(f.options).size!==f.options.length))throw new Error('Invalid custom filters: '+code);
        if((f.type!=='choice' && f.options!==undefined) || (f.type==='dateRange' ? f.datePolicy!=='dateOnly' && f.datePolicy!=='dubaiDateTime' : f.datePolicy!==undefined))throw new Error('Invalid custom filters: '+code);
        fields.add(f.field);customFilters.push({field:f.field,label:f.label.trim(),type:f.type,options:f.options as string[] | undefined,datePolicy:f.datePolicy as CustomFilter['datePolicy']});
      }
    }
    const managedPropertyTypes:Record<string,ManagedPropertyType>={};
    if(r.managedPropertyTypes!==undefined){
      if(!generic || !r.managedPropertyTypes || typeof r.managedPropertyTypes!=='object' || Array.isArray(r.managedPropertyTypes))throw new Error('Invalid managed property types: '+code);
      const declared=r.managedPropertyTypes as Record<string,unknown>;
      for(const key of Object.keys(declared)){const value=declared[key];if(!Object.prototype.hasOwnProperty.call(props,key) || (value!=='string' && value!=='number' && value!=='boolean' && value!=='date'))throw new Error('Invalid managed property types: '+code);managedPropertyTypes[key]=value;}
    }
    for(const key of Object.keys(props)){
      const custom=customFilters.find(f=>f.field===key);const required:ManagedPropertyType | undefined=custom ? custom.type==='dateRange'?'date':custom.type==='boolean'?'boolean':'string' : dateKeys.indexOf(key)>=0?'date':undefined;
      if((required && managedPropertyTypes[key] && required!==managedPropertyTypes[key]) || ((key==='subject' || key==='investor' || (keywordFields as string[] | undefined)?.indexOf(key)!==-1 && keywordFields!==undefined) && managedPropertyTypes[key] && managedPropertyTypes[key]!=='string'))throw new Error('Invalid managed property types: '+code);
      managedPropertyTypes[key]=managedPropertyTypes[key] || required || 'string';
    }
    const localProperties=new Set<string>();
    for(const key of Object.keys(props)) { const value=props[key]; if((generic ? !property.test(key) || ['constructor','prototype','__proto__'].indexOf(key.toLowerCase())>=0 : ['subject','investor','businessDate','sender','recipient','direction','communicationType','recordGuid','referenceNumber','status','activityStatus','assignee','responsibleRM','dueDate','category','correspondenceGroup','initiative'].indexOf(key)<0) || typeof value!=='string' || !property.test(value)) throw new Error('Invalid managed property: '+code); const normalized=value.toLowerCase(); if(localProperties.has(normalized)) throw new Error('Duplicate repository property.'); localProperties.add(normalized); if(['listid','listitemid','docid','contentclass','isdocument','path','title','uniqueid','hithighlightedsummary','lastmodifiedtime','constructor','prototype'].indexOf(normalized)>=0 && !(generic && key==='subject' && value==='Title')) throw new Error('Reserved managed property.'); const kind=managedPropertyTypes[key]; if(definitions[normalized] && definitions[normalized]!==kind) throw new Error('Invalid managed property types: '+code); definitions[normalized]=kind; }
    let resultDisplay:ResultDisplay | undefined;
    if(r.resultDisplay!==undefined) {
      if(!generic || !r.resultDisplay || typeof r.resultDisplay!=='object' || Array.isArray(r.resultDisplay)) throw new Error('Invalid result display: '+code);
      const display=r.resultDisplay as Record<string,unknown>; const fieldExists=(x:unknown):boolean=>typeof x==='string' && Object.prototype.hasOwnProperty.call(props,x) && typeof props[x]==='string';
      if(!fieldExists(display.titleField) || (display.subtitleField!==undefined && !fieldExists(display.subtitleField)) || !Array.isArray(display.fields) || display.fields.length>8) throw new Error('Invalid result display: '+code);
      const fields:ResultDisplay['fields']=[]; const seen=new Set<string>();
      for(const value of display.fields){if(!value || typeof value!=='object' || Array.isArray(value))throw new Error('Invalid result display field: '+code);const field=value as Record<string,unknown>;const format=field.format===undefined?'text':field.format;if(!fieldExists(field.field) || typeof field.label!=='string' || !field.label.trim() || field.label.length>80 || Array.from(field.label).some(ch=>ch.charCodeAt(0)<32 || ch.charCodeAt(0)===127) || (format!=='text' && format!=='number' && format!=='dateOnly') || seen.has(field.field as string))throw new Error('Invalid result display field: '+code);seen.add(field.field as string);fields.push({field:field.field as string,label:field.label.trim(),format});}
      resultDisplay={titleField:display.titleField as string,subtitleField:display.subtitleField as string | undefined,fields};
    }
    let appearance:RepositoryAppearance | undefined;
    if(r.appearance!==undefined){if(!r.appearance || typeof r.appearance!=='object' || Array.isArray(r.appearance))throw new Error('Invalid repository appearance: '+code);const a=r.appearance as Record<string,unknown>;if(!['backgroundColor','textColor','accentColor'].every(k=>typeof a[k]==='string' && /^#[0-9a-f]{6}$/i.test(a[k] as string)))throw new Error('Invalid repository appearance: '+code);const backgroundColor=a.backgroundColor as string,textColor=a.textColor as string,accentColor=a.accentColor as string;const light=luminance(backgroundColor),dark=luminance(textColor);if((Math.max(light,dark)+0.05)/(Math.min(light,dark)+0.05)<4.5)throw new Error('Invalid repository appearance: '+code);appearance={backgroundColor,textColor,accentColor};}
    if(r.icon!==undefined && (typeof r.icon!=='string' || ['Mail','Letter','List','Document','Construction'].indexOf(r.icon)<0))throw new Error('Invalid repository appearance: '+code);
    repositories.push({code,displayName:r.displayName.trim(),displayOrder:Number(r.displayOrder),repositoryType:r.repositoryType as Repository['repositoryType'],resultType:r.resultType as Repository['resultType'],listId:r.listId.toLowerCase(),managedProperties:props as Record<string,string>,managedPropertyTypes,filters:filters as string[],customFilters,keywordSearchFields:keywordFields as string[] | undefined,navigation:nav as unknown as Repository['navigation'],resultDisplay,appearance:appearance || defaultAppearance(r.resultType as Repository['resultType'],code),icon:r.icon as Repository['icon'],contentPreview,documentPreview});
  }
  if(!repositories.length || (category!=='ALL' && !repositories.some(r=>r.code===category))) throw new Error('No valid default repository.');
  repositories.sort((a,b)=>a.displayOrder-b.displayOrder || a.code.localeCompare(b.code));
  return {enabled,logging,pageSize,trim,category,sort:rawSort,repositories};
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
/** Build scoped branches for results or, when requested, only Investor-filterable repositories. */
export function globalRequest(config: GlobalConfig, c: GlobalCriteria, investorRefinersOnly=false): {repositories: Repository[]; filter: MadaSearchFilter; advancedKeyword?: {input:string;expression:MadaAdvancedSearchExpression}; properties: Record<string,IMadaSearchPropertyDefinition>; select: string[]} | undefined {
  if(!config.enabled || !Number.isSafeInteger(c.page) || c.page<0 || !Number.isSafeInteger(c.page*config.pageSize) || ['relevance','newest','oldest'].indexOf(c.sort)<0 || ['terms','phrase','any'].indexOf(c.subjectMode)<0 || (c.from && c.to && c.from>c.to) || (c.dueFrom && c.dueTo && c.dueFrom>c.dueTo)) throw new Error('Invalid search criteria.');
  const requested = c.category==='ALL' ? config.repositories : config.repositories.filter(r=>r.code===c.category);
  if(!requested.length) throw new Error('Invalid search category.');
  if(c.custom && (c.category==='ALL' || c.custom.repository!==c.category || !c.custom.values || typeof c.custom.values!=='object' || Array.isArray(c.custom.values) || Object.keys(c.custom.values).some(key=>!(requested[0].customFilters || []).some(f=>f.field===key))))throw new Error('Invalid custom search criteria.');
  if(c.custom) for(const key of Object.keys(c.custom.values)){const definition=(requested[0].customFilters || []).find(f=>f.field===key),raw=c.custom.values[key];if(definition?.type==='dateRange'){if(!raw || typeof raw!=='object' || (raw.from!==undefined && typeof raw.from!=='string') || (raw.to!==undefined && typeof raw.to!=='string') || (raw.from && raw.to && raw.from>raw.to))throw new CustomDateRangeError();try {if(raw.from)boundary(raw.from,false);if(raw.to)boundary(raw.to,true);}catch{throw new CustomDateRangeError();}}}
  const needed = [c.investor && 'investor',(c.from || c.to) && 'businessDate',c.sender && 'sender',c.recipient && 'recipient',c.direction && 'direction',c.communicationType && 'communicationType',c.status && 'status',c.activityStatus && 'activityStatus',c.assignee && 'assignee',c.responsibleRM && 'responsibleRM',c.categoryFilter && 'category',(c.dueFrom || c.dueTo) && 'dueDate'].filter(Boolean) as string[];
  const repositories=requested.filter(r=>needed.every(k=>r.filters.indexOf(k)>=0) && (!investorRefinersOnly || (!!r.managedProperties.investor && r.filters.indexOf('investor')>=0)));
  if(!repositories.length) return undefined;
  const properties: Record<string,IMadaSearchPropertyDefinition> = {ListId:{type:'string',capabilities:['select','propertyText']},ListItemID:{type:'string',capabilities:['select']},DocId:{type:'string',capabilities:['select']},ContentClass:{type:'string',capabilities:['select','propertyText']},IsDocument:{type:'boolean',capabilities:['select','filter']},Path:{type:'string',capabilities:['select']},Title:{type:'string',capabilities:['select']},UniqueId:{type:'string',capabilities:['select']},HitHighlightedSummary:{type:'string',capabilities:['select']},LastModifiedTime:{type:'date',capabilities:['select','sort']}};
  // Legacy Communication excerpts remain limited to document-only searches.
  if(!repositories.some(r=>r.resultType==='Document' && r.contentPreview?.enabled || r.resultType==='Communication' && (r.contentPreview?.enabled || r.contentPreview===undefined && repositories.every(x=>x.repositoryType==='DocumentLibrary')))) delete properties.HitHighlightedSummary;
  if(!investorRefinersOnly && repositories.some(r=>r.resultType==='Document' && r.documentPreview?.enabled)) properties.FileType={type:'string',capabilities:['select']};
  const branches: MadaSearchFilter[] = repositories.map(r=>{
    const p=r.managedProperties; for(const k of Object.keys(p)){ const name=p[k], custom=(r.customFilters || []).find(f=>f.field===k),type=r.managedPropertyTypes?.[k] || (custom?.type==='boolean'?'boolean':custom?.type==='dateRange' || dateKeys.indexOf(k)>=0?'date':'string'); const caps: IMadaSearchPropertyDefinition['capabilities']=type!=='string'?['select','filter']:k==='subject' || k==='sender' || k==='recipient' || custom?.type==='text' || (r.keywordSearchFields || []).indexOf(k)>=0?['select','filter','propertyText']:['select','filter']; const old=properties[name]; properties[name]={type,capabilities:old ? Array.from(new Set([...old.capabilities,...caps])) : caps}; }
    const filters: MadaSearchFilter[]=[{kind:'propertyText',property:'ListId',mode:'phrase',value:r.listId},r.repositoryType==='DocumentLibrary'?{kind:'equals',property:'IsDocument',value:true}:{kind:'propertyText',property:'ContentClass',mode:'phrase',value:'STS_ListItem_GenericList'}];
    if(c.investor) filters.push({kind:'equals',property:p.investor,value:c.investor.name});
    if(c.subject.trim()) { const terms=c.subject.trim().split(/\s+/); filters.push(c.subjectMode==='any'?{kind:'or',filters:terms.map(value=>({kind:'propertyText' as const,property:p.subject,mode:'phrase' as const,value}))}:{kind:'propertyText',property:p.subject,mode:c.subjectMode,value:c.subject}); }
    for(const [key,value] of [['sender',c.sender],['recipient',c.recipient],['direction',c.direction],['communicationType',c.communicationType],['status',c.status],['activityStatus',c.activityStatus],['assignee',c.assignee],['responsibleRM',c.responsibleRM],['category',c.categoryFilter]]) if(value.trim()) filters.push(key==='sender' || key==='recipient'?{kind:'propertyText',property:p[key],mode:'terms',value}:{kind:'equals',property:p[key],value});
    if(c.from || c.to) filters.push({kind:'dateRange',property:p.businessDate,from:c.from?boundary(c.from,false):undefined,toExclusive:c.to?boundary(c.to,true):undefined});
    if(c.dueFrom || c.dueTo) filters.push({kind:'dateRange',property:p.dueDate,from:c.dueFrom?boundary(c.dueFrom,false):undefined,toExclusive:c.dueTo?boundary(c.dueTo,true):undefined});
    if(c.custom && c.custom.repository===r.code) for(const key of Object.keys(c.custom.values)) { const raw=c.custom.values[key];
      const definition=(r.customFilters || []).find(f=>f.field===key); if(!definition || !raw || typeof raw!=='object' || Array.isArray(raw) || Object.keys(raw).some(k=>['value','from','to'].indexOf(k)<0))throw new Error('Invalid custom search criteria.');
      if(definition.type==='dateRange') { if(raw.value!==undefined || (raw.from!==undefined && typeof raw.from!=='string') || (raw.to!==undefined && typeof raw.to!=='string') || (raw.from && raw.to && raw.from>raw.to))throw new CustomDateRangeError(); const convert=(value:string,next:boolean):string=>{let utc:string;try {utc=boundary(value,next);} catch {throw new CustomDateRangeError();}return definition.datePolicy==='dubaiDateTime'?new Date(Date.parse(utc)-4*3600000).toISOString():utc;};if(raw.from || raw.to)filters.push({kind:'dateRange',property:p[key],from:raw.from?convert(raw.from,false):undefined,toExclusive:raw.to?convert(raw.to,true):undefined}); }
      else { if(raw.from!==undefined || raw.to!==undefined || typeof raw.value!=='string')throw new Error('Invalid custom search criteria.');const value=raw.value;if(value){if(definition.type==='text')filters.push({kind:'propertyText',property:p[key],mode:'terms',value});else if(definition.type==='choice' && definition.options?.indexOf(value)!==-1)filters.push({kind:'equals',property:p[key],value});else if(definition.type==='boolean' && (value==='true' || value==='false'))filters.push({kind:'equals',property:p[key],value:value==='true'});else throw new Error('Invalid custom search criteria.');} }
    }
    return {kind:'and',filters};
  });
  const expression:MadaAdvancedSearchExpression={kind:'or',expressions:repositories.map((r,i)=>({kind:'and',expressions:[{kind:'existing',expression:{kind:'filter',filter:branches[i]}},{kind:'keyword',native:true,properties:(r.keywordSearchFields || []).map(key=>r.managedProperties[key])}]}))};
  return {repositories,filter:{kind:'or',filters:branches},advancedKeyword:c.text.trim()?{input:c.text,expression}:undefined,properties,select:Object.keys(properties)};
}

/** Execute scoped Search REST; Investor refiners use only compatible Investor-enabled branches. */
export async function searchGlobal(client:SPHttpClient,web:string,config:GlobalConfig,c:GlobalCriteria,options: {countOnly?:boolean; refiners?:boolean; keywordAnalysis?:IMadaKeywordAnalysis} = {}): Promise<{response?: IMadaSearchResponse; items:GlobalResult[]; refinerName?:string}> {
  if(c.text.trim()){const analysis=options.keywordAnalysis?.original===c.text?options.keywordAnalysis:analyzeMadaKeyword(c.text);if(analysis.issues.length)throw new MadaKeywordValidationError(analysis.issues);}
  const stage=options.refiners?'refiner':options.countOnly?'count':c.custom?'custom-filter':'search';
  const reportFailure=(code:string,correlationId?:string):void=>{const repository=config.repositories.find(r=>r.code===c.category);const reference=correlationId && /^[A-Za-z0-9-]{1,80}$/.test(correlationId)?correlationId:'GS-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);reportInitializationFailure(client,web,reference,{code,repository:repository?.code},config.logging,stage);};
  let plan:ReturnType<typeof globalRequest>;
  try {plan=globalRequest(config,c,!!options.refiners);} catch(error) {reportFailure(error instanceof CustomDateRangeError?'CUSTOM_DATE_RANGE':c.custom?'CUSTOM_FILTER_CRITERIA':'SEARCH_CRITERIA');throw error;} if(!plan) return {items:[]};
  if(options.countOnly || options.refiners){delete plan.properties.HitHighlightedSummary;delete plan.properties.FileType;plan.select=plan.select.filter(p=>p!=='HitHighlightedSummary' && p!=='FileType');}
  if(c.investor) try {if(await isInvestorAmbiguous(client,web,c.investor)) throw new Error('The selected investor name is ambiguous or unavailable.');} catch(error) {reportFailure('INVESTOR_CHECK_FAILED');throw error;}
  const investorAliases=plan.repositories.map(r=>r.managedProperties.investor);
  const refiner=options.refiners && investorAliases.every(Boolean) && new Set(investorAliases.map(x=>x.toLowerCase())).size===1 ? investorAliases[0] : undefined;
  if(options.refiners && !refiner) return {items:[]};
  if(refiner) plan.properties[refiner]={...plan.properties[refiner],capabilities:Array.from(new Set([...plan.properties[refiner].capabilities,'refine' as const]))};
  const transport=createMadaSearchTransport({post:(url,body)=>client.post(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=verbose','Content-Type':'application/json;odata=verbose','OData-Version':'3.0'},body})});
  const service=new MadaSearchService({webUrl:web,transport,repositoryIds:plan.repositories.map(r=>r.listId),properties:plan.properties});
  const started=Date.now(); let searchCorrelationId: string | undefined;
  const log=(message:string, stage:string, correlationId?:string, count?:number, level:'info' | 'warn' | 'error'='error'):void => { if(!config.logging)return; try { const provider=createMadaSharePointLogProvider({siteUrl:web,listTitle:'Application_Logs',post:async(url,body)=>{const r=await client.post(url,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata','Content-Type':'application/json;odata=nometadata'},body:JSON.stringify(body)});return {ok:r.ok,status:r.status};}}); const details='Duration ms: '+(Date.now()-started)+'; category: '+(c.category==='ALL'?'ALL':plan.repositories.some(r=>r.code===c.category)?c.category:'invalid')+'; page size: '+config.pageSize+(count===undefined?'':'; result count: '+count); new MadaLogger({applicationId:'SEARCH',provider})[level]('GlobalSearch',message,{stage,correlationId,details}).catch(()=>undefined); } catch { /* Diagnostics must not mask search failures. */ } };
  try {
    const lengths=plan.repositories.filter(r=>r.contentPreview?.enabled && (r.resultType==='Document' || r.resultType==='Communication')).map(r=>r.contentPreview!.maxLength); const summaryLength=!options.countOnly && !options.refiners && lengths.length ? Math.max(...lengths) : undefined;
    const response=await service.search({summaryLength,desiredSnippetLength:summaryLength,maxSnippetLength:summaryLength,repositoryIds:plan.repositories.map(r=>r.listId),selectProperties:plan.select,filter:plan.advancedKeyword ? undefined : plan.filter,advancedKeyword:plan.advancedKeyword,rowLimit:options.countOnly ? 1 : config.pageSize,startRow:options.countOnly ? 0 : c.page*config.pageSize,refiners:refiner ? [refiner] : undefined,trimDuplicates:config.trim,sort:c.sort==='relevance'?[]:[{property:'LastModifiedTime',direction:c.sort==='newest'?'descending':'ascending'}]});
    searchCorrelationId=response.correlationId;
    if(response.rowCount!==response.results.length || response.results.length>(options.countOnly ? 1 : config.pageSize) || (response.results.length>0 && response.totalRows<response.startRow+response.results.length)) throw new Error('Inconsistent search result totals.');
    const seen=new Set<string>(); let unavailableLinks=0; const base=new URL(web); const sitePath=base.pathname.replace(/\/$/,'')+'/';
    const items=response.results.map(row=>{const p=row.properties; const list=String(p.ListId || '').replace(/[{}]/g,'').toLowerCase(); const repo=plan.repositories.find(r=>r.listId===list); const id=String(p.ListItemID || ''); if(!repo || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)) || typeof p.DocId!=='string' || !/^\d+$/.test(p.DocId)) throw new Error('Invalid search result identity.'); if(repo.repositoryType==='DocumentLibrary' && String(p.IsDocument).toLowerCase()!=='true') throw new Error('Invalid document search result.'); if(repo.repositoryType==='List' && String(p.ContentClass).toLowerCase()!=='sts_listitem_genericlist') throw new Error('Invalid list search result.'); const key=list+':'+id; if(seen.has(key)) throw new Error('Duplicate search result.'); seen.add(key); let url: string | undefined; try { const target=repo.resultType==='Letter' && config.letterUrl ? new URL(config.letterUrl) : repo.navigation.mode==='ApplicationRecord' ? (repo.applicationUrl ? new URL(repo.applicationUrl) : undefined) : repo.resultType!=='Letter' ? new URL(String(p.Path)) : undefined; if(target && target.protocol==='https:' && target.origin===base.origin && target.pathname.startsWith(sitePath) && !target.username && !target.password && (repo.navigation.mode==='ApplicationRecord' || (!!repo.documentRoot && target.pathname.startsWith(new URL(repo.documentRoot).pathname.replace(/\/$/,'')+'/')))) { if(repo.navigation.mode==='ApplicationRecord') { target.searchParams.set(repo.navigation.queryParameter!,id); target.hash=''; } url=target.href; } } catch { /* An invalid link is omitted. */ } if(!url) unavailableLinks++; const eligible=!options.countOnly && !options.refiners && (repo.resultType==='Document' && !!repo.contentPreview?.enabled || repo.resultType==='Communication' && (repo.contentPreview?.enabled || repo.contentPreview===undefined && plan.repositories.every(x=>x.repositoryType==='DocumentLibrary'))); const safeProperties={...p}; if(!eligible) delete safeProperties.HitHighlightedSummary; return {key,repository:repo,properties:safeProperties,summary:eligible ? row.highlightedSummary : undefined,url}; });
    if(unavailableLinks) log('Search result navigation unavailable','navigation',response.correlationId,unavailableLinks,'warn');
    if(response.isPartial===true) log('Search returned partial results','partial',response.correlationId,response.results.length,'warn');
    else log('Search request completed','search',response.correlationId,response.results.length,'info');
    return {response:{...response,results:items.map(item=>({properties:item.properties,highlightedSummary:item.summary}))},items,refinerName:refiner || undefined};
  } catch(error) {if(!(error instanceof MadaKeywordValidationError))reportFailure(c.custom?'CUSTOM_FILTER_SEARCH_FAILED':'SEARCH_REQUEST_FAILED',error instanceof MadaSearchError?error.correlationId:searchCorrelationId);throw error;}
}
