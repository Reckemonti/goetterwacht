/* Funken, Glut und Staub: alle Teilchen des Spiels in einem einzigen Aufruf, statt tausendmal einzeln in die 2D-Fläche. */
import * as THREE from "three";
export class Funken {
  constructor(sz,N,farben){ const g=new THREE.InstancedBufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)); g.setIndex([0,1,2,0,2,3]); this.a=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4); this.c=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3); for(const b of [this.a,this.c]) b.setUsage(THREE.DynamicDrawUsage); g.setAttribute("iA",this.a); g.setAttribute("iC",this.c); this.g=g; this.N=N; this.n=0; this.f=farben.map(f=>{ const q=new THREE.Color(f); return [q.r,q.g,q.b]; });
    this.me=new THREE.Mesh(g,new THREE.ShaderMaterial({ transparent:true, depthTest:false, depthWrite:false, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneMinusSrcAlphaFactor, vertexShader:"attribute vec4 iA; attribute vec3 iC; varying vec2 p; varying vec4 c; void main(){ p=position.xy; c=vec4(iC,iA.w); vec4 q=viewMatrix*vec4(iA.x,0.,iA.y,1.); q.xy+=p*iA.z; gl_Position=projectionMatrix*q; }",
      fragmentShader:`varying vec2 p; varying vec4 c; void main(){ float r=length(p); if(r>1.) discard; vec3 f=mix(vec3(1.),c.rgb,min(1.,r/.3)); float a=c.a*smoothstep(1.,.3,r); gl_FragColor=vec4(f*a,a*.75);   // deckt teilweise: hunderte Funken übereinander werden nicht zu einem weissen Fleck
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); this.me.frustumCulled=false; this.me.renderOrder=7; sz.add(this.me); }
  /* P: Teilchenfelder x,y,l Rest,m Dauer,s Grösse,c Farbe */
  bild(P,x0,y0,x1,y1){ let n=0; if(P){ const A=this.a.array, C=this.c.array; for(let i=0;i<this.N;i++){ const l=P.l[i]; if(l<=0) continue; const x=P.x[i], y=P.y[i]; if(x<x0||x>x1||y<y0||y>y1) continue; const k=l/P.m[i], f=this.f[P.c[i]]||this.f[0], j=n*4, q=n*3; A[j]=x; A[j+1]=y; A[j+2]=P.s[i]*(.4+.6*k)*1.3; A[j+3]=k; C[q]=f[0]; C[q+1]=f[1]; C[q+2]=f[2]; n++; } }
    this.n=n; this.g.instanceCount=n; this.me.visible=n>0; if(n){ for(const b of [this.a,this.c]){ b.clearUpdateRanges(); b.addUpdateRange(0,n*b.itemSize); b.needsUpdate=true; } } }
}
