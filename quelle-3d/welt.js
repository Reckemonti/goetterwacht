/* Gelände als Höhennetz (Idee aus Terrain3D): Höhe und Mischgewichte je Punkt, vier Stoffe in einem Texturfeld, Felswände von der Seite her belegt, Kacheln werden einzeln ausgeblendet. */
import * as THREE from "three";
import { backe } from "./stoffe.js";

export const K = 1/Math.sqrt(1-.74*.74);          // Höhe in der 2D-Ansicht → echte Höhe
export const WAND = { mittgard:[40,26], eis:[50,24], jotun:[58,30], muspel:[46,16], helheim:[52,9], ragnarok:[50,18] };
/* Bodennebel (Farbe, Stärke) und Tiefe der ziehenden Wolkenschatten je Welt */
const DUNST={ mittgard:[.62,.72,.8,.10], eis:[.86,.94,1,.22], jotun:[.86,.76,.58,.12], muspel:[.42,.16,.07,.20], helheim:[.30,.52,.50,.34], ragnarok:[.40,.32,.66,.22] }, WOLK={ mittgard:.5, eis:.34, jotun:.5, muspel:.3, helheim:.35, ragnarok:.42 };
const mix=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{ x=Math.min(1,Math.max(0,(x-a)/(b-a))); return x*x*(3-2*x); };

export class Welt {
  constructor(renderer, sz, g, opt){ this.r=renderer; this.sz=sz; this.g=g; this.opt=opt; this.grp=null; this.u={ zeit:{value:0} }; this.tiles=new Map(); }
  bau(){ const g=this.g, W=g.WORLD, RAND=470, ST=this.opt.schritt, N=Math.ceil((W+RAND)*2/ST)+1, O=-(N-1)*ST/2, art=g.welt(), P=g.PAL[art]; this.weg(); this.art=art;
    const [WH,WS]=WAND[art], terr=g.terr().filter(t=>t.k!=="trap"), nz=g.nz, eck=art==="helheim";
    // Abstandsfeld weich abtasten (B-Spline), damit keine Knicke vom groben Raster bleiben
    const S=g.SDF, DN=g.DN, DC=g.DC, bs=t=>{ const a=1-t; return [a*a*a/6,(3*t*t*t-6*t*t+4)/6,(3*a*a*a-6*a*a+4)/6,t*t*t/6]; };
    const d2=(x,y)=>{ const u=(x+W)/DC, v=(y+W)/DC, i=Math.floor(u), j=Math.floor(v), a=bs(u-i), b=bs(v-j); let s=0; for(let q=0;q<4;q++){ const jj=Math.min(DN-1,Math.max(0,j+q-1))*DN; for(let p=0;p<4;p++) s+=a[p]*b[q]*S[jj+Math.min(DN-1,Math.max(0,i+p-1))]; } return s; };
    const H=this.H=new Float32Array(N*N), D=this.D=new Float32Array(N*N), Q=new Float32Array(N*N*4), F=new Float32Array(N*N*3); this.N=N; this.O=O; this.ST=ST;
    // Terrain-Zellen
    const near=new Map(); for(const t of terr) for(let j=Math.floor((t.y-t.ry*1.4)/200);j<=(t.y+t.ry*1.4)/200;j++) for(let i=Math.floor((t.x-t.rx*1.4)/200);i<=(t.x+t.rx*1.4)/200;i++){ const k=i*1000+j; near.has(k)||near.set(k,[]); near.get(k).push(t); }
    for(let j=0;j<N;j++) for(let i=0;i<N;i++){ const k=j*N+i, x=O+i*ST, y=O+j*ST, out=Math.max(Math.abs(x),Math.abs(y))-W; let d=d2(x,y); if(out>0) d=Math.min(d,-out-60);
      const n1=nz(x*.11,y*.11), n2=nz(x*.035+50,y*.035+9), n3=nz(x*.4,y*.4); D[k]=d; const dr=eck? d : d+(n1-.5)*10;
      let h=0, w=0, ao=1, nass=0; const w0=ss(4,-WS,dr);
      if(eck) h=WH*w0*(.9+.2*(n2>.5?1:0)*ss(-10,-26,d)); else if(art==="muspel") h=WH*w0*(.72+.5*Math.floor(nz(Math.floor(x/26)*7.3,Math.floor(y/26)*5.1)*4)/4); else h=WH*w0*(.8+.45*n1)+ss(-20,-90,d)*46*n2+w0*n3*7;
      if(out>0) h+=Math.min(1,out/260)*(110+120*n2)*(eck?.5:1);
      const pv=ss(28,74,d-n2*60+18); w=pv; h+=(1-w0)*(n1-.5)*4*(1-pv);
      ao=mix(1,.52+.48*Math.min(1,Math.max(0,d)/30),1-w0); if(w0>0) ao=mix(ao,.62+.38*Math.min(1,h/WH),w0);
      const l=near.get(Math.floor(x/200)*1000+Math.floor(y/200)); if(l) for(const t of l){ const u=(x-t.x)/t.rx, v=(y-t.y)/t.ry, q=Math.sqrt(u*u+v*v); if(q>1.4) continue;
        if(t.k==="hill"){ const e=Math.min(1,Math.max(0,(1-q)/.34)); h+=g.HILLH*K*e*e*(3-2*e); w=mix(w,.2,ss(1,.7,q)); if(q>.95) ao*=mix(.72,1,Math.min(1,Math.abs(q-1.02)/.12)); }
        else if(t.k==="low"){ const e=ss(1.04,.7,q+n1*.12-.06); h-=e*17; nass=Math.max(nass,ss(1.16,.9,q)); }
        else { const e=ss(1.0,.84,q+(n3-.5)*.08); h-=e*150; ao*=mix(1,.25,e); if(q>.95&&q<1.12) h+=3.5*(1-Math.abs(q-1.03)/.09); } }
      H[k]=h; Q[k*4]=w; Q[k*4+1]=w0; Q[k*4+2]=ao; Q[k*4+3]=nass; const m=.8+.42*n2; F[k*3]=m*(1+.1*(n1-.5)); F[k*3+1]=m; F[k*3+2]=m*(1-.12*(n1-.5)); }
    const nor=new Float32Array(N*N*3); for(let j=0;j<N;j++) for(let i=0;i<N;i++){ const k=j*N+i, a=H[j*N+Math.max(0,i-1)], b=H[j*N+Math.min(N-1,i+1)], c=H[Math.max(0,j-1)*N+i], d=H[Math.min(N-1,j+1)*N+i], nx=a-b, nz2=c-d, ny=2*ST, l=Math.hypot(nx,ny,nz2); nor[k*3]=nx/l; nor[k*3+1]=ny/l; nor[k*3+2]=nz2/l; }
    this.tex=backe(this.r,art,P,this.opt.tex); const mat=this.mat=this.stoff(art), grp=this.grp=new THREE.Group(), CK=48;
    for(let cj=0;cj<N-1;cj+=CK) for(let ci=0;ci<N-1;ci+=CK){ const nx=Math.min(CK,N-1-ci), ny=Math.min(CK,N-1-cj), vn=(nx+1)*(ny+1), p=new Float32Array(vn*3), no=new Float32Array(vn*3), q=new Float32Array(vn*4), f=new Float32Array(vn*3), ix=new Uint16Array(nx*ny*6); let v=0, o=0;
      for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++,v++){ const k=(cj+j)*N+ci+i; p[v*3]=O+(ci+i)*ST; p[v*3+1]=H[k]; p[v*3+2]=O+(cj+j)*ST; for(let z=0;z<3;z++){ no[v*3+z]=nor[k*3+z]; f[v*3+z]=F[k*3+z]; } for(let z=0;z<4;z++) q[v*4+z]=Q[k*4+z]; }
      for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){ const a=j*(nx+1)+i, b=a+1, c=a+nx+1, d=c+1; if((i+j)&1){ ix[o++]=a; ix[o++]=c; ix[o++]=b; ix[o++]=b; ix[o++]=c; ix[o++]=d; } else { ix[o++]=a; ix[o++]=c; ix[o++]=d; ix[o++]=a; ix[o++]=d; ix[o++]=b; } }
      const ge=new THREE.BufferGeometry(); ge.setAttribute("position",new THREE.BufferAttribute(p,3)); ge.setAttribute("normal",new THREE.BufferAttribute(no,3)); ge.setAttribute("aQ",new THREE.BufferAttribute(q,4)); ge.setAttribute("color",new THREE.BufferAttribute(f,3)); ge.setIndex(new THREE.BufferAttribute(ix,1)); ge.computeBoundingSphere();
      const m=new THREE.Mesh(ge,mat); m.receiveShadow=true; m.castShadow=true; m.matrixAutoUpdate=false; m.renderOrder=0; grp.add(m); }
    this.wasser(terr,art,P); this.sz.add(grp); }
  /* Abstand zur Felskante (negativ = in der Wand) */
  rand(x,y){ const i=Math.min(this.N-1,Math.max(0,Math.round((x-this.O)/this.ST))), j=Math.min(this.N-1,Math.max(0,Math.round((y-this.O)/this.ST))); return this.D[j*this.N+i]; }
  hoehe(x,y){ const {H,N,O,ST}=this, u=Math.min(N-1.01,Math.max(0,(x-O)/ST)), v=Math.min(N-1.01,Math.max(0,(y-O)/ST)), i=u|0, j=v|0, f=u-i, g=v-j, k=j*N+i; return (H[k]*(1-f)+H[k+1]*f)*(1-g)+(H[k+N]*(1-f)+H[k+N+1]*f)*g; }
  stoff(art){ /* fein = PC. Das Handy hat keine Nachbearbeitung: weniger Rauschlagen, dafür Sättigung direkt im Boden */ const fein=this.opt.tex>600, m=new THREE.MeshStandardMaterial({ vertexColors:true, roughness:1, metalness:0 }), t=this.tex, u=this.u, eis=art==="eis"?1:0;
    m.onBeforeCompile=s=>{ s.uniforms.tF={value:t.farbe.texture}; s.uniforms.tN={value:t.norm.texture}; s.uniforms.zeit=u.zeit; s.uniforms.dunst={value:new THREE.Vector4(...DUNST[art])}; s.uniforms.wolk={value:WOLK[art]}; s.uniforms.glutF={value:new THREE.Color(art==="ragnarok"?0xa040ff:0xff5a10)}; 
      s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nattribute vec4 aQ; varying vec4 vQ; varying vec3 vW, vWN;").replace("#include <begin_vertex>","#include <begin_vertex>\nvQ=aQ; vW=position; vWN=normal;");
      s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; float ih(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float iw(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(ih(i),ih(i+vec2(1,0)),f.x),mix(ih(i+vec2(0,1)),ih(i+vec2(1,1)),f.x),f.y); } uniform sampler2DArray tF, tN; uniform float zeit; uniform vec3 glutF; varying vec4 vQ; varying vec3 vW, vWN; vec4 gC, gN; vec3 gW; uniform vec4 dunst; uniform float wolk; float wolken(vec2 p){ p=p*.0021+vec2(zeit*.011,zeit*.0055); float a=${fein?"iw(p)*.62+iw(p*2.3+9.)*.27+iw(p*5.1+3.)*.11":"iw(p)*.7+iw(p*2.3+9.)*.3"}; return smoothstep(.42,.64,a); }
void lage(vec2 uv,float l,float w,inout vec4 c,inout vec4 n){ vec4 a=texture(tF,vec3(uv,l)); c+=vec4(a.rgb*a.rgb,a.a)*w; n+=texture(tN,vec3(uv,l))*w; }`)
      .replace("#include <map_fragment>",`
{ vec3 wn=normalize(vWN); float steil=smoothstep(.80,.58,wn.y), auf=smoothstep(.55,.95,vQ.y)*(1.-steil); vec2 p=vW.xz;
  float wegM=.5; vec4 c0=vec4(0.),n0=vec4(0.),c1=vec4(0.),n1=vec4(0.),cu=vec4(0.),nu=vec4(0.);
  if(auf<.99){ float gr=smoothstep(.35,.65,.5+.5*sin(p.x*.0061+sin(p.y*.0047)*2.)); lage(p/250.,0.,1.-gr*.5,c0,n0); lage(vec2(p.y,-p.x)/391.+.37,0.,gr*.5,c0,n0); lage(p/${art==="helheim"?"330.":art==="mittgard"||art==="ragnarok"?"190.":"265."},1.,1.,c1,n1);
    vec4 ce=vec4(0.),ne=vec4(0.); lage(p/310.+.21,4.,1.,ce,ne); float g1=iw(p*.0105), g2=iw(p*.034+7.), insel=smoothstep(.0,.16,g1*.7+g2*.3-${({mittgard:".56",eis:".47",jotun:".45",muspel:".5",helheim:".36",ragnarok:".5"})[art]}+(c1.a-.5)*.22); c1=mix(ce,c1,insel); n1=mix(ne,n1,insel); wegM=g2; }
  if(auf>.01){ lage(p/290.+.13,3.,1.,cu,nu); }
  // Höhenmischung: die höheren Steine schauen zuerst aus dem Gras
  float w=clamp((vQ.x*1.5-.25+(c1.a-c0.a)*.8-.2-(wegM-.42)*.95*(1.-smoothstep(.8,1.,vQ.x)*.55))/.5,0.,1.); vec4 cg=mix(c0,c1,w), ng=mix(n0,n1,w); cg=mix(cg,cu,auf); ng=mix(ng,nu,auf);
  vec2 nx=ng.xy*2.-1.; gW=normalize(vec3(wn.x+nx.x*1.1,wn.y,wn.z+nx.y*1.1));
  if(steil>.01){ vec3 b=pow(abs(wn),vec3(3.)); b.y=0.; b/=b.x+b.z+1e-4; vec4 cr=vec4(0.),nr=vec4(0.),t; if(b.z>.02){ t=vec4(0.); lage(vec2(vW.x,-vW.y*1.1)/170.,2.,b.z,cr,t); nr+=t; vec2 q=(t.xy/b.z*2.-1.)*b.z*steil; gW+=vec3(q.x,-q.y,0.)*1.0; } if(b.x>.02){ t=vec4(0.); lage(vec2(vW.z,-vW.y*1.1)/170.+.4,2.,b.x,cr,t); nr+=t; vec2 q=(t.xy/b.x*2.-1.)*b.x*steil; gW+=vec3(0.,-q.y,q.x)*1.0; } cg=mix(cg,cr,steil); ng=mix(ng,nr,steil); gW=normalize(gW); }
  float nass=vQ.w*(1.-vQ.y); cg.rgb*=mix(1.,.5,nass); ng.z=mix(ng.z,.25,nass*.8);
  { float lu=dot(cg.rgb,vec3(.3,.55,.15)); cg.rgb=mix(vec3(lu),cg.rgb,${({mittgard:".9",eis:".85",jotun:".9",muspel:".8",helheim:".75",ragnarok:".8"})[art]})*${({mittgard:".92",eis:".88",jotun:".92",muspel:".74",helheim:".8",ragnarok:".74"})[art]}; ng.w*=.72; }   // Boden ruhiger und dunkler als die Figuren
  gC=cg; gN=ng; diffuseColor.rgb*=cg.rgb; float tief=smoothstep(-12.,-120.,vW.y); diffuseColor.rgb*=1.-.85*tief; }`)
      .replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb;")
      .replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gN.z,.12,1.);")
      .replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(gW,0.)).xyz);")
      .replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=glutF*gN.w*gN.w*(${art==="muspel"||art==="ragnarok"?"1.6+.7*sin(zeit*1.3+vW.x*.012+vW.z*.009)":"0."});`)
      .replace("#include <aomap_fragment>","float ao3=vQ.z*mix(.62,1.,smoothstep(.0,.55,gC.a)); reflectedLight.indirectDiffuse*=ao3; reflectedLight.directDiffuse*=mix(1.,ao3,.45); reflectedLight.directDiffuse*=1.-wolk*wolken(vW.xz-vW.y*vec2(.6,-.4)); reflectedLight.indirectSpecular*=ao3*.6;").replace("#include <opaque_fragment>",`{ vec2 q=vW.xz*.0062+vec2(zeit*.035,-zeit*.013); float f=${fein?"iw(q)*.55+iw(q*2.1+vec2(-zeit*.04,5.))*.3+iw(q*4.7+2.)*.15":"iw(q)*.7+iw(q*2.1+vec2(-zeit*.04,5.))*.3"}; f=smoothstep(.40,.82,f)*(1.-smoothstep(6.,44.,vW.y)); outgoingLight=mix(outgoingLight,dunst.rgb*(.35+.65*wolk),f*dunst.w);${fein?"":" { float l=dot(outgoingLight,vec3(.3,.55,.15)); outgoingLight=max(vec3(0.),mix(vec3(l),outgoingLight,1.28))*.88; }"} }
#include <opaque_fragment>`); };
    m.customProgramCacheKey=()=>"boden"+art; return m; }
  wasser(terr,art,P){ const c=a=>new THREE.Color().setRGB(a[0]/255,a[1]/255,a[2]/255,THREE.SRGBColorSpace), glut=art==="muspel", geo=new THREE.CircleGeometry(1,48).rotateX(-Math.PI/2);
    const mk=(tief)=>new THREE.ShaderMaterial({ transparent:false, blending:THREE.CustomBlending, blendSrc:THREE.SrcAlphaFactor, blendDst:THREE.OneMinusSrcAlphaFactor, depthWrite:false, uniforms:{ zeit:this.u.zeit, A:{value:c(tief?P.pit:P.low)}, B:{value:c(tief?P.pg:P.foam)}, art:{value:tief?1:glut?2:0}, glut:{value:glut?1:0} }, vertexShader:"varying vec2 vP; varying vec3 vW; void main(){ vP=position.xz; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
      fragmentShader:`varying vec2 vP; varying vec3 vW; uniform vec3 A,B; uniform float zeit,glut; uniform int art;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){ float r=length(vP); if(r>1.) discard; vec2 p=vW.xz*.03; float a=n(p*1.5+vec2(zeit*.25,zeit*.12)), b=n(p*3.1-vec2(zeit*.3,-zeit*.2)), k=a*.6+b*.4; vec3 col; float al;
  if(art==0){ float gl=smoothstep(.66,.72,k)*.55, sch=smoothstep(.80,.9,r+(k-.5)*.14)*(1.-smoothstep(.95,1.,r)); col=A*(.55+.7*k)+vec3(.8,.95,1.)*gl*.55; col=mix(col,B,sch*.7); al=mix(.72,.9,sch)*(1.-smoothstep(.96,1.,r)); }
  else if(art==2){ float g2=smoothstep(.45,.75,k); col=mix(vec3(.5,.05,.01),vec3(2.6,1.0,.18),g2*g2); al=1.-smoothstep(.95,1.,r); }
  else { float g2=smoothstep(.4,.85,k); col=glut>.5? mix(vec3(.7,.08,.01),vec3(3.2,1.3,.2),g2) : mix(A*.35,B*1.3,g2*g2*(.6+.4*sin(zeit+vW.x*.02))); al=1.; }
  gl_FragColor=vec4(col,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
    this.wm=[mk(false),mk(true)]; this.wg=geo; for(const t of terr){ if(t.k==="hill") continue; const p=t.k==="pit", m=new THREE.Mesh(geo,this.wm[p?1:0]); m.position.set(t.x,p?-95:-7,t.y+(p?4:0)); m.scale.set(t.rx*(p?1:1.02),1,t.ry*(p?1:1.02)); m.renderOrder=1; this.grp.add(m); } }
  weg(){ if(!this.grp) return; this.sz.remove(this.grp); this.grp.traverse(o=>{ if(o.geometry&&o.geometry!==this.wg) o.geometry.dispose(); }); this.wg.dispose(); this.mat.dispose(); this.wm.forEach(m=>m.dispose()); this.tex.weg(); this.grp=null; }
}
