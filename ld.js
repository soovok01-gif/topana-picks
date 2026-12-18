/* 2026-12-19 사용자 요청: 에이지스가 바뀐 부분만 보내도록 공개 자료를 조각으로 나눔.
   data/m.json(목차) → data/p/<지문>.json(조각). 조각 이름이 내용 지문이라 안 바뀐 조각은 휴대폰에 저장된 것을 그대로 씀.
   목차가 없으면 예전 data/picks.json 하나로 읽음. */
(function(){
const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const get=f=>fetch('data/p/'+f).then(r=>{if(!r.ok)throw new Error('조각 없음 '+f);return r.text();});
function build(m,map){const rounds=[],by={};let check=[];
 m.parts.forEach(q=>{const o=map[q.k];if(!o)return;if(q.k==='X'){check=o.check||[];return;}const[t,id,i]=q.k.split(':');
  if(t==='R'){by[id]=o;rounds.push(o);}else if(t==='B'&&by[id]){const z=(by[id].sys||[]).find(z=>z&&z.i===+i);if(z)z.bd=o.bd;}});
 return{rounds,check};}
async function all(m,dec){const map={},X=m.parts.find(q=>q.k==='X');
 if(X)map.X=JSON.parse(await dec(await get(X.f)));/* 점검 조각을 먼저 풀어 코드가 맞는지 확인(틀리면 나머지를 받지 않음) */
 await Promise.all(m.parts.filter(q=>q!==X).map(async q=>{map[q.k]=JSON.parse(await dec(await get(q.f)));}));return build(m,map);}
async function load(){const r=await fetch('data/m.json',{cache:'no-store'}).catch(()=>null);
 if(!r||!r.ok)return fetch('data/picks.json',{cache:'no-store'}).then(x=>x.json());
 const m=await r.json();
 if(m.lock)return{kind:m.kind,v:3,at:m.at,pass:m.pass,rounds:[],lock:{v:2,it:m.lock.it,salt:m.lock.salt},_m:m};
 const d=await all(m,t=>t);return{kind:m.kind,v:3,at:m.at,pass:m.pass,rounds:d.rounds,check:d.check};}
async function open(m,key){const C=crypto.subtle;return all(m,async t=>{const j=JSON.parse(t);return new TextDecoder().decode(await C.decrypt({name:'AES-GCM',iv:ub(j.iv)},key,ub(j.ct)));});}
window.TPLD={load,open};})();
