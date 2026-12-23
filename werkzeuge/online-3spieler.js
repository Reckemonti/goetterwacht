// Online-Test mit drei Spielern (Version 53): Lobby, Runde, Schicksal, Todesmünze, Pause, Wiedereinstieg, Ende.
// Aufruf: node werkzeuge/online-3spieler.js            -> über BroadcastChannel (?netz=lokal, ohne Internet)
//         NETZ=echt node werkzeuge/online-3spieler.js  -> echte Verbindung über PeerJS/WebRTC (braucht Internet)
//         PEERJS=ordner (npm install peerjs peer) -> echtes WebRTC mit eigenem Vermittler auf diesem Rechner, ohne Internet
//         BILDER=ordner legt Bildschirmfotos ab
const {chromium}=require('playwright'); const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..'), PD=process.env.PEERJS, REAL=process.env.NETZ==='echt'||!!PD, PIC=process.env.BILDER;
const srv=http.createServer((q,r)=>{ const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,'')||'index.html'); fs.readFile(f,(e,d)=>{ if(e){ r.writeHead(404); r.end(); return; } r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); r.end(d); }); });
(async()=>{
await new Promise(ok=>srv.listen(0,'127.0.0.1',ok)); const base=`http://127.0.0.1:${srv.address().port}/index.html`;
const b=await chromium.launch(process.env.PW_CHANNEL?{channel:process.env.PW_CHANNEL}:{}); const ctx=await b.newContext();
if(PD){ const {PeerServer}=require(path.join(PD,'node_modules/peer')), port=9000+Math.floor(Math.random()*900); PeerServer({port,path:'/',host:'127.0.0.1'}); const js=fs.readFileSync(path.join(PD,'node_modules/peerjs/dist/peerjs.min.js'),'utf8');
  await ctx.route('**/peerjs.min.js',r=>r.fulfill({contentType:'text/javascript',body:js+`;(()=>{ const P=window.Peer; window.Peer=class extends P{ constructor(a,b){ if(typeof a==='object'){ b=a; a=undefined; } super(a,{...b,config:{iceServers:[]},host:'127.0.0.1',port:${port},path:'/',secure:false}); } }; })();`})); }
const [h,g,k]=[await ctx.newPage(),await ctx.newPage(),await ctx.newPage()], all=[h,g,k];
await h.setViewportSize({width:1280,height:800}); await g.setViewportSize({width:390,height:844}); await k.setViewportSize({width:1024,height:700});
let err=0,bad=0,n=0; all.forEach((p,i)=>p.on('pageerror',e=>{ err++; console.log('ERR Spieler',i+1,e.stack.split('\n').slice(0,3).join(' | ')); }));
const ok=(t,c)=>{ n++; if(!c) bad++; console.log((c?'OK  ':'FAIL')+' '+t); }, W=ms=>h.waitForTimeout(ms);
const until=async(p,fn,arg,ms=8000)=>{ const t=Date.now(); while(Date.now()-t<ms){ if(await p.evaluate(fn,arg)) return true; await p.waitForTimeout(80); } return false; };
const every=async(ps,fn,arg,ms)=>(await Promise.all(ps.map(p=>until(p,fn,arg,ms)))).every(Boolean);
const pic=async(p,name)=>{ if(PIC) await p.screenshot({path:path.join(PIC,name+'.png')}); };
await h.goto(base+(REAL?'':'?netz=lokal')); await h.evaluate(()=>localStorage.clear()); await h.reload(); await W(400); await h.evaluate(()=>{ __gw.meta.autoPick=false; });
await h.click('#btn-koop'); await h.click('#btn-koop-net'); await h.click('[data-world=mittgard]');
ok('Gastgeber ist in der Lobby', await until(h,()=>!document.getElementById('ov-lobby').hidden && /koop=[A-Z0-9]{6}/.test(document.getElementById('lobby-link').value) && !document.getElementById('lobby-linkrow').hidden,null,REAL?25000:4000));
ok('allein kann er nicht starten', await h.isDisabled('#btn-lobby-start'));
await h.fill('#lobby-name','Anna<b>'); const link=(await h.inputValue('#lobby-link')), code=link.match(/koop=([A-Z0-9]+)/)[1], url=`${base}?koop=${code}${REAL?'':'&netz=lokal'}`;
await g.goto(url); ok('Spieler 2 sieht die Lobby', await until(g,()=>!document.getElementById('lobby-main').hidden && document.querySelectorAll('.lslot:not(.empty)').length===2,null,REAL?30000:6000));
await k.goto(url); ok('alle sehen drei Spieler', await every(all,()=>document.querySelectorAll('.lslot:not(.empty)').length===3,null,REAL?30000:6000));
ok('Name kommt an, ohne HTML', await until(k,()=>document.getElementById('lobby-slots').textContent.includes('Annab') && !document.querySelector('#lobby-slots b')));
const x=await ctx.newPage(); await x.goto(url); ok('vierter Spieler wird abgewiesen', await until(x,()=>document.getElementById('lobby-msg').textContent.includes('voll'),null,REAL?30000:6000)); await x.close();
await g.fill('#lobby-name','Ben'); await k.fill('#lobby-name','Cleo');
ok('jeder hat automatisch einen freien Gott', await until(h,()=>{ const s=__gw.NET.slots.map(s=>s.god); return s.every(Boolean) && new Set(s).size===3; }));
await h.click('[data-lgod=donar]'); await W(300); await g.evaluate(()=>document.querySelector('[data-lgod=ulfr]').click()); await W(200); await k.click('[data-lgod=hel]'); 
ok('Hel wählbar, Donar gesperrt', await until(k,()=>document.querySelector('[data-lgod=donar]').disabled && document.querySelector('[data-lgod=hel]').classList.contains('sel')));
if(!(await until(h,()=>new Set(__gw.NET.slots.map(s=>s.god)).size===3))) ok('Götter verschieden',false);
ok('Start gesperrt bis alle bereit', await h.isDisabled('#btn-lobby-start')); await g.click('#btn-lobby-ready'); ok('Lobby zeigt «Bereit» bei allen', await every(all,()=>document.querySelectorAll('.lslot.ok').length===2)); ok('noch gesperrt', await h.isDisabled('#btn-lobby-start'));
await pic(h,'lobby_pc'); await pic(g,'lobby_handy'); await k.click('#btn-lobby-ready'); ok('jetzt startbar', await until(h,()=>!document.getElementById('btn-lobby-start').disabled)); await h.click('#btn-lobby-start');
if(REAL) ok('schneller Kanal offen bei allen', await until(h,()=>__gw.NET.slots.slice(1).every(s=>s.w.quick)));
ok('Runde läuft bei allen drei', await every(all,()=>__gw.state==='play' && __gw.G.np===3)); ok('gleiche Götter überall', new Set(await Promise.all(all.map(p=>p.evaluate(()=>[0,1,2].map(i=>__gw.PLk(i).god).join())))).size===1);
await h.evaluate(()=>{ for(let i=0;i<3;i++){ const p=__gw.PLk(i); p.maxHp=p.hp=9999; } });
const x0=await h.evaluate(()=>[__gw.PLk(1).x,__gw.PLk(2).x]); await Promise.all([g.keyboard.down('KeyD'),k.keyboard.down('KeyA')]);
ok('beide Gäste laufen auf dem Gastgeber', await until(h,x=>__gw.PLk(1).x-x[0]>150 && x[1]-__gw.PLk(2).x>150,x0)); await Promise.all([g.keyboard.up('KeyD'),k.keyboard.up('KeyA')]); await W(600);
const pos=await Promise.all(all.map(p=>p.evaluate(()=>[0,1,2].map(i=>[__gw.PLk(i).x,__gw.PLk(i).y])))); const off=Math.max(...[1,2].flatMap(j=>[0,1,2].map(i=>Math.hypot(pos[0][i][0]-pos[j][i][0],pos[0][i][1]-pos[j][i][1])))); console.log('     grösste Abweichung der Positionen im Stand:',off.toFixed(1)); ok('Positionen stimmen überein', off<12);
ok('Gegner bei allen sichtbar', await every(all,()=>__gw.alive()>5)); await W(2500); await pic(h,'runde_gastgeber'); await pic(g,'runde_handy'); await pic(k,'runde_hel');
const cmp=await Promise.all([h,k].map(p=>p.evaluate(()=>[__gw.G.wave,__gw.G.kills,__gw.G.level,[0,1,2].map(i=>Object.keys(__gw.PLk(i).weapons).join())]))); ok('Welle, Waffen gleich; Kills nah', cmp[0][0]===cmp[1][0] && JSON.stringify(cmp[0][3])===JSON.stringify(cmp[1][3]) && Math.abs(cmp[0][1]-cmp[1][1])<25);
ok('Beute kommt an', await until(k,()=>__gw.GM.some(g=>g.on)));
// Töne (Version 54): Mitspieler hören Treffer und Bossmusik vom Gastgeber
ok('Kampftöne bei beiden Gästen', await every([g,k],()=>__gw.lastSfx.hit>0 || __gw.lastSfx.kill>0 || !__gw.ac())); console.log('     Gast hört:',await g.evaluate(()=>__gw.ac()?Object.keys(__gw.lastSfx).join(' '):'kein Ton im Testbrowser'));
await h.evaluate(()=>{ __gw.NET.snd.push(['?boss'],['!call']); }); ok('Bossstück bei beiden Gästen', await every([g,k],()=>__gw.MUS.want==='boss')); await h.evaluate(()=>{ __gw.NET.snd.push(['?battle']); }); ok('danach wieder Kampfstück', await every([g,k],()=>__gw.MUS.want==='battle'));
// Karten
await h.evaluate(()=>{ __gw.G.pendingLv=1; }); ok('alle drei bekommen eine Gabe', await every(all,()=>!document.getElementById('livebtn').hidden)); await g.click('#livebtn'); await g.click('#cards .card'); ok('Wahl gemeldet, alle sehen sie', await every(all,()=>document.getElementById('feed').textContent.includes('Ben:')));
await k.click('#livebtn'); await k.click('#cards .card'); await h.click('#livebtn'); await h.click('#cards .card');
// Schicksal
await h.evaluate(()=>{ __gw.G.pendingFate=1; }); ok('Schicksalswurf bei allen', await every(all,()=>!document.getElementById('ov-fate').hidden && !document.getElementById('btn-fate').hidden && document.querySelectorAll('#fate-cards .card').length===2));
ok('gleiche Karten', new Set(await Promise.all(all.map(p=>p.textContent('#fate-cards')))).size===1); await pic(g,'schicksal_handy');
await g.click('#btn-fate'); await k.click('#btn-fate'); ok('Zähler «2 von 3»', await every(all,()=>document.getElementById('fate-ok').textContent.includes('2 von 3'))); await h.click('#btn-fate'); ok('weiter nach allen drei', await every(all,()=>__gw.state==='play' && document.getElementById('ov-fate').hidden));
// Todesmünze
const coin=async()=>{ await h.evaluate(()=>{ __gw.G.wave=11; __gw.G.coinOffered={}; for(let w=1;w<60;w++) if(__gw.isCoinOfferWave(w)){ __gw.G.wave=w; break; } __gw.openCoinOffer(); }); return every(all,()=>__gw.state==='coin' && !document.getElementById('ov-coin').hidden && !document.getElementById('coin-votes').hidden); };
ok('Todesmünze bei allen', await coin()); await g.click('#btn-coin-yes'); ok('Stimme sichtbar', await every(all,()=>document.querySelectorAll('#coin-votes .yes').length===1)); await pic(k,'muenze'); await k.click('#btn-coin-no'); await h.click('#btn-coin-no');
ok('Mehrheit Nein: kein Wurf', await every(all,()=>__gw.state==='play' && document.getElementById('ov-coin').hidden)); ok('Ergebnis für alle', await every(all,()=>document.getElementById('feed').textContent.includes('abgelehnt')));
await h.evaluate(()=>{ Math._r=Math.random; }); ok('zweite Abstimmung', await coin()); await h.evaluate(()=>{ Math.random=()=>.9; }); await g.click('#btn-coin-yes'); await k.click('#btn-coin-yes'); await h.click('#btn-coin-no');
ok('Mehrheit Ja: Kleeblatt bei allen', await every(all,()=>document.getElementById('coin-token').textContent==='☘')); await h.evaluate(()=>{ Math.random=Math._r; }); ok('danach geht es weiter', await every(all,()=>__gw.state==='play'));
// Pause
await k.click('#pausebtn'); ok('Pause bei allen, mit Name', (await until(h,()=>__gw.state==='pause' && document.getElementById('pause-by').textContent.includes('Cleo'))) && await until(g,()=>document.getElementById('wait-msg').textContent.includes('Cleo') && !document.getElementById('ov-wait').hidden)); await g.click('#btn-wait-resume'); ok('ein anderer kann fortsetzen', await every(all,()=>__gw.state==='play' && document.getElementById('ov-wait').hidden));
// Abbruch und Rückkehr
await k.close(); const k2=await ctx.newPage(); await h.evaluate(()=>{ __gw.NET.slots[2].seen=-1e9; }); ok('Hel als getrennt gezeigt', await until(g,()=>__gw.PLk(2).gone && document.getElementById('mates').textContent.includes('getrennt')));
k2.on('pageerror',e=>{ err++; console.log('ERR zurück',e.message); }); await k2.goto(url); ok('Spieler 3 kommt mit dem Link zurück', await until(k2,()=>['play','wait'].includes(__gw.state) && __gw.G && __gw.G.god && __gw.PLk(2).god==='hel' && __gw.NET.me===2 && !__gw.PLk(2).gone,null,REAL?30000:8000)); if(!(await k2.evaluate(()=>__gw.state==='play'))) console.log('     ',await k2.evaluate(()=>__gw.state+' '+document.getElementById('lobby-msg').textContent+' '+document.getElementById('wait-msg').textContent), await h.evaluate(()=>__gw.state+JSON.stringify(__gw.NET.slots.map(s=>[s.k,s.pid,s.lost,s.playing,!!s.w])))); ok('und lebt beim Gastgeber', await until(h,()=>!__gw.PLk(2).gone && !__gw.PLk(2).down && __gw.PLk(2).hp>0)); const a3=[h,g,k2];
// Eine Seite im Hintergrund hält das Spiel für alle an (gewollt); im Test kann das beim neuen Fenster passieren
if(await h.evaluate(()=>__gw.state==='pause')){ await h.click('#btn-resume'); await every(a3,()=>__gw.state==='play'); }
// Gefallen, Wiederbeleben
await h.evaluate(()=>__gw.down(1)); ok('gefallen bei allen', await every(a3,()=>__gw.PLk(1).down)); await h.evaluate(()=>{ const a=__gw.PLk(0), b=__gw.PLk(1); a.x=b.x+20; a.y=b.y; a.inv=99; }); const rv=await until(h,()=>!__gw.PLk(1).down,null,15000); if(!rv) console.log('     ',await h.evaluate(()=>JSON.stringify([__gw.state,__gw.NET.by,[0,1,2].map(i=>{ const p=__gw.PLk(i); return [p.x|0,p.y|0,p.hp|0,p.down,p.gone,p.revT]; })]))); ok('wiederbelebt', rv);
// Ende
await h.evaluate(()=>{ for(let i=0;i<3;i++) __gw.PLk(i).revives=0; __gw.G.runes=50; for(let i=0;i<3;i++) __gw.down(i); }); ok('Ende bei allen', await every(a3,()=>__gw.state==='over' && !document.getElementById('ov-over').hidden)); await pic(g,'ende_handy');
await h.click('#btn-again'); ok('nochmals: neue Runde bei allen', await every(a3,()=>__gw.state==='play' && __gw.G.time<9 && __gw.G.np===3));
await h.evaluate(()=>{ for(let i=0;i<3;i++) __gw.PLk(i).revives=0; for(let i=0;i<3;i++) __gw.down(i); }); await every(a3,()=>__gw.state==='over'); await h.click('#btn-tolobby'); await g.click('#btn-tolobby'); ok('zurück in die Lobby', await every([h,g],()=>!document.getElementById('ov-lobby').hidden && document.querySelectorAll('.lslot:not(.empty)').length===3));
await g.click('#btn-lobby-leave'); ok('Verlassen aktualisiert die Lobby', await until(h,()=>document.querySelectorAll('.lslot:not(.empty)').length===2)); await h.click('#btn-lobby-leave'); ok('Gastgeber weg: Meldung', await until(k2,()=>document.getElementById('lobby-msg').textContent.includes('beendet')));
console.log(`${n-bad} von ${n} Prüfungen gut, Seitenfehler ${err}`); await b.close(); srv.close(); process.exit(bad||err?1:0);
})().catch(e=>{ console.log('ABBRUCH',e.message.split('\n').slice(0,6).join(' | ')); process.exit(2); });
