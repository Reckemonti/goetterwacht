// Misst die Schwierigkeit: wie weit kommt welcher Gott mit welcher Machtstufe, beim Spielen und beim Stehenbleiben?
// Aufruf: node werkzeuge/balance.js <html> "<welt:stufe[:steh]> ..." [Läufe pro Gott] [höchste Welle]   Stufe = 0..100 (Anteil am Ausbau) oder m<Macht>
// GODS=donar,hel beschränkt die Götter, SEED=<n> macht den Lauf wiederholbar, JOBS=<n> gleichzeitige Browserseiten, V=1 zeigt die Todesursachen
const {chromium}=require('playwright'), path=require('path');
(async()=>{ const [V,CASES,N='2',MW='30']=process.argv.slice(2), gods=(process.env.GODS||'donar,ulfr,skadi,hel').split(','), jobs=+process.env.JOBS||4;
const todo=[]; for(const c of CASES.trim().split(/\s+/)) for(const g of gods) for(let i=0;i<+N;i++) todo.push({c,g,i});
const b=await chromium.launch(), res={}; const file='file://'+path.resolve(V);
await Promise.all(Array.from({length:Math.min(jobs,todo.length)},async()=>{ const p=await b.newPage({viewport:{width:1280,height:800}}); p.on('pageerror',e=>console.log('FEHLER',e.message));
  await p.addInitScript(()=>{ let a=1; window.__seed=n=>{ a=n>>>0; }; Math.random=()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; });
  await p.goto(file); await p.waitForTimeout(300);
  while(todo.length){ const {c,g,i}=todo.shift(), [w,lv,st]=c.split(':'); const r=await p.evaluate(([g,w,lv,still,mw,sd])=>{ window.__seed(sd);
      const MX={hp:30,armor:20,regen:20,spd:25,dmg:30,cd:25,area:20,ulti:20,luck:25,magnet:25,greed:25,xp:25,reroll:5,start:3,revive:2}; let o;
      if(__gw.powerSetup && lv[0]==='m') o=__gw.powerSetup(+lv.slice(1)); else { const f=+lv/100; o={ forge:Object.fromEntries(Object.entries(MX).map(([k,v])=>[k,Math.floor(v*f)])), hero:Math.floor(10*f), ice:f>=1?'all':null }; }
      return __gw.sim(g,{...o,maxWave:mw,world:w,still,human:true}); },[g,w,lv,st==='steh',+MW,(+process.env.SEED||0)*1000+i*7919+g.length*31]);
    ((res[c]=res[c]||{})[g]=res[c][g]||[]).push(r.wavesDone); if(process.env.V) console.log(c,g,r.wavesDone,r.time+'s',r.runes+' Runen','St.'+r.level,'Boss',r.bt,'|',r.dmg); } }));
for(const c of CASES.trim().split(/\s+/)){ const all=gods.flatMap(g=>res[c][g]); console.log(c.padEnd(20),'Schnitt',(all.reduce((a,x)=>a+x,0)/all.length).toFixed(1).padStart(5),'  ',gods.map(g=>g+' '+res[c][g].join('/')).join('   ')); }
await b.close(); })();
