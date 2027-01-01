const snapP=()=>({amt:PM.amt,cnt:PM.cnt,ty:PM.ty,fold:PM.fold,S:[...PM.S].sort(),F:[...PM.F].sort(),ai:!!PM.ai,ban:[...PM.ban].sort(),dy:PM.dy||'',tm:PM.tm||'all',lg:[...PM.lg].sort(),kd:[...PM.kd].sort(),auto:!!PM.auto});
function withP(ap,f){const sv={amt:PM.amt,cnt:PM.cnt,ty:PM.ty,fold:PM.fold,S:PM.S,F:PM.F,ai:PM.ai,ban:PM.ban,alt:PM.alt,dy:PM.dy,tm:PM.tm,lg:PM.lg,kd:PM.kd,auto:PM.auto};Object.assign(PM,{amt:ap.amt,cnt:ap.cnt,ty:ap.ty,fold:ap.fold,S:new Set(ap.S),F:new Set(ap.F),ai:ap.ai,ban:new Set(ap.ban),alt:0,dy:ap.dy||'',tm:ap.tm||'all',lg:new Set(ap.lg||[]),kd:new Set(ap.kd&&ap.kd.length?ap.kd:['승무패','핸디캡','언더오버']),auto:!!ap.auto});try{return f();}finally{Object.assign(PM,sv);}}
/* 날짜 칩: '01.02' → '1월 2일(토)' */
const lgS=l=>{const x=String(l||'').replace(/^(잉글랜드|스페인|이탈리아|독일|프랑스|호주|일본|네덜란드|포르투갈|스코틀랜드|벨기에|튀르키예|사우디|미국|한국|중국)\s+/,'');return x==='프리미어리그'&&/^잉글랜드/.test(l)?'EPL':x;},dyOf=m=>m.d.split(' ')[0],dyLab=d=>{const[a,b]=d.split('.').map(Number),x=new Date(new Date(MF.at).getFullYear(),a-1,b);if(x-Date.parse(MF.at)<-200*864e5)x.setFullYear(x.getFullYear()+1);return a+'월 '+b+'일('+'일월화수목금토'[x.getDay()]+')';};
/* AI가 알아서: 시작 전 경기가 묶음 수 이상 있는 날마다, 묶음 수(노리는 방식 기본 ±1)를 바꿔 가며 가장 좋은 한 장이 나오는 날·경기 수를 고름 */
function pmAuto(){const sv={dy:PM.dy,fold:PM.fold,tm:PM.tm,lg:PM.lg,cnt:PM.cnt,alt:PM.alt},f0=(TY.find(t=>t[0]===PM.ty)||[])[3]||3,FS=PM.ty==='draw'?[2]:[f0-1,f0,f0+1].filter(f=>f>=2&&f<=4);
 const up=N.filter(m=>koOf(m)>nowT()),D=[...new Set(up.map(dyOf))];let best=null;
 try{PM.tm='all';PM.lg=new Set();PM.cnt=1;PM.alt=0;for(const d of D){const n=up.filter(m=>dyOf(m)===d).length;for(const f of FS){if(n<f)continue;PM.dy=d;PM.fold=f;const R=pcSolve(),x=R.out[0];if(x&&(!best||x.s>best.s))best={dy:d,fold:f,s:x.s,lg:x.c.map(l=>l.m.lg)};}}
  if(!best)for(const f of FS){PM.dy='';PM.fold=f;const x=pcSolve().out[0];if(x&&(!best||x.s>best.s))best={dy:'',fold:f,s:x.s,lg:x.c.map(l=>l.m.lg)};}}
 finally{Object.assign(PM,sv);}return best;}
function pSolve(){if(PM.auto){const a=pmAuto();if(a){PM.dy=a.dy;PM.fold=a.fold;PM.tm='all';PM.lg=new Set();}const R=pcSolve();R.auto=a;return R;}return pcSolve();}
function pmaker(R,tabs){if(PM.id!==RD.id){pmInit();PM.ap=snapP();}if(PM.ty==='draw'){PM.ty='mix';PM.fold=3;}if(!PM.ap)PM.ap=snapP();if(PM.ap.ty==='draw')PM.ap=snapP();
 const ap=PM.ap,dirty=keyT(snapP())!==keyT(ap),S=withP(ap,pSolve),O=S.out,each=O.length?Math.floor(ap.amt/O.length/100)*100:0,sum=each*O.length,st=TY.find(t=>t[0]===PM.ty);
 const re=f=>()=>{f();const y=$('sc').scrollTop;mem();SC(0,y);},opt=(t,sub,o,f)=>{const b=btn('',t,re(f));if(sub)b.append(E('small','',sub));b.setAttribute('aria-pressed',String(o));return b;},set=v=>{PM.amt=Math.max(1000,Math.min(100000,v));PM.cnt=Math.min(PM.cnt,Math.floor(PM.amt/1000));};
 const toPk=()=>setTimeout(()=>{const e=$('mem').querySelector('.rs');if(e)$('sc').scrollTop+=e.getBoundingClientRect().top-$('sc').getBoundingClientRect().top;},30);
 const show=()=>aiLoad('AI가 다시 생각하고 있어요',['바꾼 조건 읽는 중','경기마다 다시 따져 보는 중','묶을 경기 다시 고르는 중','배당 맞춰 보는 중'],2400,()=>{PM.ap=snapP();mem();toPk();});
 const key=L=>new Set(L.flatMap(x=>x.c.map(l=>l.id+':'+l.j))),nPk=dirty?(()=>{const A=key(O),B=key(pSolve().out);return [...B].filter(z=>!A.has(z)).length;})():0;
 const nCh=(()=>{const a=snapP(),d=[];if(a.ty!==ap.ty)d.push('노리는 방식');if(a.auto!==ap.auto||a.dy!==ap.dy||a.tm!==ap.tm||keyT(a.lg)!==keyT(ap.lg)||keyT(a.kd)!==keyT(ap.kd)||(a.fold!==ap.fold&&a.ty===ap.ty))d.push('경기 고르기');if(keyT(a.F)!==keyT(ap.F)||keyT(a.S)!==keyT(ap.S))d.push('조건');if(a.amt!==ap.amt||a.cnt!==ap.cnt)d.push('금액');return d;})();
 const pkb=()=>dirty?E('div','pkn',E('p','',E('b','',nCh.join('·')+'을 바꿨어요. '+(nPk?'경기 '+nPk+'개가 바뀌어요.':'경기는 그대로예요.')),' 픽 보기를 누르면 AI가 다시 짜요.'),btn('cta pkgo','픽 보기',show)):null;
 const slip=(x,i)=>E('div','mc pslip',E('div','ah',E('b','',O.length>1?(i+1)+'장':'AI 조합'),E('b','big2',x.od.toFixed(2)+'배')),E('p','pw',won(each)+' 사서 맞으면 ',E('b','',won(Math.floor(each*x.od)))),
  ...x.c.map(l=>E('div','lg',E('div','rl',btn('mkn',l.m.h+' : '+l.m.a+' ›',()=>go('one',l.mi)),E('span','',l.od.toFixed(2))),E('b','g2',plainL(l.m,l.g,l.j)),E('span','sub gl',l.m.d+' · '+gameL(l.m,l.g)),dots(Math.min(.95,l.p+Math.max(-.08,Math.min(.08,l.s*.04)))),E('p','ai2',aiSayP(l)),btn('lk','이 경기 빼고 다시 짜기',re(()=>{PM.ban.add(l.id);ap.ban=[...new Set([...ap.ban,l.id])].sort();})))),
  O.length>1?btn('lk','이 장만 저장',()=>svAdd([svProto(x,each)])):null);
 R.replaceChildren(
  E('section','f mk2',tabs,E('p','sub',TTn()),E('h2','','어떻게 노릴까요?'),E('div','ks k4ty',TY.filter(t=>t[0]!=='draw').map(([k,t,d,f])=>opt(t,'',PM.ty===k,()=>{PM.ty=k;PM.fold=f;}))),E('p','sub tyd',st[2]+(PM.ty==='safe'?' · 안전하게도 길게 보면 산 돈보다 적게 돌아와요.':PM.ty==='draw'||PM.ty==='bomb'?' · 잘 안 맞는 대신 크게 노려요. 작은 금액으로만 하세요.':'')),
   (()=>{const up=N.filter(m=>koOf(m)>nowT()),man=f=>()=>{PM.auto=false;f();},
   cn=(k,v)=>up.filter(m=>k==='dy'?dyOf(m)===v:k==='tm'?tmOf(m)===v:m.lg===v).length,
   ch=(t,n,on,f,dis)=>{const b=btn('',t+(n!=null?' '+n:''),re(f));b.setAttribute('aria-pressed',String(on));if(dis){b.disabled=true;}return b;},
   row=(lab,...b)=>E('div','prow',E('span','plab',lab),E('div','fr',...b)),
   D=[...new Set(up.map(dyOf))],LG=[...new Set(up.map(m=>m.lg))].filter(Boolean).sort((a,b)=>cn('lg',b)-cn('lg',a)),A=S.auto,
   fit=up.filter(m=>(!PM.dy||dyOf(m)===PM.dy)&&(PM.tm==='all'||tmOf(m)===PM.tm)&&(!PM.lg.size||PM.lg.has(m.lg))).length;
  return E('section','pick',E('h2','','어떤 경기로 묶을까요?'),
   row('',ch('AI가 알아서',null,!!PM.auto,()=>{PM.auto=!PM.auto;if(PM.auto){PM.dy='';PM.tm='all';PM.lg=new Set();}})),
   PM.auto?E('p','sub pai',A&&ap.auto?'AI가 '+(A.dy?dyLab(A.dy):'모든 날')+' · '+A.fold+'경기 묶음으로 골랐어요'+(A.lg&&A.lg.length?' ('+[...new Set(A.lg.map(lgS))].slice(0,2).join('·')+' 위주)':''):'픽 보기를 누르면 AI가 날짜와 묶는 경기 수를 골라요'):null,
   row('날짜',ch('모든 날',null,!PM.auto&&!PM.dy,man(()=>{PM.dy='';})),...D.map(d=>ch(dyLab(d),cn('dy',d),!PM.auto&&PM.dy===d,man(()=>{PM.dy=d;})))),
   row('시간대',...TMS.map(([k,t])=>ch(t,k==='all'?null:cn('tm',k),!PM.auto&&PM.tm===k,man(()=>{PM.tm=k;}),k!=='all'&&!cn('tm',k)))),
   row('리그',ch('전체',null,!PM.auto&&!PM.lg.size,man(()=>{PM.lg=new Set();})),...LG.map(l=>ch(lgS(l),cn('lg',l),!PM.auto&&PM.lg.has(l),man(()=>{PM.lg.has(l)?PM.lg.delete(l):PM.lg.add(l);})))),
   row('묶는 경기',...[2,3,4].map(f=>ch(f+'경기',null,!PM.auto&&PM.fold===f,man(()=>{PM.fold=f;}),PM.ty==='draw'&&f!==2))),
   row('게임 종류',...['승무패','핸디캡','언더오버'].map(k=>ch(k,null,PM.kd.has(k),()=>{if(PM.kd.has(k)){if(PM.kd.size>1)PM.kd.delete(k);else say('게임 종류는 하나 이상 골라야 해요');}else PM.kd.add(k);})),ch('언더오버 많이',null,PM.S.has('ou'),()=>{PM.S.has('ou')?PM.S.delete('ou'):PM.S.add('ou');})),
   PM.auto?null:E('p','sub pfit','조건에 맞는 시작 전 경기 '+fit+'개'+(fit<PM.fold?' · 묶는 경기 수보다 적어서 조합이 안 나와요':'')));})(),cdBox(PM.F,opt,re,0),pkb()),
  E('section','rs'+(dirty?' dim':''),E('h2','','AI 조합'),pkb(),O.length?E('p','sub',TY.find(t=>t[0]===ap.ty)[1]+' · '+ap.fold+'경기 묶음 · '+O.length+'장 · '+won(sum)+(O.length<ap.cnt?' · 조건에 맞는 조합이 '+O.length+'장뿐이에요':'')):E('p','xn','조건에 맞는 조합이 없어요. 조건을 하나 빼 보세요.'),
   ...O.map(slip),O.length?E('div','k2b',btn('cta o','판매점에서 보기',()=>shopP(O)),btn('cta o','카톡으로 보내기',()=>shareX(shTxtP(O)))):null,
   ap.ban.length?btn('cta o re','뺀 경기 '+ap.ban.length+'개 다시 넣기',re(()=>{PM.ban.clear();ap.ban=[];})):null,btn('cta o re','처음 조합으로 되돌리기',()=>{pmInit();PM.ap=snapP();PM.go=RD.id;const y=$('sc').scrollTop;mem();SC(0,y);}),E('p','sub','사기 전에 베트맨에서 배당을 다시 확인하세요.')),
  E('section','mk3',E('h2','','금액과 장 수'),E('div','am',btn('','−',re(()=>set(PM.amt-1000))),E('b','',won(PM.amt)),btn('','+',re(()=>set(PM.amt+1000)))),E('div','ks k3',[1000,5000,10000,30000,50000].map(v=>opt(won(v),'',PM.amt===v,()=>set(v)))),
   E('p','sub','몇 장으로 나눌까요?'),E('div','ks k4',[1,2,3,5].map(v=>{const lack=S.mx&&v>S.mx,b=opt(v+'장',lack?'경기 부족':won(Math.floor(PM.amt/v/100)*100)+'씩',PM.cnt===v,()=>PM.cnt=v);b.disabled=PM.amt/v<1000||lack;return b;})),S.mx&&ap.cnt>S.mx?E('p','sub cnt-warn','지금 조건에서는 경기가 겹치지 않게 '+S.mx+'장까지만 만들 수 있어서 '+O.length+'장으로 나눴어요.'):null));
 const bar=btn('mb'+(dirty?' mbd':''),'',dirty?show:()=>{if(O.length)svAdd(O.map(x=>svProto(x,each)));else say('저장할 조합이 없어요');});
 if(dirty)bar.append(E('span','',E('b','',nPk?'경기 '+nPk+'개 바뀜':'경기 그대로'),E('small','',' · '+nCh.join('·')+' 바뀜')),E('b','','픽 보기'));else bar.append(E('b','',won(sum||ap.amt)+(O.length>1?' · '+O.length+'장':'')),E('b','',O.length>1?'모두 저장하기':'지금 조합 저장하기'));
 R.append(bar);limWrap(R,bar);flashR(R,'P',O.map(x=>x.c.map(l=>l.id+':'+l.j).join(',')),'.rs .mc');
 if(PM.go!==RD.id)setTimeout(()=>{if(!R.isConnected||PM.go===RD.id||window.__aiL)return;const lim=typeof limOn==='function'&&limOn(),lc=R.limc;if(lim&&lc&&!lc.none&&!lc.can){PM.go=RD.id;mem();return;}
  aiLoad('AI가 '+N.filter(m=>koOf(m)>nowT()).length+'경기를 분석하고 있어요',['지난 경기 기록 불러오는 중','예상 득점 계산하는 중','팀 소식·결장 확인하는 중','배당 따져 보는 중','묶을 경기 고르는 중'],3000,()=>{PM.go=RD.id;if(lim&&lc)lc.go();mem();SC(0,0);});},0);}


/* 공개/비공개와 회원 승인. 지금은 화면만 있고 진짜 로그인은 배포 전에 연결 */
const ACC={open:true,u:null,adm:false,M:[]},DAY=864e5,mon=(t,n=1)=>{const d=new Date(t),k=d.getDate();d.setMonth(d.getMonth()+n);if(d.getDate()!==k)d.setDate(0);return d.getTime();},dF=t=>new Date(t).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric'}),acSt=u=>!u?'out':u.until&&u.until>Date.now()?'on':u.until&&!u.ask?'end':'wait',okAcc=()=>ACC.open||ACC.adm||acSt(ACC.u)==='on';
const acPaint=()=>{hero();if(!$('mem').hidden)mem();else nb('home');},acPrice=()=>won(+String((MF.pass||{}).price||'9900').replace(/[^\d]/g,''));
function acLogin(){ACC.u={name:'나',until:0,ask:false};ACC.adm=false;acPaint();say('로그인했어요');}
/* 상태에 따라 보이는 안내 */
function acBox(){const u=ACC.u,s=acSt(u);if(ACC.open||ACC.adm)return null;
 if(s==='out')return E('div','acb',E('b','h3','이용권이 있으면 모두 쓸 수 있어요'),E('p','','1개월 '+acPrice()+'. 자동으로 돈이 빠져나가지 않아요.'),btn('cta','구글 계정으로 로그인',acLogin),E('p','sub','처음 로그인하면 AI 조합 한 장을 무료로 만들어 볼 수 있어요.'));
 if(s==='on'){const n=Math.ceil((u.until-Date.now())/DAY);return E('div','acb ok',E('b','h3',dF(u.until)+'까지 쓸 수 있어요'),E('p','',n+'일 남았어요.'),limOn()&&D.ok?E('p','',limTxt()+'.'):null,n<=3?btn('cta','한 달 더 쓰기',()=>{u.ask=false;u.until=1;acPaint();}):null,btn('lk','로그아웃',()=>{ACC.u=null;acPaint();}));}
 if(u.ask)return E('div','acb',E('b','h3','승인을 기다리고 있어요'),E('p','',(u.dep||'')+' 이름으로 입금을 확인하면 바로 열려요. 이 화면을 닫아도 괜찮아요.'),btn('lk','보낸 사람 이름 고치기',()=>{u.ask=false;acPaint();}),' ',btn('lk','로그아웃',()=>{ACC.u=null;acPaint();}));
 const q=MF.pass||{},i=E('input','');i.placeholder='입금한 사람 이름';i.setAttribute('aria-label','입금한 사람 이름');i.value=u.dep||'';
 return E('div','acb',E('b','h3',s==='end'?'이용 기간이 끝났어요':'이제 입금만 하면 돼요'),E('p','',s==='end'?'한 달 더 쓰려면 다시 입금해 주세요. 저장한 조합은 그대로 있어요.':'입금을 확인하면 한 달 동안 열려요.'),E('div','ac',E('span','sub',q.bank?q.bank+' · 예금주 '+q.holder:'계좌'),E('strong','',q.acct||'여기에 계좌번호가 나와요'),E('span','','1개월 '+acPrice())),E('label','','누구 이름으로 보냈나요?',i),btn('cta','입금했어요',()=>{const v=i.value.trim();if(!v)return say('보낸 사람 이름을 적어 주세요');u.dep=v;u.ask=true;u.askAt=Date.now();acPaint();SC(0,0);}),btn('lk','로그아웃',()=>{ACC.u=null;acPaint();}));}
/* 맛보기: 이용권 없이 승무패와 승부식을 합쳐 딱 한 장. 로그인한 계정마다 한 번(ACC.u.tr = 고른 종류) */
const tryHas=k=>k==='toto'?D.toto.length>0&&!tClosed(D.toto[0]):D.proto.length>0&&D.proto[0].m.filter(m=>koOf(m)>nowT()).length>2,tryGo=()=>{setR(ACC.u.tr||(tryHas('toto')?'toto':'proto'));go('try');$('new').hidden=true;$('mem').hidden=false;nb('me');},tryBtn=()=>D.ok&&ACC.u&&acSt(ACC.u)==='wait'&&(tryHas('toto')||tryHas('proto'))?(()=>{const b=btn('cta hb','',tryGo);b.append(E('span','',E('b','',ACC.u.tr?'맛보기 조합 다시 보기':'맛보기 해 보기'),E('small','','AI 조합 한 장')),E('span','','무료'));return b;})():null;
function taster(R){const need=()=>say('이용권이 있으면 쓸 수 있어요'),lk=(t,d)=>{const b=btn('lkd','',need);b.append(E('span','',''+t),d?E('small','',d):'');return b;};
 if(!ACC.u.tr){const c=(k,d)=>{const b=btn('cta hb'+(k==='proto'?' o':''),'',()=>{setR(k);aiLoad('AI가 '+(k==='proto'?N.filter(m=>koOf(m)>nowT()).length:N.length)+'경기를 분석하고 있어요',['지난 경기 기록 불러오는 중','예상 득점 계산하는 중','팀 소식·결장 확인하는 중',k==='proto'?'배당 따져 보는 중':'승·무·패 따져 보는 중',k==='proto'?'묶을 경기 고르는 중':'14경기 정리하는 중'],3000,()=>{ACC.u.tr=k;hero();tryGo();SC(0,0);});});b.append(E('span','',E('b','',KN[k]+' 한 장'),E('small','',d)),E('span','','만들기'));return tryHas(k)?b:'';};
  R.replaceChildren(E('section','f',E('div','sub','맛보기'),E('h1','one','AI 조합 한 장 무료'),E('p','sub','승무패와 승부식 중에 하나만 골라 주세요. 한 장만 만들 수 있어요.'),c('toto','14경기 모두 단식, 1,000원'),c('proto','3경기를 묶어서, 1,000원')));return;}
 let body;if(ACC.u.tr==='toto'){MK.id=null;MK.S.clear();MK.F.clear();MK.rt='';MK.O={};MK.ai=false;MK.amt=1000;const S=solve();body=N.map((m,i)=>{const k=S.K[i][0];return E('div','mk',E('b','',m.no+'. '+m.h+' : '+m.a),E('div','oc',O3.map((t,j)=>E('div',j===k?'on':'',E('b','',t)))));});}
 else{pmInit();PM.amt=1000;const x=pcSolve().out[0];PM.id=null;body=x?[E('div','mc',E('div','ah',E('b','','3경기 묶음'),E('b','big2',x.od.toFixed(2)+'배')),E('p','pw','1,000원 사서 맞으면 ',E('b','',won(Math.floor(1000*x.od)))),...x.c.map(l=>E('div','lg',E('span','sub',l.m.d+' · '+l.g[5]+'번'),E('span','',l.m.h+' : '+l.m.a),E('b','g2',plainL(l.m,l.g,l.j)),E('span','sub gl',gameL(l.m,l.g)+' · '+odt(l.od)),E('p','ai2',''+aiSayP(l)))))]:[E('p','','지금은 묶을 경기가 모자라요.')];}
 R.replaceChildren(E('section','f',E('div','sub','맛보기'),E('h1','one','1,000원 '+KN[ACC.u.tr]+' 조합'),E('p','sub',RD.n+(RD.cl?' · '+RD.cl+' 마감':'')+'. 맛보기 한 장을 다 썼어요.')),E('section','',E('h2','','완성된 AI 조합'),...body,E('p','sub gap','참고용이고 결과를 보장하지 않아요.')),
  E('section','',E('h2','','이용권이 있으면'),E('p','sub','금액을 올리고 조건을 골라서 내 마음대로 바꿀 수 있어요.'),E('div','ks st',lk('금액 고르기','10만 원까지'),lk('조합 여러 개','승무패와 승부식 모두'),lk('경기별 조건','득점력, 기세, 부상 등 '+(CD.flatMap(g=>g[1]).filter(x=>cdN(x[0])).length+(kd==='toto'?SIT.length:0))+'가지'),lk('AI 추천','켜고 끄기'),lk('경기 분석','선발, 결장, 복기'),lk('저장','맞았는지 확인'))),
  E('section','',acBox()));}
function gate(R){R.replaceChildren(E('section','f',E('h1','',{pick:kd==='toto'?'승무패':'승부식',one:'경기 분석',me:'AI 조합',cb:'저장'}[vw]||''),acBox(),acSt(ACC.u)==='on'||vw==='cb'?null:tryBtn(),btn('cta o','첫 화면으로',()=>nav('home'))));}
/* 관리: 주피터님 계정으로 로그인했을 때만 */
let acTab='wait';function adminBox(){const st=m=>m.until>Date.now()?(m.ask?'wait':'on'):m.ask?'wait':'end',c=k=>ACC.M.filter(m=>st(m)===k).length,L=ACC.M.filter(m=>st(m)===acTab),re=f=>()=>{f();const y=$('sc').scrollTop;acPaint();SC(0,y);};
 return E('section','adm',E('h2','','관리'),E('p','sub','이 칸은 관리자에게만 보여요.'),E('div','kd',[[true,'공개'],[false,'비공개']].map(([v,t])=>{const b=btn('',t,re(()=>{ACC.open=v;say(v?'누구나 로그인 없이 볼 수 있어요':'승인된 사람만 볼 수 있어요');}));b.setAttribute('aria-pressed',String(ACC.open===v));return b;})),E('p','',ACC.open?'지금은 누구나 로그인 없이 다 볼 수 있어요.':'지금은 로그인하고 승인받은 사람만 볼 수 있어요.'),
  limBox(re),E('b','h3','회원'),E('div','mt2 t3',[['wait','승인 기다림'],['on','쓰는 중'],['end','기간 끝']].map(([k,t])=>{const b=btn('',t+' '+c(k),re(()=>acTab=k));b.setAttribute('aria-pressed',String(acTab===k));return b;})),
  ...(L.length?L.map(m=>{const next=mon(Math.max(Date.now(),m.until||0)),ok=btn('cta',acTab==='wait'?'입금 확인, 한 달 승인':'한 달 더 주기',re(()=>{m.until=next;m.ask=false;say(m.name+'님 '+dF(next)+'까지 승인했어요');})),no=btn('lk','지금 막기',()=>{if(!no.dataset.s){no.dataset.s=1;no.textContent='한 번 더 누르면 막아요';return;}re(()=>{m.until=1;m.ask=false;say(m.name+'님을 막았어요');})();});return E('div','mc',E('div','ah',E('b','',m.name),E('span','sub',acTab==='wait'?'입금 이름 '+m.dep:m.until>1?dF(m.until)+(acTab==='on'?'까지':' 끝남'):'막음')),ok,acTab==='on'?no:null);}):[E('p','','해당하는 사람이 없어요.')]),E('p','sub','한 달이 지나면 저절로 잠겨요. 따로 막지 않아도 돼요.'));}

/* 회차당 만들 수 있는 조합 개수. 관리자가 정함. 비공개일 때 이용권 있는 사람에게만 걸림. 배포 때 개수는 서버(회원 정보)에 남겨야 함 */
const LIM={on:false,mode:'one',one:10},KN={toto:'승무패',proto:'승부식'},DEV=(()=>{try{return JSON.parse(localStorage.getItem('tb_made'))||{};}catch(e){return{};}})(),own=()=>!ACC.open&&ACC.u?ACC.u:DEV,limSave=()=>{if(own()===DEV)try{localStorage.setItem('tb_made',JSON.stringify(DEV));}catch(e){}},limOn=()=>LIM.on&&!ACC.adm&&(ACC.open||acSt(ACC.u)==='on'),mdL=rid=>{const u=own();u.made=u.made||{};return u.made[rid]=u.made[rid]||[];},
 limWin=()=>{const A=Object.values(own().made||{}).flat().filter(x=>x.at).sort((a,b)=>a.at-b.at);let st=null,K=new Set();A.forEach(x=>{if(st==null||x.at>=st+DAY){st=x.at;K=new Set();}x.keys.forEach(k=>K.add(k));});return st==null||Date.now()>=st+DAY?{n:0,end:null}:{n:K.size,end:st+DAY};},limEnd=()=>{const w=limWin();return w.end?new Date(w.end).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'}):'';},rdOf=k=>(D[k]||[])[0],usedN=k=>rdOf(k)?new Set(mdL(rdOf(k).id).flatMap(x=>x.keys)).size:0,limMax=k=>LIM.one,limLeft=k=>Math.max(0,LIM.one-limWin().n);
const LK=['rt','amt','cnt','ty','fold','tg','ai','tm'],snap=k=>{const o=k==='toto'?MK:PM,s={};LK.forEach(x=>{if(x in o)s[x]=o[x];});['S','F','kd','lg','ban'].forEach(x=>{if(o[x] instanceof Set)s[x]=[...o[x]].sort();});return s;},unsnap=(k,s)=>{const o=k==='toto'?MK:PM;Object.entries(s).forEach(([x,v])=>o[x]=Array.isArray(v)?new Set(v):v);if(k==='toto')MK.O={};};
const limTxt=()=>'24시간 안에 '+limLeft('toto')+'장 더 만들 수 있어요';
/* 승부식은 장수대로, 승무패는 조합 하나를 하나로 셈. 이미 만든 것과 똑같은 조합은 다시 안 셈 */
const cbKeys=k=>{if(k==='proto')return pcSolve().out.map(x=>x.c.map(l=>l.id).sort().join('+'));const o=MK.O;MK.O={};const K=solve().K;MK.O=o;return[K.map(x=>x.join('')).join(' ')];};
/* 조건만 고르고, 단추를 눌러야 조합이 나오게 */
function limWrap(R,bar){if(!limOn())return;const k=kd,L=mdL(RD.id),cur=snap(k),sg=JSON.stringify(cur),at=L.findIndex(x=>JSON.stringify(x.s)===sg),left=limLeft(k),keys=at<0?cbKeys(k):[],old=new Set(L.flatMap(x=>x.keys)),need=keys.filter(x=>!old.has(x)).length,none=at<0&&!keys.length,can=!none&&need<=left,mx=limMax(k),rs=R.querySelector('.rs'),wh='24시간 안에 ',top=()=>setTimeout(()=>{const e=$('mem').querySelector('.rs');if(e)$('sc').scrollTop+=e.getBoundingClientRect().top-$('sc').getBoundingClientRect().top;},0),re=()=>{const y=$('sc').scrollTop;mem();SC(0,y);top();};
 const past=L.length>(at>=0?1:0)?E('div','lm',E('b','','이번 회차에 만든 조합'),E('div','ks st',...L.map((q,i)=>{const x=q.s,n=(x.F||[]).length+(k==='toto'?(x.S||[]).length+(x.rt?1:0):0),b=btn('',(i+1)+'번 · '+won(x.amt),()=>{unsnap(k,x);re();});b.append(E('small','',k==='toto'?(n?'조건 '+n+'개':'조건 없이'):(TY.find(t=>t[0]===x.ty)||[])[1]+' · '+q.keys.length+'장'));b.setAttribute('aria-pressed',String(i===at));return b;})),E('p','sub','다시 보는 건 안 세요.')):null;
 if(at>=0){rs.firstElementChild.after(...[E('p','sub',(left?wh+left+'장 더 만들 수 있어요.':'24시간 동안 만들 수 있는 10장을 다 썼어요.')+' 칸을 직접 고치는 건 장수에 안 들어가요.')].filter(x=>k==='toto'||(x.textContent=left?wh+left+'장 더 만들 수 있어요.':'24시간 동안 만들 수 있는 10장을 다 썼어요.',true)));if(past)rs.append(past);return;}
 const go1=()=>{if(!can)return;L.push({s:cur,keys,at:Date.now()});limSave();re();};R.limc={can,none,go:()=>{if(can){L.push({s:cur,keys,at:Date.now()});limSave();}}};
 const few=k==='proto'&&!can&&!none&&left>0;
 rs.replaceChildren(E('h2','',none?'조건에 맞는 조합이 없어요':left||can?'이대로 만들까요?':'24시간 동안 10장을 다 만들었어요'),...(none?[E('p','','게임 종류나 상황을 조금 풀어 보세요. 장수는 줄지 않아요.')]:can?[E('p','',(need?(k==='proto'?need+'장을 만들어요. ':'')+'24시간에 '+mx+'장 중 '+left+'장 남았어요.':'이미 만든 조합과 같아서 장수가 줄지 않아요.')),btn('cta',k==='proto'?'AI 조합 '+keys.length+'장 만들기':'AI 조합 만들기',go1),E('p','sub gap',k==='proto'?'만든 장수만큼 줄어요. 위에서 다 고른 다음에 눌러 주세요.':'위에서 다 고른 다음에 눌러 주세요. 누를 때마다 한 장씩 줄어요.')]:few?[E('p','',need+'장을 만들려면 '+need+'장이 남아 있어야 하는데 '+left+'장 남았어요.'),btn('cta',left+'장으로 줄이기',()=>{PM.cnt=left;re();})]:[E('p','','24시간에 만들 수 있는 '+mx+'장을 모두 만들었어요. '+limEnd()+'부터 다시 10장을 만들 수 있어요.')]),...[past].filter(Boolean));
 const b2=btn('mb','',can?go1:top);b2.append(E('b','',won(cur.amt)),E('span','',left+'장 남음'),E('b','',can?(k==='proto'?keys.length+'장 만들기':'조합 만들기'):none?'조건 바꾸기':few?'장수 줄이기':'만든 조합 보기'));bar.replaceWith(b2);}
function limBox(re){return E('div','lma',E('b','h3','조합 장수 기본 규칙'),E('p','',LIM.on?'승무패와 승부식을 합쳐 24시간에 10장까지 만들 수 있어요.':'지금은 장수 제한을 쓰지 않아요. 진짜 로그인을 붙일 때 켤 예정이에요.'),E('p','sub','첫 장을 만든 때부터 24시간이 지나야 다시 10장으로 채워져요. 승무패는 한 번 만들 때마다 1장, 승부식은 장수대로 세요. 이미 만든 조합을 다시 보는 건 안 세요. 관리자는 세지 않아요.'));}

/* 첫 화면: 회차 고르기와 바로 시작 */
function start(k,f){setR(k);if(k==='toto'){MK.id=null;maker(E('div'),'');}else pmInit();if(f)f();go('me');nb('me');$('new').hidden=true;$('mem').hidden=false;if(f)setTimeout(()=>{const e=$('mem').querySelector('.rs');if(e)$('sc').scrollTop+=e.getBoundingClientRect().top-$('sc').getBoundingClientRect().top;},0);}
function hero(){const T=D.ok?D.toto[0]:null,P=D.ok?D.proto[0]:null,left=P?P.m.filter(m=>koOf(m)>nowT()).length:0,B=[];
 const big=(r,t,k,o)=>{const b=btn('cta hb'+(o?' o':''),'',()=>start(k));b.append(E('span','',E('b','',r.n),E('small','',t)),E('span','','조합 짜기'));return b;};
 if(T)B.push(tClosed(T)?E('div','cta hb o hx',E('span','',E('b','',T.n),E('small','',(T.cl?T.cl+' ':'')+'마감됐어요')),E('span','','다음 회차 기다림')):big(T,'14경기'+(T.cl?' · '+T.cl+' 마감':''),'toto',0));if(P)B.push(big(P,left?left+'경기 남음':'모두 시작했어요','proto',1));
 if(D.ok&&!B.length)B.push(E('p','','지금 올라온 회차가 없어요. 새 회차가 나오면 여기에 올라와요.'));if(!D.ok)B.push(btn('cta','입장 코드 넣고 시작하기',()=>$('join').scrollIntoView()));$('hs').replaceChildren(...(okAcc()?B:[tryBtn()].filter(Boolean)),...[acBox()].filter(Boolean));{const o=$('new').querySelector('.adm');if(o)o.remove();if(ACC.adm)$('new').firstElementChild.after(adminBox());}
 const Q=[];if(T&&!tClosed(T))Q.push(['1,000원 승무패','14경기 모두 단식','toto',()=>{MK.amt=1000;}],['8,000원 승무패','헷갈리는 경기는 복수로','toto',()=>{MK.amt=8000;}],['16,000원 승무패','복수·트리플 넉넉하게','toto',()=>{MK.amt=16000;}]);
 if(P&&left>2)Q.push(['안전하게 두 경기','승부식 5,000원','proto',()=>{PM.amt=5000;PM.ty='safe';PM.fold=2;}],['만 원씩 세 장','승부식 30,000원','proto',()=>{PM.amt=30000;PM.cnt=3;}]);
 $('hq').hidden=!Q.length||!okAcc();$('hq').querySelector('.sub').textContent=limOn()?'누르면 그대로 골라 드려요. 만들기는 다음 화면에서 눌러요.':'누르면 조합이 바로 나와요.';$('hqb').replaceChildren(...Q.map(([t,d,k,f])=>{const b=btn('',t,()=>start(k,f));b.append(E('small','',d));return b;}));}

/* 저장: 이 휴대폰에만 남김. 결과는 AEGIS가 보낸 끝난 회차 점수(D.R)로 맞춰 봄 */
let SVM=null;const svG=()=>{if(SVM)return SVM;try{SVM=JSON.parse(localStorage.getItem('atb_saved')||'null');}catch(e){}return SVM=Array.isArray(SVM)?SVM:[];},SVX=100,SVW=80,svP=L=>{SVM=L.slice(0,SVX);try{localStorage.setItem('atb_saved',JSON.stringify(SVM));}catch(e){}};
const svKey=x=>x.rid+'|'+x.amt+'|'+x.l.map(l=>l.h+(l.t||'')+(l.ln||'')+(l.k||[l.j]).join('')).join(',');
function svAdd(A){const L=svG(),N0=A.filter(x=>!L.some(y=>svKey(y)===svKey(x)));if(!N0.length)return say('이미 저장한 조합이에요. 같은 픽은 한 번만 저장돼요');svP(N0.concat(L));const T=svG().length;say((N0.length>1?N0.length+'장을 저장했어요':'저장했어요')+(T>=SVW?'. 저장한 조합이 '+T+'장이에요. 내 조합에서 끝난 회차를 지워 주세요':''));}
const svToto=(K,c)=>({kind:'toto',rid:RD.id,n:RD.n,at:Date.now(),amt:c*1000,l:N.map((m,i)=>({h:m.h,a:m.a,d:m.d,k:K[i].slice()}))}),svProto=(x,each)=>({kind:'proto',rid:RD.id,n:RD.n,at:Date.now()+Math.random(),amt:each,od:+x.od.toFixed(2),l:x.c.map(l=>({h:l.m.h,a:l.m.a,d:l.m.d,t:l.g[0],ln:l.g[1],j:l.j,od:l.od,no:l.g[5]}))});
let SVF=0;
const svM=(rid,l)=>{const X=(D.X||[]).find(r=>r.id===rid),a=X&&X.m.find(m=>m.h===l.h&&m.a===l.a);if(a&&(a.s||a.y!=null))return a;const R=(D.R||[]).find(r=>r.id===rid),b=R&&R.m.find(m=>m.h===l.h&&m.a===l.a);return b&&b.s?b:null;};
function svRes(x){const S=x.fr||x.l.map(l=>{const m=svM(x.rid,l);if(!m)return{s:null,y:null};if(!m.s)return{s:null,y:x.kind==='toto'?l.k.includes(m.y):l.t==='승무패'?l.j===m.y:null};const[p,q]=m.s,y=x.kind==='toto'?l.k.includes(p>q?0:p<q?2:1):okS([l.t,l.ln],l.j,p,q);return{s:m.s,y};}),n=S.filter(z=>z.y===true).length,w=S.filter(z=>z.y===null).length,b=S.length-n-w;
 if(!x.fr&&!x.ex&&S.length&&S.every(z=>z.y!==null)){x.fr=S;SVF=1;}
 return{S,n,w,b,st:x.kind==='toto'?(w?'wait':n>=11?'y':'x'):b?'x':w?'wait':'y'};}
function svCard(x,open){const r=svRes(x),t=new Date(x.at),to=x.kind==='toto',lab=r.st==='wait'?'결과 기다리는 중':to?(r.n===14?'1등':r.n===13?'2등':r.n===12?'3등':r.n===11?'4등':r.n+'개 맞음'):r.st==='y'?'맞았어요':'빗나감';
 const del=btn('lk','지우기',()=>{if(del.dataset.s){svP(svG().filter(y=>y!==x));const y=$('sc').scrollTop;mem();SC(0,y);}else{del.dataset.s=1;del.textContent='한 번 더 누르면 지워요';}});
 const rows=x.l.map((l,i)=>{const z=r.S[i];return E('div','sl'+(z.y===true?' y':z.y===false?' x':''),E('div','',E('span','',(to?(i+1)+'. ':(l.no?l.no+' ':''))+l.h+' : '+l.a),to?E('b','bk',bok(l.k)):E('b','',markL([l.t,l.ln],l.j)+' · '+l.od.toFixed(2)),l.t!=='승무패'?E('small','svt',l.t+(l.ln?' '+l.ln:'')):null),E('div','sr',z.s?E('b','ls',z.s[0]+' : '+z.s[1]):E('small','',l.d),z.y===null?null:E('b','p '+(z.y?'y':'x'),z.y?'적중':'빗나감')));});
 const body=to?(()=>{const d=E('details','',E('summary','','14경기 보기'),...rows);return d;})():E('div','',...rows);
 return E('div','mc sv sv-'+x.kind+' st-'+r.st,E('div','ah',E('b','',x.n+(x.ex?' (예시)':'')),E('b','p '+(r.st==='wait'?'z':r.st),lab)),E('div','sub',t.toLocaleString('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})+' 저장'),
  E('p','ntb',NOTB),E('div','rcp',...(to?[E('div','',E('span','','구입 금액'),E('b','',won(x.amt))),E('div','',E('span','','조합 수'),E('b','',x.l.reduce((a,l)=>a*l.k.length,1)+'조합'))]:[E('div','',E('span','','예상 적중배당률'),E('b','',x.od.toFixed(2)+'배')),E('div','',E('span','','구입 금액'),E('b','',won(x.amt))),E('div','',E('span','',r.st==='y'?'받는 돈':'예상 적중금'),E('b','big3',won(Math.floor(x.amt*x.od))))])),
  r.w&&r.w<x.l.length?E('p','sub','지금까지 '+r.n+'개 맞고 '+r.b+'개 빗나갔어요.'):null,to&&r.st==='y'?E('p','sub','당첨금은 베트맨에서 확인하세요.'):null,body,del);}
const bokS=x=>{const k=x.l.map(l=>l.k.length);return '단식 '+k.filter(v=>v===1).length+' · 복수 '+k.filter(v=>v===2).length+' · 트리플 '+k.filter(v=>v===3).length;};const svRn=x=>(x.kind==='toto'?'승무패 ':'승부식 ')+String(x.rid||'').split('_')[1]+'회';
function svDel(t,f){const b=btn('lk sdel',t,()=>{if(b.dataset.s){const y=$('sc').scrollTop;svP(svG().filter(x=>!f(x)));mem();SC(0,y);say('지웠어요');}else{b.dataset.s=1;b.textContent='한 번 더 누르면 지워요';}});return b;}
/* 경기 결과: 회차를 골라 점수와 AI가 고른 것의 적중을 봄. 점수는 PC가 새 자료를 올릴 때 바뀜 */
const RS={i:0,more:false,f:'all'};
function results(R){const L=D.X||[];if(!L.length)return results0(R);
 if(RS.i>=L.length)RS.i=0;const rr=L[RS.i],M=rr.m,to=rr.kind==='toto',dn=m=>!!(m.s||m.y!=null),end=M.filter(dn).length,now=nowT();
 const ys=(x,y)=>x>y?0:x<y?2:1,O=['홈 승','무','원정 승'];
 const gOut=(g,m)=>{if(!m.s)return g[0]==='승무패'&&m.y!=null?O[m.y]:null;const[x,y]=m.s;if(g[0]==='언더오버'){const t=x+y,l=lineN(g);return t>l?'오버':t<l?'언더':'기준과 같음';}return O[ys(x+(g[0]==='핸디캡'?lineN(g):0),y)];};
 const SV=svG().filter(x=>x.rid===rr.id),mine=m=>SV.flatMap(x=>x.l.filter(l=>l.h===m.h&&l.a===m.a).map(l=>({lab:to?bok(l.k):(l.t==='승무패'?'':l.t+(l.ln?' '+l.ln:'')+' ')+outN([l.t,l.ln],l.j),y:svRes(x).S[x.l.indexOf(l)].y}))).filter((z,i,A)=>A.findIndex(w=>w.lab===z.lab)===i);
 const F=M.filter(m=>RS.f==='all'?1:RS.f==='d'?dn(m):RS.f==='w'?!dn(m):mine(m).length),V=RS.more?F:F.slice(0,20);
 const fb=(k,t,n)=>{const b=btn('',t+' '+n,()=>{RS.f=k;RS.more=false;mem();});b.setAttribute('aria-pressed',String(RS.f===k));return b;};
 const st=m=>dn(m)?null:m.k&&m.k<=now?'진행 중':'경기 전';
 const svBox=SV.length?E('section','rsv',E('h2','','내 조합 '+SV.length+'장'),...SV.map(x=>{const q=svRes(x),lab=q.st==='wait'?(to?q.n+'개 맞음 · 기다리는 중':q.n+'/'+q.S.length+' 맞음 · 기다리는 중'):to?(q.n===14?'1등':q.n===13?'2등':q.n===12?'3등':q.n===11?'4등':q.n+'개 맞음'):q.st==='y'?'적중':'빗나감';return E('details','svx',E('summary','',E('span','',(to?bokS(x):x.l.length+'경기 · '+x.od.toFixed(2)+'배')+' · '+won(x.amt)),E('b','p '+(q.st==='wait'?'z':q.st==='y'?'y':'x'),lab)),svCard(x));})):E('p','sub rsv0','이 회차에 저장한 내 조합이 없어요.');
 R.replaceChildren(E('section','f',E('h1','','경기 결과'),E('p','sub','지난 회차와 지금 진행 중인 회차의 경기 결과예요. 점수는 새 자료가 올라올 때 바뀌어요.'),
  E('div','ch rch',L.map((x,i)=>{const e=x.m.filter(dn).length,b=btn('',x.n,()=>{RS.i=i;RS.more=false;RS.f='all';mem();});b.append(E('small','',(x.cur?'진행 중 · ':'지난 회차 · ')+(e===x.m.length?'모두 끝남':e+'/'+x.m.length+' 끝남')));b.setAttribute('aria-pressed',String(i===RS.i));return b;})),
  svBox,
  E('div','mt2 rflt',fb('all','전체',M.length),fb('d','끝난 경기',end),...(end<M.length?[fb('w','경기 전·진행 중',M.length-end)]:[]),...(SV.length?[fb('m','내 조합 경기',M.filter(m=>mine(m).length).length)]:[])),
  ...V.map(m=>{const my=mine(m),gs=to?[['승무패','',m.no]]:(m.g||[]);return E('div','mc rsc',E('div','sub',(to?m.no+'경기 · ':'')+m.d+(m.lg?' · '+m.lg:'')),E('div','rsl',E('span','',m.h),E('b','rss'+(m.s?'':' z'),m.s?m.s[0]+' : '+m.s[1]:m.y!=null?O[m.y]:st(m)),E('span','',m.a)),
   E('div','rgo',...gs.map(g=>{const o=gOut(g,m);return E('div','rgx'+(o?'':' z'),E('span','',(to?'':g[2]+' ')+(g[0]==='승무패'?'승무패':g[0]+' '+g[1])),E('b','',o||'–'));})),
   my.length?E('div','rsp',E('small','','내 조합'),...my.map(z=>E('span','p '+(z.y==null?'z':z.y?'y':'x'),(z.y==null?'':z.y?'':'')+z.lab))):null);}),
  F.length>V.length?btn('cta o','나머지 '+(F.length-V.length)+'경기 더 보기',()=>{RS.more=true;mem();}):null,
  F.length?null:E('p','sub','해당하는 경기가 없어요.'),
  E('p','sub','결과는 참고용이에요. 정확한 결과와 당첨은 베트맨에서 확인하세요.')));}
function results0(R){const L=D.R||[];if(!L.length){R.replaceChildren(E('section','f',E('h1','','경기 결과'),E('p','','아직 올라온 결과가 없어요. 경기가 끝나고 새 자료가 올라오면 여기에 보여요.'),btn('cta o','첫 화면으로',()=>nav('home'))));return;}
 if(RS.i>=L.length)RS.i=0;const rr=L[RS.i],M=rr.m,end=M.filter(m=>m.s).length,P=M.flatMap(m=>m.s?m.p:[]),H=P.filter(q=>q[1]).length,dn=end===M.length;
 const F=M.filter(m=>RS.f==='all'?1:RS.f==='y'?m.s&&m.p.some(q=>q[1]):RS.f==='x'?m.s&&m.p.length&&!m.p.some(q=>q[1]):!m.s),V=RS.more?F:F.slice(0,12);
 const fb=(k,t,n)=>{const b=btn('',t+' '+n,()=>{RS.f=k;RS.more=false;mem();});b.setAttribute('aria-pressed',String(RS.f===k));return b;};
 R.replaceChildren(E('section','f',E('h1','','경기 결과'),E('p','sub','끝난 경기 점수와 AI가 고른 것이 맞았는지 보여 줘요. 점수는 새 자료가 올라올 때 바뀌어요.'),
  E('div','ch rch',L.map((x,i)=>{const e=x.m.filter(m=>m.s).length,b=btn('',x.n,()=>{RS.i=i;RS.more=false;RS.f='all';mem();});b.append(E('small','',e===x.m.length?'끝남':e+'/'+x.m.length+' 끝남'));b.setAttribute('aria-pressed',String(i===RS.i));return b;})),
  E('div','rsum',E('div','',E('b','',end+'/'+M.length),E('span','',dn?'모두 끝남':'끝난 경기')),E('div','',E('b','',H+'/'+P.length),E('span','','AI가 고른 것 적중')),E('div','',E('b','',P.length?Math.round(H/P.length*100)+'%':'–'),E('span','','적중률'))),
  E('div','mt2 rflt',fb('all','전체',M.length),fb('y','맞힌 경기',M.filter(m=>m.s&&m.p.some(q=>q[1])).length),fb('x','빗나간 경기',M.filter(m=>m.s&&m.p.length&&!m.p.some(q=>q[1])).length),...(dn?[]:[fb('w','점수 없음',M.length-end)])),
  ...V.map(m=>E('div','mc rsc',E('div','sub',m.d),E('div','rsl',E('span','',m.h),E('b','rss'+(m.s?'':' z'),m.s?m.s[0]+' : '+m.s[1]:'점수 없음'),E('span','',m.a)),
   m.p.length?E('div','rsp',E('small','','AI가 고른 것'),...m.p.map(q=>E('span','p '+(!m.s?'z':q[1]?'y':'x'),(m.s?(q[1]?'':''):'')+q[0]))):null,
   m.s&&m.w?E('p','ai2',''+m.w):null)),
  F.length>V.length?btn('cta o','나머지 '+(F.length-V.length)+'경기 더 보기',()=>{RS.more=true;mem();}):null,
  F.length?null:E('p','sub','해당하는 경기가 없어요.'),
  E('p','sub','지난 결과는 참고용이에요. 앞으로의 결과를 보장하지 않아요.')));}
let SVT=null;
function saver(R){const L=svG(),G=[];L.forEach(x=>{let g=G.find(g=>g.rid===x.rid);if(!g)G.push(g={rid:x.rid,kind:x.kind,L:[]});g.L.push(x);});G.forEach(g=>g.done=g.L.every(x=>svRes(x).st!=='wait'));if(SVF){SVF=0;svP(L);}
 const nd=G.filter(g=>g.done).reduce((a,g)=>a+g.L.length,0),full=L.length>=SVW,cnt=k=>G.filter(g=>k==='hit'?g.done:!g.done&&g.kind===k).reduce((a,g)=>a+g.L.length,0);
 if(!SVT)SVT=L.length?(G.some(g=>!g.done&&g.kind===L[0].kind)?L[0].kind:cnt('toto')?'toto':cnt('proto')?'proto':'hit'):'toto';
 const TB=[['toto','승무패'],['proto','승부식'],['hit','적중 확인']],tabs=E('div','kd svtab',TB.map(([k,t])=>{const b=btn('',t+' '+cnt(k),()=>{SVT=k;mem();SC(0,0);});b.setAttribute('aria-pressed',String(SVT===k));return b;}));
 const GG=G.filter(g=>SVT==='hit'?g.done:!g.done&&g.kind===SVT),XL=GG.flatMap(g=>g.L),A=XL.map(x=>svRes(x).st),c=k=>A.filter(x=>x===k).length;
 const card=g=>{const d=E('details','svg svg-'+g.kind+(g.done?' done':''),E('summary','',E('b','',svRn(g.L[0])),E('span','sub',g.L.length+'장 · '+(g.done?'끝난 회차':'결과 기다리는 중'))),...g.L.map(x=>svCard(x)),svDel('이 회차 '+g.L.length+'장 모두 지우기',x=>x.rid===g.rid));d.open=GG.length===1||(!g.done&&GG.indexOf(g)===0);return d;};
 const empty=SVT==='hit'?'아직 결과가 나온 조합이 없어요. 경기가 끝나면 저장한 조합이 여기로 옮겨 와요.':(SVT==='toto'?'승무패':'승부식')+' 조합 중 결과를 기다리는 게 없어요.';
 R.replaceChildren(E('section','f',E('h1','','내 조합'),L.length?tabs:null,
  L.length?(SVT==='hit'?E('div','sg sg2',...[['y','맞음'],['x','빗나감']].map(([k,t])=>E('div','',E('b','',String(c(k))),E('span','',t)))):E('div','sg sg1',E('div','',E('b','',String(XL.length)),E('span','','결과 기다리는 중')))):null,
  !L.length?E('p','','아직 저장한 조합이 없어요. 승무패·승부식 탭에서 AI 조합을 짜고 저장을 누르면 여기에 모여요.'):null,
  full?E('div','svw',E('b','','저장한 조합이 '+L.length+'장이에요'),E('p','',SVX+'장이 넘으면 가장 오래된 조합부터 저절로 지워져요. 끝난 회차를 지워서 자리를 만들어 주세요.'),nd?svDel('끝난 회차 '+nd+'장 모두 지우기',x=>G.some(g=>g.done&&g.rid===x.rid)):E('p','sub','아직 끝난 회차가 없어요.')):null,
  !full&&nd&&SVT==='hit'?E('div','svd',E('span','','끝난 회차 조합 '+nd+'장'),svDel('모두 지우기',x=>G.some(g=>g.done&&g.rid===x.rid))):null,
  L.length?null:btn('cta','AI 조합 짜러 가기',()=>{setR('toto');go('me');}),
  L.length&&!GG.length?E('p','sub sv0',empty):null,
  ...GG.map(card),
  L.length?E('p','sub svn','조합은 '+SVX+'장까지 저장돼요. 지금 '+L.length+'장이에요. 결과는 경기가 끝나고 새 자료가 올라오면 저절로 바뀌어요. 이 휴대폰에만 저장돼요.'):null));}

/* 2026-12-30 ① 승무패 마감: 마감 시각(RD.cl)이 지나면 조합을 못 만듦. 시각이 없으면 첫 경기 시작 시각 */
function clT(r){const x=r&&r.cl&&String(r.cl).match(/(\d+)월\s*(\d+)일\s*(오전|오후|낮|밤|저녁|새벽)?\s*(\d+)시(?:\s*(\d+)분)?/);if(!x)return null;let h=+x[4],ad=0;if(/오후|밤|저녁/.test(x[3]||'')&&h<12)h+=12;else if(x[3]==='낮'&&h<11)h+=12;if(h>=24){h-=24;ad=864e5;}const b=new Date(MF.at||Date.now()),y=b.getFullYear()+(+x[1]<b.getMonth()+1-6?1:0);return Date.parse(y+'-'+String(x[1]).padStart(2,'0')+'-'+String(x[2]).padStart(2,'0')+'T'+String(h).padStart(2,'0')+':'+String(x[5]||0).padStart(2,'0')+':00+09:00')+ad;}
const tClosed=r=>{if(!r||!/^toto/.test(r.id||''))return false;const t=clT(r)??(r.m&&r.m.length?Math.min(...r.m.map(koOf)):null);return t!=null&&t<=nowT();};
function mkClosed(R,tabs){const P=D.proto[0],ok=P&&P.m.some(m=>koOf(m)>nowT());R.replaceChildren(E('section','f',E('h1','','AI 조합'),tabs,E('div','an',E('h2','',RD.n+'는 마감됐어요'),E('p','',(RD.cl?RD.cl+'에 마감됐어요. ':'')+'이 회차로는 조합을 더 만들 수 없어요. 다음 회차가 올라오면 다시 만들 수 있어요.'),E('p','sub','경기 분석은 계속 볼 수 있어요.')),ok?btn('cta','승부식 조합 짜기',()=>{setR('proto');go('me');}):null,btn('cta o','경기 분석 보기',()=>go('pick'))));}
/* 2026-12-30 ③ AI 득점 계산: 배당을 안 쓰고 지난 경기 기록만으로 계산한 승·무·패 (m.sr = 100번 중 몇 번) */
const SRW=[[70,'많이 유리','y'],[60,'유리','y'],[50,'조금 유리','y'],[45,'반반','z'],[0,'모르겠음','z']],SRDW=[[27,'높은 편'],[25,'보통'],[22,'조금 낮음'],[0,'잘 안 비김']],srTop=p=>{const b=p.indexOf(Math.max(...p));return[b,SRW.find(x=>p[b]>=x[0])];},t10=v=>(v/10).toFixed(1);
function srHead(m){const p=m.sr,[b,w]=srTop(p),T=[m.h,'무승부',m.a];return w[1]==='모르겠음'?'어느 쪽도 뚜렷하지 않음':(b===1?'무승부':T[b])+', '+w[1];}
function srBx(m){const p=m.sr;if(!p)return null;const[b,w]=srTop(p),T=[m.h,'무승부',m.a];
 return E('div','ai srb',E('div','ah',E('span','sub','AI 득점 계산')),E('div','aj',srHead(m)),
  E('p','',b===1?'10번 중 '+t10(p[1])+'번 비김 · '+t10(100-p[1])+'번은 승부가 남':T[b]+': 10번 중 '+t10(p[b])+'번 이김 · '+t10(100-p[b])+'번은 비기거나 짐'),
  E('div','oc',O3.map((n,j)=>E('div',j===b?'lo2':'',E('span','',n),E('b','',t10(p[j]))))),
  E('p','sub','무승부는 '+SRDW.find(x=>p[1]>=x[0])[1]+'. 10번 붙는다고 칠 때 몇 번인지예요. 배당은 안 쓰고 지난 경기 기록만으로 계산했어요.'));}
const ga=w=>{const c=w.charCodeAt(w.length-1);return w+(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?'이':'가');};
const WKO=['빠진 주전','최근 홈 / 원정','한 경기 넣은 골','선발 공격진 골·도움','최근 10경기','한 경기 먹힌 골','최근 맞대결','순위'];
function weakOf(m){if(!m.c)return null;const P=prob(m),f=P[0]>=P[2]?0:2,os=f?'H':'A',F=f?m.a:m.h,O=f?m.h:m.a,oh=f===2,R=[],wl=v=>{const q=String(v).match(/(\d+)승(\d+)무(\d+)패/);return q?(+q[1])-(+q[3]):0;};
 if(m.ai&&m.ai.kr)m.ai.kr.forEach(z=>{if(z.s!=null&&z.s!==f&&!/^예시/.test(z.t))R.push(String(z.t).replace(/[.]$/,''));});
 const fv=x=>f?x[3]:x[2],ov=x=>f?x[2]:x[3];
 const T={'최근 홈 / 원정':x=>wl(ov(x))>=0?ga(O)+(oh?' 최근 홈에서 강해요':' 최근 원정에서 잘 버텨요')+' ('+ov(x)+')':eun(F)+' 최근 '+(f?'원정':'홈')+' 성적이 더 안 좋아요 ('+fv(x)+')','빠진 주전':x=>F+' 쪽 빠진 주전이 더 많아요 ('+fv(x)+')','한 경기 넣은 골':x=>ga(O)+' 골을 더 많이 넣어요 (경기당 '+ov(x)+'골)','선발 공격진 골·도움':x=>O+' 선발 공격진이 더 날카로워요 ('+ov(x)+')','최근 10경기':x=>wl(ov(x))>=0?ga(O)+' 요즘 흐름이 더 좋아요 ('+ov(x)+')':eun(F)+' 요즘 흐름이 더 안 좋아요 ('+fv(x)+')','한 경기 먹힌 골':x=>ga(O)+' 실점을 더 적게 해요 (경기당 '+ov(x)+'골)','최근 맞대결':x=>'최근 맞대결은 '+ga(O)+' 앞서요 ('+ov(x)+')','순위':x=>ga(O)+' 순위가 더 높아요 ('+ov(x)+')'};
 m.c.filter(x=>x[4]===os&&T[x[0]]).sort((a,b)=>WKO.indexOf(a[0])-WKO.indexOf(b[0])).forEach(x=>R.push(T[x[0]](x)));
 return{F,f,L:R.slice(0,2)};}
const srLine=m=>{const w=weakOf(m);if(!w)return null;return E('div','wk',E('span','sub',(w.f?'원정팀 ':'홈팀 ')+ga(w.F)+' 패할 수도 있는 상황'),w.L.length?E('ul','',w.L.map(t=>E('li','',t))):E('p','','기록에서 밀리는 부분이 없어요'));};
/* 2026-12-30 ② 조건 힘: 기록상 잘 맞았던 조건은 세게, 오히려 안 좋았던 조건은 약하게 */
const CW={'득점력':1.5,'해외 배당 흐름':1.5,'박빙 승부':1.5,'기록상 유리한 팀':1.25,'상대 전적':.5,'부상·결장':.5};

/* 2026-12-30 조건 단추에 켜면 몇 경기가 바뀌는지 미리 보여 줌 */
function cdEff(F,sig){const now=sig(),o={};CD.flatMap(g=>g[1].map(x=>x[0])).forEach(n=>{if(!cdN(n))return;const had=F.has(n);had?F.delete(n):F.add(n);const t=sig();had?F.add(n):F.delete(n);o[n]=now.filter((x,i)=>x!==t[i]).length;});return o;}
function sitEff(){const now=sigT(),o={};SIT.forEach(([k])=>{const had=MK.S.has(k),pz=v=>[k,...(k==='avoid'?['top']:[])].forEach(x=>v?MK.S.add(x):MK.S.delete(x));pz(!had);const t=sigT();pz(had);o[k]=now.filter((x,i)=>x!==t[i]).length;});return o;}
const sigT=()=>solve().K.map(k=>k.join('')),sigP=()=>{const L=new Map();pcSolve().out.forEach(x=>x.c.forEach(l=>L.set(l.m.no,l.g[0]+l.j)));return N.map(m=>L.get(m.no)||'');};

/* 2026-12-30 정배당이 아주 강한 경기(이길 확률 55% 이상)는 조건으로 안 바뀜. 승무패는 이변 노리기, 승부식은 이변 하나 섞기를 켜면 풀림 */
const SF=.55,strongF=m=>{const P=prob(m);return Math.max(P[0],P[2])>=SF;},strongP=m=>{const g=m.g&&m.g.find(g=>g[0]==='승무패');if(!g||!g[6].every(x=>x>1))return false;const z=g[6].reduce((a,x)=>a+1/x,0);return Math.max(1/g[6][0],1/g[6][2])/z>=SF;},lockT=m=>strongF(m)&&!MK.S.has('up'),lockP=m=>strongP(m)&&!PM.S.has('mixup');


/* ==== AI로또조합 (2026-12-31) ==== */
let LTD=null,LTS={ord:null,th:null,busy:false,res:null,gen:null,chk:''};
async function ltLoad(){if(LTD)return LTD;try{if(typeof PV_LT!=='undefined')LTD=PV_LT;else{const r=await fetch('data/lotto.json',{cache:'no-store'});LTD=await r.json();}}catch(e){LTD=[];}LTD=(LTD||[]).map(r=>({r:r[0],d:r[1],n:r.slice(2,8),b:r[8]})).sort((a,b)=>a.r-b.r);return LTD;}
const ltCol=v=>v<=10?'#e3a400':v<=20?'#2a6fd0':v<=30?'#d23a3f':v<=40?'#7d838c':'#2f9a4c';
const ltBall=(v,off)=>{const b=E('span','lt-b'+(off?' off':''),String(v));if(!off)b.style.background=ltCol(v);return b;};
const ltBalls=(n,b,hit)=>E('div','lt-bs',n.map(v=>ltBall(v,hit&&!hit.includes(v))),b!=null?[E('span','lt-plus','+'),ltBall(b,hit&&!hit.includes(b))]:null);
const ltRank=(n,d)=>{const h=n.filter(v=>d.n.includes(v)).length;return h===6?1:h===5&&n.includes(d.b)?2:h===5?3:h===4?4:h===3?5:0;};
const ltFeat=n=>{const s=n.reduce((a,b)=>a+b,0),o=n.filter(v=>v%2).length;let c=0;for(let i=1;i<6;i++)if(n[i]-n[i-1]===1)c++;return{s,o,c};};
function ltJudge(n){const L=LTD,k=n.join(','),one=L.find(d=>d.n.join(',')===k),c=[0,0,0,0,0,0];let best=null;L.forEach(d=>{const r=ltRank(n,d);c[r]++;if(r&&r<=4&&(!best||r<best.r||(r===best.r&&d.r>best.d.r)))best={r,d};});return{one,c,best};}
function ltJudgeBox(n){const J=ltJudge(n),last=LTD[LTD.length-1].r,f=ltFeat(n);
 return E('div','lt-box '+(J.one?'bad':'ok'),ltBalls(n),E('p','h3',J.one?''+J.one.r+'회 1등 번호와 똑같아요':'✓ 지금까지 1등으로 나온 적 없는 번호예요'),
  E('p','sub','1~'+last+'회에 이 번호였다면 '+['2등','3등','4등','5등'].map((t,i)=>t+' '+J.c[i+2]+'번').join(' · ')+(J.best?' · 가장 좋았던 건 '+J.best.d.r+'회 '+['','1등','2등','3등','4등'][J.best.r]:'')),
  E('p','sub','합계 '+f.s+' · 홀 '+f.o+' : 짝 '+(6-f.o)+(f.c?' · 붙은 번호 '+f.c+'쌍':'')));}
function ltGen(cnt){const L=LTD,past=new Set(L.map(d=>d.n.join(','))),out=[],keys=new Set();let t=0;
 while(out.length<cnt&&t<50000){t++;const p=[...Array(45)].map((_,i)=>i+1),n=[];while(n.length<6)n.push(p.splice(Math.floor(Math.random()*p.length),1)[0]);n.sort((a,b)=>a-b);const k=n.join(','),f=ltFeat(n);
  if(keys.has(k)||past.has(k)||f.s<100||f.s>175||f.o<2||f.o>4||f.c>1||n.filter(v=>v<=22).length<2||n.filter(v=>v<=22).length>4||!n.some(v=>v>=32))continue;keys.add(k);out.push(n);}return out;}
function ltSpinner(){const NS='http://www.w3.org/2000/svg',cx=300,cy=300,R=250,RH=214,el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
 if(!LTS.ord)LTS.ord=[...Array(45)].map((_,i)=>i+1);if(LTS.th==null)LTS.th=Math.round(Math.random()*45)*8;
 const svg=el('svg',{viewBox:'0 0 600 600',class:'lt-svg',role:'img','aria-label':'1부터 45까지 번호를 둥글게 놓은 돌림판'});el('circle',{cx,cy,r:R,fill:'none',stroke:'#dfe3e8','stroke-width':2},svg);
 const BG=el('g',{},svg),B={};for(let v=1;v<=45;v++){const g=el('g',{style:'transition:transform .7s ease-in-out,opacity .3s'},BG),ring=el('circle',{cx:0,cy:0,r:21,fill:'none',stroke:'#08723f','stroke-width':4,opacity:0},g);el('circle',{cx:0,cy:0,r:16,fill:ltCol(v)},g);const t=el('text',{x:0,y:1,'text-anchor':'middle','dominant-baseline':'central',fill:'#fff','font-size':14,'font-weight':800},g);t.textContent=v;B[v]={g,ring};}
 const HX=el('g',{},svg),poly=el('polygon',{fill:'rgba(8,114,63,.07)',stroke:'#08723f','stroke-width':3,'stroke-linejoin':'round'},HX),tp=[...Array(6)].map(()=>el('polygon',{fill:'#08723f'},HX));
 const tOut=el('text',{x:cx,y:cy-10,'text-anchor':'middle','dominant-baseline':'central',fill:'#121417','font-size':26,'font-weight':800},svg),tSub=el('text',{x:cx,y:cy+24,'text-anchor':'middle','dominant-baseline':'central',fill:'#565c66','font-size':16},svg);
 const res=E('div','');
 const place=()=>LTS.ord.forEach((v,i)=>{const a=(-90+8*i)*Math.PI/180;B[v].g.style.transform=`translate(${cx+R*Math.cos(a)}px,${cy+R*Math.sin(a)}px)`;});
 const pickN=t=>[...Array(6)].map((_,k)=>{const d=((t+60*k)%360+360)%360;return LTS.ord[Math.round(d/8)%45];});
 function draw(t,fin){const P=[];for(let k=0;k<6;k++){const a=(t+60*k-90)*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a);P.push((cx+RH*ux)+','+(cy+RH*uy));const px=-uy,py=ux,bx=cx+(RH-4)*ux,by=cy+(RH-4)*uy;tp[k].setAttribute('points',`${cx+(RH+11)*ux},${cy+(RH+11)*uy} ${bx+7*px},${by+7*py} ${bx-7*px},${by-7*py}`);}
  poly.setAttribute('points',P.join(' '));const s=pickN(t);for(let v=1;v<=45;v++){const on=s.includes(v);B[v].ring.setAttribute('opacity',on?1:0);B[v].g.style.opacity=on?1:.3;}
  const n=s.slice().sort((a,b)=>a-b);tOut.textContent=n.join(' ');const f=ltFeat(n);tSub.textContent='합계 '+f.s+' · 홀 '+f.o+' : 짝 '+(6-f.o);if(fin){LTS.res=n;res.replaceChildren(ltJudgeBox(n));}}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,snap=t=>Math.round(t/8)*8;
 function go(tg,dur){if(LTS.busy)return;if(reduce||!dur){LTS.th=tg;draw(tg,1);return;}LTS.busy=true;const s=LTS.th,t0=performance.now();(function f(now){const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);LTS.th=s+(tg-s)*e;draw(LTS.th,p>=1);if(p<1)requestAnimationFrame(f);else{LTS.th=tg;LTS.busy=false;}})(t0);}
 const row=E('div','lt-row',btn('m','돌리기',()=>go(snap(LTS.th+720+Math.random()*720),2600)),btn('','번호 섞기',()=>{if(LTS.busy)return;const o=LTS.ord;for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]];}place();draw(LTS.th,1);}),btn('','처음 순서로',()=>{if(LTS.busy)return;LTS.ord=[...Array(45)].map((_,i)=>i+1);place();draw(LTS.th,1);}));
 setTimeout(()=>{place();draw(LTS.th,1);},0);return E('section','',E('h2','','돌림판'),E('p','sub','돌리면 육각형 꼭짓점 6개가 가리키는 번호가 뽑혀요. 번호를 섞어서 돌릴 수도 있어요.'),svg,row,res);}
async function ltView(R){R.replaceChildren(E('section','f',E('h1','','AI 승부사 로또 조합'),E('p','sub','불러오는 중…')));await ltLoad();if(!LTD.length){R.replaceChildren(E('section','f',E('h1','','AI 승부사 로또 조합'),E('p','','로또 번호 자료가 아직 없어요.'),btn('cta','첫 화면으로',()=>nav('home'))));return;}
 const last=LTD[LTD.length-1],cnt=Array(46).fill(0);LTD.forEach(d=>d.n.forEach(v=>cnt[v]++));const ord=[...Array(45)].map((_,i)=>i+1).sort((a,b)=>cnt[b]-cnt[a]||a-b);
 const gen=E('div','lt-cb');const paintGen=()=>gen.replaceChildren(...(LTS.gen||[]).map((n,i)=>{const J=ltJudge(n);return E('div','',E('div','lt-hd',E('b','',(i+1)+'번 조합'),E('span','sub',J.one?'과거 1등과 같음':'✓ 1등으로 나온 적 없음')),ltBalls(n));}));
 const inp=E('input','lt-in');inp.inputMode='numeric';inp.placeholder='예: 3 11 19 27 33 42';inp.value=LTS.chk;inp.setAttribute('aria-label','내 번호 6개');const chkOut=E('div','');
 const doChk=()=>{LTS.chk=inp.value;const n=[...new Set((inp.value.match(/\d+/g)||[]).map(Number).filter(v=>v>=1&&v<=45))].sort((a,b)=>a-b);if(n.length!==6){chkOut.replaceChildren(E('p','sub','1부터 45 사이의 서로 다른 번호 6개를 넣어 주세요.'));return;}chkOut.replaceChildren(ltJudgeBox(n));};
 R.replaceChildren(E('section','f',E('h1','','AI 승부사 로또 조합'),E('div','lt-box',E('div','lt-hd',E('b','h3','최근 '+last.r+'회'),E('span','sub',last.d)),ltBalls(last.n,last.b))),
  ltSpinner(),
  E('section','',E('h2','','AI 조합'),E('p','sub','지난 '+last.r+'회 당첨 번호의 모양(번호 합계, 홀짝, 낮은 번호와 높은 번호 비율)에 맞추고, 과거 1등 번호와 남들이 많이 고르는 생일 번호(1~31)만으로 된 조합은 빼서 골라 드려요.'),btn('cta','AI 조합 5개 만들기',()=>{LTS.gen=ltGen(5);paintGen();}),gen),
  E('section','',E('h2','','내 번호 검사'),E('p','sub','번호 6개를 넣으면 과거 1등 번호와 같은지, 지난 회차에 샀다면 몇 등이었을지 알려 드려요.'),inp,E('div','lt-row',btn('m','검사하기',doChk)),chkOut),
  E('section','',E('h2','','많이 나온 번호 · 적게 나온 번호'),E('p','sub','1~'+last.r+'회 당첨 번호 6개 기준(보너스 제외)'),E('p','h3','많이 나온 번호'),ltBalls(ord.slice(0,6)),E('p','sub',ord.slice(0,6).map(v=>v+'번 '+cnt[v]+'회').join(' · ')),E('p','h3','적게 나온 번호'),ltBalls(ord.slice(-6).reverse()),E('p','sub',ord.slice(-6).reverse().map(v=>v+'번 '+cnt[v]+'회').join(' · '))),
  E('div','safe',E('b','','재미로 즐기세요.'),E('br'),'로또는 매번 새로 뽑는 추첨이라 어떤 번호든 1등 확률은 약 814만분의 1로 같아요. 많이 나온 번호나 AI 조합이 더 잘 맞는 건 아니에요. 로또는 만 19세 이상만 살 수 있어요.'));
 paintGen();if(LTS.chk)doChk();}

function nav(n){const h=n==='home';if(h)try{banner();}catch(e){}$('new').hidden=!h;$('mem').hidden=h;if(n==='toto'||n==='proto')kind(n);else if(n==='cb')go('cb');else if(n==='me')go('me');else if(n==='res')go('res');else if(n==='lt')go('lt');nb(n==='me'?kd:n);SC(0,0);}
function nb(n){n=n||($('mem').hidden?'home':vw==='cb'?'cb':vw==='res'?'res':vw==='lt'?'lt':kd);document.documentElement.dataset.sec=n;document.querySelectorAll('#tb button').forEach(b=>{b.dataset.n===n?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');});}
document.querySelectorAll('#tb button').forEach(b=>b.onclick=()=>nav(b.dataset.n));
$('fz').onclick=()=>{const on=document.documentElement.dataset.big!=='1';document.documentElement.dataset.big=on?'1':'';$('fz').setAttribute('aria-pressed',String(on));$('fz').textContent=on?'글씨 보통':'글씨 크게';};
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText(MF.pass.acct);say('계좌번호를 복사했어요');}catch(x){say('복사가 안 돼요. 번호를 길게 눌러 복사하세요');}};
$('cf').onsubmit=async e=>{e.preventDefault();const c=$('code').value.trim();$('ce').textContent='';if(!c){$('ce').textContent='입장 코드를 넣어 주세요.';return;}$('cb').textContent='여는 중';try{await unlock(c);home();nav(D.toto.length?'toto':'proto');say('열렸어요');}catch(x){$('ce').textContent='코드가 맞지 않아요. 대문자와 소문자까지 다시 확인해 주세요.';}$('cb').textContent='열기';};
/* 2026-12-30 첫 화면 배너: ① AI에게 맡기기 ② 이번 회차 마감 알림 ③ 판매점 용지. 자동이면 평소 ①, 승무패 마감 6시간 안쪽이면 ② */
const BSV={
 a:'<svg viewBox="0 0 132 100" aria-hidden="true"><rect x="8" y="8" width="44" height="84" rx="9"/><line x1="24" y1="15" x2="36" y2="15"/><g class="f"><rect x="15" y="27" width="8" height="8" rx="2"/><rect x="15" y="43" width="8" height="8" rx="2"/><rect x="15" y="59" width="8" height="8" rx="2"/></g><line x1="28" y1="31" x2="45" y2="31"/><line x1="28" y1="47" x2="42" y2="47"/><line x1="28" y1="63" x2="45" y2="63"/><path d="M58 50 h16 m-6 -6 l6 6 l-6 6"/><path d="M82 12 h40 v76 h-40 z" stroke-dasharray="0"/><line x1="82" y1="24" x2="122" y2="24" stroke-dasharray="3 3"/><g class="f"><rect x="88" y="32" width="7" height="7" rx="1.5"/><rect x="108" y="46" width="7" height="7" rx="1.5"/><rect x="98" y="60" width="7" height="7" rx="1.5"/></g><g class="o"><rect x="98" y="32" width="7" height="7" rx="1.5"/><rect x="108" y="32" width="7" height="7" rx="1.5"/><rect x="88" y="46" width="7" height="7" rx="1.5"/><rect x="98" y="46" width="7" height="7" rx="1.5"/><rect x="88" y="60" width="7" height="7" rx="1.5"/><rect x="108" y="60" width="7" height="7" rx="1.5"/></g><line x1="82" y1="76" x2="122" y2="76" stroke-dasharray="3 3"/></svg>',
 b:'<svg viewBox="0 0 132 100" aria-hidden="true"><circle cx="50" cy="52" r="34"/><line x1="50" y1="52" x2="50" y2="30"/><line x1="50" y1="52" x2="66" y2="60"/><line x1="50" y1="12" x2="50" y2="18"/><line x1="84" y1="52" x2="90" y2="52"/><line x1="50" y1="86" x2="50" y2="92"/><line x1="10" y1="52" x2="16" y2="52"/><g class="f"><circle cx="50" cy="52" r="3.5"/></g><path d="M96 26 h28 v48 h-28 z"/><line x1="102" y1="38" x2="118" y2="38"/><line x1="102" y1="50" x2="114" y2="50"/><line x1="102" y1="62" x2="118" y2="62"/></svg>',
 c:'<svg viewBox="0 0 132 100" aria-hidden="true"><path d="M22 8 h88 v84 h-88 z"/><line x1="22" y1="22" x2="110" y2="22" stroke-dasharray="3 3"/><line x1="22" y1="80" x2="110" y2="80" stroke-dasharray="3 3"/><line x1="30" y1="34" x2="58" y2="34"/><line x1="30" y1="50" x2="54" y2="50"/><line x1="30" y1="66" x2="60" y2="66"/><g class="f"><rect x="70" y="29" width="10" height="10" rx="2"/><rect x="84" y="45" width="10" height="10" rx="2"/><rect x="70" y="61" width="10" height="10" rx="2"/><rect x="98" y="61" width="10" height="10" rx="2"/></g><g class="o"><rect x="84" y="29" width="10" height="10" rx="2"/><rect x="98" y="29" width="10" height="10" rx="2"/><rect x="70" y="45" width="10" height="10" rx="2"/><rect x="98" y="45" width="10" height="10" rx="2"/><rect x="84" y="61" width="10" height="10" rx="2"/></g></svg>'};
/* 제미나이로 만든 광고 그림(글자 없음). 없으면 선 그림 */
const BIMG={};
function banLeft(){const r=D.toto&&D.toto[0];if(!r||tClosed(r))return null;const t=clT(r);if(!t)return null;const ms=t-nowT();return ms>0?[r,ms]:null;}
function banner(){const el=$('ban');if(!el)return;const w=window.BAN||'auto',L=banLeft(),k=w==='auto'?(L&&L[1]<=6*36e5?'b':'a'):w;
 const tx=k==='b'&&L?{e:L[0].n+' 마감',h:'마감까지 '+(L[1]>=36e5?Math.floor(L[1]/36e5)+'시간 ':'')+Math.floor(L[1]%36e5/6e4)+'분',p:'AI가 '+L[0].m.length+'경기를 모두 살펴봤어요.',b:'이번 회차 조합 보기',s:'b'}:k==='c'?{e:'판매점에서',h:'가기 전에,\n화면 그대로 칠하세요',p:'AI 조합을 마킹 용지 순서 그대로 보여 드려요.',b:'조합 짜고 용지로 보기',s:'c'}:{e:'AI 승부사',h:'금액만 고르세요.\n조합은 AI가 짭니다.',p:'승무패 14경기 · 승부식 조합 · 판매점 용지 그대로',b:'AI에게 맡기기',s:'a'};
 const im=BIMG[tx.s],ic=E('div','bni');if(im){ic.className='bnim';const g=E('img');g.src=im;g.alt='';g.decoding='async';ic.append(g);}else ic.innerHTML=BSV[tx.s];const b=btn('cta bngo',D.ok?tx.b:'이용 안내 보기',()=>{if(!D.ok){const j=$('join');if(j)$('sc').scrollTop+=j.getBoundingClientRect().top-$('sc').getBoundingClientRect().top;return;}const T=D.toto&&D.toto[0],P=D.proto&&D.proto[0];if(T&&!tClosed(T))start('toto');else if(P&&P.m.some(m=>koOf(m)>nowT()))start('proto');else say('지금 열린 회차가 없어요. 새 회차가 나오면 여기에 올라와요.');});
 el.replaceChildren(E('div','bn bn'+tx.s+(im?' bimg':''),...(im?[ic]:[]),E('div','bnt',E('small','bne',tx.e),E('b','bnh',...tx.h.split('\n').flatMap((x,i)=>i?[E('br'),x]:[x]))),E('p','bnp',tx.p),...(im?[]:[ic]),b,E('p','bns','참고용이에요. 결과를 보장하지 않아요.')));}
