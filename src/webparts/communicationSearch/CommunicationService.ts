import { SPHttpClient } from '@microsoft/sp-http';
import { MadaConfigService, createMadaSharePointTransport, createMadaSearchTransport, MadaSearchService, MadaSearchError, MadaLogger, createMadaSharePointLogProvider } from 'mada-common';
import type { IMadaSearchPropertyDefinition, IMadaSearchResponse, MadaSearchFilter } from 'mada-common';

export interface Investor { id: number; name: string; status: string }
export interface Criteria { text: string; mode: 'terms' | 'phrase'; subject: string; subjectMode: 'terms' | 'phrase'; sender: string; recipient: string; investor?: Investor; direction: string; type: string; from: string; to: string; sort: 'newest' | 'oldest' | 'relevance'; page: number; refinement?: { property: string; token: string } }
export interface SearchConfig { enabled: boolean; logging: boolean; pageSize: number; trim: boolean; library: string; defaultSort: Criteria['sort']; props: Record<string, string> }
const keys = ['Search.Enabled','Search.LogEnabled','Search.PageSize','Search.TrimDuplicates','Search.Communication.Enabled','Search.Communication.LibraryId','Search.Communication.DefaultSort', ...['InvestorLookup','EmailSubject','FromAddress','ToAddress','Direction','CommunicationType','EmailDate'].map(x => 'Search.ManagedProperties.' + x)];
/** Validate and convert a UAE calendar date to a UTC boundary. */
export function dateBoundary(value: string, next: boolean): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Enter a valid date.');
  const d = new Date(value + 'T00:00:00.000Z');
  if (!Number.isFinite(d.getTime()) || d.toISOString().slice(0,10) !== value) throw new Error('Enter a valid date.');
  return new Date(d.getTime() - 4 * 3600000 + (next ? 86400000 : 0)).toISOString();
}
/** Read and validate the configured search settings once per initialization. */
export async function loadConfiguration(client: SPHttpClient, web: string): Promise<SearchConfig> {
  const transport = createMadaSharePointTransport({ get: url => client.get(url, SPHttpClient.configurations.v1, { headers: { Accept: 'application/json;odata=nometadata' } }) });
  const snapshot = await new MadaConfigService({ transport, webUrl: web, listTitle: 'Application_Config' }).load('SEARCH', keys);
  const bool = (k: string): boolean => { const v = snapshot.getString(k).trim().toLowerCase(); if (v !== 'true' && v !== 'false') throw new Error('Invalid configuration: ' + k); return v === 'true'; };
  const pageSize = Number(snapshot.getString('Search.PageSize'));
  const library = snapshot.getString('Search.Communication.LibraryId').trim();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(library)) throw new Error('Invalid communication library configuration.');
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 500) throw new Error('Invalid search page size.');
  const configuredSort = snapshot.getString('Search.Communication.DefaultSort').trim().toLowerCase();
  if (configuredSort !== 'newest' && configuredSort !== 'oldest' && configuredSort !== 'relevance') throw new Error('Unsupported default sort configuration.');
  const props: Record<string,string> = {};
  for (const name of ['InvestorLookup','EmailSubject','FromAddress','ToAddress','Direction','CommunicationType','EmailDate']) {
    const value = snapshot.getString('Search.ManagedProperties.' + name).trim();
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(value)) throw new Error('Invalid managed property configuration: ' + name);
    props[name] = value;
  }
  if (new Set(Object.keys(props).map(x => props[x].toLowerCase())).size !== 7) throw new Error('Managed property aliases must be distinct.');
  const overallEnabled = bool('Search.Enabled');
  const componentEnabled = bool('Search.Communication.Enabled');
  return { enabled: overallEnabled && componentEnabled, logging: bool('Search.LogEnabled'), pageSize, trim: bool('Search.TrimDuplicates'), library, defaultSort: configuredSort, props };
}
/** Read one bounded Investor page using current-user permissions. */
async function investorQuery(client: SPHttpClient, web: string, filter: string, limit: number): Promise<Investor[]> {
  const endpoint = web.replace(/\/$/,'') + "/_api/web/lists/getbytitle('Investor')/items";
  const params = new URLSearchParams({ '$select':'Id,Title,Status', '$filter':filter, '$top':String(limit), '$orderby':'Title asc' });
  const response = await client.get(endpoint + '?' + params.toString(), SPHttpClient.configurations.v1, { headers:{Accept:'application/json;odata=nometadata'} });
  if (!response.ok) throw new Error('Investor list is unavailable.');
  const data = await response.json() as {value?: Array<{Id:number;Title:string;Status:string}>};
  if (!Array.isArray(data.value)) throw new Error('Invalid investor response.');
  return data.value.filter(x => Number.isSafeInteger(x.Id) && x.Id > 0 && typeof x.Title === 'string' && (x.Status === 'New' || x.Status === 'Registered')).map(x => ({id:x.Id,name:x.Title,status:x.Status}));
}
const statuses = "(Status eq 'New' or Status eq 'Registered')";
/** Load all eligible investors through bounded SharePoint pages, rejecting unsafe continuation URLs. */
export async function listInvestors(client: SPHttpClient, web: string): Promise<Investor[]> {
  const endpoint = web.replace(/\/$/,'') + "/_api/web/lists/getbytitle('Investor')/items";
  const params = new URLSearchParams({'$select':'Id,Title,Status','$filter':statuses,'$top':'500','$orderby':'Id asc'});
  let next: string | undefined = endpoint + '?' + params.toString();
  const expected = new URL(endpoint); const items: Investor[] = []; const seen = new Set<string>();
  while (next) {
    const url = new URL(next,endpoint);
    if (url.origin !== expected.origin || url.pathname.toLowerCase() !== expected.pathname.toLowerCase() || seen.has(url.href) || seen.size >= 100) throw new Error('Invalid investor list continuation.');
    seen.add(url.href);
    const response = await client.get(url.href,SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}});
    if (!response.ok) throw new Error('Investor list is unavailable.');
    const data = await response.json() as {value?: Array<{Id:number;Title:string;Status:string}>; 'odata.nextLink'?: string};
    if (!Array.isArray(data.value)) throw new Error('Invalid investor response.');
    items.push(...data.value.filter(x => Number.isSafeInteger(x.Id) && x.Id > 0 && typeof x.Title === 'string' && (x.Status === 'New' || x.Status === 'Registered')).map(x => ({id:x.Id,name:x.Title,status:x.Status})));
    next = data['odata.nextLink'];
    if (next !== undefined && (typeof next !== 'string' || !next)) throw new Error('Invalid investor list continuation.');
  }
  return items.sort((a,b) => a.name.localeCompare(b.name) || a.id-b.id);
}
/** Find at most 50 matching investors and indicate that more may be available. */
export async function findInvestors(client: SPHttpClient, web: string, term: string): Promise<{items: Investor[]; more: boolean}> {
  const value = term.trim();
  if (!value || value.length > 100 || Array.from(value).some(x => x.charCodeAt(0) < 32)) throw new Error('Enter an investor name.');
  const escaped = value.replace(/'/g,"''");
  const items = await investorQuery(client,web,statuses + " and startswith(Title,'" + escaped + "')",51);
  return {items:items.slice(0,50),more:items.length > 50};
}
/** Resolve a shared-link ID without broadening the search when it is unavailable. */
export async function getInvestor(client: SPHttpClient, web: string, id: number): Promise<Investor | undefined> {
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Invalid investor ID.');
  const items = await investorQuery(client,web,statuses + ' and Id eq ' + id,1);
  return items[0];
}
/** Ensure display-name equality does not silently select an ambiguous master identity. */
export async function isInvestorAmbiguous(client: SPHttpClient, web: string, investor: Investor): Promise<boolean> {
  const items = await investorQuery(client,web,statuses + " and Title eq '" + investor.name.replace(/'/g,"''") + "'",2);
  return items.length !== 1 || items[0].id !== investor.id;
}
/** Resolve and validate the current-web library root from its configured GUID. */
export async function libraryUrl(client: SPHttpClient, web: string, library: string): Promise<string> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(library)) throw new Error('Invalid library ID.');
  const response = await client.get(web.replace(/\/$/,'') + "/_api/web/lists(guid'" + library + "')?$select=RootFolder/ServerRelativeUrl&$expand=RootFolder",SPHttpClient.configurations.v1,{headers:{Accept:'application/json;odata=nometadata'}});
  if (!response.ok) throw new Error('Library navigation is unavailable.');
  const body = await response.json() as {RootFolder?:{ServerRelativeUrl?:unknown}};
  const path = body.RootFolder && body.RootFolder.ServerRelativeUrl;
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//') || path.indexOf('\\') >= 0 || /[?#]/.test(path)) throw new Error('Invalid library URL.');
  const base = new URL(web); const target = new URL(path,base.origin);
  const scope = base.pathname.replace(/\/$/,'') + '/';
  if (target.protocol !== 'https:' || target.origin !== base.origin || !target.pathname.startsWith(scope) || target.username || target.password) throw new Error('Invalid library URL.');
  return target.href;
}
/** Execute a scoped document search using the shared request builder and normalizer. */
export async function searchCommunications(client: SPHttpClient, web: string, config: SearchConfig, criteria: Criteria): Promise<IMadaSearchResponse> {
  if (!config.enabled) throw new Error('Communication Search is disabled.');
  const p = config.props;
  const definitions: Record<string,IMadaSearchPropertyDefinition> = {};
  for (const name of Object.keys(p)) definitions[p[name]] = { type: name === 'EmailDate' ? 'date' : 'string', capabilities: name === 'EmailDate' ? ['select','filter','sort'] : name === 'EmailSubject' || name === 'FromAddress' || name === 'ToAddress' ? ['select','filter','refine','propertyText'] : ['select','filter','refine'] };
  for (const name of ['Title','Path','FileExtension','HitHighlightedSummary']) definitions[name] = { type: 'string', capabilities: name === 'FileExtension' ? ['select','filter','refine'] : ['select'] };
  const transport = createMadaSearchTransport({ post: (url, body) => client.post(url, SPHttpClient.configurations.v1, { headers: { Accept: 'application/json;odata=verbose', 'Content-Type': 'application/json;odata=verbose', 'OData-Version': '3.0' }, body }) });
  const service = new MadaSearchService({ webUrl: web, transport, repositoryIds: [config.library], properties: definitions });
  const filters: MadaSearchFilter[] = [];
  if (criteria.subject && criteria.subject.trim()) filters.push({kind:'propertyText',property:p.EmailSubject,mode:criteria.subjectMode,value:criteria.subject});
  if (criteria.sender && criteria.sender.trim()) filters.push({kind:'propertyText',property:p.FromAddress,mode:'terms',value:criteria.sender});
  if (criteria.recipient && criteria.recipient.trim()) filters.push({kind:'propertyText',property:p.ToAddress,mode:'terms',value:criteria.recipient});
  if (criteria.investor) filters.push({ kind:'equals', property:p.InvestorLookup, value:criteria.investor.name });
  if (criteria.direction) filters.push({ kind:'equals', property:p.Direction, value:criteria.direction });
  if (criteria.type) filters.push({ kind:'equals', property:p.CommunicationType, value:criteria.type });
  if (criteria.from || criteria.to) filters.push({ kind:'dateRange', property:p.EmailDate, from:criteria.from ? dateBoundary(criteria.from,false) : undefined, toExclusive:criteria.to ? dateBoundary(criteria.to,true) : undefined });
  const request = { repositoryIds:[config.library], documentsOnly:true, selectProperties:[...Object.keys(p).map(k => p[k]),'Title','Path','FileExtension','HitHighlightedSummary'], text: { mode:criteria.mode, value:criteria.text }, filter:filters.length ? { kind:'and' as const, filters } : undefined, rowLimit:config.pageSize, startRow:criteria.page * config.pageSize, trimDuplicates:config.trim, sort:criteria.sort === 'relevance' ? [] : [{ property:p.EmailDate, direction:criteria.sort === 'oldest' ? 'ascending' as const : 'descending' as const }], refiners:[p.InvestorLookup,p.Direction,p.CommunicationType,'FileExtension'], refinementFilters:criteria.refinement ? [criteria.refinement] : [] };
  const start = Date.now();
  try { return await service.search(request); } catch (error) {
    if (config.logging) {
      try {
        const provider = createMadaSharePointLogProvider({ siteUrl:web, listTitle:'Application_Logs', post:async (url, body) => { const response = await client.post(url,SPHttpClient.configurations.v1,{ headers:{ Accept:'application/json;odata=nometadata','Content-Type':'application/json;odata=nometadata' },body:JSON.stringify(body) }); return {ok:response.ok,status:response.status}; } });
        const logger = new MadaLogger({ applicationId:'SEARCH', provider });
        const status = error instanceof MadaSearchError ? error.status : undefined;
        const correlationId = error instanceof MadaSearchError ? error.correlationId : undefined;
        logger.error('CommunicationSearch','Search request failed',{ stage:'search', correlationId, details:'Duration ms: ' + (Date.now()-start) + (status ? '; HTTP status: ' + status : '') }).catch(() => undefined);
      } catch { /* Diagnostics are best effort and must not mask the search error. */ }
    }
    throw error;
  }
}
