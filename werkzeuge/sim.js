// usage: node sim.js <html-file|-> <runsPerGod> <maxWave> [forgeJSON|-] [h|-] [ice: all|JSON|-]
// GODS=donar,hel limits the gods; FREE=1 gives every player his own camera like online
// SEED=<n> makes Math.random repeatable (same seed + same code = same runs); COOP=1 plays two bots together (COOP_GOD=ulfr or a list such as ulfr,hel for three players); WORLD=eis plays Niflheim; HERO=0..10 sets all hero levels; PW_CHANNEL=msedge uses the installed Edge instead of the Playwright browser; '-' as file = ../index.html
const {chromium}=require('playwright');
(async()=>{ const [V,N,MW,FJ,HU,IJ]=process.argv.slice(2); const forge=FJ&&FJ!=="-"?JSON.parse(FJ):null; const human=HU==="h"; const ice=!IJ||IJ==="-"?null:IJ==="all"?"all":JSON.parse(IJ);
const b=await chromium.launch(process.env.PW_CHANNEL?{channel:process.env.PW_CHANNEL}:{}); const p=await b.newPage({viewport:{width:1280,height:800}}); p.on('pageerror',e=>console.log('ERR',e.message));
if(process.env.SEED) await p.addInitScript(s=>{ let a=s>>>0; window.__seed=n=>{ a=n>>>0; }; Math.random=()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }, +process.env.SEED);
const file=/\.html$/.test(V)?require('path').resolve(V):require('path').join(__dirname,'..','index.html'); await p.goto('file:///'+file.replace(/\\/g,'/')); await p.waitForTimeout(400);
const out=[];
for(const god of (process.env.GODS||'donar,ulfr,skadi,hel').split(',')) for(let i=0;i<+N;i++){ const t0=Date.now(); const r=await p.evaluate(([g,mw,f,h,i,wo,hl,co,sd,fr])=>(window.__seed&&window.__seed(sd), __gw.sim(g,{maxWave:mw,forge:f,human:h,ice:i,world:wo,hero:hl,coop:co,free:fr})),[god,+MW,forge,human,ice,process.env.WORLD||'mittgard',process.env.HERO?+process.env.HERO:null,process.env.COOP?(process.env.COOP_GOD?process.env.COOP_GOD.split(','):god):null,(+process.env.SEED||0)+i*7919+god.length,!!process.env.FREE]); r.sec=Math.round((Date.now()-t0)/1000); out.push(r); console.log(JSON.stringify(r)); }
const by={}; for(const r of out){ (by[r.god]=by[r.god]||[]).push(r.wavesDone); }
for(const g in by) console.log(g,'wavesDone avg',(by[g].reduce((a,b)=>a+b,0)/by[g].length).toFixed(1),'runs',by[g].join(','));
await b.close(); })();
