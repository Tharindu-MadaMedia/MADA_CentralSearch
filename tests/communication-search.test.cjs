const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const path = require('node:path');
const src = fs.readFileSync(path.join(__dirname,'../src/webparts/communicationSearch/CommunicationService.ts'),'utf8');
const js = ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2018}}).outputText;
const exportsObject = {};
const sandbox = { exports:exportsObject, require:(name) => name === '@microsoft/sp-http' ? {SPHttpClient:{configurations:{v1:{}}}} : require(name), URL, URLSearchParams, Date, Set, Object, Number, Error, Promise };
vm.runInNewContext(js,sandbox);
test('UAE dates map to UTC inclusive and exclusive boundaries',() => {
  assert.equal(exportsObject.dateBoundary('2026-01-01',false),'2025-12-31T20:00:00.000Z');
  assert.equal(exportsObject.dateBoundary('2026-01-01',true),'2026-01-01T20:00:00.000Z');
  assert.throws(() => exportsObject.dateBoundary('2026-02-30',false));
});
test('disabled configuration prevents requests',async () => {
  let called = false;
  await assert.rejects(() => exportsObject.searchCommunications({post:()=>{called=true;}},'https://example.test/sites/test',{enabled:false},{}));
  assert.equal(called,false);
});

const mappings = { InvestorLookup:'InvestorProp', EmailSubject:'SubjectProp', FromAddress:'SenderProp', ToAddress:'RecipientProp', Direction:'DirectionProp', CommunicationType:'TypeProp', EmailDate:'EmailDateProp' };
const cfg = { enabled:true, logging:false, pageSize:10, trim:false, library:'11111111-2222-3333-4444-555555555555', defaultSort:'newest', props:mappings };
const criteria = { text:'hello world', mode:'terms', direction:'Incoming', type:'Email', from:'2026-01-01', to:'2026-01-01', sort:'newest', page:1, investor:{id:1,name:'Acme',status:'New'} };
function emptyResponse() { return { ok:true, status:200, headers:{get:()=>null}, json: async () => ({d:{postquery:{PrimaryQueryResult:{RelevantResults:{TotalRows:0,RowCount:0,Table:{Rows:{results:[]}}}}}}}) }; }
test('shared service builds scoped document query with dates and paging',async () => {
 let payload; const client = { post: async (url, options, init) => { payload=JSON.parse(init.body).request; return emptyResponse(); } };
 const result = await exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,criteria);
 assert.equal(result.totalRows,0); assert.equal(payload.StartRow,10); assert.equal(payload.RowLimit,10);
 assert.match(payload.Querytext,/ListId:/); assert.match(payload.Querytext,/IsDocument:True/); assert.match(payload.Querytext,/InvestorProp=/); assert.match(payload.Querytext,/EmailDateProp>=2025-12-31T20:00:00.000Z/); assert.equal(payload.TrimDuplicates,false);
});
test('phrase search and refinement preserve native token',async () => {
 let payload; const client={post:async (url,options,init)=>{payload=JSON.parse(init.body).request; return emptyResponse();}};
 await exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,{...criteria,text:'hello world',mode:'phrase',refinement:{property:'FileExtension',token:'"ǂǂ6d7367"'}});
 assert.match(payload.Querytext,/"hello world"/); assert.equal(payload.RefinementFilters.results[0],'FileExtension:equals("ǂǂ6d7367")');
});
test('unsupported input is rejected before transport',async () => {
 let called=false; const client={post:async()=>{called=true; return emptyResponse();}};
 await assert.rejects(()=>exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,{...criteria,text:'bad:query'})); assert.equal(called,false);
});
test('search transport errors preserve status and correlation ID',async () => {
 const client={post:async()=>({ok:false,status:403,headers:{get:(name)=>name.toLowerCase()==='sprequestguid'?'test-correlation':null},json:async()=>({})})};
 await assert.rejects(()=>exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,criteria),e=>e.status===403 && e.correlationId==='test-correlation');
});
test('2.0.0 advanced filters combine with existing scoped criteria using shared query construction',async()=>{
 assert.equal(require('mada-common').getCommonPackageVersion(),'2.0.0');
 let payload; const client={post:async (url,options,init)=>{payload=JSON.parse(init.body).request;return emptyResponse();}};
 await exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,{...criteria,subject:'Horizon Review',subjectMode:'phrase',sender:'mira@example.test',recipient:'alpha@example.test'});
 assert.match(payload.Querytext,/SubjectProp:\"Horizon Review\"/); assert.match(payload.Querytext,/SenderProp:/); assert.match(payload.Querytext,/ToAddress|RecipientProp/); assert.match(payload.Querytext,/ListId:/); assert.match(payload.Querytext,/IsDocument:True/); assert.match(payload.Querytext,/InvestorProp=/); assert.match(payload.Querytext,/EmailDateProp/); assert.equal(payload.StartRow,10);
 await assert.rejects(()=>exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,{...criteria,subject:'bad:query',subjectMode:'terms',sender:'',recipient:''}),e=>e.code==='invalid');
 for(const [field,value,property] of [['subject','Horizon Review','SubjectProp'],['sender','Mira Example','SenderProp'],['recipient','alpha@example.test','RecipientProp']]) {
   await exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,{...criteria,subject:'',subjectMode:'terms',sender:'',recipient:'',[field]:value}); assert.match(payload.Querytext,new RegExp(property+':'));
 }
 await exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,{...criteria,subject:'  ',subjectMode:'terms',sender:'',recipient:''}); assert.doesNotMatch(payload.Querytext,/SubjectProp:/);
});
test('2.0.0 diagnostics distinguish partial, absent, parse and malformed responses',async()=>{
 const reply=properties=>({ok:true,status:200,headers:{get:n=>n.toLowerCase()==='sprequestguid'?'safe-correlation':null},json:async()=>({d:{postquery:{...(properties===undefined?{}:{Properties:{results:properties}}),PrimaryQueryResult:{RelevantResults:{TotalRows:0,RowCount:0,Table:{Rows:{results:[]}}}}}}})});
 const run=properties=>exportsObject.searchCommunications({post:async()=>reply(properties)},'https://example.test/sites/test',cfg,criteria);
 assert.equal((await run([{Key:'IsPartial',Value:'true'}])).isPartial,true);
 assert.equal((await run(undefined)).isPartial,undefined);
 for(const properties of [[{Key:'HasParseException',Value:'true'}],[{Key:'IsPartial',Value:'invalid'}],[{Key:'IsPartial',Value:'true'},{Key:'IsPartial',Value:'false'}]]) await assert.rejects(()=>run(properties),e=>e.code==='response' && e.correlationId==='safe-correlation');
});

const settings = { 'Search.Enabled':'True','Search.LogEnabled':'False','Search.PageSize':'10','Search.TrimDuplicates':'False','Search.Communication.Enabled':'True','Search.Communication.LibraryId':cfg.library,'Search.Communication.DefaultSort':'newest' };
for (const k of Object.keys(mappings)) settings['Search.ManagedProperties.'+k]=mappings[k];
function configClient(values,extra=[]) { return {get:async()=>({ok:true,status:200,json:async()=>({value:[...Object.keys(values).map(k=>({Title:'SEARCH',ConfigKey:k,ConfigValue:values[k],Description:null})),...extra]})})}; }
test('configuration loads valid aliases and both enabled flags',async()=>{
 const result=await exportsObject.loadConfiguration(configClient(settings),'https://example.test/sites/test'); assert.equal(result.enabled,true); assert.equal(result.pageSize,10); assert.equal(result.props.EmailDate,'EmailDateProp');
});
for (const [name,change] of [
 ['invalid boolean',{'Search.LogEnabled':'yes'}],['invalid GUID',{'Search.Communication.LibraryId':'bad'}],['invalid page size',{'Search.PageSize':'0'}],['invalid sort',{'Search.Communication.DefaultSort':'surprise'}],['invalid alias',{'Search.ManagedProperties.EmailDate':'bad:property'}]
]) test('rejects '+name,async()=>{await assert.rejects(()=>exportsObject.loadConfiguration(configClient({...settings,...change}),'https://example.test/sites/test'));});
test('rejects missing and duplicate config keys',async()=>{
 const missing={...settings}; delete missing['Search.PageSize']; await assert.rejects(()=>exportsObject.loadConfiguration(configClient(missing),'https://example.test/sites/test'));
 await assert.rejects(()=>exportsObject.loadConfiguration(configClient(settings,[{Title:'SEARCH',ConfigKey:'Search.PageSize',ConfigValue:'10',Description:null}]),'https://example.test/sites/test'));
});
test('logging failure does not mask search failure',async()=>{
 const client={post:async()=>{throw new Error('transport');}};
 await assert.rejects(()=>exportsObject.searchCommunications(client,'https://example.test/sites/test',{...cfg,logging:true},criteria),e=>e.code==='request');
});
test('diagnostic logging omits sensitive criteria and retains safe correlation',async()=>{
 const logs=[]; const client={post:async(url,options,init)=>{if(url.includes('/search/postquery'))return {ok:false,status:500,headers:{get:n=>n.toLowerCase()==='sprequestguid'?'safe-correlation':null},json:async()=>({})};logs.push(init.body);return {ok:true,status:201,json:async()=>({})};}};
 await assert.rejects(()=>exportsObject.searchCommunications(client,'https://example.test/sites/test',{...cfg,logging:true},{...criteria,subject:'confidential',subjectMode:'terms',sender:'mira@example.test',recipient:'alpha@example.test'}));
 await new Promise(resolve=>setTimeout(resolve,0));const record=logs.join(' ');assert.match(record,/safe-correlation/);assert.doesNotMatch(record,/confidential|mira@example|alpha@example/);
});

const stateSource=fs.readFileSync(path.join(__dirname,'../src/webparts/communicationSearch/SearchState.ts'),'utf8');
const stateJs=ts.transpileModule(stateSource,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2018}}).outputText;
const stateExports={}; vm.runInNewContext(stateJs,{exports:stateExports,URLSearchParams,Array,Error});
test('query state safely round trips Unicode and investor ID',()=>{
 const query=stateExports.writeSearchState('?other=keep',{...criteria,text:'مرحبا world'});
 const values=new URLSearchParams(query); assert.equal(values.get('q'),'مرحبا world'); assert.equal(values.get('investorId'),'1'); assert.equal(values.get('other'),'keep');
 const parsed=stateExports.readSearchState(query); assert.equal(parsed.text,'مرحبا world'); assert.equal(parsed.direction,'Incoming');
});
test('invalid shared filters and control characters are rejected',()=>{
 assert.throws(()=>stateExports.readSearchState('?direction=unknown'));
 assert.throws(()=>stateExports.readSearchState('?q=%00'));
});

test('investor lookup sends escaped bounded prefix query for both statuses',async()=>{
 let request; const client={get:async url=>{request=new URL(url); return {ok:true,json:async()=>({value:[{Id:1,Title:"O'Brien",Status:'New'},{Id:2,Title:'Other',Status:'Registered'}]})};}};
 const result=await exportsObject.findInvestors(client,'https://example.test/sites/test',"O'Brien");
 assert.equal(request.searchParams.get('$top'),'51'); assert.match(request.searchParams.get('$filter'),/O''Brien/); assert.match(request.searchParams.get('$filter'),/Registered/); assert.equal(result.items.length,2); assert.equal(result.more,false);
});
test('investor lookup explicitly indicates bounded results',async()=>{
 const client={get:async()=>({ok:true,json:async()=>({value:Array.from({length:51},(_,i)=>({Id:i+1,Title:'Example '+i,Status:'New'}))})})};
 const result=await exportsObject.findInvestors(client,'https://example.test/sites/test','Example'); assert.equal(result.items.length,50); assert.equal(result.more,true);
});
test('investor dropdown loads all pages and rejects unsafe continuation links',async()=>{
 let count=0; const endpoint="https://example.test/sites/test/_api/web/lists/getbytitle('Investor')/items";
 const client={get:async url=>{count++; assert.equal(new URL(url).origin,'https://example.test'); return {ok:true,json:async()=>count===1?{value:[{Id:1,Title:'Zed',Status:'New'}],'odata.nextLink':endpoint+'?$skiptoken=next'}:{value:[{Id:2,Title:'Alpha',Status:'Registered'}]}};}};
 const items=await exportsObject.listInvestors(client,'https://example.test/sites/test'); assert.equal(count,2); assert.equal(items[0].name,'Alpha'); assert.equal(items[1].status,'New');
 let calls=0; const unsafe={get:async()=>{calls++;return {ok:true,json:async()=>({value:[],'odata.nextLink':'https://evil.test/items'})};}};
 await assert.rejects(()=>exportsObject.listInvestors(unsafe,'https://example.test/sites/test')); assert.equal(calls,1);
});
test('investor identity and duplicate-name checks are fail closed',async()=>{
 const client={get:async()=>({ok:true,json:async()=>({value:[{Id:1,Title:'Duplicate',Status:'New'},{Id:2,Title:'Duplicate',Status:'Registered'}]})})};
 assert.equal(await exportsObject.isInvestorAmbiguous(client,'https://example.test/sites/test',{id:1,name:'Duplicate',status:'New'}),true);
 await assert.rejects(()=>exportsObject.getInvestor(client,'https://example.test/sites/test',0));
});
test('library URL uses configured GUID and rejects external and unsafe paths',async()=>{
 let request;const client={get:async url=>{request=url;return {ok:true,json:async()=>({RootFolder:{ServerRelativeUrl:'/sites/test/Communications'}})};}};
 assert.equal(await exportsObject.libraryUrl(client,'https://example.test/sites/test',cfg.library),'https://example.test/sites/test/Communications');assert.match(request,/11111111-2222-3333-4444-555555555555/);
 for(const path of ['//evil.test/x','/sites/other/library','/sites/test/a?evil=1','/sites/test/../other']) {
   await assert.rejects(()=>exportsObject.libraryUrl({get:async()=>({ok:true,json:async()=>({RootFolder:{ServerRelativeUrl:path}})})},'https://example.test/sites/test',cfg.library));
 }
});
test('unsupported refinement token fails before network transport',async()=>{
 let called=false;const client={post:async()=>{called=true;return emptyResponse();}};
 await assert.rejects(()=>exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,{...criteria,refinement:{property:'FileExtension',token:'unsafe'}})); assert.equal(called,false);
});

test('search transport requests the verbose OData 3 format expected by shared search',async()=>{
 let options;const client={post:async (url,configuration,init)=>{options=init;return emptyResponse();}};
 await exportsObject.searchCommunications(client,'https://example.test/sites/test',cfg,criteria);
 assert.equal(options.headers['OData-Version'],'3.0');assert.equal(options.headers.Accept,'application/json;odata=verbose');assert.equal(options.headers['Content-Type'],'application/json;odata=verbose');
 const body=JSON.parse(options.body);assert.equal(body.request.__metadata.type,'Microsoft.Office.Server.Search.REST.SearchRequest');
});

test('Search stylesheet imports the shared theme first and references existing common classes',()=>{
 const css=fs.readFileSync(path.join(__dirname,'../SiteAssets/MADA-Style/mada-search.css'),'utf8');
 const theme=fs.readFileSync(path.join(__dirname,'../SiteAssets/MADA-Style/mada-theme.css'),'utf8');
 assert.ok(css.startsWith('@import url("./mada-theme.css");'));
 for (const name of ['mada-app-header','mada-app-title','mada-app-subtitle','mada-wordmark','mada-input','mada-select','mada-btn','mada-card','mada-alert']) assert.ok(theme.includes('.'+name),name);
 assert.match(theme,/mada-pastel-extension\.css/);
});
