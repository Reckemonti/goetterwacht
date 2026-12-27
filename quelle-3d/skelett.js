/* Skelett und Bewegung: 16 Knochen je Figur. Alle Haltungen sind Winkel; daraus entstehen je Bild die Knochenmatrizen für die Grafikkarte.
   Vorne = +Z, rechte Hand = −X. Drehfolge Y, X, Z. Arme hängen in Ruhe nach unten (−Y), die Waffe zeigt in Ruhe aus der Faust nach vorne (+Z). */
export const HUEFTE=0,BRUST=1,KOPF=2,OAR=3,UAR=4,HAR=5,OAL=6,UAL=7,HAL=8,OBR=9,UBR=10,OBL=11,UBL=12,CAPE1=13,CAPE2=14,EXTRA=15;
const EL=[-1,0,1,1,3,4,1,6,7,0,9,0,11,1,13,1], VEL=[-1,0,1,1,3,2,1,6,1,0,9,0,11,0,13,1];   // Mensch, Vierbeiner (5 Kiefer, 8/15 Flügel, 13/14 Schwanz)
export const ZW=48;   // Bildpunkte je Figur im Knochenbild: 16 Knochen × 3 Zeilen
const W=new Float32Array(16*12), clamp=(v,a,b)=>v<a?a:v>b?b:v, gl=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
export const rot=new Float32Array(48), wurzel={ x:0,y:0,z:0, dreh:0, kipp:0, roll:0, gr:1 };
/* Winkel → Matrizen; P = Gelenkpunkte (16×3), aus = Float32Array, o = Versatz */
export function rechne(P,vier,aus,o){ const E=vier?VEL:EL; for(let b=0;b<16;b++){ let rx=rot[b*3],ry=rot[b*3+1],rz=rot[b*3+2], px,py,pz, g=1; const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz);
    let a=cy*cz+sy*sx*sz, d=-cy*sz+sy*sx*cz, e=sy*cx, f=cx*sz, h=cx*cz, i=-sx, j=-sy*cz+cy*sx*sz, k=sy*sz+cy*sx*cz, l=cy*cx, w=b*12, p=E[b];
    if(p<0){ const q=wurzel, C=Math.cos(q.dreh),S=Math.sin(q.dreh),D=Math.cos(q.kipp),T=Math.sin(q.kipp), s=q.gr; // Welt: erst Kippen (um X am Boden), dann Drehen
      const R=[C,S*T,S*D, 0,D,-T, -S,C*T,C*D], X=P[0],Y=P[1]+wurzel.huepf||P[1],Z=P[2]; W[w]=s*(R[0]*a+R[1]*f+R[2]*j); W[w+1]=s*(R[0]*d+R[1]*h+R[2]*k); W[w+2]=s*(R[0]*e+R[1]*i+R[2]*l); W[w+3]=q.x+s*(R[0]*X+R[1]*Y+R[2]*Z); W[w+4]=s*(R[4]*f+R[5]*j); W[w+5]=s*(R[4]*h+R[5]*k); W[w+6]=s*(R[4]*i+R[5]*l); W[w+7]=q.y+s*(R[4]*Y+R[5]*Z); W[w+8]=s*(R[6]*a+R[7]*f+R[8]*j); W[w+9]=s*(R[6]*d+R[7]*h+R[8]*k); W[w+10]=s*(R[6]*e+R[7]*i+R[8]*l); W[w+11]=q.z+s*(R[6]*X+R[7]*Y+R[8]*Z); }
    else { px=P[b*3]-P[p*3]; py=P[b*3+1]-P[p*3+1]; pz=P[b*3+2]-P[p*3+2]; const v=p*12; for(let r=0;r<3;r++){ const A=W[v+r*4],B=W[v+r*4+1],C=W[v+r*4+2]; W[w+r*4]=A*a+B*f+C*j; W[w+r*4+1]=A*d+B*h+C*k; W[w+r*4+2]=A*e+B*i+C*l; W[w+r*4+3]=A*px+B*py+C*pz+W[v+r*4+3]; } }
    const X=P[b*3],Y=P[b*3+1],Z=P[b*3+2]; for(let r=0;r<3;r++){ const q=o+(b*3+r)*4, A=W[w+r*4],B=W[w+r*4+1],C=W[w+r*4+2]; aus[q]=A; aus[q+1]=B; aus[q+2]=C; aus[q+3]=W[w+r*4+3]-A*X-B*Y-C*Z; } } }
const setz=(b,x,y=0,z=0)=>{ rot[b*3]=x; rot[b*3+1]=y; rot[b*3+2]=z; }, zu=(b,k,x,y=0,z=0)=>{ const i=b*3; rot[i]+=(x-rot[i])*k; rot[i+1]+=(y-rot[i+1])*k; rot[i+2]+=(z-rot[i+2])*k; };

/* Schlagarten: [Ausholen, Treffen, Auslaufen] als Winkel je Knochen */
const A={
  schwung:[{1:[.05,-.85],3:[-1.35,-1.25],4:[-.35],5:[1.05],6:[-1.0,-.9],7:[-1.0],9:[-.25],11:[.3],10:[.35]},{1:[.18,.55],3:[-1.45,.1],4:[-.08],5:[1.4],6:[-.9,.5],7:[-.9],9:[.35],11:[-.55],12:[.5]},{1:[.16,1.0],3:[-1.35,.75],4:[-.25],5:[1.35],6:[-.5,.6],7:[-.7],9:[.4],11:[-.55],12:[.5]}],
  hammer:[{1:[-.32,-.28],2:[.2],3:[-2.75,.25],4:[-.75],5:[.15],6:[-2.6,-.35],7:[-.85],9:[.25],11:[-.35],12:[.4]},{1:[.62,.25],2:[-.3],3:[-1.15,.3],4:[-.12],5:[1.15],6:[-1.15,-.45],7:[-.3],9:[.5],10:[.25],11:[-.95],12:[.85]},{1:[.7,.2],2:[-.35],3:[-.85,.25],4:[-.2],5:[1.05],6:[-.85,-.4],7:[-.4],9:[.5],10:[.3],11:[-.95],12:[.85]}],
  hieb:[{1:[-.12,-.55],3:[-2.5,-.45],4:[-1.0],5:[.2],6:[-.5],7:[-.8],9:[.2],11:[-.25],12:[.2]},{1:[.3,.45],3:[-1.25,.3],4:[-.1],5:[1.05],6:[.3],7:[-.6],9:[.4],11:[-.65],12:[.55]},{1:[.32,.6],3:[-.65,.55],4:[-.15],5:[.9],6:[.4],7:[-.6],9:[.4],11:[-.6],12:[.5]}],
  stoss:[{1:[.05,-.75],3:[.55,-.2],4:[-1.75],5:[1.2],6:[-1.1,-.2],7:[-.7],9:[.3],11:[-.3],12:[.3]},{1:[.22,.6],3:[-1.4,-.3],4:[-.08],5:[1.42],6:[-.1],7:[-1.0],9:[.6],10:[.15],11:[-.8],12:[.75]},{1:[.18,.45],3:[-1.2,-.2],4:[-.35],5:[1.4],6:[-.3],7:[-1.0],9:[.5],11:[-.7],12:[.65]}],
  bogen:[{1:[0,-.95],2:[0,.8],6:[-1.5,.9],7:[-.05],8:[0],3:[-1.45,-.75],4:[-2.0],9:[.15],11:[-.2]},{1:[-.05,-1.0],2:[0,.8],6:[-1.5,.95],7:[-.05],3:[-1.2,-1.4],4:[-1.7],9:[.15],11:[-.2]},{1:[0,-.8],2:[0,.7],6:[-1.3,.8],7:[-.15],3:[-.9,-1.0],4:[-1.2],9:[.1],11:[-.1]}],
  zauber:[{1:[-.12],2:[-.1],3:[-2.4,-.5],4:[-.5],5:[.3],6:[-2.4,.5],7:[-.5]},{1:[.28],3:[-1.45,.1],4:[-.05],5:[.6],6:[-1.5,-.1],7:[-.1],11:[-.4],12:[.3]},{1:[.15],3:[-1.1],4:[-.4],5:[.4],6:[-1.1],7:[-.4]}] };
const pose=(p,k)=>{ if(k<=0) return; for(const b in p){ const v=p[b]; zu(+b,k,v[0],v[1]||0,v[2]||0); } };
/* Gang: Schrittweite und Bodenanteil aus der echten Geschwindigkeit (Modellmass je Sekunde). Der Standfuss wandert gleich schnell nach hinten, wie die Figur vorwärts läuft: kein Rutschen. */
export const gang={ step:17, duty:.36 };
export function gangart(v,vier,sch=1){ if(vier){ gang.step=clamp(7+v*.05,7,17); gang.duty=clamp(.62-v*.0013,.34,.6); } else { gang.step=clamp(8+v*.062,8,20)*Math.min(1,sch*1.05); gang.duty=clamp(.62-v*.0014,.34,.6); } return 2*gang.step/gang.duty; }
const F=[0,0]; function fuss(p,hub){ p-=Math.floor(p); const d=gang.duty, S=gang.step; if(p<d){ F[0]=S*(1-2*p/d); F[1]=0; } else { const u=(p-d)/(1-d); F[0]=S*(2*gl(u)-1); F[1]=hub*Math.sin(Math.PI*Math.pow(u,.8)); } return F; }
const O1=17, U1=20;   // Oberschenkel, Unterschenkel bis Sohle
function beinik(ob,ub,p,q,tief,hub,dy,dz,rz=0){ const f=fuss(p,hub), fz=f[0]*q+rz*(1-q), h=37+tief-f[1]*q, D=clamp(Math.hypot(fz,h),8,O1+U1-.06), al=Math.atan2(fz,h), be=Math.acos(clamp((O1*O1+D*D-U1*U1)/(2*O1*D),-1,1)), ga=Math.acos(clamp((O1*O1+U1*U1-D*D)/(2*O1*U1),-1,1)); setz(ob,-(al+be),dy,dz); setz(ub,Math.PI-ga); }
/* Mensch: ph Laufphase (2π = zwei Schritte), lauf 0..1, hol 0..1 Ausholen, tr 0..1 Schlag (−1 = keiner), art, t Zeit, halt Waffenhaltung */
export function mensch(ph,lauf,hol,tr,art,t,o){ rot.fill(0); const s=Math.cos(ph-gang.duty*.6), q=lauf, a=Math.sin(t*1.9+(o.v||0))*.03, bu=o.buckel||0, sch=o.schritt||1, S0=gang.step*q, P0=ph/(2*Math.PI), renn=clamp((.6-gang.duty)/.26,0,1);
  const tief=-(37-Math.sqrt(Math.max(1,36.9*36.9-S0*S0)))*.72-(o.tief||0)-.35-(o.st?(o.st.tief||0)+.5:0)*(1-q); wurzel.huepf=o.schwebt?0:tief+Math.sin((P0-gang.duty/2)*4*Math.PI+Math.PI*1.5)*-(.7+renn*.9)*q-.0001;
  setz(0,.02,s*.13*q); setz(1,.05+bu+q*(.05+.15*renn)+a,-s*.26*q,s*.03*q); setz(2,-bu*.8-q*(.03+.11*renn)-a*.5,s*.12*q); const E=o.st, hub=(5+renn*9)*sch; beinik(9,10,P0,q,wurzel.huepf,hub,(1-q)*(E?E.r[1]:-.12),(1-q)*(E?E.r[2]:-.05),E?E.r[0]:0); beinik(11,12,P0+.5,q,wurzel.huepf,hub,(1-q)*(E?E.l[1]:.2),(1-q)*(E?E.l[2]:.06),E?E.l[0]:0);
  const H=o.halt||"seite"; if(H==="schulter"){ setz(3,-.42+s*.12*q,-.35,-.12); setz(4,-1.35); setz(5,-.55+a,-.62); } else if(H==="speer"){ setz(3,-.25+s*.25*q,-.25,-.1); setz(4,-1.15); setz(5,.05,-.2); } else if(H==="haengt"){ setz(3,.05+s*.2*q,-.1,-.2); setz(4,-.42); setz(5,.86+a); } else { setz(3,-.18+s*.4*q,-.2,-.16); setz(4,-.75); setz(5,.35); }
  setz(6,.02-s*(.35+.4*renn)*q,.1,.16); setz(7,-.3-(.2+.75*renn)*q-Math.max(0,s)*.25*q); setz(8,0); if(o.zweih&&hol<=0&&tr<0){ setz(6,-.62+s*.1*q,-.55,.1); setz(7,-1.05); }
  if(o.st&&q<1){ const k=(1-q)*(tr>=0?0:1), at=Math.sin(t*1.7), g=Math.sin(t*.55), bl=Math.sin(t*.41)+.7*Math.sin(t*.93+1.3); pose(o.st.p,k); // eigene Haltung je Figur, dazu Atem, Gewichtsverlagerung, Blick
    rot[0*3+2]+=g*.028*k; rot[9*3+2]-=g*.028*k; rot[11*3+2]-=g*.028*k; rot[1*3]+=at*.022*k; rot[1*3+2]-=g*.03*k; rot[1*3+1]+=bl*.03*k; rot[2*3+1]+=bl*.13*k; rot[2*3]-=at*.015*k; rot[3*3+2]-=(at*.5+.5)*.035*k; rot[6*3+2]+=(at*.5+.5)*.035*k; rot[5*3]+=Math.sin(t*1.7-.6)*.03*k; }
  const w=.10+q*(.16+.24*renn)+a*2; setz(13,w+Math.abs(s)*.08*q,s*.06*q); setz(14,w*.9+Math.sin(t*3+ph)*.07*(1+q)); setz(15,Math.sin(t*2.2)*.05);
  const S=A[art]||A.hieb; if(tr>=0){ const u=tr; pose(S[0],1); pose(S[1],gl(u/.32)); pose(S[2],gl((u-.32)/.3)); if(u>.7){ const k=gl((u-.7)/.3), m=rot.slice(); mensch(ph,lauf,0,-1,art,t,o); for(let i=0;i<48;i++) rot[i]=m[i]+(rot[i]-m[i])*k; } rot[13*3]+=.5*(1-u); } else if(hol>0) pose(S[0],gl(hol)); }
/* Vierbeiner: tr = Biss/Sprung */
export function vier(ph,lauf,hol,tr,t,o){ rot.fill(0); const s=Math.sin(ph),c=Math.cos(ph),q=lauf, g=o.galopp?1:0, a=Math.sin(t*2+(o.v||0))*.03; wurzel.huepf=(Math.abs(s)*2.6*g-1)*q; setz(0,g*Math.sin(ph)*.13*q); setz(1,a-g*s*.12*q); setz(2,.05-a+g*s*.05*q); const L=(b,p)=>{ const f=fuss((ph+p)/(2*Math.PI),1); setz(b,-Math.asin(clamp(f[0]/34,-.9,.9))*q-f[1]*.25*q); setz(b+1,f[1]*(b<9?1.15:.75)*q); }; if(g){ L(3,0); L(6,.7); L(9,Math.PI-.35); L(11,Math.PI+.3); } else { L(3,0); L(6,Math.PI); L(9,Math.PI); L(11,0); }
  setz(13,.25+a*3,Math.sin(t*2.6+ph*.5)*.3); setz(14,-.1,Math.sin(t*2.6+ph*.5-.8)*.4); setz(5,.08); const fl=Math.sin(t*(3+q*3))*.45; setz(8,0,0,-.35-fl); setz(15,0,0,.35+fl);
  if(hol>0||tr>=0){ const h=tr>=0?1-gl(tr/.25):gl(hol), z=tr>=0?gl(tr/.25)*(1-gl((tr-.55)/.45)):0; rot[3]+=-.25*h+.18*z; rot[6]+=-.25*h+.35*z; rot[15]+=.75*h*1+.55*z*(tr<.35?1:.1); rot[0]+=-.1*h-.22*z; rot[9]-=.35*h+1.2*z; rot[18]-=.35*h+1.0*z; rot[12]+=.5*h; rot[21]+=.5*h; } }
export { gl, clamp };
