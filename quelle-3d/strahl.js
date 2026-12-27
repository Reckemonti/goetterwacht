/* Leuchtbänder im Raum: Blitze, Lichtsäulen, Schweife. Jedes Teilstück ist ein Band zwischen zwei Raumpunkten, das zur Kamera schaut und von Bäumen und Mauern verdeckt wird. Ein Aufruf für alle. */
import * as THREE from "three";
const N=900;
export class Strahl {
  constructor(sz,welt){ this.w=welt; const g=new THREE.InstancedBufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute([0,-1,0,1,-1,0,1,1,0,0,1,0],3)); g.setIndex([0,1,2,0,2,3]); this.a={}; for(const [k,n] of [["sA",4],["sB",4],["sC",4],["sD",2]]){ const b=this.a[k]=new THREE.InstancedBufferAttribute(new Float32Array(N*n),n); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k,b); } this.g=g; this.n=0;
    const m=new THREE.ShaderMaterial({ side:THREE.DoubleSide, depthWrite:false, transparent:true, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneFactor, vertexShader:`attribute vec4 sA,sB,sC; attribute vec2 sD; varying float vQ, vA, vK; varying vec3 vC;
void main(){ vec4 a=viewMatrix*vec4(sA.xyz,1.), b=viewMatrix*vec4(sB.xyz,1.); vec2 d=b.xy-a.xy; float l=max(length(d),.001); d/=l; float t=position.x, w=mix(sA.w,sB.w,t); vec4 p=mix(a,b,t); p.xy+=vec2(-d.y,d.x)*position.y*w+d*(t*2.-1.)*min(w*.12,3.)*step(.01,sC.w); vQ=position.y; vA=mix(sD.x,sD.y,t); vK=sC.w; vC=sC.rgb*sC.rgb; gl_Position=projectionMatrix*p; gl_Position.z-=.006; }`,
      fragmentShader:`varying float vQ, vA, vK; varying vec3 vC; /* Kantenglättung rechnet knapp ausserhalb des Bandes: ohne Begrenzung wird pow ungültig und es entstehen schwarze Punkte */ void main(){ float q=min(abs(vQ),1.), h=pow(max(0.,1.-q),2.4), k=(1.-smoothstep(.05,.24,q))*vK; gl_FragColor=vec4((vC*h*.7+mix(vC,vec3(1.),.7)*k*2.6)*max(vA,0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
    this.me=new THREE.Mesh(g,m); this.me.frustumCulled=false; this.me.renderOrder=5; sz.add(this.me); }
  auf(){ this.n=0; }
  /* von (ax,ay) Höhe ah nach (bx,by) Höhe bh; Breite, Farbe 0..1, Deckkraft an beiden Enden, kern: 0 weiches Licht, 1 heisser Blitz */
  setze(ax,ay,ah,bx,by,bh,wa,wb,c,oa,ob,kern=0){ if(this.n>=N) return; const j=this.n++, i=j*4, A=this.a, w=this.w; A.sA.array[i]=ax; A.sA.array[i+1]=Math.max(0,w.hoehe(ax,ay))+ah; A.sA.array[i+2]=ay; A.sA.array[i+3]=wa; A.sB.array[i]=bx; A.sB.array[i+1]=Math.max(0,w.hoehe(bx,by))+bh; A.sB.array[i+2]=by; A.sB.array[i+3]=wb; A.sC.array[i]=c[0]; A.sC.array[i+1]=c[1]; A.sC.array[i+2]=c[2]; A.sC.array[i+3]=kern; A.sD.array[j*2]=oa; A.sD.array[j*2+1]=ob; }
  zu(){ this.g.instanceCount=this.n; this.me.visible=this.n>0; if(this.n) for(const k in this.a){ const b=this.a[k]; b.clearUpdateRanges(); b.addUpdateRange(0,this.n*b.itemSize); b.needsUpdate=true; } }
}
