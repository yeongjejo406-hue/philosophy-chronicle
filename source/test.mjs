import pw from '/opt/npm-tools/node_modules/playwright/index.js';import http from 'http';import fs from 'fs';import path from 'path';
const mt={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',woff2:'font/woff2',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]).replace(/^\/g\//,'/');if(u=='/')u='/index.html';const f='site'+u;if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f).slice(1)]||'text/plain'});r.end(fs.readFileSync(f))}).listen(8123);
const b=await pw.chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const errs=[];const cx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1.5});const p=await cx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
const U='http://localhost:8123/g/';await p.goto(U);await p.waitForTimeout(500);
const shot=n=>p.screenshot({path:`shot/${n}.png`});const D=await p.evaluate(()=>window.DATA);
const wide=[];const chk=async n=>{const w=await p.evaluate(()=>document.documentElement.scrollWidth);if(w>390)wide.push(n+w)};
await shot('home');
let first=true;
for(const c of D.C){await p.goto(U+'#/ch/'+c.n);await p.waitForTimeout(60);await chk('ch'+c.n);if(c.n<4||c.n==6||c.n==10||c.n==12)await shot('ch'+c.n);
 for(const id of c.ids){await p.goto(U+'#/duel/'+id);await p.waitForSelector('[data-a=nx]');await chk(id);if(first)await shot('d0');await p.click('[data-a=nx]');const q=D.P[id];
  if(first){await p.click(`text="${q.w[0][0]}"`);await p.waitForTimeout(100);await shot('d1')}
  await p.locator('button.opt',{hasText:q.h}).first().click();await p.click('[data-a=nx]');
  await p.locator('button.opt',{hasText:q.o.t}).first().click();await p.click('[data-a=nx]');if(first)await shot('d3');await p.click(`[data-k="${q.o.at}"]`);if(first){await p.waitForTimeout(500);await shot('d3b')}await p.click('[data-a=nx]');await chk(id+'4');if(first)await shot('d4');first=false}
 await p.goto(U+'#/te/'+c.n);await p.click('button.opt >> nth=0');await chk('te'+c.n);if(c.n==4)await shot('te');
 await p.goto(U+'#/pz/'+c.n);await p.waitForSelector('.lin');if([1,4,8,11,12].includes(c.n))await p.screenshot({path:`shot/pz${c.n}.png`});
 const names=await p.evaluate(()=>0);
 for(const o of D.PZ[c.n].nodes.filter(o=>o.b)){await p.click(`.nd[data-id=${o.id}]`);await p.click(`.chip[data-id=${o.id}]`)}
 if(c.n==8){await p.waitForTimeout(500);await shot('pz8b')}await p.click('[data-a=chk]');if(!await p.locator('text=계보를 완성했다').count())errs.push('pz '+c.n);
}
const sv=JSON.parse(await p.evaluate(()=>localStorage.getItem('mureum.v1')));console.log('stars',Object.values(sv.stars).reduce((a,b)=>a+b),Object.keys(sv.stars).length,'pz',Object.keys(sv.pz).length,'te',Object.keys(sv.te).length);
await p.goto(U+'#/time');await p.waitForTimeout(200);await chk('time');await shot('time');await p.click('.tn[data-id=plato]');await p.waitForTimeout(200);await p.waitForTimeout(500);await shot('time2');
await p.goto(U+'#/cards');await p.waitForTimeout(200);await chk('cards');await shot('cards');for(const i of D.order){await p.goto(U+'#/card/'+i);await p.waitForTimeout(15);await chk('card'+i)}
await p.goto(U+'#/card/yajna');await shot('card');
for(let k=0;k<12;k++){await p.goto(U+'#/review');await p.goto(U+'#/');await p.goto(U+'#/review');await p.click('[data-a=rv]');for(let i=0;i<10;i++){const n=await p.locator('button.opt').count();if(n<2)errs.push('rev'+n);await p.locator('button.opt').first().click();if(k==0&&i==4)await shot('rev');await p.click('[data-a=rn]')}}
await p.goto(U+'#/set');await chk('set');await p.click('[data-v=dark]');await shot('set-d');await p.click('[data-a=exp]');const code=await p.inputValue('#io');await p.click('[data-a=rst]');await p.click('[data-a=rst]');await p.fill('#io',code);await p.click('[data-a=imp]');console.log('import',await p.textContent('#msg'));
for(const [h,n] of [['#/','home-d'],['#/ch/5','ch5-d'],['#/card/ibnsina','card-d'],['#/time','time-d']]){await p.goto(U+h);await p.waitForTimeout(200);await shot(n)}
await p.setViewportSize({width:1180,height:820});for(const [h,n] of [['#/','home-t'],['#/ch/7','ch7-t']]){await p.goto(U+h);await p.waitForTimeout(200);await shot(n)}
await p.waitForTimeout(500);await cx.setOffline(true);srv.closeAllConnections();await p.reload();console.log('offline',await p.textContent('h1'));
console.log('errors',errs,'overflow',wide);await b.close();srv.close();
