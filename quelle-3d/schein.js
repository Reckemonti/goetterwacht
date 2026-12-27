/* Grosse weiche Lichtflecken am Boden. Viele Fähigkeiten legen Dutzende davon übereinander: statt jeden in voller Auflösung zu malen, sammelt sie eine kleine Lichtkarte, und ein einziges Netz über dem Gelände bringt sie ins Bild. Die Kosten bleiben so auch im grössten Getümmel fast gleich. */
import * as THREE from "three";
const N=900, GX=36, GY=26, MISCH={ transparent:true, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneMinusSrcAlphaFactor, depthWrite:false, side:THREE.DoubleSide };
export class Schein {
  constructor(r,sz,welt){ this.r=r; this.w=welt; this.n=0; this.rt=new THREE.WebGLRenderTarget(256,160,{ type:THREE.HalfFloatType, depthBuffer:false }); this.f={ value:new THREE.Vector4(0,0,1,1) };
    const g=new THREE.InstancedBufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)); g.setIndex([0,1,2,0,2,3]); this.a=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4); this.c=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4); for(const b of [this.a,this.c]) b.setUsage(THREE.DynamicDrawUsage); g.setAttribute("iA",this.a); g.setAttribute("iC",this.c); this.g=g;
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({ ...MISCH, depthTest:false, toneMapped:false, uniforms:{ f:this.f }, vertexShader:"attribute vec4 iA,iC; uniform vec4 f; varying vec2 p; varying vec4 c; void main(){ p=position.xy; c=iC; gl_Position=vec4((iA.xy+p*iA.zw-f.xy)/f.zw,0.,1.); }", fragmentShader:"varying vec2 p; varying vec4 c; void main(){ float a=max(0.,1.-length(p)); a*=a*c.a; gl_FragColor=vec4(c.rgb*a,a*.1); }" })); m.frustumCulled=false; this.s2=new THREE.Scene(); this.s2.add(m); this.cam=new THREE.Camera();
    const q=new THREE.PlaneGeometry(2,2,GX,GY); this.h=new THREE.BufferAttribute(new Float32Array((GX+1)*(GY+1)),1); this.h.setUsage(THREE.DynamicDrawUsage); q.setAttribute("ho",this.h); this.roh=new Float32Array(this.h.array.length);
    this.me=new THREE.Mesh(q,new THREE.ShaderMaterial({ ...MISCH, uniforms:{ f:this.f, t:{ value:this.rt.texture } }, vertexShader:"attribute float ho; uniform vec4 f; varying vec2 v; void main(){ v=position.xy*.5+.5; vec2 q=f.xy+position.xy*f.zw; gl_Position=projectionMatrix*viewMatrix*vec4(q.x,ho+3.,q.y,1.); gl_Position.z-=.012*gl_Position.w; }",
      fragmentShader:`varying vec2 v; uniform sampler2D t; void main(){ vec4 c=texture2D(t,v); float m=max(c.r,max(c.g,c.b)); if(m+c.a<.004) discard; c.rgb*=m>.9?(.9+(m-.9)/(1.+(m-.9)*.8))/m:1.; gl_FragColor=vec4(c.rgb,min(c.a,.6));   // viele Lichter zusammen blenden nicht mehr
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); this.me.frustumCulled=false; this.me.renderOrder=1.9; this.me.visible=false; sz.add(this.me); }
  gross(w,h){ this.rt.setSize(Math.min(420,Math.max(48,w>>2)),Math.min(320,Math.max(32,h>>2))); }
  auf(){ this.n=0; }
  setze(x,y,rx,ry,r,g,b,a){ if(this.n>=N) return; const j=this.n++*4, A=this.a.array, C=this.c.array; A[j]=x; A[j+1]=y; A[j+2]=rx; A[j+3]=ry; C[j]=r*r; C[j+1]=g*g; C[j+2]=b*b; C[j+3]=a; }
  bild(x0,y0,x1,y1){ this.me.visible=this.n>0; if(!this.n) return; x0-=40; x1+=40; y0-=70; y1+=130; const cx=(x0+x1)/2, cy=(y0+y1)/2, hx=(x1-x0)/2, hy=(y1-y0)/2; this.f.value.set(cx,cy,hx,hy); this.g.instanceCount=this.n; for(const b of [this.a,this.c]){ b.clearUpdateRanges(); b.addUpdateRange(0,this.n*4); b.needsUpdate=true; }
    const R=this.roh, H=this.h.array, B=GX+1; for(let j=0,k=0;j<=GY;j++) for(let i=0;i<=GX;i++,k++) R[k]=Math.max(0,this.w.hoehe(cx+(i/GX*2-1)*hx,cy+(1-j/GY*2)*hy)); for(let j=0,k=0;j<=GY;j++) for(let i=0;i<=GX;i++,k++) H[k]=Math.max(R[k],i?R[k-1]:0,i<GX?R[k+1]:0,j?R[k-B]:0,j<GY?R[k+B]:0); this.h.needsUpdate=true;
    const r=this.r; r.setRenderTarget(this.rt); r.setClearColor(0,0); r.clear(true,false,false); r.render(this.s2,this.cam); r.setClearColor(0x05070c,1); r.setRenderTarget(null); }
}
