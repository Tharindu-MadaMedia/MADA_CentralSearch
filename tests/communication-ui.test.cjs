const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:'https://example.test/sites/test'});
global.MessageChannel=undefined; dom.window.requestAnimationFrame=cb=>setTimeout(cb,0); dom.window.cancelAnimationFrame=id=>clearTimeout(id);
global.window=dom.window; global.document=dom.window.document; global.navigator=dom.window.navigator; global.HTMLElement=dom.window.HTMLElement;
const React=require('react'); const ReactDOM=require('react-dom'); const {act}=require('react-dom/test-utils');
const test=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const ts=require('typescript'); const vm=require('node:vm');
const config={enabled:true,defaultSort:'newest',pageSize:10,props:{EmailSubject:'Subject',InvestorLookup:'Investor',EmailDate:'Date',Direction:'Direction',CommunicationType:'Type',FromAddress:'From',ToAddress:'To'}};
let response={results:[],totalRows:0,rowCount:0,refiners:[],startRow:0,isPartial:false};
const service={loadConfiguration:async()=>config,listInvestors:async()=>[{id:1,name:'Example',status:'New'},{id:2,name:'Other',status:'Registered'}],getInvestor:async()=>undefined,isInvestorAmbiguous:async()=>false,libraryUrl:async()=>'https://example.test/sites/test/library',searchCommunications:async()=>response};
function load(file,mocks){const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.React,target:ts.ScriptTarget.ES2018}}).outputText;const out={};vm.runInNewContext(js,{exports:out,require:n=>mocks[n]||require(n),window,document,URL,URLSearchParams,Intl,Date,Error,Array,Number,String,Promise});return out}
const state=load('src/webparts/communicationSearch/SearchState.ts',{});
const component=load('src/webparts/communicationSearch/components/CommunicationSearch.tsx',{'../CommunicationService':service,'../SearchState':state,'../../shared/HomeNavigation':{default:()=>null}}).default;
const root=document.getElementById('root'); const props={client:{},webUrl:'https://example.test/sites/test',themeUnavailable:false};
const flush=()=>new Promise(resolve=>setTimeout(resolve,0));
test('renders both investor statuses and successful empty result',async()=>{
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 assert.equal(root.querySelector('#investor-find'),null); assert.ok(root.querySelector('#investor-select'));
 assert.match(root.textContent,/Example.*New/); assert.match(root.textContent,/Other.*Registered/);
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 assert.match(root.textContent,/No matching results/);
});
test('renders hostile metadata as text and rejects unsafe links',async()=>{
 response={results:[{properties:{Subject:'<img src=x onerror=alert(1)>',Path:'javascript:alert(1)',From:'A <a@b>'},highlightedSummary:[{text:'<script>bad</script>',highlighted:true}]}],totalRows:1,rowCount:1,refiners:[],startRow:0};
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 assert.equal(root.querySelector('img'),null);assert.equal(root.querySelector('script'),null);assert.equal(root.querySelectorAll('a').length,1); assert.match(root.querySelector('a').textContent,/library/i);assert.match(root.textContent,/<img src=x/);assert.match(root.textContent,/<script>bad/);
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);});
});

test('ignores a response after criteria change and component disposal',async()=>{
 let resolveSearch; service.searchCommunications=()=>new Promise(resolve=>{resolveSearch=resolve;});
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 const input=root.querySelector('#search-keywords');
 await act(async()=>{require('react-dom/test-utils').Simulate.change(input,{target:{value:'new search'}});});
 await act(async()=>{resolveSearch({results:[{properties:{Subject:'stale'}}],totalRows:1,rowCount:1,refiners:[],startRow:0});await flush();});
 assert.doesNotMatch(root.textContent,/stale/);
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);resolveSearch({results:[],totalRows:0,rowCount:0,refiners:[],startRow:0});await flush();});
 assert.equal(root.textContent,'');
});

test('ignores investor list responses after disposal',async()=>{
 let resolveLookup; service.listInvestors=()=>new Promise(resolve=>{resolveLookup=resolve;});
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);resolveLookup([{id:99,name:'StaleInvestor',status:'New'}]);await flush();});
 assert.equal(root.textContent,'');
});

test('failed search is not shown as an empty result',async()=>{
 service.searchCommunications=async()=>{throw new Error('failure');};
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 assert.match(root.textContent,/Search failed/);assert.doesNotMatch(root.textContent,/No matching results/);
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);});
});
test('overlapping requests retain only the newest response',async()=>{
 window.history.replaceState(null,'','/sites/test'); const pending=[];service.searchCommunications=()=>new Promise(resolve=>pending.push(resolve));
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 await act(async()=>{require('react-dom/test-utils').Simulate.change(root.querySelector('#search-keywords'),{target:{value:'new'}});});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 const result=title=>({results:[{properties:{Subject:title}}],totalRows:1,rowCount:1,refiners:[],startRow:0});
 await act(async()=>{pending[1](result('newest'));await flush();});await act(async()=>{pending[0](result('obsolete'));await flush();});
 assert.match(root.textContent,/newest/);assert.doesNotMatch(root.textContent,/obsolete/);
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);});
});

test('investor selection and removable filter chips update search criteria',async()=>{
 window.history.replaceState(null,'','/sites/test'); const calls=[];
 service.listInvestors=async()=>[{id:1,name:'Example',status:'New'}];
 service.searchCommunications=async (client,web,c,criteria)=>{calls.push(criteria);return {results:[],totalRows:0,rowCount:0,refiners:[{name:'Investor',entries:[{name:'Example',value:'Example',count:1,token:'investor-token'}]}],startRow:0};};
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 assert.ok(root.querySelector('.mada-wordmark'));
 await act(async()=>{require('react-dom/test-utils').Simulate.change(root.querySelector('#investor-select'),{target:{value:'1'}});require('react-dom/test-utils').Simulate.change(root.querySelector('#direction'),{target:{value:'Incoming'}});});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 assert.equal(calls[calls.length-1].investor.id,1);assert.equal(calls[calls.length-1].direction,'Incoming');assert.ok(root.querySelector('[aria-label="Remove investor filter"]'));assert.equal(root.querySelector('[aria-label="Investor refinements"] button').disabled,true);
 await act(async()=>{root.querySelector('[aria-label="Remove investor filter"]').click();await flush();});
 assert.equal(calls[calls.length-1].investor,undefined);assert.equal(calls[calls.length-1].direction,'Incoming');assert.equal(root.querySelector('[aria-label="Investor refinements"] button').disabled,false);
 await act(async()=>{Array.from(root.querySelectorAll('button')).find(b=>b.textContent==='Clear all').click();await flush();});
 assert.equal(calls[calls.length-1].direction,'');assert.equal(root.querySelector('[aria-label="Active filters"]'),null);
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);});
});
test('advanced controls submit, remove and clear without exposing values in URL',async()=>{
 window.history.replaceState(null,'','/sites/test'); const calls=[];
 service.searchCommunications=async (client,web,c,criteria)=>{calls.push(criteria);return {results:[],totalRows:0,rowCount:0,refiners:[],startRow:0,isPartial:false};};
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 const details=Array.from(root.querySelectorAll('details')).find(x=>x.querySelector('summary').textContent==='Advanced search'); assert.equal(details.open,false);
 await act(async()=>{details.open=true;details.dispatchEvent(new window.Event('toggle'));await flush();});
 const change=(id,value)=>require('react-dom/test-utils').Simulate.change(root.querySelector(id),{target:{value}});
 await act(async()=>{change('#search-keywords','keyword');change('#subject','Horizon');change('#sender','mira@example.test');change('#recipient','alpha@example.test');});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 assert.equal(calls.at(-1).subject,'Horizon');assert.equal(calls.at(-1).sender,'mira@example.test');assert.equal(calls.at(-1).recipient,'alpha@example.test');assert.equal(calls.at(-1).page,0);assert.doesNotMatch(window.location.search,/Horizon|mira|alpha/);
 await act(async()=>{root.querySelector('[aria-label="Remove sender filter"]').click();await flush();});assert.equal(calls.at(-1).sender,'');assert.equal(calls.at(-1).recipient,'alpha@example.test');
 await act(async()=>{Array.from(root.querySelectorAll('button')).find(b=>b.textContent==='Clear advanced filters').click();await flush();});assert.equal(calls.at(-1).subject,'');assert.equal(calls.at(-1).recipient,'');assert.equal(calls.at(-1).text,'keyword');
 await act(async()=>{details.open=false;details.dispatchEvent(new window.Event('toggle'));await flush();});assert.equal(details.open,false);
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);});
});
test('partial search results are identified as incomplete',async()=>{
 window.history.replaceState(null,'','/sites/test'); service.searchCommunications=async()=>({results:[],totalRows:0,rowCount:0,refiners:[],startRow:0,isPartial:true});
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 assert.match(root.textContent,/results are incomplete/i);assert.doesNotMatch(root.textContent,/No matching results/);
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);});
});
test('sort, native refiner selection and server-side pagination submit intended state',async()=>{
 window.history.replaceState(null,'','/sites/test');const calls=[];
 service.searchCommunications=async (client,web,c,criteria)=>{calls.push(criteria);return {results:[{properties:{Subject:'Example'}}],totalRows:22,rowCount:1,startRow:criteria.page*10,refiners:[{name:'FileExtension',entries:[{name:'msg',value:'msg',count:22,token:'token'}]}]};};
 await act(async()=>{ReactDOM.render(React.createElement(component,props),root);await flush();});
 await act(async()=>{root.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));await flush();});
 await act(async()=>{require('react-dom/test-utils').Simulate.change(root.querySelector('#sort'),{target:{value:'oldest'}});await flush();});
 assert.equal(calls[calls.length-1].sort,'oldest');assert.equal(calls[calls.length-1].page,0);
 await act(async()=>{Array.from(root.querySelectorAll('button')).find(b=>b.textContent==='Next').click();await flush();});assert.equal(calls[calls.length-1].page,1);
 await act(async()=>{root.querySelector('[aria-label="File format refinements"] button').click();await flush();});
 assert.equal(calls[calls.length-1].refinement.token,'token');assert.equal(calls[calls.length-1].page,0);assert.equal(root.querySelector('[aria-label="File format refinements"] button').getAttribute('aria-pressed'),'true');
 await act(async()=>{root.querySelector('[aria-label="Remove refinement"]').click();await flush();});assert.equal(calls[calls.length-1].refinement,undefined);
 await act(async()=>{ReactDOM.unmountComponentAtNode(root);});dom.window.close();
});
