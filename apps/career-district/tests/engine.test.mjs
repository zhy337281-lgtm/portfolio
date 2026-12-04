import test from 'node:test';
import assert from 'node:assert/strict';
import {scenario,careers,grade,makeState,newAssignment,validateSave} from '../web/engine.js';
import {aiRoute} from '../ai.mjs';
test('generated cases reconcile across 4 careers and 200 seeds',()=>{
 for(const role of Object.keys(careers))for(let seed=0;seed<200;seed++){
  const s=scenario(role,seed);assert.deepEqual(s,scenario(role,seed));assert.ok(s.targets.every(Number.isFinite));
  const full=grade(s,s.targets.map(String),[0,1,2],s.best,'A sufficiently detailed recommendation '.repeat(20));assert.equal(full.score,100);
  assert.equal(grade(s,['','',''],[],null,'').score,0);
  if(role==='ibd'){assert.equal(s.targets[0],s.reported-s.oneoff);assert.equal(s.targets[2],s.targets[0]*s.multiple-s.debt+s.cash);}
  if(role==='consulting'){assert.ok(Math.abs(s.targets[1]*(s.price-s.cost)-s.fixed)<1e-7);}
  if(role==='gm'){assert.equal(s.targets[0],s.usd*(s.fx+s.points));assert.ok(s.targets[0]<s.targets[2]&&s.targets[2]<s.targets[1]);}
  if(role==='corporate'){const expected=s.targets[1]*.7+s.dep-(s.targets[0]*s.newDso-s.revenue*s.dso)/365;assert.ok(Math.abs(s.targets[2]-expected)<1e-6);}
 }
});
test('numbers vary and option order is not a fixed answer shortcut',()=>{
 for(const role of Object.keys(careers)){const cases=Array.from({length:100},(_,i)=>scenario(role,i));assert.ok(new Set(cases.map(s=>s.best)).size===3);assert.ok(new Set(cases.map(s=>s.targets.join(','))).size>40);}
});
test('save round trip keeps working notes, parked roles and pauses on load',()=>{
 const state=makeState();state.active=newAssignment('ibd',62);state.active.memo='Preserve my recommendation.';state.active.notes='A specific hypothesis';state.active.evidence=[0,2];state.parked.consulting=newAssignment('consulting',42);
 const copy=validateSave(JSON.parse(JSON.stringify(state)));assert.equal(copy.active.memo,state.active.memo);assert.equal(copy.active.notes,state.active.notes);assert.equal(copy.active.paused,true);assert.equal(copy.parked.consulting.paused,true);
 assert.throws(()=>validateSave({...state,active:{...state.active,evidence:[-1]}}));assert.throws(()=>validateSave({...state,active:{...state.active,answers:['<bad>']}}));
});
test('API rejects malformed inputs and reports missing configuration',async()=>{
 const r=await aiRoute(new Request('https://example.com/api/health'));assert.equal((await r.json()).ai,false);
 const off=await aiRoute(new Request('https://example.com/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}));assert.equal(off.status,503);
 const bad=await aiRoute(new Request('https://example.com/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'invalid',seed:1})}),{OPENAI_API_KEY:'test-only'});assert.equal(bad.status,400);
});
test('AI prompt uses canonical data, excludes unopened evidence and limits outputs',async()=>{
 const realFetch=globalThis.fetch;let sent;
 globalThis.fetch=async(url,opts)=>{sent=JSON.parse(opts.body);return new Response(JSON.stringify({status:'completed',output:[{content:[{type:'output_text',text:'A clear response.'}]}]}),{status:200});};
 try{const s=scenario('ibd',9);const r=await aiRoute(new Request('https://example.com/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'ibd',seed:9,evidence:[0],actor:'risk',messages:[{role:'user',content:'What should I investigate?'}],revenue:999999})}),{OPENAI_API_KEY:'test-only'},'test-prompt');assert.equal((await r.json()).text,'A clear response.');assert.equal(sent.store,false);assert.ok(sent.instructions.includes(s.clues[0][1]));assert.ok(!sent.instructions.includes(s.clues[3][1]));assert.ok(!sent.instructions.includes('999999'));assert.equal(sent.max_output_tokens,700);}finally{globalThis.fetch=realFetch;}
});
