// Loket Isyarat — backend proxy. API key stays server-side (env only, never in frontend/chat).
// Run: SIGN_SPEAK_API_KEY=... node server.mjs   (key pasted by owner in his own terminal/host env)
// Without a key it serves the mock UI and /api/health reports live:false honestly.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = new URL('.', import.meta.url).pathname;
const key = process.env.SIGN_SPEAK_API_KEY || '';
const upstream = (process.env.SIGN_SPEAK_BASE_URL || 'https://api.sign-speak.com/v1').replace(/\/$/,'');
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.md':'text/plain'};
const allowed=new Set(['/sign/translations','/sign/generations','/audio/speech']);
http.createServer(async (req,res)=>{
  const url=new URL(req.url,'http://x');
  if(url.pathname==='/api/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({live:!!key,mode:key?'live':'mock'}));}
  if(req.method==='POST' && url.pathname.startsWith('/api/')){
    const path=url.pathname.slice(4);
    if(!allowed.has(path)){res.writeHead(404,{'Content-Type':'application/json'});return res.end('{"error":"unknown_path"}');}
    if(!key){res.writeHead(503,{'Content-Type':'application/json'});return res.end('{"error":"key_not_configured","mock":true}');}
    let body=''; for await(const c of req) body+=c;
    try{
      const r=await fetch(upstream+path,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body});
      res.writeHead(r.status,{'Content-Type':r.headers.get('content-type')||'application/json'});
      res.end(Buffer.from(await r.arrayBuffer()));
    }catch(e){res.writeHead(502,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'upstream_unreachable'}));}
    return;
  }
  const file=normalize(join(root,url.pathname==='/'?'index.html':url.pathname));
  if(!file.startsWith(root)){res.writeHead(403);return res.end();}
  try{const data=await readFile(file);res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'});res.end(data);}
  catch{res.writeHead(404);res.end('not found');}
}).listen(process.env.PORT||8787,()=>console.log('Loket Isyarat on '+(process.env.PORT||8787)+' mode='+(key?'live':'mock (no key)')));
