import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { MadaSearchError } from 'mada-common';
import type { IMadaSearchResponse } from 'mada-common';
import { Criteria, Investor, SearchConfig, loadConfiguration, listInvestors, getInvestor, isInvestorAmbiguous, libraryUrl, searchCommunications } from '../CommunicationService';
import type { ICommunicationSearchProps } from './ICommunicationSearchProps';
import { readSearchState, writeSearchState } from '../SearchState';
import HomeNavigation from '../../shared/HomeNavigation';

const initial: Criteria = { text:'', mode:'terms', subject:'', subjectMode:'terms', sender:'', recipient:'', direction:'', type:'', from:'', to:'', sort:'newest', page:0 };
/** Render a scoped search interface; all result values remain React text nodes. */
export default function CommunicationSearch(props: ICommunicationSearchProps): React.ReactElement {
  const [config,setConfig] = useState<SearchConfig>(); const [investors,setInvestors] = useState<Investor[]>([]);
  const [investorBusy,setInvestorBusy] = useState(false); const [sourceUrl,setSourceUrl] = useState<string>(); const [criteria,setCriteria] = useState<Criteria>(initial);
  const [result,setResult] = useState<IMadaSearchResponse>(); const [busy,setBusy] = useState(false);
  const [error,setError] = useState(''); const [investorError,setInvestorError] = useState(''); const [ready,setReady] = useState(false);
  const [advancedOpen,setAdvancedOpen] = useState(false);
  const generation = useRef(0); const lookupGeneration = useRef(0); const restoration = useRef(0);
  useEffect(() => {
    let active = true;
    const restore = async (): Promise<void> => {
      const current = ++generation.current; const restoreId = ++restoration.current;
      setSourceUrl(undefined); setReady(false); setConfig(undefined); setError(''); setResult(undefined);
      try {
        const c = await loadConfiguration(props.client,props.webUrl);
        if (!c.enabled) { if (active && current === generation.current) { setConfig(c); setReady(true); } return; }
        const params = new URLSearchParams(window.location.search);
        const rawId = params.get('investorId');
        if (params.has('investorId') && (!rawId || !/^[1-9]\d*$/.test(rawId) || !Number.isSafeInteger(Number(rawId)))) throw new Error('Invalid investor ID in shared search.');
        const investor = rawId ? await getInvestor(props.client,props.webUrl,Number(rawId)) : undefined;
        if (rawId && !investor) throw new Error('The investor in this shared search is unavailable.');
        if (investor && await isInvestorAmbiguous(props.client,props.webUrl,investor)) throw new Error('This investor name is ambiguous.');
        const hasState = ['q','mode','investorId','from','to','direction','type','sort'].some(k => params.has(k));
        const next: Criteria = {...initial, sort:c.defaultSort, ...(hasState ? readSearchState(window.location.search) : {}), investor};
        if (!active || current !== generation.current) return;
        setConfig(c); setInvestors(investor ? [investor] : []); setCriteria(next); setReady(true);
        const lookupId = ++lookupGeneration.current; setInvestorBusy(true); setInvestorError('');
        listInvestors(props.client,props.webUrl).then(items => { if (active && lookupId === lookupGeneration.current) { setInvestors(items); setInvestorBusy(false); } }).catch(() => { if (active && lookupId === lookupGeneration.current) { setInvestorError('Unable to load investors. Reload the page to try again.'); setInvestorBusy(false); } });
        libraryUrl(props.client,props.webUrl,c.library).then(url => { if (active && restoreId === restoration.current) setSourceUrl(url); }).catch(() => { if (active && restoreId === restoration.current) setSourceUrl(undefined); });
        if (hasState && c.enabled) {
          setBusy(true);
          const response = await searchCommunications(props.client,props.webUrl,c,next);
          if (active && current === generation.current) setResult(response);
        }
      } catch (err) {
        if (active && current === generation.current) { setReady(true); setError(err instanceof Error ? err.message : 'Search initialization failed.'); }
      } finally { if (active && current === generation.current) setBusy(false); }
    };
    restore().catch(() => undefined);
    const onPop = (): void => { restore().catch(() => undefined); };
    window.addEventListener('popstate',onPop);
    return () => { active=false; generation.current++; lookupGeneration.current++; restoration.current++; window.removeEventListener('popstate',onPop); };
  },[props.client,props.webUrl]);
  const update = (patch: Partial<Criteria>): void => { generation.current++; setBusy(false); setResult(undefined); setError(''); setCriteria(x => ({...x,...patch,page:0,refinement:undefined})); };
  const execute = async (next: Criteria): Promise<void> => {
    if (!config) return;
    if (next.from && next.to && next.from > next.to) { setError('The start date must not be after the end date.'); return; }
    const current = ++generation.current; setBusy(true); setError(''); setCriteria(next);
    try { if (next.investor && await isInvestorAmbiguous(props.client,props.webUrl,next.investor)) throw new Error('ambiguous investor');
      if (current !== generation.current) return;
      const query = writeSearchState(window.location.search,next);
      window.history.pushState(null,'',window.location.pathname + (query ? '?' + query : '') + window.location.hash);
      const response = await searchCommunications(props.client,props.webUrl,config,next); if (current === generation.current) setResult(response); }
    catch (err) { if (current === generation.current) { setResult(undefined); const message = err instanceof Error && err.message === 'ambiguous investor' ? 'This investor name is ambiguous or no longer available.' : err instanceof MadaSearchError && err.code === 'invalid' ? 'The search contains unsupported characters or an unsupported filter.' : err instanceof MadaSearchError && (err.status === 401 || err.status === 403) ? 'You do not have access to search this repository.' : 'Search failed. Please try again.'; setError(message); } }
    finally { if (current === generation.current) setBusy(false); }
  };
  const text = (value: unknown): string => value === null || value === undefined ? '' : String(value);
  const safeUrl = (value: unknown): string | undefined => { try { const u = new URL(text(value)); return u.protocol === 'https:' && u.origin === new URL(props.webUrl).origin && !u.username && !u.password ? u.href : undefined; } catch { return undefined; } };
  const date = (v: unknown): string => { const d = new Date(text(v)); return Number.isFinite(d.getTime()) ? new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(d) : ''; };
  const selectInvestor = (id: string): void => update({investor:investors.find(x => String(x.id) === id) || (criteria.investor && String(criteria.investor.id) === id ? criteria.investor : undefined)});
  const applyPatch = (patch: Partial<Criteria>): void => {
    const next = {...criteria,...patch,page:0};
    if (result) { execute(next).catch(() => undefined); } else { update(patch); }
  };
  const clearAdvanced = (): void => applyPatch({subject:'',subjectMode:'terms',sender:'',recipient:''});
  const clearFilters = (): void => applyPatch({investor:undefined,direction:'',type:'',from:'',to:'',subject:'',subjectMode:'terms',sender:'',recipient:'',refinement:undefined});
  const refiners = (property: string, label: string): React.ReactNode => {
    const group = result && result.refiners.find(x => x.name.toLowerCase() === property.toLowerCase());
    if (!group || !group.entries.length) return null;
    return <div className="search-refiners" aria-label={label + ' refinements'}>
      {((property === config!.props.InvestorLookup && criteria.investor) || (property === config!.props.Direction && criteria.direction) || (property === config!.props.CommunicationType && criteria.type)) && <p className="mada-help">Clear the selected filter before using these refinements.</p>}
      {group.entries.map(entry => <button className="search-refiner" type="button" key={entry.token}
        aria-pressed={!!criteria.refinement && criteria.refinement.property === property && criteria.refinement.token === entry.token}
        disabled={(property === config!.props.InvestorLookup && !!criteria.investor) || (property === config!.props.Direction && !!criteria.direction) || (property === config!.props.CommunicationType && !!criteria.type)}
        title={((property === config!.props.InvestorLookup && !!criteria.investor) || (property === config!.props.Direction && !!criteria.direction) || (property === config!.props.CommunicationType && !!criteria.type)) ? 'Clear the corresponding filter before using this refinement.' : undefined}
        onClick={() => { const selected = criteria.refinement && criteria.refinement.property === property && criteria.refinement.token === entry.token;
          execute({...criteria,page:0,refinement:selected ? undefined : {property,token:entry.token}}).catch(() => undefined);
        }}><span>{entry.name}</span><span>{entry.count}</span></button>)}
    </div>;
  };
  const selectedRefiner = criteria.refinement && result && result.refiners.reduce<string | undefined>((found,group) => {
    if (found || !criteria.refinement || group.name !== criteria.refinement.property) return found;
    const entry = group.entries.find(x => x.token === criteria.refinement!.token);
    return entry ? entry.name : undefined;
  },undefined);
  const hasFilters = !!(criteria.investor || criteria.direction || criteria.type || criteria.from || criteria.to || criteria.refinement || criteria.subject || criteria.sender || criteria.recipient);
  return <section className="mada-app mada-search" aria-label="Investor Communications Search">
    <header className="mada-app-header"><div className="mada-app-header-inner">
      <div><h2 className="mada-app-title">Investor Communications</h2><p className="mada-app-subtitle">Search indexed investor correspondence and original communications.</p></div>
      <div className="mada-wordmark" aria-label="MADA Media"><span className="mada-wordmark-name" aria-hidden="true">{'\u0645\u0640\u0640\u0640\u062f\u0649'}<br />MADA.</span><span className="mada-wordmark-caption" aria-hidden="true">MEDIA</span></div>
    </div></header>
    <div className="mada-shell">
      <HomeNavigation client={props.client} webUrl={props.webUrl} />
      {props.themeUnavailable && <p className="mada-alert mada-alert-warning" role="status">The shared theme could not be loaded. Search remains available.</p>}
      {!ready && <p className="mada-empty" role="status">Loading search configuration...</p>}
      {ready && config && !config.enabled && <p className="mada-alert">Communication Search is currently disabled.</p>}
      {error && <div className="mada-alert mada-alert-danger search-alert" role="alert"><span>{error}</span> {config ? <button className="mada-btn mada-btn-secondary mada-btn-compact" type="button" onClick={() => { execute(criteria).catch(() => undefined); }}>Try again</button> : <button className="mada-btn mada-btn-secondary mada-btn-compact" type="button" onClick={() => window.location.reload()}>Reload</button>}</div>}
      {ready && config && config.enabled && <>
        <div className="search-intro"><div><h3>Search communications</h3><p>Find correspondence by keyword or use the filters below.</p></div>
          {sourceUrl ? <a className="mada-btn mada-btn-secondary mada-btn-compact" href={sourceUrl} target="_blank" rel="noopener noreferrer" data-interception="off">Open communications library <span aria-hidden="true">&#8599;</span></a> : <span className="mada-help">Library link unavailable</span>}
        </div>
        <form onSubmit={event => { event.preventDefault(); execute({...criteria,page:0,refinement:undefined}).catch(() => undefined); }}>
          <div className="search-bar"><label className="mada-sr-only" htmlFor="search-keywords">Search communications</label>
            <span className="search-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg></span><input className="mada-input search-input" id="search-keywords" placeholder="Search communications" value={criteria.text} onChange={e => update({text:e.target.value})} />
            {criteria.text && <button className="search-clear" type="button" aria-label="Clear search keywords" onClick={() => update({text:''})}>&#215;</button>}
            <button className="mada-btn mada-btn-primary search-submit" type="submit" disabled={busy}>Search</button>
          </div>
          <div className="search-options"><fieldset className="search-mode"><legend className="mada-sr-only">Search mode</legend>
            <label><input type="radio" name="search-mode" value="terms" checked={criteria.mode === 'terms'} onChange={() => update({mode:'terms'})} /> All terms</label>
            <label><input type="radio" name="search-mode" value="phrase" checked={criteria.mode === 'phrase'} onChange={() => update({mode:'phrase'})} /> Exact phrase</label>
          </fieldset><span className="mada-help">Search terms may be saved in browser history and shared links.</span></div>
          <div className="search-layout">
            <aside className="search-sidebar" aria-label="Search filters"><details className="search-filter-panel" open><summary className="search-sidebar-heading">Filters</summary>
              <div className="search-filter-body">
                <section className="search-filter-section"><h4>Investor</h4>
                  {investorError && <p className="mada-error-text" role="alert">{investorError}</p>}
                  {investorBusy && <p className="mada-help" role="status">Loading investors...</p>}
                  <label className="mada-sr-only" htmlFor="investor-select">Investor</label><select className="mada-select" id="investor-select" disabled={investorBusy || !!investorError} value={criteria.investor ? String(criteria.investor.id) : ''} onChange={e => selectInvestor(e.target.value)}>
                    <option value="">All investors</option>{criteria.investor && !investors.some(x => x.id === criteria.investor!.id) && <option value={criteria.investor.id}>{criteria.investor.name} ({criteria.investor.status})</option>}{investors.map(x => <option key={x.id} value={x.id}>{x.name} ({x.status})</option>)}
                  </select>{refiners(config.props.InvestorLookup,'Investor')}
                </section>
                <section className="search-filter-section"><h4>Email date</h4>
                  <label className="mada-label" htmlFor="from">From</label><input className="mada-input" id="from" type="date" value={criteria.from} onChange={e => update({from:e.target.value})} />
                  <label className="mada-label" htmlFor="to">To</label><input className="mada-input" id="to" type="date" value={criteria.to} onChange={e => update({to:e.target.value})} />
                </section>
                <section className="search-filter-section"><h4>Direction</h4><label className="mada-sr-only" htmlFor="direction">Communication direction</label>
                  <select className="mada-select" id="direction" value={criteria.direction} onChange={e => update({direction:e.target.value})}><option value="">All directions</option>{['Incoming','Outgoing','Internal'].map(x => <option key={x}>{x}</option>)}</select>{refiners(config.props.Direction,'Direction')}
                </section>
                <section className="search-filter-section"><h4>Communication type</h4><label className="mada-sr-only" htmlFor="type">Communication type</label>
                  <select className="mada-select" id="type" value={criteria.type} onChange={e => update({type:e.target.value})}><option value="">All types</option>{['Email','Meeting Minutes','Correspondence','Other'].map(x => <option key={x}>{x}</option>)}</select>{refiners(config.props.CommunicationType,'Communication type')}
                </section>
                <section className="search-filter-section"><h4>File format</h4>{refiners('FileExtension','File format') || <p className="mada-help">Formats appear after a search.</p>}</section>
                <details className="search-filter-section" open={advancedOpen} onToggle={e => setAdvancedOpen(e.currentTarget.open)}><summary>Advanced search</summary>
                  <label className="mada-label" htmlFor="subject">Email subject</label><input className="mada-input" id="subject" value={criteria.subject} onChange={e => update({subject:e.target.value})} />
                  <fieldset className="search-mode"><legend className="mada-sr-only">Subject matching</legend>
                    <label><input type="radio" name="subject-mode" checked={criteria.subjectMode === 'terms'} onChange={() => update({subjectMode:'terms'})} /> All terms</label>
                    <label><input type="radio" name="subject-mode" checked={criteria.subjectMode === 'phrase'} onChange={() => update({subjectMode:'phrase'})} /> Exact phrase</label>
                  </fieldset>
                  <label className="mada-label" htmlFor="sender">Sender</label><input className="mada-input" id="sender" placeholder="Name or email address" value={criteria.sender} onChange={e => update({sender:e.target.value})} />
                  <label className="mada-label" htmlFor="recipient">Recipient</label><input className="mada-input" id="recipient" placeholder="Name or email address" value={criteria.recipient} onChange={e => update({recipient:e.target.value})} />
                  <p className="mada-help">Names and addresses match indexed terms; exact address matches are not guaranteed.</p>
                  <button className="mada-btn mada-btn-secondary mada-btn-compact" type="button" onClick={clearAdvanced}>Clear advanced filters</button>
                </details>
                <div className="search-filter-actions"><button className="mada-btn mada-btn-primary" type="submit" disabled={busy}>Apply filters</button><button className="mada-btn mada-btn-secondary" type="button" onClick={clearFilters}>Clear all filters</button></div>
              </div>
            </details></aside>
            <div className="search-main">
              {hasFilters && <div className="search-active" aria-label="Active filters">
                <span className="mada-label">Active filters</span>
                {criteria.subject && <button type="button" className="search-chip" aria-label="Remove subject filter" onClick={() => applyPatch({subject:'',subjectMode:'terms'})}>Subject: {criteria.subject} <span aria-hidden="true">&#215;</span></button>}
                {criteria.sender && <button type="button" className="search-chip" aria-label="Remove sender filter" onClick={() => applyPatch({sender:''})}>Sender: {criteria.sender} <span aria-hidden="true">&#215;</span></button>}
                {criteria.recipient && <button type="button" className="search-chip" aria-label="Remove recipient filter" onClick={() => applyPatch({recipient:''})}>Recipient: {criteria.recipient} <span aria-hidden="true">&#215;</span></button>}
                {criteria.investor && <button type="button" className="search-chip" aria-label="Remove investor filter" onClick={() => applyPatch({investor:undefined})}>Investor: {criteria.investor.name} <span aria-hidden="true">&#215;</span></button>}
                {criteria.direction && <button type="button" className="search-chip" aria-label="Remove direction filter" onClick={() => applyPatch({direction:''})}>Direction: {criteria.direction} <span aria-hidden="true">&#215;</span></button>}
                {criteria.type && <button type="button" className="search-chip" aria-label="Remove communication type filter" onClick={() => applyPatch({type:''})}>Type: {criteria.type} <span aria-hidden="true">&#215;</span></button>}
                {(criteria.from || criteria.to) && <button type="button" className="search-chip" aria-label="Remove date filter" onClick={() => applyPatch({from:'',to:''})}>Date: {criteria.from || 'Any'} - {criteria.to || 'Any'} <span aria-hidden="true">&#215;</span></button>}
                {criteria.refinement && <button type="button" className="search-chip" aria-label="Remove refinement" onClick={() => applyPatch({refinement:undefined})}>Refinement: {selectedRefiner || 'Selected'} <span aria-hidden="true">&#215;</span></button>}
                <button type="button" className="mada-btn mada-btn-secondary mada-btn-compact" onClick={clearFilters}>Clear all</button>
              </div>}
              <div className="search-toolbar"><div>{result && !busy ? <><strong>{result.totalRows}</strong> matching communications{result.isPartial && ' (partial results)'}<div className="mada-help">{result.results.length ? criteria.page*config.pageSize+1 : 0} - {criteria.page*config.pageSize+result.results.length} shown</div></> : <span className="mada-help">Results appear here after a search.</span>}</div>
                <div className="search-sort"><label className="mada-label" htmlFor="sort">Sort by</label><select className="mada-select" id="sort" value={criteria.sort} onChange={e => applyPatch({sort:e.target.value as Criteria['sort']})}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="relevance">Relevance</option></select></div>
              </div>
              {busy && <p className="mada-empty" role="status">Searching communications...</p>}
              {result && !busy && result.isPartial === true && <p className="mada-alert mada-alert-warning" role="status">These results are incomplete. Some matching communications may be missing.</p>}
              {result && !busy && result.isPartial === undefined && <p className="mada-help" role="status">Result completeness could not be confirmed.</p>}
              {result && !busy && <section aria-label="Search results">
                {!result.results.length && <div className="mada-card mada-empty"><strong>{result.isPartial === false ? 'No matching results.' : 'No results returned.'}</strong><p>Try another search or adjust your filters.</p></div>}
                {result.results.map((row,index) => { const p=row.properties; const url=safeUrl(p.Path); const subject=text(p[config.props.EmailSubject]) || text(p.Title) || 'Communication'; const kind=text(p[config.props.CommunicationType]); const direction=text(p[config.props.Direction]); return <article className="mada-card search-result" key={index}>
                  <div className="search-result-top"><span className="search-file"><span className="search-file-icon" aria-hidden="true">&#9993;</span>{text(p.FileExtension).toUpperCase() || 'FILE'}{kind && ' / ' + kind}</span><time>{date(p[config.props.EmailDate])}</time></div>
                  <h3 className="search-result-title">{url ? <a href={url} target="_blank" rel="noopener noreferrer" data-interception="off">{subject}</a> : subject}</h3>
                  {text(p[config.props.InvestorLookup]) && <p className="search-investor">{text(p[config.props.InvestorLookup])}</p>}
                  {(direction || kind) && <div className="search-badges">{direction && <span className="mada-badge mada-badge-info">{direction}</span>}{kind && <span className="mada-badge mada-badge-neutral">{kind}</span>}</div>}
                  {text(p[config.props.FromAddress]) && <p className="search-metadata"><strong>From:</strong> {text(p[config.props.FromAddress])}</p>}
                  {text(p[config.props.ToAddress]) && <p className="search-metadata"><strong>To:</strong> {text(p[config.props.ToAddress])}</p>}
                  {row.highlightedSummary && <p className="search-excerpt">{row.highlightedSummary.map((part,i) => part.highlighted ? <mark key={i}>{part.text}</mark> : <React.Fragment key={i}>{part.text}</React.Fragment>)}</p>}
                  {url && <a className="search-open" href={url} target="_blank" rel="noopener noreferrer" data-interception="off">Open communication <span aria-hidden="true">&#8599;</span></a>}
                </article>; })}
                <nav className="search-pagination" aria-label="Search results pages"><span className="mada-help">Page {criteria.page + 1}</span>
                  <button className="mada-btn mada-btn-secondary mada-btn-compact" type="button" disabled={criteria.page===0} onClick={() => { execute({...criteria,page:criteria.page-1}).catch(() => undefined); }}>Previous</button>
                  <button className="mada-btn mada-btn-secondary mada-btn-compact" type="button" disabled={(criteria.page+1)*config.pageSize>=result.totalRows || !result.results.length} onClick={() => { execute({...criteria,page:criteria.page+1}).catch(() => undefined); }}>Next</button>
                </nav>
              </section>}
              {!result && !busy && !error && <div className="mada-card mada-empty"><strong>Find investor communications</strong><p>Enter a keyword or choose filters, then select Search.</p></div>}
              <p className="mada-help">New and updated items can take time to appear in search.</p>
            </div>
          </div>
        </form>
      </>}
    </div>
  </section>;
}
