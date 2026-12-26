import fs from 'fs'; import * as topo from 'topojson-client'; import {geoMercator,geoNaturalEarth1,geoPath} from 'd3-geo';
const rd=f=>fs.readFileSync('src/'+f,'utf8').split('\n').map(s=>s.trim()).filter(Boolean);
const err=[],warn=[]; const P={};let cur;
for(const f of ['p1.txt','p2.txt','p3.txt','p4.txt'])for(const l of rd(f)){
 if(l[0]=='@'){const a=l.slice(1).split('|'); if(a.length!=13)err.push('head '+l);
  const [id,name,orig,years,s,e,place,lat,lon,lane,sym,mean,works]=a;
  cur=P[id]={id,name,orig,years,s:+s,e:+e,place,lat:+lat,lon:+lon,lane,sym,mean,works,w:[],x:[],k:[]};continue}
 const t=l[0],v=l.slice(2); if(l[1]!=':'){err.push('line '+l);continue}
 if('w'==t||'x'==t){const p=v.split('||');if(p.length!=2)err.push(l);cur[t].push(p)}
 else if(t=='o'){const p=v.split('||');if(p.length!=4||!'12hc'.includes(p[2]))err.push(l);cur.o={t:p[0],by:p[1],at:p[2],why:p[3]}}
 else if(t=='k'){const i=v.indexOf('=');cur.k.push([v.slice(0,i),v.slice(i+1)])}
 else cur[{1:'p1',2:'p2'}[t]||t]=v}
for(const l of rd('fix.txt')){const [id,k,i,t]=l.split('|');if(!P[id]?.[k]?.[+i])err.push('fix '+l);else P[id][k][+i][0]=t}
const rk=(c,a)=>1+a.filter(b=>b.length>c.length).length;const RH={},RO={};
let longH=0,longO=0;
for(const p of Object.values(P)){for(const f of ['q','i','p1','p2','h','c','o','r'])if(!p[f])err.push(p.id+' no '+f);
 if(p.w.length!=2||p.x.length!=2||p.k.length!=2)err.push(p.id+' counts');
 {const a=rk(p.h,p.w.map(v=>v[0])),b=rk(p.o.t,p.x.map(v=>v[0]));RH[a]=(RH[a]||0)+1;RO[b]=(RO[b]||0)+1}
 if(p.h.length>Math.max(...p.w.map(a=>a[0].length)))longH++; if(p.o.t.length>Math.max(...p.x.map(a=>a[0].length)))longO++}
const C=[];for(const l of rd('ch.txt')){if(l[0]=='@'){const [n,title,q,span,area,pig,col,ids]=l.slice(1).split('|');C.push({n:+n,title,q,span,area,pig,col,ids:ids.split(' ')})}else C.at(-1)[l[0]=='i'?'intro':'end']=l.slice(2)}
const order=[];C.forEach(c=>c.ids.forEach(i=>{if(!P[i])err.push('ch '+i);else{P[i].ch=c.n;order.push(i)}}));
for(const i in P)if(!P[i].ch)err.push('orphan '+i);
const E=rd('edges.txt').map(l=>{const [ab,t,x]=l.split('|');const [a,b]=ab.split('>');if(!P[a]||!P[b])err.push('edge '+l);
 for(const q of [a,b])for(const w of P[q]?.name.split(' ')||[])if(w.length>1&&x.includes(w))warn.push('leak '+l);return {a,b,t,x}});
const deg={};E.forEach(e=>{deg[e.a]=1;deg[e.b]=1});for(const i in P)if(!deg[i])warn.push('no edge '+i);
const Z={};for(const l of rd('puzzles.txt')){const [n,r]=l.split('|');(Z[n]??=[]).push(r.split(' '))}
const PZ={};for(const n in Z){const nodes=[];Z[n].forEach((r,y)=>r.forEach((c,x)=>{if(c!='.'){const id=c.replace('*','');if(!P[id])err.push('pz '+c);nodes.push({id,x,y,b:c[0]=='*'?1:0})}}));
 const s=new Set(nodes.map(o=>o.id));const es=E.map((e,i)=>[e,i]).filter(([e])=>s.has(e.a)&&s.has(e.b)).map(a=>a[1]);
 nodes.filter(o=>o.b).forEach(o=>{if(!es.some(i=>E[i].a==o.id||E[i].b==o.id))err.push('pz iso '+n+o.id)});
 nodes.forEach(o=>{if(!es.some(i=>E[i].a==o.id||E[i].b==o.id))warn.push('pz iso given '+n+o.id);if(P[o.id].ch>+n)err.push('future '+n+o.id)});
 PZ[n]={rows:Z[n].length,nodes,es}}
const T=[];for(const l of rd('te.txt')){if(l[0]=='@'){const [n,title,src]=l.slice(1).split('|');T.push({n:+n,title,src,a:[]});continue}
 const v=l.slice(2);if(l[0]=='a'){const p=v.split('||');if(p.length!=4)err.push('te '+l);const by=p[1].split(' ').filter(Boolean);by.forEach(b=>P[b]||err.push('te '+b));T.at(-1).a.push({t:p[0],by,why:p[2],ag:p[3]})}else T.at(-1)[l[0]]=v}
// maps
const land=topo.feature(JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json')),'land');
const W=720,H=400;
for(const c of C){const pts=[...new Map(c.ids.map(i=>[P[i].place,P[i]])).values()];
 const mp={type:'MultiPoint',coordinates:pts.map(p=>[p.lon,p.lat])};
 let pr=(c.n==12?geoNaturalEarth1().rotate([-20,0]):geoMercator());pr.fitExtent([[95,70],[W-95,H-60]],mp);
 const max=c.n==12?190:2300; if(pr.scale()>max){pr.scale(max).translate([0,0]);const xs=pts.map(p=>pr([p.lon,p.lat]));const mx=(Math.min(...xs.map(a=>a[0]))+Math.max(...xs.map(a=>a[0])))/2,my=(Math.min(...xs.map(a=>a[1]))+Math.max(...xs.map(a=>a[1])))/2;pr.translate([W/2-mx,H/2-my])}
 if(c.n==12){pr=geoNaturalEarth1().fitExtent([[4,4],[W-4,H+30]],{type:'Sphere'})}
 pr.clipExtent([[-5,-5],[W+5,H+5]]);
 const simp=1.1;let d=geoPath(pr)(land)||'';
 d=d.split('M').filter(Boolean).map(s=>{const cl=s.endsWith('Z');const a=s.replace('Z','').split('L').map(q=>q.split(',').map(Number));const o=[a[0]];for(let i=1;i<a.length;i++){const q=o.at(-1);if(Math.hypot(a[i][0]-q[0],a[i][1]-q[1])>simp||i==a.length-1)o.push(a[i])}return o.length<4?'':'M'+o.map(q=>q.map(v=>+v.toFixed(1)).join(',')).join('L')+(cl?'Z':'')}).join('');
 const xy=pts.map(p=>({p,q:pr([p.lon,p.lat])}));const boxes=xy.map(({q})=>[q[0]-9,q[1]-9,q[0]+9,q[1]+9]);const pl={};
 const ov=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
 for(const {p,q} of xy){const w=p.place.length*19+4;const cand=[[q[0]+13,q[1]+7,'start',0],[q[0]-13,q[1]+7,'end',0],[q[0],q[1]-15,'middle',0],[q[0],q[1]+30,'middle',0]].map(a=>{const x0=a[2]=='start'?a[0]:a[2]=='end'?a[0]-w:a[0]-w/2;const b=[x0,a[1]-18,x0+w,a[1]+5];let s=boxes.reduce((t,o)=>t+ov(b,o),0);if(x0<4||x0+w>W-4||b[1]<4||b[3]>H-4)s+=9999;return {a,b,s}});cand.sort((a,b)=>a.s-b.s);const k=cand[0];if(k.s>60)warn.push('label '+c.n+p.place+k.s.toFixed(0));boxes.push(k.b);pl[p.place]={x:+q[0].toFixed(1),y:+q[1].toFixed(1),lx:+k.a[0].toFixed(1),ly:+k.a[1].toFixed(1),an:k.a[2]}}
 c.map=d;c.pl=pl}
if(err.length){console.log('ERR',err);process.exit(1)}
fs.mkdirSync('site',{recursive:true});
fs.writeFileSync('site/data.js','window.DATA='+JSON.stringify({P,order,C,E,PZ,T})+';');
console.log('people',order.length,'edges',E.length,'warn',warn,'길이순위 H',RH,'O',RO);
console.log('map sizes',C.map(c=>c.map.length).join(' '),'data KB',fs.statSync('site/data.js').size/1024|0);
const at={};Object.values(P).forEach(p=>at[p.o.at]=(at[p.o.at]||0)+1);console.log(at);
if(/[①-⑳]/.test(fs.readFileSync('site/data.js','utf8')))console.log('CIRCLED');
