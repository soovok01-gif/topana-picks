/* 2026-12-19 사용자 요청: 분석예상픽 탭을 없애고 픽보드 경기 카드 맨 위에 분석예상픽을 둠.
   - 기본은 AEGIS 분석예상픽, 다른 칸을 누르면 내 픽으로 바뀜
   - 체크박스로 체크한 픽이 '🧾 내 조합' 탭에 모임(프로토 승부식 조합). 승무패는 체크하면 '내 마킹 연습'에 들어감
   - 이 기기(localStorage)에만 저장, 서버로 보내지 않음 */
(function(){
const MAX=10,MIN=2;
const st=document.createElement('style');st.textContent=`
.od span.cbs{background:var(--m);border-color:var(--m);color:#111}.od span.cbs b{color:#111}
body.cbon{padding-bottom:76px}
@media (max-width:560px){nav.tabs .wrap{gap:4px;padding-inline:10px}nav.tabs .pill{padding:9px 9px;font-size:13px;min-height:38px}}
#cbbar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:50;display:flex;gap:10px;align-items:center;background:#111214;color:#f2f2f2;border:1.5px solid var(--m);border-radius:999px;padding:8px 8px 8px 16px;box-shadow:0 10px 30px -8px rgba(0,0,0,.6);font:600 14px/1.2 Pretendard,"Noto Sans KR",sans-serif;max-width:calc(100% - 24px)}
#cbbar>span{white-space:nowrap}#cbbar b{color:var(--m)}#cbbar button{border:0;border-radius:999px;background:var(--m);color:#111;font:800 13.5px/1 Pretendard,sans-serif;padding:10px 15px;cursor:pointer;white-space:nowrap}
.cbtip{display:block;margin-top:8px;padding:8px 11px;border-radius:12px;background:color-mix(in srgb,var(--m) 16%,transparent);color:var(--ink);font-size:13.5px;font-weight:600}
.tabs .cbn{display:inline-block;min-width:18px;margin-left:5px;padding:2px 5px;border-radius:999px;background:var(--m);color:#111;font:800 11px/1.2 "Inter Tight",sans-serif}
.pbx{border:1.5px solid var(--g);border-radius:16px;padding:12px 12px 4px;margin:26px 0 10px;background:var(--card)}
.pbx .ph{font-size:15px;font-weight:800;margin-bottom:4px}.pbx .ph small{display:block;margin-top:2px}
.pbx .ph small{font-size:11px;font-weight:500;color:var(--sub)}
.pbr{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:9px 0;border-top:1px solid var(--line)}
.pbr:first-of-type{border-top:0}
.pbr .ck{display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12.5px;font-weight:700;color:var(--sub);user-select:none}
.pbr .ck input{width:22px;height:22px;accent-color:var(--m);cursor:pointer;margin:0}
.pbr.on .ck{color:var(--m)}.pbr.on{background:color-mix(in srgb,var(--m) 8%,transparent);margin:0 -12px;padding-inline:12px}
.pbr .gn{font-size:12.5px;color:var(--sub);flex:1;min-width:120px}.pbr .gn b{color:var(--ink);margin-right:4px}
.pbr .od{flex-basis:100%;margin:0 0 0 30px}.pbr .od span{cursor:pointer;user-select:none;padding:7px 9px;font-size:13px}
.pbr .od span:active{transform:scale(.95)}
.pbr .rh{font-size:11.5px;font-weight:900;padding:2px 8px;border-radius:999px;border:1.5px solid;margin-left:4px;white-space:nowrap}.pbr .rh.y{color:var(--g);border-color:var(--g)}.pbr .rh.n{color:#ff4d6d;border-color:#ff4d6d}
.pbr .chg{font-size:11px;color:var(--m);font-weight:700}
.bdc .bdh,.bdc details.bdx{display:none}
body.anv .bdc .bdh{display:block}body.anv .bdc details.bdx{display:block}
body.anv .bdc:not(.cur),body.anv #main .wrap>h2,body.anv #main .wrap>.lead,body.anv #main .wrap>p:last-child,body.anv .anbtn{display:none}
.anbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin:8px 0 8px;padding:15px 12px;border:0;border-radius:14px;background:var(--g);color:#04110a;font:800 17px/1.2 Pretendard,"Noto Sans KR",sans-serif;cursor:pointer;box-shadow:0 0 18px -6px var(--g)}
.anbtn:active{transform:scale(.98)}
.anback{display:flex;align-items:center;gap:6px;width:100%;margin:0 0 12px;padding:12px 14px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:700 15px Pretendard,sans-serif;cursor:pointer}
.tpres{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;border:2px solid var(--g);border-radius:12px;padding:10px 8px 12px;margin:0 0 10px;background:color-mix(in srgb,var(--g) 8%,var(--card))}
.tpres.d{border-color:var(--m);background:color-mix(in srgb,var(--m) 8%,var(--card))}
.tpres .l{font-size:12.5px;font-weight:800;color:var(--sub);letter-spacing:1px}
.tpres .m{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;width:100%}
.tpres .t{font-size:17px;font-weight:800;color:var(--ink);overflow-wrap:anywhere}.tpres .t:first-child{text-align:right}.tpres .t:last-child{text-align:left}.tpres .t.w{color:var(--g)}
.tpres .s{font:900 38px/1.1 "Inter Tight",Pretendard,sans-serif;letter-spacing:3px;color:var(--ink)}
.tpres .r{font-size:17px;font-weight:900;color:var(--g)}.tpres.d .r{color:var(--m)}
.bdc .bdres{display:none}/* 2026-12-20 사용자 요청: 상자 아래 '승 @배당 적중 결과 반영' 줄 삭제(상자 안 게임별 적중으로 대체) */
.pbr .od span.res{box-shadow:0 0 0 2px var(--g) inset}
.cbm h2{margin-bottom:6px}.cbm .ex{font-size:14px;color:var(--sub);margin:0 0 14px;line-height:1.55}
.cbm .tot{border:2px solid var(--m);border-radius:18px;padding:16px;text-align:center;margin:0 0 14px;background:var(--card)}
.cbm .tot small{display:block;font-size:13px;color:var(--sub)}.cbm .tot .o{font:800 40px/1.1 "Inter Tight",Pretendard,sans-serif;color:var(--m);margin:4px 0}
.cbm .tot .w{font-size:15px;margin-top:10px}.cbm .tot .w b{color:var(--m);font-size:19px}
.cbm .tot input{width:120px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:700 16px Pretendard,sans-serif;text-align:right}
.cbm .hn{font-size:14px;font-weight:700;color:var(--m);margin-top:8px}
.cbm .lg{display:flex;gap:10px;align-items:center;padding:12px;border:1px solid var(--line);border-radius:14px;margin-bottom:8px;background:var(--card)}
.cbm .lg .mt{flex:1;min-width:0}.cbm .lg .mt b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cbm .lg .mt span{font-size:12.5px;color:var(--sub)}
.cbm .x{border:1px solid var(--line);background:none;color:var(--sub);border-radius:10px;width:34px;height:34px;font-size:15px;cursor:pointer;flex:none}
.cbm .bt{display:flex;gap:8px;margin-top:12px}
`;document.head.append(st);
const T=()=>window.TP;
const ls=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const lw=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const get=R=>ls('tp_cb_'+R.id,[]),put=(R,L)=>lw('tp_cb_'+R.id,L);          // 프로토 내 조합 [{no,j}]
const selG=R=>ls('tp_cbsel_'+R.id,{}),selP=(R,S)=>lw('tp_cbsel_'+R.id,S); // 내가 바꾼 픽 {no:[j..]}
const pmG=R=>ls('tp_pm_'+R.id,{}),pmP=(R,M)=>lw('tp_pm_'+R.id,M);         // 승무패 내 마킹 연습 {i:[j..]}
const amtGet=()=>{try{return +localStorage.getItem('tp_cb_amt')||1000;}catch(e){return 1000;}};
const toast=t=>{const e=document.getElementById('toast');if(!e)return;e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1800);};
const nm=(x,j)=>T().odNm(x)[j]||'';
const aeOf=x=>x.hold?[]:x.ks&&x.ks.length?x.ks.slice():x.k!=null?[x.k]:[];
const fnOf=x=>{const g=x.sig||{};return g.fks?g.fks:g.fj!=null?[g.fj]:[];};
const cur=(R,x)=>{if(R.kind==='toto'){const m=pmG(R)[x.i];if(m&&m.length)return m.slice();}const s=selG(R)[x.no];return s?s.slice():aeOf(x);};
const isTo=R=>R.kind==='toto';
const byNo=(R,no)=>R.rows.find(x=>String(x.no)===String(no));
function legs(R){return get(R).map(l=>({x:byNo(R,l.no),j:l.j})).filter(l=>l.x&&l.x.od&&l.x.od[l.j]);}
const tot=G=>G.reduce((a,l)=>a*l.x.od[l.j],1);
const checked=(R,x)=>isTo(R)?!!(pmG(R)[x.i]||[]).length:get(R).some(l=>String(l.no)===String(x.no));
// 픽보드 경기 카드 맨 위 분석예상픽 상자
/* 2026-12-20 사용자 요청: 결과가 나오면 맨 위 가운데에 '몇 대 몇 · 어느 팀 승리' 크게 */
function resBan(R,rows){const E=T().esc,x=rows[0],w=rows.find(y=>y.type==='승무패'&&y.res!=null),s0=rows.find(y=>y.sc),sc=s0?s0.sc:null;let r=w?w.res:null;if(r==null&&sc)r=sc[0]>sc[1]?0:sc[0]<sc[1]?2:1;if(r==null)return'';
 const wn=r===0?x.home:r===2?x.away:null;return `<div class="tpres${wn?'':' d'}"><div class="l">📢 경기 결과</div><div class="m"><span class="t${r===0?' w':''}">${E(x.home)}</span><b class="s">${sc?`${+sc[0]} : ${+sc[1]}`:'—'}</b><span class="t${r===2?' w':''}">${E(x.away)}</span></div><div class="r">${wn?`🏆 ${E(wn)} 승리`:'🤝 무승부'}</div></div>`;}
function box(R,i){const E=T().esc,C=T().C,rows=R.rows.filter(x=>x.i===i).sort((a,b)=>(+a.no||0)-(+b.no||0));if(!rows.length)return'';
 /* 2026-12-20 사용자 요청: 테두리 초록 · 결과는 상자 안 맨 위 · 게임별 적중/미적중 */
 /* 2026-12-23 사용자 요청: AEGIS AI 분석기 픽(경기 전 분석) */const w1=rows.find(y=>y.type==='승무패'&&y.ai),ai=w1&&w1.ai,AN=['홈 승','무승부','원정 승'];
 const aiL=ai&&ai.j!=null?`<div class="ailn${w1.res!=null?(w1.res===ai.j?' y':' n'):''}"><b>🧠 AI 분석 픽</b> ${AN[ai.j]}${ai.c?` · 확신 ${+ai.c}%`:''}${ai.ou?` · ${E(ai.ou)}`:''}${w1.res!=null?(w1.res===ai.j?' <span class="rh y">✅ 적중</span>':' <span class="rh n">❌ 미적중</span>'):''}${ai.h?`<small>${E(ai.h)}</small>`:''}</div>`:'';
 return `<div class="pbx" data-cbbox="${i}">${resBan(R,rows)}<div class="ph">${E(rows[0].home)} vs ${E(rows[0].away)}<small>🎯 분석예상픽 · ${E(T().md(rows[0].date))} ${E(rows[0].time)} · ${isTo(R)?'담기를 체크하면 내 마킹에 들어갑니다':'담기를 체크하면 내 조합에 들어갑니다'}</small></div>${aiL}`+rows.map(x=>{
  const c=cur(R,x),ae=aeOf(x),fn=fnOf(x),N=T().odNm(x),ck=checked(R,x),chg=JSON.stringify([...c].sort())!==JSON.stringify([...ae].sort());
  const ch=N.map((n,j)=>n&&(!x.od||x.od[j])?`<span data-cbs="${E(x.no)}:${j}" class="${c.includes(j)?'cbs':''}${ae.includes(j)?' on':''}${fn.includes(j)?' fn':''}${x.res===j?' res':''}" style="--pc:${C[j]}">${x.res===j?'✅ ':''}${n}${x.od&&x.od[j]?`<b>${x.od[j].toFixed(2)}</b>`:''}</span>`:'').join('');
  return `<div class="pbr${ck?' on':''}"><label class="ck"><input type="checkbox" data-cbk="${E(x.no)}"${ck?' checked':''}${c.length?'':' disabled'}>담기</label><span class="gn"><b>${E(x.no)}</b>${E(x.type)}${x.line?' '+E(x.line):''}${!ae.length?' · AEGIS 보류':''}${chg?' <span class="chg">· 내 픽으로 바꿈</span>':''}${x.res!=null&&c.length?`<span class="rh ${c.includes(x.res)?'y':'n'}">${c.includes(x.res)?'✅ 적중':'❌ 미적중'}</span>`:''}</span><div class="od">${ch}</div></div>`;}).join('')+`<button type="button" class="anbtn" data-an="${i}">📊 데이터분석 보기</button></div>`;}
function redraw(R,i){const el=document.querySelector(`[data-cbbox="${i}"]`);if(el){const pv=el.previousElementSibling;if(pv&&pv.classList.contains('tpres'))pv.remove();el.outerHTML=box(R,i);}document.querySelectorAll('#tabs .cbn').forEach(z=>z.remove());after(R,R.kind,T().tab);}
function bar(R,tab){let b=document.getElementById('cbbar');const G=R?legs(R):[],on=!!(R&&tab!=='my'&&G.length);document.body.classList.toggle('cbon',on);
 if(!on){if(b)b.remove();return;}
 if(!b){b=document.createElement('div');b.id='cbbar';document.body.append(b);}
 b.innerHTML=`<span>🧾 <b>${G.length}경기</b> · <b>${tot(G).toFixed(2)}배</b></span><button type="button" data-cbgo="1">보기 ›</button>`;}
let AN=null;
function anMark(){let hit=null;document.querySelectorAll('#main .bdc').forEach(a=>{const on=AN!=null&&!!a.querySelector(`[data-cbbox="${AN}"]`);a.classList.toggle('cur',on);if(on)hit=a;});
 if(!hit){AN=null;document.body.classList.remove('anv');return null;}document.body.classList.add('anv');
 if(!hit.querySelector('.anback'))hit.insertAdjacentHTML('afterbegin','<button type="button" class="anback" data-anx="1">← 픽보드로 돌아가기</button>');
 if(!hit.querySelector('.anback.b'))hit.insertAdjacentHTML('beforeend','<button type="button" class="anback b" data-anx="1" style="margin:12px 0 0">← 픽보드로 돌아가기</button>');return hit;}
function anOpen(i){AN=i;const a=anMark();if(!a)return;try{history.pushState({an:i},'',location.href);}catch(e){}const nav=document.querySelector('nav.tabs');window.scrollTo({top:a.getBoundingClientRect().top+scrollY-(nav?nav.offsetHeight:0)-8});}
function anClose(back){const i=AN;AN=null;document.querySelectorAll('#main .bdc.cur').forEach(a=>{a.classList.remove('cur');a.querySelectorAll('.anback').forEach(b=>b.remove());});document.body.classList.remove('anv');
 const el=document.querySelector(`[data-cbbox="${i}"]`);if(el){const nav=document.querySelector('nav.tabs');window.scrollTo({top:el.getBoundingClientRect().top+scrollY-(nav?nav.offsetHeight:0)-8});}if(back){try{history.back();}catch(e){}}}
window.addEventListener('popstate',()=>{if(AN!=null)anClose(false);});
function after(R,kind,tab){if(tab!=='review'){AN=null;document.body.classList.remove('anv');}else if(AN!=null)anMark();if(!R)return bar(null,tab);const n=isTo(R)?Object.values(pmG(R)).filter(v=>v&&v.length).length:legs(R).length;
 const tb=document.querySelector('#tabs [data-t="my"]');if(tb&&n)tb.insertAdjacentHTML('beforeend',`<span class="cbn">${n}</span>`);
 if(tab==='review'){const l=document.querySelector('#main .lead');if(l&&!l.querySelector('.cbtip'))l.insertAdjacentHTML('beforeend',`<span class="cbtip">☑ 경기마다 맨 위 분석예상픽에서 <b>담기</b>를 체크하면 <b>내 조합</b>에 모입니다</span>`);}
 bar(isTo(R)?null:R,tab);}
function panel(R){if(!R)return'';const E=T().esc,md=T().md,G=legs(R);
 let h=`<div class="wrap cbm"><h2>🧾 내 조합</h2>`;
 if(!G.length)return h+`<p class="ex"><b>픽보드</b>에서 경기마다 맨 위 분석예상픽의 <b>담기</b>를 체크해 보세요.<br>체크한 픽이 여기에 모입니다. (2~${MAX}경기)</p><button class="pill" type="button" data-t="review">픽보드로 가기</button></div>`;
 const o=tot(G),amt=amtGet(),done=G.every(l=>l.x.res!=null),miss=G.some(l=>l.x.res!=null&&l.x.res!==l.j);
 h+=`<div class="tot"><small>${G.length}경기 합계 배당</small><div class="o">${o.toFixed(2)}배</div>${miss?'<span class="hit n">미적중</span>':done?'<span class="hit y">적중</span>':''}
  <div class="w"><input id="cbamt" type="number" inputmode="numeric" min="100" step="100" value="${amt}"> 원 넣으면<br>맞혔을 때 <b id="cbwin">${Math.floor(amt*o).toLocaleString()}원</b></div>
  ${G.length<MIN?`<div class="hn">한 경기 더 담아야 조합이 됩니다</div>`:''}</div>`;
 h+=G.map(l=>{const x=l.x,r=x.res==null?'':x.res===l.j?'<span class="hit y">✓</span>':'<span class="hit n">✗</span>';
  return `<div class="lg"><div class="mt"><b>${E(x.home)} vs ${E(x.away)}</b><span>${E(x.no)} · ${E(x.type)}${x.line?' '+E(x.line):''} · ${E(md(x.date))} ${E(x.time)}</span></div><span class="pk"><span class="dot" style="background:${T().C[l.j]}"></span>${E(nm(x,l.j))}<span class="oo">@${x.od[l.j].toFixed(2)}</span></span>${r}<button class="x" type="button" data-cbx="${E(x.no)}" aria-label="빼기">✕</button></div>`;}).join('');
 return h+`<div class="bt"><button class="pill ghost" type="button" data-t="review">＋ 더 담기</button><button class="pill ghost" type="button" data-cbf="clr">전부 비우기</button></div><p style="font-size:12px;color:var(--sub);margin:14px 0 0">이 기기에만 저장됩니다. 배당은 바뀔 수 있으며, 참고용입니다.</p></div>`;}
// 담기 체크 → 프로토는 내 조합, 승무패는 내 마킹 연습
function setCk(R,x,on){const c=cur(R,x);
 if(isTo(R)){const M=pmG(R);if(on&&c.length)M[x.i]=c.slice().sort();else delete M[x.i];pmP(R,M);return true;}
 let L=get(R);const k=L.findIndex(l=>String(l.no)===String(x.no));if(on&&k>=0&&c.length){L[k].j=c[0];put(R,L);return true;}L=L.filter(l=>String(l.no)!==String(x.no));
 if(on){if(L.length>=MAX){toast(`최대 ${MAX}경기까지 담을 수 있습니다`);return false;}if(!c.length)return false;L.push({no:String(x.no),j:c[0]});toast(`내 조합에 담았습니다 (${L.length}경기)`);}
 put(R,L);return true;}
document.addEventListener('click',e=>{const tp=T();if(!tp)return;const R=tp.round();if(!R)return;
 const s=e.target.closest('[data-cbs]');
 if(s){const[no,j0]=s.dataset.cbs.split(':'),j=+j0,x=byNo(R,no);if(!x)return;const S=selG(R);let c=cur(R,x);
  if(isTo(R))c=c.includes(j)?c.filter(z=>z!==j):[...c,j].sort();else c=[j];
  const ae=aeOf(x);if(JSON.stringify(c)===JSON.stringify([...ae].sort()))delete S[x.no];else S[x.no]=c;selP(R,S);
  if(checked(R,x)){if(c.length)setCk(R,x,true);else setCk(R,x,false);}
  redraw(R,x.i);return;}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.an!=null){anOpen(+b.dataset.an);return;}if(b.dataset.anx){anClose(true);return;}
 if(b.dataset.cbgo)tp.go('my');
 else if(b.dataset.cbx){put(R,get(R).filter(l=>String(l.no)!==b.dataset.cbx));tp.render();}
 else if(b.dataset.cbf==='clr'){put(R,[]);tp.render();}});
document.addEventListener('change',e=>{const k=e.target.closest&&e.target.closest('[data-cbk]');if(!k)return;const tp=T(),R=tp&&tp.round();if(!R)return;const x=byNo(R,k.dataset.cbk);if(!x)return;
 setCk(R,x,k.checked);redraw(R,x.i);});
document.addEventListener('input',e=>{if(e.target.id!=='cbamt')return;const tp=T(),R=tp&&tp.round();if(!R)return;const v=Math.max(0,Math.floor(+e.target.value||0));try{localStorage.setItem('tp_cb_amt',String(v));}catch(x){}const w=document.getElementById('cbwin');if(w)w.textContent=Math.floor(v*tot(legs(R))).toLocaleString()+'원';});
window.TPCB={after,panel,box};
if(window.TP&&window.TP.ready)window.TP.render();
})();
