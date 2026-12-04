import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {aiRoute} from './ai.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
const env={...process.env};
try{const text=await readFile(path.join(root,'.env.local'),'utf8');for(const line of text.split(/\r?\n/)){const m=line.match(/^([A-Z_][A-Z_0-9]*)\s*=\s*(.*)$/);if(m&&!env[m[1]])env[m[1]]=m[2].trim().replace(/^['"]|['"]$/g,'');}}catch{}
const allowed=new Set(['https://haoyangzou.com','https://www.haoyangzou.com','http://localhost:4173','http://127.0.0.1:4173']);
const server=http.createServer(async(req,res)=>{
 const origin=req.headers.origin;const host=req.headers.host||'';
 const headers={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Cache-Control':'no-cache'};
 if(!/^((localhost)|(127\.0\.0\.1))(:\d+)?$/.test(host)){res.writeHead(403);res.end('Invalid host');return;}
 if(origin&&!allowed.has(origin)){res.writeHead(403);res.end('Origin not allowed');return;}
 if(origin){headers['Access-Control-Allow-Origin']=origin;headers['Access-Control-Allow-Credentials']='true';headers.Vary='Origin';}
 headers['Access-Control-Allow-Methods']='GET, POST, OPTIONS';headers['Access-Control-Allow-Headers']='Content-Type';
 if(req.method==='OPTIONS'){res.writeHead(204,headers);res.end();return;}
 const url=new URL(req.url,`http://${host}`);
 if(url.pathname.startsWith('/api/')){try{const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>60000){res.writeHead(413,headers);res.end('Request too large');return;}chunks.push(chunk);}const body=Buffer.concat(chunks);const request=new Request(url,{method:req.method,headers:req.headers,...(body.length?{body}: {})});const out=await aiRoute(request,env,req.socket.remoteAddress||'local');res.writeHead(out.status,{...headers,...Object.fromEntries(out.headers)});res.end(await out.text());}catch{res.writeHead(500,headers);res.end(JSON.stringify({error:'The local backend could not process this request.'}));}return;}
 const name=decodeURIComponent(url.pathname).replace(/^\/career\/?/,'/');const relative=name==='/'?'index.html':name.replace(/^\//,'');
 if(!['index.html','style.css','app.js','engine.js'].includes(relative)){res.writeHead(404,headers);res.end('Not found');return;}
 try{const content=await readFile(path.join(root,'web',relative));const type=relative.endsWith('.html')?'text/html':relative.endsWith('.css')?'text/css':'text/javascript';res.writeHead(200,{...headers,'Content-Type':`${type}; charset=utf-8`});res.end(content);}catch{res.writeHead(404,headers);res.end('Not found');}
});
server.listen(Number(env.PORT||4173),'127.0.0.1',()=>console.log(`Career District: http://127.0.0.1:${env.PORT||4173}/career/`));
