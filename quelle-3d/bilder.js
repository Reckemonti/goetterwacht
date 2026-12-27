/* Gezeichnete Figuren in der 3D-Welt: jedes Bild steht aufrecht auf dem Boden, wird von Bäumen und Mauern verdeckt und wirft einen Schatten. Je Bildstreifen ein Aufruf für alle Figuren. Die Farben umgehen die Filmkurve und bleiben wie gezeichnet. */
import * as THREE from "three";
import { K } from "./welt.js";

const N=600, FUSS=.225, SE=.74;   // FUSS: Abstand Körpermitte bis Sohle, in Teilen der Bildgrösse
const ATT="attribute vec4 iP, iU, iO, iF, iT; attribute vec3 iR; varying vec2 vU, vW; varying vec4 vF, vT; varying vec2 vH;";
const ECKE="vec2 q=position.xy; vU=iU.xy+q*iU.zw; vF=iF; vT=iT; vW=iU.zw/iO.zw; vec2 l=(iO.xy+q*iO.zw)*vec2(abs(iF.x),iF.y)*iP.w; l.y-=iR.y*iP.w; vH=vec2(iR.z,iR.y>0.?-l.y/iP.w:.5); float cr=cos(iR.x), sr=sin(iR.x); l=vec2(l.x*cr-l.y*sr,l.x*sr+l.y*cr); l.x*=sign(iF.x);";
export class Bilder {
  constructor(sz,g,welt,film){ this.sz=sz; this.g=g; this.w=welt; this.st=new Map(); this.n=0; this.ton={ value:new THREE.Vector3(1,1,1) }; this.li={ value:Array.from({length:8},()=>new THREE.Vector4()) }; this.lc={ value:Array.from({length:8},()=>new THREE.Vector3()) }; this.ln=0; this.so={ value:new THREE.Vector3(1,1,1) }; this.sc={ value:new THREE.Vector3(.6,.6,.6) }; this.bo={ value:new THREE.Vector3(.3,.3,.3) }; this.geo=new THREE.BufferGeometry(); this.geo.setAttribute("position",new THREE.Float32BufferAttribute([0,0,0,1,0,0,1,1,0,0,1,0],3)); this.geo.setIndex([0,2,1,0,3,2]); this.film=film; }
  stoff(tex,weich){ const film=this.film; return new THREE.ShaderMaterial({ side:THREE.DoubleSide, transparent:weich, depthWrite:!weich, toneMapped:false, uniforms:{ t:{value:tex}, ton:this.ton, li:this.li, lc:this.lc, so:this.so, sc:this.sc, bo:this.bo },
    vertexShader:ATT+`uniform vec4 li[8]; uniform vec3 lc[8]; varying vec3 vL; varying vec2 vD; void main(){ ${ECKE} vL=vec3(0.); vD=vec2(0.); for(int i=0;i<8;i++){ float d=length(li[i].xy-iP.xz)/max(li[i].z,1.); d=max(0.,1.-d*d); vL+=lc[i]*d*d; vD+=(li[i].xy-iP.xz)/max(li[i].z,1.)*d*dot(lc[i],vec3(.33)); } gl_Position=projectionMatrix*viewMatrix*vec4(iP.x+l.x,iP.y-l.y*${K.toFixed(5)},iP.z,1.); gl_Position.z-=.004; }`,
    fragmentShader:`uniform sampler2D t; uniform vec3 ton, so, sc, bo; varying vec2 vU, vW; varying vec4 vF, vT; varying vec2 vH; varying vec3 vL; varying vec2 vD;
// Wölbung aus der Zeichnung: Umriss und helle Flächen gelten als erhaben, daraus entsteht eine Oberfläche, die das Licht der Welt annimmt
float hh(vec2 o,float l){ vec4 q=textureLod(t,vU+o*vW,l); return q.a*.7+dot(q.rgb,vec3(.3)); }
vec2 stufe(float d,float l){ return vec2(hh(vec2(-d,0.),l)-hh(vec2(d,0.),l),hh(vec2(0.,d),l)-hh(vec2(0.,-d),l)); }
void main(){ vec4 c=texture2D(t,vU); float a=c.a*vF.w; if(a<.02) discard; ${weich?"if(vF.w>.99&&c.a>=.5) discard;":"if(vF.w<=.99||c.a<.5) discard; a=1.;"}
  vec3 f=c.rgb/max(c.a,.004); f=max(mix(vec3(dot(f,vec3(.3,.55,.15))),f,1.2),vec3(0.))*1.12; f=pow(f,vec3(1./vH.x)); f=mix(f,vT.rgb*(.35+.65*dot(f,vec3(.35,.5,.15))),vT.a);
  float eigen=smoothstep(.75,1.,max(f.r,max(f.g,f.b)))*smoothstep(.25,.6,max(f.r,max(f.g,f.b))-min(f.r,min(f.g,f.b)));   // Augen, Runen, Magie leuchten selbst
  vec2 g=stufe(.075,4.)*1.5+stufe(.028,2.4)*.8; vec3 n=normalize(vec3(g.x*sign(vF.x),g.y,.62)); float d=smoothstep(.05,.95,dot(n,normalize(vec3(-.62,.62,.48)))), fuss=smoothstep(-.02,.34,vH.y);
  vec3 li=mix(sc,so,d); li*=mix(.7,1.,fuss); li+=bo*max(0.,-n.y)*.9*(1.-fuss*.5); vec3 h=f*mix(li,vec3(1.08),eigen*.75); h+=so*pow(max(0.,dot(n,normalize(vec3(-.5,.72,.62)))),18.)*.10*(1.-eigen);
  h+=sc*.035; float ab=.45+.75*max(0.,dot(n,normalize(vec3(vD.x,.12,vD.y+.35)))); h+=min(vL,vec3(.8))*(.04+f*1.1)*ab; f=mix(h,vec3(1.),vF.z*smoothstep(.06,.3,dot(f,vec3(.35,.5,.15))));
  ${film?`// Umkehrung der Filmkurve aus nach.js, damit die gezeichnete Farbe unverändert ankommt
  vec3 y=min(f,vec3(.80)+.06*f), A=2.43*y-2.51, B=.59*y-.03, C=.14*y; f=max((-B-sqrt(max(B*B-4.*A*C,vec3(0.))))/(2.*A),vec3(0.))/.62/mix(vec3(1.),ton,.6); gl_FragColor=vec4(f,a);`:"gl_FragColor=vec4(f,a);\n#include <colorspace_fragment>\n"} }` }); }
  schatten(tex){ const m=new THREE.MeshDepthMaterial({ side:THREE.DoubleSide }); m.onBeforeCompile=s=>{ s.uniforms.t={value:tex}; s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\n"+ATT).replace("#include <begin_vertex>",ECKE+" vec3 transformed=vec3(iP.x+l.x*.62,iP.y-l.y*1.02,iP.z+l.x*.78);"); s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nuniform sampler2D t; varying vec2 vU; varying vec4 vF;").replace("#include <map_fragment>","if(texture2D(t,vU).a*vF.w<.42) discard;"); }; m.customProgramCacheKey=()=>"bild"; return m; }
  streifen(img){ let S=this.st.get(img); if(S) return S; if(this.st.size>70){ let alt=null; for(const [k,s] of this.st) if(!alt||s.zuletzt<alt[1].zuletzt) alt=[k,s]; this.weg(alt[0]); }
    const tex=new THREE.CanvasTexture(img); tex.flipY=false; tex.premultiplyAlpha=true; tex.colorSpace=THREE.SRGBColorSpace; tex.generateMipmaps=true; tex.minFilter=THREE.LinearMipmapLinearFilter; tex.anisotropy=2;
    const g=new THREE.InstancedBufferGeometry(); g.index=this.geo.index; g.setAttribute("position",this.geo.attributes.position); const a={}; for(const [k,n] of [["iP",4],["iU",4],["iO",4],["iF",4],["iT",4],["iR",3]]){ a[k]=new THREE.InstancedBufferAttribute(new Float32Array(N*n),n); a[k].setUsage(THREE.DynamicDrawUsage); g.setAttribute(k,a[k]); }
    const me=[false,true].map(w=>{ const m=new THREE.Mesh(g,this.stoff(tex,w)); m.frustumCulled=false; m.renderOrder=w?6:2; if(!w){ m.castShadow=true; m.customDepthMaterial=this.schatten(tex); } this.sz.add(m); return m; });
    S={ tex, g, a, me, n:0, zuletzt:0 }; this.st.set(img,S); return S; }
  /* Licht der Welt für die Figuren: Sonne, Schattenseite (Himmel) und Widerschein des Bodens */
  welt(L){ const q=(h,z,m)=>{ const c=new THREE.Color(h), l=Math.max(.05,c.r*.3+c.g*.55+c.b*.15); return [c.r,c.g,c.b].map(v=>(1+(v/l-1)*z)*m); }; this.so.value.set(...q(L[0],.7,1.2)); this.sc.value.set(...q(L[2],.75,.5)); this.bo.value.set(...q(L[3],.7,.3)); }
  leeren(){ for(const k of [...this.st.keys()]) this.weg(k); }   // beim Weltwechsel: alte Bilder aus dem Grafikspeicher
  weg(k){ const S=this.st.get(k); for(const m of S.me){ this.sz.remove(m); m.material.dispose(); m.customDepthMaterial&&m.customDepthMaterial.dispose(); } S.g.dispose(); S.tex.dispose(); this.st.delete(k); }
  /* o: A Bildstreifen, f Bild, r Zeile, x,y Ort, D Grösse, flip, sx,sy Stauchung, weiss, al Deckkraft, rot, hub (Bildpunkte nach oben), tint [r,g,b,Stärke] */
  setz(o){ const A=o.A, q0=A.box[o.r*A.cols+o.f], bx=Math.max(0,q0[0]-.02), by=Math.max(0,q0[1]-.02), b=[bx,by,Math.min(1,q0[0]+q0[2]+.02)-bx,Math.min(1,q0[1]+q0[3]+.02)-by]; let img=A.img, zeile=o.r, rows=1; if(img.rows){ img=img.rows[o.r]; zeile=0; } if(!img) return; const S=this.streifen(img); if(S.n>=N) return; const i=S.n++, a=S.a, j=i*4, z=o.y+FUSS*o.D/SE, iw=A.S/img.width, ih=A.S/img.height;
    a.iP.array.set([o.x,Math.max(-20,this.w.hoehe(o.x,z))+o.hub*K,z,o.D],j); a.iU.array.set([(o.f+b[0])*iw,(zeile+b[1])*ih,b[2]*iw,b[3]*ih],j); a.iO.array.set([b[0]-.5,b[1]-.54,b[2],b[3]],j); a.iF.array.set([(o.flip?-1:1)*o.sx,o.sy,o.weiss,o.al],j); const t=o.tint; a.iT.array.set(t?t:[0,0,0,0],j); a.iR.array.set([o.rot,FUSS,o.hell||1],i*3); this.n++; }
  /* Gegenstand im Raum (Hammer, Axt, Speer, Funke): Mitte auf Höhe h, dreht sich um die eigene Mitte */
  ding(img,x,y,h,b,l,rot=0,al=1,hell=1){ const S=this.streifen(img); if(S.n>=N) return; const i=S.n++, a=S.a, j=i*4, D=Math.max(b,l); a.iP.array.set([x,Math.max(0,this.w.hoehe(x,y))+h,y,D],j); a.iU.array.set([0,0,1,1],j); a.iO.array.set([-b/2/D,-l/2/D,b/D,l/D],j); a.iF.array.set([1,1,0,al],j); a.iT.array.set([0,0,0,0],j); a.iR.array.set([rot,0,hell],i*3); }
  licht(x,y,r,c,s){ if(this.ln>=8) return; this.li.value[this.ln].set(x,y,r,0); this.lc.value[this.ln].set(c[0]*s,c[1]*s,c[2]*s); this.ln++; }
  anfang(){ this.n=0; for(const S of this.st.values()) S.n=0; for(let i=0;i<8;i++) this.lc.value[i].set(0,0,0); this.ln=0; }
  bild(x0,y0,x1,y1){ this.g.figuren(x0,y0,x1,y1,this.nimm||(this.nimm=o=>this.setz(o))); const T=this.g.T();
    for(const S of this.st.values()){ S.g.instanceCount=S.n; S.me[0].visible=S.me[1].visible=S.n>0; if(S.n){ S.zuletzt=T; for(const k in S.a){ const a=S.a[k]; a.clearUpdateRanges(); a.addUpdateRange(0,S.n*a.itemSize); a.needsUpdate=true; } } } }
}
