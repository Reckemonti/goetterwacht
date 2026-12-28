/* Zeichen am Boden: Warnkreise, Kegel, Runenringe, Krater, Fallen, Gebetskreise. Ein einziger Zeichenaufruf, die Form entsteht im Shader. */
import * as THREE from "three";
export const M_GLUEH=0, M_WARN=1, M_RING=2, M_BOGEN=3, M_KEGEL=4, M_BALKEN=5, M_RUNE=6, M_KRATER=7, M_ZIEL=8, M_FALLE=9, M_SOG=10, M_SCHEIBE=11, M_WELLE=12, M_HIEB=13, M_LEBEN=14;
const NMAX=1200;
/* Ein Satz Zeichen: Viereck oder Reifen. Ringe, Wellen und Hiebe malen nur ihren Streifen, nicht die leere Mitte: das spart der Grafikkarte die meiste Arbeit. */
class Satz { constructor(sz,m,q,ord){ const g=new THREE.InstancedBufferGeometry(); g.setAttribute("position",q.attributes.position); g.setIndex(q.index); this.F=["iA","iB","iC","iD"].map(k=>{ const a=new THREE.InstancedBufferAttribute(new Float32Array(NMAX*4),4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k,a); return a; }); this.e=new THREE.InstancedBufferAttribute(new Float32Array(NMAX*2),2); this.e.setUsage(THREE.DynamicDrawUsage); g.setAttribute("iE",this.e); this.F.push(this.e); this.g=g; this.n=0; this.me=new THREE.Mesh(g,m); this.me.frustumCulled=false; this.me.renderOrder=ord; sz.add(this.me); }
  zu(){ this.g.instanceCount=this.n; this.me.visible=this.n>0; if(this.n) for(const a of this.F){ a.clearUpdateRanges(); a.addUpdateRange(0,this.n*a.itemSize); a.needsUpdate=true; } } }
const reifen=()=>{ const n=44, p=[], ix=[]; for(let i=0;i<=n;i++) for(let k=0;k<2;k++) p.push(Math.cos(i/n*Math.PI*2),Math.sin(i/n*Math.PI*2),k); for(let i=0;i<n;i++){ const a=i*2; ix.push(a,a+1,a+3,a,a+3,a+2); } const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(p,3)); g.setIndex(ix); return g; };
export class Marken {
  constructor(sz,welt,schein){ this.w=welt; this.schein=schein;
    const m=new THREE.ShaderMaterial({ side:THREE.DoubleSide, depthWrite:false, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneMinusSrcAlphaFactor, uniforms:{ zeit:welt.u.zeit }, vertexShader:`attribute vec4 iA,iB,iC,iD; attribute vec2 iE; varying vec2 vP; varying vec2 vS; varying vec4 vC,vD;
void main(){ vP=iE.y>0.?position.xy*(position.z>.5?iE.y*1.004:iE.x):position.xy*1.12; vS=iB.xy; vC=iC; vD=iD; vec2 p=vP*iB.xy; float c=cos(iB.z), s=sin(iB.z); vec3 w=vec3(iA.x+p.x*c-p.y*s, iA.y+3.+iB.w, iA.z+p.x*s+p.y*c); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=iA.w*gl_Position.w; }`,
    fragmentShader:`uniform float zeit; varying vec2 vP,vS; varying vec4 vC,vD;
float ring(float r,float m,float b,float aa){ return 1.-smoothstep(b-aa,b+aa,abs(r-m)); }
void main(){ int t=int(vD.x+.5); vec2 p=vP; float r=length(p), an=atan(p.y,p.x), aa=max(fwidth(r),.002)*1.2, px=1./max(vS.x,1.), a=0., add=.6; vec3 c=vC.rgb; float k=vD.y, k2=vD.z;
 if(t==0){ a=pow(max(0.,1.-r),2.)*1.; add=.9; }
 else if(t==1){ float f=smoothstep(1.02,.98,r); a=f*(.16+.30*pow(r,3.)+.22*(1.-smoothstep(k-.02,k+.02,r))); a+=ring(r,.975,2.2*px,aa)*.95+ring(r,k,1.6*px,aa)*.7*step(.02,k); float q=abs(fract(an/6.2832*24.+zeit*.25)-.5); a+=f*smoothstep(.86,.93,r)*smoothstep(.2,.28,q)*.35; add=.35; }
 else if(t==2){ a=ring(r,1.-k*px,k*px,aa)+ring(r,1.-k*px,k*px*4.,k*px*4.)*.25; add=.7; }
 else if(t==3){ float w=fract((an+1.5708)/6.2832); a=ring(r,1.-k2*px,k2*px,aa)*step(w,k)+ring(r,1.-k2*px,k2*px*3.,k2*px*4.)*step(w,k)*.3; add=.7; }
 else if(t==4){ float w=abs(an); a=step(w,k)*smoothstep(1.02,.98,r)*(.16+.24*r+.3*step(r,k2)); a+=ring(w,k,.02,.012)*step(r,1.)*.9+ring(r,k2,2.*px,aa)*step(w,k); add=.35; }
 else if(t==5){ vec2 q=abs(p); float f=step(q.x,1.)*step(q.y,1.); a=f*(.16+.24*q.y+.25*step(p.x*.5+.5,k)); a+=f*step(1.-2.5/max(vS.y,1.),q.y)*.9; float z=abs(fract(p.x*vS.x/46.-zeit*1.6+q.y*.45)-.5); a+=f*smoothstep(.38,.46,z)*.4; add=.35; }
 else if(t==6){ float R=an+zeit*k; a=ring(r,.97,1.4*px,aa)+ring(r,.8,1.*px,aa)*.8+ring(r,.44,1.*px,aa)*.5; float n=12., s=fract(R/6.2832*n), id=floor(R/6.2832*n), y=(r-.885)/.075; vec2 g=vec2((s-.5)*6.2832*.885/n/.05,y); float h=fract(sin(id*12.99)*4375.5), d=abs(g.x+.35); d=min(d,abs(g.x*.8+(h>.5?1.:-1.)*g.y*.7-.1)); d=min(d,h>.3?abs(g.x*.8-g.y*.7+.25):9.); a+=smoothstep(.30,.12,d)*step(abs(g.x),.75)*step(abs(g.y),.9); float s3=abs(sin(R*1.5-1.)); a+=ring(r,.44/(max(.5,cos(mod(R*1.+zeit*.3,2.0944)-1.0472))),1.*px,aa)*step(r,.8)*.6; a+=smoothstep(1.,.2,r)*.10; add=.8; }
 else if(t==7){ float n=sin(an*7.+k2)*.05+sin(an*13.+k2*3.)*.03; float f=smoothstep(1.,.55,r+n); c=mix(vec3(.015,.012,.01),vC.rgb*2.4,k*ring(abs(fract(an*2.2+sin(r*9.+k2)*.35)-.5),0.,.035,.05)*smoothstep(1.,.3,r)); a=f*.72; add=0.; }
 else if(t==8){ a=ring(r,.55+.03*sin(zeit*5.),2.*px,aa); float q=abs(fract(an/1.5708+.5)-.5)*1.5708*r; a+=step(q,(r-.6)*.55)*step(.62,r)*step(r,.98); a+=smoothstep(.6,.0,r)*.18; add=.4; }
 else if(t==9){ float f=smoothstep(1.02,.97,r), on=vD.w; int s=int(k+.5); 
   if(s==0){ c=vec3(.10,.085,.07)*(.7+.4*r); float zz=99.; for(int i=0;i<9;i++){ float A=float(i)*2.4, R=float(i)*.094; zz=min(zz,length(p-vec2(cos(A),sin(A))*R)); } c=mix(c,vec3(.004),smoothstep(.13,.11,zz)); c=mix(c,vec3(.75,.8,.86),smoothstep(.05,.035,zz)); c=mix(c,vec3(.42,.35,.2),ring(r,.94,.05,aa)); a=f; add=0.; }
   else if(s==1){ float q=9.; for(int i=0;i<7;i++){ float A=float(i)*.9+k2; vec2 d=vec2(cos(A),sin(A)); float l=abs(d.x*p.y-d.y*p.x+.03*sin(r*18.+float(i)))+step(dot(d,p),0.); q=min(q,l); } c=mix(vec3(.45,.72,.86),vec3(.02,.09,.16),smoothstep(.035,.012,q)); a=f*.85; add=0.; }
   else if(s==2){ float q=abs(sin(an*3.+r*9.+k2))*r; c=mix(vec3(.05,.06,.02),vec3(.25,.27,.1),smoothstep(.3,.1,q)); c=mix(c,vec3(.8,.72,.45),smoothstep(.1,.02,abs(fract(an*2.2+r*2.)-.5))*step(.3,r)); a=f*.92*smoothstep(1.,.8,r+.12*sin(an*9.)); add=0.; }
   else if(s==3){ float g=.6+.4*sin(zeit*3.+k2); c=mix(vec3(.02,.01,.01),vec3(3.,.85,.12)*g*on,smoothstep(.75,.15,r+.09*sin(an*7.+zeit))); a=f; add=0.; }
   else if(s==4){ c=mix(vec3(.01,.05,.04),vec3(.3,1.6,.9)*on,ring(r,.95,.03,aa)+.25*smoothstep(.4,.9,r)*(.5+.5*sin(an*5.-zeit*2.+r*8.))); a=f*.93; add=0.; }
   else { float R=an+zeit*.4; c=vec3(1.2,.55,2.)*on; a=ring(r,.93,.03,aa)+ring(r,.7,.015,aa)+smoothstep(1.,.0,r)*.35; vec2 q=p*2.; float d=min(min(abs(abs(q.x)-.4)+step(.8,abs(q.y))*9.,abs(q.y-q.x*.6)+step(.4,abs(q.x))*9.),9.); a+=smoothstep(.12,.06,d); add=.6; } a*=mix(.4,1.,on)*vC.a; gl_FragColor=vec4(c*a,a*(1.-add)); if(a<.004) discard;
#include <tonemapping_fragment>
#include <colorspace_fragment>
   return; }
 else if(t==10){ float s=sin(an*3.+r*9.+zeit*7.); a=smoothstep(1.,.75,r)*(.55+.45*smoothstep(.2,.9,s)*r); c=mix(vec3(.0),vC.rgb*1.4,smoothstep(.3,1.,r)*(.35+.65*smoothstep(.2,.9,s))); add=.1; }
 else if(t==12){ float q=k+.022*sin(an*9.+k2)+.014*sin(an*23.-k2*2.)-r, st=.72+.28*sin(an*41.+k2*3.); a=smoothstep(-.012,.004,q)*(exp(-max(q,0.)*24.)*1.15+exp(-max(q,0.)*5.5)*.34*st*smoothstep(.40,.22,q)); c*=1.+1.6*exp(-abs(q)*42.); add=.72; }
 else if(t==13){ float w=abs(vD.w), d=mod((k-an)*sign(vD.w),6.28319), h=clamp(1.-d/k2,0.,1.)*step(d,k2), in0=.97-w*pow(h,.6), b=smoothstep(in0,.97,r)*smoothstep(.99,.965,r); a=b*b*pow(h,1.2)*(.8+.2*sin(r*70.+an*2.)); float ke=exp(-abs(.95-r)*34.)*h*h*step(r,.985); a+=ke*.7; c=mix(c,vec3(1.),ke*.55)*(1.+1.8*ke); add=.7; }
 else if(t==14){ // Lebensring: roter Bogen schrumpft nach vorne zusammen und wird dunkler, darunter Schatten und dunkle Rille
   float w=abs(atan(p.x,p.y))/3.14159, d=3.9*px, rr=1.-d, rille=ring(r,rr,d*.5+1.3*px,aa), an2=ring(r,rr,d*.5,aa)*smoothstep(k+.012,k-.004,w)*step(.002,k); a=max(.5*smoothstep(1.05,.2,r),rille*.8); c=vec3(0.); float gold=k2*ring(r,1.02,1.1*px,aa); c=mix(c,vC.rgb*(.45+.95*k),an2); a=max(a,an2*.97); c=mix(c,vec3(1.5,.85,.12),gold); a=max(a,gold); add=0.; }
 else { a=smoothstep(1.,.96,r); add=k; }
 a=clamp(a,0.,1.4)*vC.a; if(a<.004) discard; gl_FragColor=vec4(c*a,min(1.,a)*(1.-add));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
    this.flach=new Satz(sz,m,new THREE.PlaneGeometry(2,2),2); this.rund=new Satz(sz,m,reifen(),2.05); }
  get n(){ return this.flach.n+this.rund.n; }
  auf(){ this.flach.n=this.rund.n=0; this.schein.auf(); }
  /* t Form, x/y Ort, rx/ry Halbmesser, dr Drehung, rgb 0..1, a Deckkraft, k/k2/k3 Formwerte */
  setze(t,x,y,rx,ry,dr,r,g,b,a,k=0,k2=0,k3=1,vor=.012,hoch=0){ if(a<=.004) return; if(t===M_GLUEH&&rx*ry>900){ this.schein.setze(x,y,rx,ry,r,g,b,a); return; }
    let in0=0, aus=0; const px=1/Math.max(rx,1); if(t===M_WELLE){ in0=k-.42; aus=k+.055; } else if(t===M_HIEB){ in0=.96-Math.max(Math.abs(k3),.15); aus=1; } else if(t===M_RING||t===M_BOGEN){ const q=t===M_RING?k:k2; in0=.97-9*q*px; aus=1.03+7.5*q*px; }
    const S=aus>0?this.rund:this.flach, i=S.n; if(i>=NMAX) return; S.n++; const j=i*4, A=S.F[0].array,B=S.F[1].array,C=S.F[2].array,D=S.F[3].array,E=S.e.array; A[j]=x; A[j+1]=Math.max(0,this.w.hoehe(x,y)); A[j+2]=y; A[j+3]=vor; B[j]=rx; B[j+1]=ry; B[j+2]=dr; B[j+3]=hoch; C[j]=r*r; C[j+1]=g*g; C[j+2]=b*b; C[j+3]=a; D[j]=t; D[j+1]=k; D[j+2]=k2; D[j+3]=k3; E[i*2]=Math.max(0,in0); E[i*2+1]=aus; }
  zu(){ this.flach.zu(); this.rund.zu(); }
}
