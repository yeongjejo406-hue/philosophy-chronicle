(()=>{'use strict';
const {P,order,C,E,PZ,T}=window.DATA,KEY='mureum.v1',$=s=>document.querySelector(s),app=$('#app');
const base=()=>({stars:{},te:{},pz:{},box:{},theme:'auto',fs:1,free:false,seen:0});
let S=base();try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const keep={ibnsina:'이븐 시나',ibnrushd:'이븐 루시드',sextus:'섹스투스',wollstonecraft:'울스턴크래프트'};
const sh=id=>keep[id]||P[id].name.split(' ').pop();
const br=t=>t.length>5&&!t.includes(' ')?t.slice(0,t.length>>1)+'<wbr>'+t.slice(t.length>>1):t;
const got=id=>S.stars[id]>0,ch=n=>C[n-1],cnt=c=>c.ids.filter(got).length;
const need=c=>Math.ceil(c.ids.length*.6);
const open=n=>S.free||n===1||cnt(ch(n-1))>=need(ch(n-1))||cnt(ch(n))>0;
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const star=n=>`<span class="stars" role="img" aria-label="별 3개 중 ${n}개">${'★'.repeat(n)}<span>${'★'.repeat(3-n)}</span></span>`;
const TY={s:'계승',c:'비판',t:'변형',p:'평행'};
const ty=t=>`<span class="ty ${t}">${TY[t]}</span>`;
const ic={back:'<path d="M15 5l-7 7 7 7"/>',set:'<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>',sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',map:'<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"/>',time:'<path d="M6 3v18M6 7h6M6 12h11M6 17h8"/>',card:'<rect x="4" y="6" width="11" height="15" rx="1.5"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/>',rep:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;
const em=(p,hide)=>{const s=hide?'?':p.sym,n=[...s].length,f=Math.min(40,150/Math.max(1,n*(/[\u3400-\u9fff]/.test(s)?1.05:.62)));return `<svg class="em" viewBox="0 0 110 80" aria-hidden="true"><text x="55" y="40" dominant-baseline="central" text-anchor="middle" font-size="${Math.min(f,40).toFixed(1)}"${n*f*.62>104?' textLength="98" lengthAdjust="spacingAndGlyphs"':''}>${esc(s)}</text></svg>`};
const dark=()=>S.theme==='dark'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);
function look(){const r=document.documentElement;if(S.theme==='auto')delete r.dataset.theme;else r.dataset.theme=S.theme;r.style.setProperty('--fs',S.fs);$('meta[name=theme-color]').content=dark()?'#0e1513':'#eef2f0'}
const total=()=>Object.values(S.stars).reduce((a,b)=>a+b,0)+Object.values(S.pz).reduce((a,b)=>a+b,0);
const MAX=order.length*3+C.length*3;
function frame(title,back,tab,col){
 $('#top').innerHTML=`<div>${back!=null?`<a class="ib back" href="${back}" aria-label="뒤로">${svg('back')}</a>`:''}<span class="t">${title}</span><span class="st" aria-label="모은 별 ${total()}개, 전체 ${MAX}개">★ ${total()}</span><button class="ib" data-a="theme" aria-label="${dark()?'밝은 화면으로':'어두운 화면으로'}">${svg(dark()?'sun':'moon')}</button><a class="ib" href="#/set" aria-label="설정">${svg('set')}</a></div>`;
 $('#nav').innerHTML=[['','map','여정'],['time','time','연표'],['cards','card','도감'],['review','rep','복습']].map(([h,i,t])=>`<a href="#/${h}"${tab===h?' aria-current="page"':''}>${svg(i)}${t}</a>`).join('');
 document.body.style.setProperty('--ac',col||'#1f5fa8')}
const say=t=>{$('#live').textContent='';setTimeout(()=>$('#live').textContent=t,30)};
const vw=(h,noTop)=>{app.innerHTML=h;if(!noTop){scrollTo(0,0);app.focus({preventScroll:true})}};

/* 여정 */
function home(){const c0=C.find(c=>open(c.n)&&cnt(c)<c.ids.length)||C[11],fresh=!order.some(got),fin=order.every(got);
 frame('물음의 연대기',null,'',c0.col);
 vw(`<section class="lead"><h1>${fresh?'철학사는 물음이 이어진 역사다':fin?`${order.length}명을 모두 만났다`:'다음 물음으로'}</h1><p>${fresh?`기원전 8세기부터 지금까지, ${order.length}명의 논증을 직접 맞춰 보고 흔들어 본다. 인물을 만날 때마다 카드가 쌓이고 사상의 계보가 이어진다.`:fin?'물음은 끝나지 않는다. 떠올려 보고, 다시 겨루고, 계보를 완성한다.':`${order.length}명 가운데 ${order.filter(got).length}명을 만났다.`}</p><a class="btn" href="#/${fin?'review':'ch/'+c0.n}">${fin?'복습하기':fresh?'최초의 물음부터 시작':`${c0.n}장 ${c0.title} 이어서 하기`}</a></section>
 <div>${C.map(c=>{const o=open(c.n),d=cnt(c);const b=`<span class="sp"><i style="height:${d/c.ids.length*100}%"></i></span><div class="bd"><div class="yr">${c.span}</div><h2>${c.q}</h2><div class="ft">${c.n}장 ${c.title}, ${o?`${d}/${c.ids.length}명`:`${c.n-1}장에서 ${need(ch(c.n-1))}명을 만나면 열린다`}</div></div>`;return o?`<a class="era" style="--ac:${c.col}" href="#/ch/${c.n}">${b}</a>`:`<div class="era lock" style="--ac:${c.col}">${b}</div>`}).join('')}</div>`)}

/* 시대 */
function era(n){const c=ch(n);if(!c||!open(n))return go('');frame(`${n}장 ${c.title}`,'#/','',c.col);
 const route=[];c.ids.forEach(i=>{const q=c.pl[P[i].place];if(route.at(-1)!==q)route.push(q)});
 const all=cnt(c)===c.ids.length,pz=S.pz[n],te=T[n-1],enough=cnt(c)>=3||S.free;
 vw(`<div class="eh"><div class="yr">${c.span}, ${c.area}</div><h1>${c.q}</h1><p>${c.intro}</p></div>
 <svg class="map" viewBox="0 0 720 400" role="img" aria-label="이 시대 철학자들이 활동한 곳: ${Object.keys(c.pl).join(', ')}"><path class="l" d="${c.map}"/><polyline class="rt" points="${route.map(q=>q.x+','+q.y).join(' ')}"/>${Object.entries(c.pl).map(([k,q])=>`<circle class="${c.ids.some(i=>P[i].place===k&&got(i))?'on':''}" cx="${q.x}" cy="${q.y}" r="8"/><text x="${q.lx}" y="${q.ly}" text-anchor="${q.an}">${k}</text>`).join('')}</svg>
 <ul class="stops">${c.ids.map(i=>{const p=P[i];return `<li><a class="stop${got(i)?' done':''}" href="#/duel/${i}">${em(p)}<span><span class="nm">${p.name}</span> <span class="mut sm">${p.years}</span><span class="qq" style="display:block">${p.q}</span></span>${got(i)?star(S.stars[i]):''}</a></li>`}).join('')}</ul>
 <div class="stack sec">${enough?`<a class="gate" href="#/te/${n}"><b>사고실험: ${te.title}</b><span class="mut">${S.te[n]!=null?'선택을 남겼다. 다시 볼 수 있다.':'정답은 없다. 고른 뒤에 누구와 같은 편인지 본다.'}</span></a>`:`<div class="gate off"><b>사고실험: ${te.title}</b><span class="mut">이 시대에서 3명을 만나면 열린다.</span></div>`}
 ${all||S.free?`<a class="gate" href="#/pz/${n}"><b>계보 퍼즐</b><span class="mut">${pz?`완성했다. 별 ${pz}개`:'누가 누구를 이어받고 비판했는지 맞춘다.'}</span></a>`:`<div class="gate off"><b>계보 퍼즐</b><span class="mut">이 시대의 ${c.ids.length}명을 모두 만나면 열린다.</span></div>`}
 ${pz?`<div class="end"><h2 style="font-size:1.1rem">이 시대가 남긴 것</h2><p>${c.end}</p></div>`:''}
 ${n<12?(open(n+1)?`<a class="btn" style="width:100%" href="#/ch/${n+1}">${n+1}장 ${ch(n+1).title}</a>`:`<p class="mut sm">${need(c)}명을 만나면 다음 시대가 열린다.</p>`):''}</div>`)}

/* 논증 대결 */
let D;
function duel(id){const p=P[id];if(!p||!(open(p.ch)))return go('');
 D={id,st:0,miss:0,tried:[],ok:false,ho:mix([[p.h,''],...p.w].map((a,i)=>[a[0],a[1],i===0])),oo:mix([[p.o.t,''],...p.x].map((a,i)=>[a[0],a[1],i===0]))};drawDuel()}
const board=(p,m)=>{const row=(k,l,t,c='')=>m.tap?`<button class="sl ${c} ${m.hit===k?'hit':''}" data-a="aim" data-k="${k}"${m.hit?' disabled':''}><span class="lb">${l}</span><span>${t}</span></button>`:`<div class="sl ${c} ${m.hit===k?'hit':''}"><span class="lb">${l}</span><span>${t}</span></div>`;
 return `<div class="arg">${row('1','전제 1',p.p1)}${row('2','전제 2',p.p2)}${m.hole?`<div class="sl hole"><span class="lb" style="color:inherit">숨은 전제</span><span>빠진 고리</span></div>`:row('h','숨은 전제',p.h,m.fresh?'in':'')}${row('c','그러므로',p.c,'con')}</div>`};
const optsHtml=(a,act)=>`<div class="opts">${a.map((o,i)=>{const t=D.tried.includes(i);if(D.ok)return `<div class="opt ${o[2]?'good':t?'bad':'dim'}">${o[0]}${!o[2]?`<span class="why">${o[1]}</span>`:''}</div>`;return t?`<div class="opt bad">${o[0]}<span class="why"><span class="tg">아니다.</span> ${o[1]}</span></div>`:`<button class="opt" data-a="${act}" data-i="${i}">${o[0]}</button>`}).join('')}</div>`;
const next=t=>`<div class="nx"><button class="btn" data-a="nx">${t}</button></div>`;
function drawDuel(stay){const p=P[D.id],c=ch(p.ch);frame(p.name,'#/ch/'+p.ch,'',c.col);
 const pip=`<div class="pip" role="img" aria-label="5단계 중 ${D.st+1}단계">${[0,1,2,3,4].map(i=>`<i class="${i<=D.st?'on':''}"></i>`).join('')}</div>`;let h='';
 if(D.st===0)h=`<div class="hero">${em(p)}<div><h1>${p.name}</h1><div class="mut sm">${p.orig}<br>${p.years}, ${p.place}</div><div class="sm" style="color:var(--act)"><b>${p.sym}</b> ${p.mean}</div></div></div><p class="q">${p.q}</p><p>${p.i}</p>${p.n?`<p class="note" style="margin-top:14px">사료 메모. ${p.n}</p>`:''}${next('논증을 듣는다')}`;
 if(D.st===1)h=board(p,{hole:!D.ok,fresh:D.ok})+`<p class="ask">두 전제만으로는 결론이 나오지 않는다. 빠진 고리는 무엇인가?</p>${optsHtml(D.ho,'h')}${D.ok?`<div class="fb"><span class="tg">맞다.</span> 이 고리가 있어야 전제에서 결론으로 넘어갈 수 있다.</div>${next('이 논증을 시험한다')}`:''}`;
 if(D.st===2)h=board(p,{})+`<p class="ask">이 논증을 실제로 흔드는 반론은 무엇인가?</p>${optsHtml(D.oo,'o')}${D.ok?`<div class="fb"><span class="tg">맞다.</span> ${p.o.by} 쪽의 반론이다.</div>${next('어디를 겨누는지 찾는다')}`:''}`;
 if(D.st===3)h=`<div class="obj"><span class="by">${p.o.by}의 반론</span>${p.o.t}</div><p class="ask" style="margin-bottom:10px">이 반론은 어디를 겨누는가? 아래 논증에서 고른다.</p>${board(p,{tap:true,hit:D.ok?p.o.at:''})}${D.ok?`<div class="fb"><span class="tg">${D.aimFail>1?'정답은 이곳이다.':'맞다.'}</span> ${p.o.why}</div>${next('철학자의 응답을 듣는다')}`:`<p class="mut sm" style="margin-top:10px">'그러므로'는 전제를 받아들여도 결론이 따라 나오지 않거나, 결론 자체가 문제를 일으킬 때 고른다.</p>${D.aimFail?`<div class="fb n"><span class="tg">그곳은 아니다.</span> 반론이 옳다면 거짓이 되는 문장이 무엇인지 하나씩 대입해 본다.</div>`:''}`}`;
 if(D.st===4){const s=Math.max(1,3-D.miss),rel=E.filter(e=>e.a===D.id||e.b===D.id),i=c.ids.indexOf(D.id),nx=c.ids.slice(i+1).concat(c.ids.slice(0,i)).find(x=>!got(x));
 h=`<div class="hero">${em(p)}<div><h1>${p.name}의 카드를 얻었다</h1><div class="big">${star(s)}</div></div></div>
 <div class="sec"><h2>응답과 그 뒤</h2><p>${p.r}</p></div>${facts(p,rel)}
 <div class="nx row">${nx?`<a class="btn" href="#/duel/${nx}">다음: ${P[nx].name}</a>`:`<a class="btn" href="#/ch/${p.ch}">시대 지도로 돌아가기</a>`}</div>`}
 vw(pip+h,stay)}
const facts=(p,rel)=>`<div class="sec"><h2>핵심 개념</h2><dl>${p.k.map(k=>`<dt>${k[0]}</dt><dd>${k[1]}</dd>`).join('')}</dl><p class="sm mut">${p.works}</p></div>${rel.length?`<div class="sec"><h2>이어진 사람들</h2><ul class="rel">${rel.map(e=>`<li>${ty(e.t)}<b>${sh(e.a)}</b> → <b>${sh(e.b)}</b><br><span class="sm">${e.x}</span></li>`).join('')}</ul></div>`:''}`;
function act(a,b){
 if(a==='theme'){S.theme=dark()?'light':'dark';save();look();return route(true)}
 if(a==='nx'){D.st++;D.tried=[];D.ok=false;D.aimFail=0;if(D.st===4){const s=Math.max(1,3-D.miss);S.stars[D.id]=Math.max(S.stars[D.id]||0,s);S.box[D.id]??=0;save()}return drawDuel()}
 if(a==='h'||a==='o'){const o=(a==='h'?D.ho:D.oo)[+b.dataset.i];if(o[2]){D.ok=true;say('맞다')}else{D.tried.push(+b.dataset.i);D.miss++;say('아니다. '+o[1])}drawDuel(true);return D.ok&&down()}
 if(a==='aim'){const p=P[D.id];if(b.dataset.k===p.o.at){D.ok=true;say('맞다. '+p.o.why)}else{D.aimFail=(D.aimFail||0)+1;D.miss++;if(D.aimFail>1)D.ok=true;say('그곳은 아니다')}drawDuel(true);return D.ok&&down()}
 if(a==='te'){S.te[+b.dataset.n]=+b.dataset.i;save();return thought(+b.dataset.n)}
 if(a==='tex'){delete S.te[+b.dataset.n];save();return thought(+b.dataset.n)}
 if(a==='nd'){Q.sel=b.dataset.id;Q.bad=[];return drawPz(true)}
 if(a==='put'){const id=b.dataset.id;for(const k in Q.fill)if(Q.fill[k]===id&&!Q.lock[k])delete Q.fill[k];Q.fill[Q.sel]=id;Q.bad=[];const nx=Q.blank.find(x=>!Q.fill[x]);if(nx)Q.sel=nx;return drawPz(true)}
 if(a==='chk'){const bad=Q.blank.filter(x=>Q.fill[x]!==x);Q.bad=bad;Q.blank.forEach(x=>{if(!bad.includes(x))Q.lock[x]=1});if(bad.length){Q.miss++;bad.forEach(x=>delete Q.fill[x]);Q.sel=bad[0];say(`${bad.length}곳이 틀렸다`)}else{Q.done=true;S.pz[Q.n]=Math.max(S.pz[Q.n]||0,Math.max(1,3-Q.miss));save();say('계보를 완성했다')}return drawPz(!Q.done)}
 if(a==='flt'){F=+b.dataset.n;return cards(true)}
 if(a==='tn'){TL=TL===b.dataset.id?null:b.dataset.id;return time(true)}
 if(a==='rv')return review(true);
 if(a==='ra'){const q=R.q[R.i];if(R.pick!=null)return;R.pick=+b.dataset.i;const ok=q.o[R.pick].ok;if(ok)R.ok++;S.box[q.id]=ok?Math.min(4,(S.box[q.id]||0)+1):0;save();say(ok?'맞다':'아니다');drawR(true);return down()}
 if(a==='rn'){R.i++;R.pick=null;return drawR()}
 if(a==='st'){S.theme=b.dataset.v;save();look();return setting(true)}
 if(a==='sf'){S.fs=+b.dataset.v;save();look();return setting(true)}
 if(a==='fr'){S.free=b.dataset.v==='1';save();return setting(true)}
 if(a==='ins'){if(ask){ask.prompt();ask=null}return}
 if(a==='exp'){const t=$('#io');t.value=btoa(unescape(encodeURIComponent(JSON.stringify(S))));t.select();navigator.clipboard?.writeText(t.value).then(()=>msg('코드를 복사했다.'),()=>msg('위 코드를 직접 복사한다.'));return}
 if(a==='imp'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#io').value.trim()))));if(!o||typeof o.stars!=='object')throw 0;S=Object.assign(base(),o);save();look();setting(true);msg('기록을 불러왔다.')}catch(e){msg('코드를 읽지 못했다. 처음부터 끝까지 복사했는지 확인한다.')}return}
 if(a==='rst'){if(b.dataset.ok){const t=S.theme,f=S.fs;S=Object.assign(base(),{theme:t,fs:f});save();setting(true);msg('기록을 지웠다.')}else{b.dataset.ok=1;b.textContent='한 번 더 누르면 모두 지워진다'}}}
const down=()=>{const e=$('.nx');if(e)$('.fb')?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const msg=t=>{const m=$('#msg');if(m)m.textContent=t;say(t)};

/* 사고실험 */
function thought(n){const t=T[n-1],c=ch(n);if(!t||!open(n))return go('');const k=S.te[n];frame('사고실험','#/ch/'+n,'',c.col);
 vw(`<div class="eh"><div class="yr">${t.src}</div><h1>${t.title}</h1><p>${t.s}</p></div><p class="q">${t.q}</p>${k==null?`<div class="opts">${t.a.map((a,i)=>`<button class="opt" data-a="te" data-n="${n}" data-i="${i}">${a.t}</button>`).join('')}</div>`:(()=>{const a=t.a[k];return `<div class="opt good" style="margin-top:10px"><b>${a.t}</b></div><div class="sec"><h2>이 선택의 근거</h2><p>${a.why}</p>${a.by.length?`<p class="mut sm" style="margin-top:6px">가까운 입장: ${a.by.map(b=>P[b].ch>n&&!got(b)?P[b].name:`<a href="#/card/${b}">${P[b].name}</a>`).join(', ')}</p>`:''}</div><div class="obj" style="margin-top:16px"><span class="by">되돌아오는 물음</span>${a.ag}</div><div class="sec"><h2>다른 길</h2><ul class="rel">${t.a.map((b,i)=>i===k?'':`<li><b>${b.t}</b><br><span class="sm">${b.why}</span></li>`).join('')}</ul></div>${t.d?`<p class="note" style="margin-top:16px">${t.d}</p>`:''}<div class="row sec"><button class="btn g" data-a="tex" data-n="${n}">다시 고르기</button><a class="btn" href="#/ch/${n}">시대 지도로 돌아가기</a></div>`})()}`)}

/* 계보 그림: 행·열 격자 위의 곡선 */
let Q;
function puzzle(n){const z=PZ[n];if(!z||!open(n)||!(S.free||cnt(ch(n))===ch(n).ids.length))return go('ch/'+n);
 const blank=z.nodes.filter(o=>o.b).map(o=>o.id),inn=new Set(z.nodes.map(o=>o.id));
 const extra=mix(order.filter(i=>!inn.has(i)&&P[i].ch<=n&&P[i].ch>=n-1)).slice(0,2);
 Q={n,blank,fill:{},lock:{},miss:0,bad:[],sel:blank[0],tray:mix(blank.concat(extra)),done:false};drawPz()}
function drawPz(stay){const n=Q.n,z=PZ[n],c=ch(n),H=z.rows*92,pos={};z.nodes.forEach(o=>pos[o.id]=[[17,50,83][o.x],o.y*92+46]);frame('계보 퍼즐','#/ch/'+n,'',c.col);
 const at={};z.nodes.forEach(o=>at[o.x+','+o.y]=1);
 const path=i=>{const e=E[i],a=z.nodes.find(o=>o.id===e.a),b=z.nodes.find(o=>o.id===e.b);const [x1,y1]=pos[e.a],[x2,y2]=pos[e.b];let bow=0;
  if(a.x===b.x){for(let y=Math.min(a.y,b.y)+1;y<Math.max(a.y,b.y);y++)if(at[a.x+','+y])bow=a.x===2?-19:19}
  const same=a.y===b.y,m=(y1+y2)/2;const d=same?`M${x1} ${y1}C${x1+(x2-x1)/3} ${y1-54} ${x2-(x2-x1)/3} ${y1-54} ${x2} ${y2}`:`M${x1} ${y1}C${x1+bow} ${m} ${x2+bow} ${m} ${x2} ${y2}`;
  return `<path vector-effect="non-scaling-stroke" class="e-${e.t} ${!Q.done&&(Q.sel===e.a||Q.sel===e.b)?'hi':''}" d="${d}"/>`};
 const nm=id=>{const o=z.nodes.find(o=>o.id===id);return !o.b||Q.done||Q.lock[id]?sh(id):Q.fill[id]?sh(Q.fill[id])+'?':'빈칸'};
 const clue=z.es.map(i=>E[i]).filter(e=>e.a===Q.sel||e.b===Q.sel);
 vw(`<p>빈칸을 고르고 단서를 읽은 뒤 이름을 넣는다. 위에서 아래로 시간이 흐른다.</p><div class="key" style="margin-top:8px">${Object.keys(TY).filter(t=>z.es.some(i=>E[i].t===t)).map(ty).join('')}</div>
 <div class="lin" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${z.es.map(path).join('')}</svg>${z.nodes.map(o=>{const s=`style="left:${pos[o.id][0]}%;top:${pos[o.id][1]}px"`;if(!o.b||Q.done||Q.lock[o.id])return `<div class="nd ${o.b?'ok':''}" ${s}>${br(sh(o.id))}</div>`;const f=Q.fill[o.id];return `<button class="nd ${f?'f':''} ${Q.sel===o.id?'sel':''} ${Q.bad.includes(o.id)?'er':''}" data-a="nd" data-id="${o.id}" ${s}>${f?br(sh(f)):'빈칸'}</button>`}).join('')}</div>
 ${Q.done?`<div class="fb"><span class="tg">계보를 완성했다.</span> ${star(S.pz[n])}</div><div class="end sec"><h2 style="font-size:1.1rem">이 시대가 남긴 것</h2><p>${c.end}</p></div><div class="sec"><h2>이어진 까닭</h2><ul class="rel">${z.es.map(i=>E[i]).map(e=>`<li>${ty(e.t)}<b>${sh(e.a)}</b> → <b>${sh(e.b)}</b><br><span class="sm">${e.x}</span></li>`).join('')}</ul></div><div class="nx"><a class="btn" href="#/ch/${n}">시대 지도로 돌아가기</a></div>`
 :`<div style="height:44vh"></div><div class="dock"><div class="clue"><ul>${clue.map(e=>`<li>${ty(e.t)}<b>${e.a===Q.sel?'이 빈칸':nm(e.a)}</b> → <b>${e.b===Q.sel?'이 빈칸':nm(e.b)}</b><br><span class="sm">${e.x}</span></li>`).join('')}</ul></div>${Q.bad.length?`<div class="fb n"><span class="tg">${Q.bad.length}곳이 틀렸다.</span> 맞은 이름은 그대로 두었다.</div>`:''}<div class="tray">${Q.tray.filter(i=>!Q.lock[i]).map(i=>`<button class="chip ${Object.values(Q.fill).includes(i)?'used':''}" data-a="put" data-id="${i}">${sh(i)}</button>`).join('')}</div>${Q.blank.every(x=>Q.fill[x])?'<button class="btn" data-a="chk" style="width:100%;margin-top:10px">확인한다</button>':''}</div>`}`,stay);if(stay&&!Q.done)see($('.nd.sel'))}
const see=e=>{if(!e)return;const t=e.getBoundingClientRect(),lo=innerHeight-($('.dock')||$('.sheet')).offsetHeight-70;if(t.top<70||t.bottom>lo)scrollBy({top:t.top-70-(lo-70)*.45,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}

/* 연표 */
let TL=null;const LN=[['서양','W'],['이슬람·아프리카','SA'],['인도','I'],['동아시아','E']];
function time(stay){frame('연표와 계보',null,'time');const ids=order.slice().sort((a,b)=>P[a].s-P[b].s),RH=42,H=ids.length*RH+20,ys={},ln=i=>LN.findIndex(l=>l[1].includes(P[i].lane));ids.forEach((i,k)=>ys[i]=k*RH+30);
 let last=null;const cen=s=>s<0?`전 ${Math.ceil(-s/100)}세기`:`${Math.floor(s/100)+1}세기`;
 const lk=TL?E.filter(e=>e.a===TL||e.b===TL):[],lks=new Set(lk.flatMap(e=>[e.a,e.b]));const W=app.clientWidth-32,X=l=>46+(W-46)*(l+.5)/4;
 const p=TL&&P[TL];
 vw(`<p class="mut sm" style="margin-bottom:6px">태어난 순서로 늘어놓았다. 이름을 누르면 이어진 사람들이 드러난다. 색이 찬 이름은 이미 만난 사람이다.</p><div class="tl ${TL?'act':''}"><div class="hd"><span></span>${LN.map(l=>`<span>${l[0]}</span>`).join('')}</div><div class="cv" style="height:${H}px"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${lk.map(e=>{const x1=X(ln(e.a)),x2=X(ln(e.b)),y1=ys[e.a],y2=ys[e.b],b=x1===x2?(W-46)/8+6:0;return `<path class="e-${e.t}" d="M${x1} ${y1}C${x1+b} ${(y1+y2)/2} ${x2+b} ${(y1+y2)/2} ${x2} ${y2}"/>`}).join('')}</svg>${ids.map(i=>{const c=cen(P[i].s),nw=c!==last;last=c;return `${nw?`<span class="yl" style="top:${ys[i]-RH/2}px"></span><span class="y" style="top:${ys[i]}px">${c}</span>`:''}<button class="tn ${got(i)?'got':''} ${TL===i?'sel':''} ${lks.has(i)?'lk':''}" data-a="tn" data-id="${i}" style="--ac:${ch(P[i].ch).col};left:${X(ln(i))/W*100}%;top:${ys[i]}px">${br(sh(i))}</button>`}).join('')}</div></div>${p?`<div style="height:46vh"></div><div class="sheet" role="region" aria-label="${p.name}의 관계"><div class="row" style="align-items:center"><div style="flex:1"><b class="dsp" style="font-size:1.1rem">${p.name}</b> <span class="mut sm">${p.years}</span></div><button class="chip" data-a="tn" data-id="${TL}">닫기</button></div><p class="sm">${p.q}</p><ul class="rel">${lk.map(e=>`<li>${ty(e.t)}<b>${sh(e.a)}</b> → <b>${sh(e.b)}</b><br><span class="sm">${e.x}</span></li>`).join('')}</ul>${got(TL)?`<a class="btn" style="margin-top:12px" href="#/card/${TL}">카드 보기</a>`:open(p.ch)?`<a class="btn" style="margin-top:12px" href="#/duel/${TL}">만나러 가기</a>`:''}</div>`:''}`,stay);if(TL)see($('.tn.sel'))}

/* 도감 */
let F=0;
function cards(stay){frame('도감',null,'cards');const l=order.filter(i=>!F||P[i].ch===F),sx=stay?$('.seg')?.scrollLeft:0;
 const th=Object.entries(S.te).flatMap(([n,k])=>T[n-1]?.a[k]?.by||[]),cn={};th.forEach(b=>cn[b]=(cn[b]||0)+1);const top=Object.entries(cn).sort((a,b)=>b[1]-a[1]).slice(0,3),nT=Object.keys(S.te).length;
 vw(`<div class="seg">${[0,...C.map(c=>c.n)].map(n=>`<button data-a="flt" data-n="${n}" aria-pressed="${F===n}">${n?ch(n).title:'전체'}</button>`).join('')}</div><p class="mut sm" style="margin-bottom:10px">${l.filter(got).length}/${l.length}장</p><div class="grid">${l.map(i=>{const p=P[i],g=got(i),o=open(p.ch),st=`style="--ac:${ch(p.ch).col}"`;return g?`<a class="card" ${st} href="#/card/${i}">${em(p)}<span class="n">${p.name}</span>${star(S.stars[i])}</a>`:o?`<a class="card no" ${st} href="#/duel/${i}">${em(p,1)}<span class="n">${p.name}</span><span class="mut sm">만나러 가기</span></a>`:`<div class="card no">${em(p,1)}<span class="n mut">${ch(p.ch).title}</span></div>`}).join('')}</div>
 ${!F&&nT?`<div class="sec end"><h2>사고실험에서 고른 길</h2><p>${nT}개의 물음에 답했다.${top.length?` 가장 자주 가까웠던 쪽은 ${top.map(([b,k])=>`${P[b].name}(${k}번)`).join(', ')}이다.`:''}</p><p class="mut sm">고른 답을 센 것일 뿐 성격이나 사상을 판정한 것이 아니다.</p></div>`:''}`,stay);if(stay&&$('.seg'))$('.seg').scrollLeft=sx}
function card(id){const p=P[id];if(!p||!got(id))return go(p?'duel/'+id:'cards');const c=ch(p.ch);frame(p.name,'#/cards','cards',c.col);
 vw(`<div class="hero">${em(p)}<div><h1>${p.name}</h1><div class="mut sm">${p.orig}<br>${p.years}, ${p.place}</div>${star(S.stars[id])}</div></div><p class="q">${p.q}</p><p>${p.i}</p>${p.n?`<p class="note" style="margin-top:14px">사료 메모. ${p.n}</p>`:''}<div class="sec"><h2>논증</h2>${board(p,{hit:p.o.at})}</div><div class="obj" style="margin-top:10px"><span class="by">${p.o.by}의 반론</span>${p.o.t}<span class="why sm" style="display:block;margin-top:6px">${p.o.why}</span></div><div class="sec"><h2>응답과 그 뒤</h2><p>${p.r}</p></div>${facts(p,E.filter(e=>e.a===id||e.b===id))}<div class="row sec"><a class="btn g" href="https://plato.stanford.edu/search/searcher.py?query=${encodeURIComponent(EN[id]||p.orig)}" target="_blank" rel="noopener">스탠퍼드 철학백과에서 찾기(영어)</a><a class="btn" href="#/duel/${id}">다시 겨루기</a></div>`)}
const EN={augustine:'Augustine of Hippo',anselm:'Anselm of Canterbury',yajna:'Yajnavalkya Upanishads',thales:'Thales',pythagoras:'Pythagoras',buddha:'Buddha',heraclitus:'Heraclitus',parmenides:'Parmenides',confucius:'Confucius',laozi:'Laozi',mozi:'Mohism',mencius:'Mencius',zhuangzi:'Zhuangzi',xunzi:'Xunzi',hanfei:'Legalism Chinese philosophy',protagoras:'Protagoras',socrates:'Socrates',democritus:'Democritus',plato:'Plato',aristotle:'Aristotle',epicurus:'Epicurus',epictetus:'Epictetus',nagarjuna:'Nagarjuna',sextus:'Sextus Empiricus',plotinus:'Plotinus',wonhyo:'Wonhyo Korean Buddhism',shankara:'Shankara Advaita',ibnsina:'Ibn Sina',ghazali:'al-Ghazali',ibnrushd:'Ibn Rushd',zhuxi:'Zhu Xi',wang:'Wang Yangming',toegye:'Korean Confucianism Yi Hwang',yulgok:'Korean Confucianism Yi I',dasan:'Korean philosophy Jeong Yakyong'};

/* 복습 */
let R=null;
function review(start){const mine=order.filter(got);if(!start){R=null;frame('복습',null,'review');return vw(mine.length<4?`<div class="lead"><h1>아직 복습할 카드가 모자라다</h1><p>철학자를 4명 만나면 열린다. 지금은 ${mine.length}명을 만났다.</p><a class="btn" href="#/">여정으로 가기</a></div>`:`<div class="lead"><h1>열 문제로 다시 떠올린다</h1><p>만난 ${mine.length}명에서 문제가 나온다. 틀린 인물은 더 자주 나오고, 맞힌 인물은 점점 드물게 나온다.</p><button class="btn" data-a="rv">시작한다</button></div><p class="mut sm">익숙해진 인물 ${mine.filter(i=>(S.box[i]||0)>=3).length}명, 다시 볼 인물 ${mine.filter(i=>(S.box[i]||0)<3).length}명</p>`)}
 const pool=mix(mine).sort((a,b)=>(S.box[a]||0)+Math.random()*1.5-(S.box[b]||0)-Math.random()*1.5),ids=[];while(ids.length<10)ids.push(...pool);
 const oth=(id,n,f)=>{const near=mix(mine.filter(i=>i!==id&&(!f||f(i))));near.sort((a,b)=>Math.abs(P[a].ch-P[id].ch)-Math.abs(P[b].ch-P[id].ch)+(Math.random()*2-1));return near.slice(0,n)};
 const who=(id,q,l,no)=>({id,l,q,o:mix([id,...oth(id,3,no)].map(i=>({t:P[i].name,ok:i===id}))),x:`${P[id].name}의 결론은 '${P[id].c}'이다.`});
 const mk=[id=>who(id,P[id].c,'누구의 결론인가?'),id=>{const k=P[id].k[Math.random()*2|0];return {...who(id,k[1],'이 개념을 내세운 사람은 누구인가?'),x:`${P[id].name}의 '${k[0]}'에 대한 설명이다.`}},id=>({...who(id,P[id].o.t,'누구의 논증을 겨눈 반론인가?'),x:P[id].o.why}),
 id=>{const o=oth(id,1,i=>Math.abs(P[i].s-P[id].s)>40)[0];if(!o)return mk[0](id);const f=P[id].s<P[o].s?id:o;return {id,l:'누가 먼저 태어났는가?',q:`${P[id].name}, ${P[o].name}`,o:mix([id,o]).map(i=>({t:P[i].name,ok:i===f})),x:`${P[f].name} ${P[f].years}, ${P[f===id?o:id].name} ${P[f===id?o:id].years}`}},
 id=>{const e=mix(E.filter(e=>(e.a===id||e.b===id)&&got(e.a)&&got(e.b)))[0];if(!e)return mk[2](id);return {id,l:`${sh(e.a)} → ${sh(e.b)}. 두 사람은 어떤 관계인가?`,q:e.x,o:['s','c','t','p'].map(t=>({t:{s:'계승: 이어받아 발전시켰다',c:'비판: 맞서서 반박했다',t:'변형: 받아들이되 방향을 바꾸었다',p:'평행: 닮았지만 영향의 증거가 없다'}[t],ok:t===e.t})),x:`${TY[e.t]} 관계다.`}}];
 R={i:0,ok:0,pick:null,q:ids.slice(0,10).map((id,i)=>mk[i%5](id))};drawR()}
function drawR(stay){frame('복습',null,'review');if(R.i>=R.q.length){const k=R.ok;return vw(`<div class="lead"><h1>10문제 가운데 ${k}문제를 맞혔다</h1><p>${k<10?'틀린 인물은 다음 복습에서 먼저 나온다.':'모두 맞힌 인물은 조금 뒤에 다시 나온다.'}</p><div class="row"><button class="btn" data-a="rv">한 번 더</button><a class="btn g" href="#/">여정으로 가기</a></div></div>`)}
 const q=R.q[R.i],d=R.pick!=null;vw(`<div class="pip">${R.q.map((_,i)=>`<i class="${i<=R.i?'on':''}"></i>`).join('')}</div><p class="mut">${q.l}</p><p class="q">${q.q}</p><div class="opts">${q.o.map((o,i)=>d?`<div class="opt ${o.ok?'good':i===R.pick?'bad':'dim'}">${o.t}</div>`:`<button class="opt" data-a="ra" data-i="${i}">${o.t}</button>`).join('')}</div>${d?`<div class="fb ${q.o[R.pick].ok?'':'n'}"><span class="tg">${q.o[R.pick].ok?'맞다.':'아니다.'}</span> ${q.x}</div><div class="nx"><button class="btn" data-a="rn">${R.i<9?'다음 문제':'결과 보기'}</button></div>`:''}`,stay)}

/* 설정 */
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(location.hash==='#/set')setting(true)});
function setting(stay){frame('설정','#/',null);const pk=(a,l,v)=>`<div class="pick">${l.map(([x,t])=>`<button data-a="${a}" data-v="${x}" aria-pressed="${String(v)===String(x)}">${t}</button>`).join('')}</div>`;const inst=matchMedia('(display-mode:standalone)').matches;
 vw(`<div class="set"><h2>화면</h2>${pk('st',[['auto','기기 설정'],['light','라이트'],['dark','다크']],S.theme)}</div><div class="set"><h2>글자 크기</h2>${pk('sf',[[.92,'작게'],[1,'보통'],[1.14,'크게']],S.fs)}</div><div class="set"><h2>시대 잠금</h2>${pk('fr',[[0,'순서대로 열기'],[1,'모두 열기']],S.free?1:0)}<p class="mut sm" style="margin-top:8px">모두 열면 어느 시대든 바로 갈 수 있다.</p></div>
 <div class="set"><h2>앱으로 설치</h2>${inst?'<p>설치된 앱으로 열려 있다.</p>':ask?'<button class="btn" data-a="ins">이 기기에 설치</button>':'<p>안드로이드와 PC의 크롬은 메뉴에서 앱 설치 또는 홈 화면에 추가를 고른다. 아이폰과 아이패드의 사파리는 공유 버튼에서 홈 화면에 추가를 고른다.</p>'}<p class="mut sm" style="margin-top:8px">한 번 열고 나면 인터넷 없이도 실행된다.</p></div>
 <div class="set"><h2>기록 옮기기</h2><p class="mut sm" style="margin-bottom:8px">기록은 이 기기에만 저장된다. 다른 기기에서 이어 하려면 코드를 복사해 그 기기에 붙여 넣는다.</p><textarea id="io" aria-label="기록 코드"></textarea><div class="row" style="margin-top:8px"><button class="btn g" data-a="exp">내 기록 복사</button><button class="btn g" data-a="imp">붙여 넣은 기록 불러오기</button></div><p id="msg" class="sm" style="margin-top:8px"></p></div>
 <div class="set"><h2>기록 지우기</h2><button class="btn g" data-a="rst">모든 기록 지우기</button></div>
 <div class="set stack"><h2>이 게임을 읽는 법</h2><p>본문은 AI(Claude)가 널리 알려진 해석을 바탕으로 썼고, 논증은 네 문장으로 줄여 재구성한 것이지 직접 인용이 아니다. 학술 글에 쓰려면 원전과 철학백과로 확인해야 한다. 숨은 전제와 반론에는 다른 재구성도 있을 수 있다. 반론이 있다는 것이 논증이 틀렸다는 뜻은 아니다.</p><p>${order.length}명은 시대와 전통을 고르게 보이려고 고른 대표이며 모든 철학자를 담은 목록이 아니다. 여성과 아프리카, 라틴아메리카 철학은 특히 적게 담겼다.</p><p>평행 관계는 생각이 닮았지만 영향을 주고받았다는 증거가 확인되지 않은 경우다.</p><p class="sm">본문에 나온 조사와 실험의 출처: <a href="https://survey2020.philpeople.org/survey/results/all" target="_blank" rel="noopener">2020 PhilPapers Survey</a>, <a href="https://doi.org/10.1038/nn.2795" target="_blank" rel="noopener">Held 외(2011)</a>, <a href="https://doi.org/10.1068/i0525ic" target="_blank" rel="noopener">Schwenkler(2012)</a>. 지도: Natural Earth. 글꼴: 함렛, IBM Plex Sans KR, Noto (모두 SIL OFL).</p></div>`,stay)}

const go=h=>{const t='#/'+h;if(location.hash===t)route();else location.replace(t)};
function route(stay){const [,a,b]=(location.hash||'#/').split('/');const y=scrollY;
 if(stay&&a==='duel'&&D){drawDuel(true)}else if(stay&&a==='pz'&&Q){drawPz(true)}else if(stay&&a==='review'&&R){drawR(true)}
 else ({ch:()=>era(+b),duel:()=>duel(b),te:()=>thought(+b),pz:()=>puzzle(+b),time:()=>time(stay),cards:()=>cards(stay),card:()=>card(b),review:()=>review(),set:()=>setting(stay)}[a]||home)();
 if(stay)scrollTo(0,y)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)act(b.dataset.a,b)});
addEventListener('hashchange',()=>{TL=null;route()});let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw&&location.hash==='#/time'){rw=innerWidth;time(true)}});
matchMedia('(prefers-color-scheme:dark)').addEventListener?.('change',()=>{look();route(true)});
look();route();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
