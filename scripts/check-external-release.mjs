import {isDeepStrictEqual} from 'node:util';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
const assert=(ok,message)=>{if(!ok)throw Error(message);};
export function validateCatalog(manifest,lobe,live,init){
 assert(manifest.name==='site.rightseek/travel','Registry identity changed');
 const url='https://rightseek.site/api/travel-mcp';
 assert(manifest.remotes?.length===1&&manifest.remotes[0].url===url&&manifest.remotes[0].type==='streamable-http','Canonical remote changed');
 assert(lobe.cloudEndpoint===url&&lobe.identifier==='infocubatv-rightseek-travel-mcp','LobeHub identity changed');
 assert(init.serverInfo?.version===manifest.version&&lobe.version===manifest.version,'Release not present or metadata versions differ');
 assert(init.serverInfo?.name==='RightSeek Travel','Server identity changed');
 const names=live.map(t=>t.name);
 assert(names.length===18&&new Set(names).size===18,'Expected 18 unique public tools');
 assert(!names.some(n=>n.startsWith('rightseek_agent_')),'Private tool exposed');
 assert(names.includes('rightseek_research_travel_prices')&&names.includes('rightseek_flight_route_history'),'Unified capabilities absent');
 const sort=t=>[...t].sort((a,b)=>a.name.localeCompare(b.name));
 assert(isDeepStrictEqual(sort(lobe.tools),sort(live)),'LobeHub schemas differ from the live catalogue');
 return {version:manifest.version,tools:names.length,identity:manifest.name,endpoint:url};
}
async function rpc(url,method,params={}){
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params}),redirect:'error',signal:AbortSignal.timeout(15000)});
 assert(r.ok,'HTTP '+r.status);
 const data=await r.json();assert(data.jsonrpc==='2.0'&&data.id===1&&data.result&&!data.error,'Invalid RPC reply');return data.result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{const manifest=read('server.json'),lobe=read('lhm.plugin.json'),url=manifest.remotes[0].url;
  const init=await rpc(url,'initialize',{protocolVersion:'2025-11-25'});
  assert(init.serverInfo?.version===manifest.version,'Release not present: '+init.serverInfo?.version);
  const live=await rpc(url,'tools/list');console.log(JSON.stringify({status:'verified',...validateCatalog(manifest,lobe,live.tools,init)}));
 }catch(e){console.error(JSON.stringify({status:'not_verified',message:e.message}));process.exitCode=1;}
}
