/* Oberflächen («Stoffe»): Farbe, Höhe, Normalen, Rauheit und Glut werden beim Start auf der Grafikkarte gerechnet.
   Idee aus Material Maker: kleine Bausteine (Rauschen, Zellen, Ziegel) werden zu Materialien verknüpft; keine Bilddateien nötig. */
import * as THREE from "three";

export const RAUSCH = `
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p,float per){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); vec2 a=mod(i,per), b=mod(i+1.,per);
  return mix(mix(h21(a),h21(vec2(b.x,a.y)),f.x),mix(h21(vec2(a.x,b.y)),h21(b),f.x),f.y); }
float vn2(vec2 p,vec2 per){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 a=mod(i,per), b=mod(i+1.,per); return mix(mix(h21(a),h21(vec2(b.x,a.y)),f.x),mix(h21(vec2(a.x,b.y)),h21(b),f.x),f.y); }
float fbm(vec2 p,float per){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*vn(p+float(i)*17.,per); p*=2.; per*=2.; a*=.5; } return s; }
vec4 zell(vec2 p,float per,float jit){ vec2 i=floor(p), f=fract(p); float d1=9.,d2=9.; vec2 id=vec2(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), c=mod(i+g,per), o=.5+(h22(c)-.5)*jit, r=g+o-f; float d=dot(r,r); if(d<d1){ d2=d1; d1=d; id=c; } else if(d<d2) d2=d; }
  return vec4(sqrt(d1),sqrt(d2),id); }
`;

const KOPF = `precision highp float; varying vec2 vUv; uniform vec3 A,B,C; uniform int art; uniform float px;
${RAUSCH}
// Ergebnis: Farbe, Höhe; R = Rauheit, E = Glut
void stoff(vec2 u, out vec3 col, out float h, out float R, out float E){
  float n=fbm(u*6.,6.), f=fbm(u*24.+3.,24.), g=vn(u*200.,200.); E=0.; R=.92;
  if(art==0){ // Gras: Büschel mit feinen Halmen, vom Wind verwirbelt
    vec2 w=(vec2(vn(u*12.+3.,12.),vn(u*12.+40.,12.))-.5)*.05; vec4 z=zell(u*46.+w*46.,46.,1.); float ri=h21(z.zw+7.), b=1.-smoothstep(.05,.62,z.x); float ha=vn2(vec2((u.x+w.x)*120.,(u.y+w.y)*34.),vec2(120.,34.)); h=b*.4+ha*.25+n*.4; col=mix(A*.62,B*1.08,smoothstep(.2,.9,h+.12*(ri-.5))); col*=.84+.3*f; col=mix(col,C,smoothstep(.6,.8,n)*.3); }
  else if(art==1){ // Pflastersteine
    vec2 q=u*11.; q.x+=.0; vec4 z=zell(q+(f-.5)*.24,11.,.86); float e=z.y-z.x, r=h21(z.zw+4.), weg=smoothstep(.42,.62,fbm(u*4.+7.,4.)+.18*(r-.5)); float s=smoothstep(.02,.13+.1*weg,e)*mix(1.,.55,weg); h=s*(.5+.3*r)+.12*f*s+.03*g; col=mix(A*.68,mix(A,B,.25+.6*r)*(.8+.4*f),s); col=mix(col,mix(A,C,.35)*(.8+.4*n),weg*.55); R=mix(.98,.78-.12*r,s); col=mix(col,C,(1.-s)*.45*smoothstep(.45,.6,n)); }
  else if(art==2){ // geschichteter Fels
    float w=fbm(u*5.+9.,5.), l=abs(fract(u.y*7.+w*2.2)-.5)*2., r=1.-abs(2.*fbm(u*9.,9.)-1.); h=.35*l+.45*r*r+.25*f; vec4 z=zell(u*7.+w*.5,7.,.9); h*=.65+.5*smoothstep(.0,.16,z.y-z.x); col=mix(A*.5,B*1.1,smoothstep(.15,.85,h)); col*=.8+.4*f; R=.88; }
  else if(art==3){ // Schnee
    h=n*.7+f*.2+g*.05; col=mix(A,B,smoothstep(.3,.7,n)); col*=.95+.08*f; R=.72; E=0.; }
  else if(art==4){ // Eisplatten: glatt, mit weissen Rissen
    vec4 z=zell(u*5.+(f-.5)*.25,5.,.9), y=zell(u*13.+n,13.,1.); float e=z.y-z.x, k=1.-smoothstep(.0,.05,e), k2=1.-smoothstep(0.,.03,y.y-y.x); h=.6-.35*k-.08*k2+.08*n; col=mix(A,B,h21(z.zw)*.6+n*.4); col=mix(col,vec3(.93,.98,1.),k*.75+k2*.25); col=mix(col,C,smoothstep(.55,.75,fbm(u*4.+5.,4.))*.6); R=mix(.24,.7,clamp(k+smoothstep(.55,.75,fbm(u*4.+5.,4.)),0.,1.)); }
  else if(art==5){ // Erde mit Kies
    vec4 z=zell(u*26.,26.,.95), y=zell(u*9.+2.,9.,1.); float gr=h21(z.zw+9.), s=1.-smoothstep(.06+.16*gr,.14+.30*gr,z.x), q=step(.74,h21(z.zw)); s*=q; float cr=smoothstep(0.,.07,y.y-y.x); h=.4*n+.3*f+.35*s; h*=.75+.25*cr; col=mix(A*.62,B,n*.6+f*.5); col=mix(col,B*1.18*(.75+.5*h21(z.zw+3.)),s*.8); col*=.72+.28*cr; R=.95; }
  else if(art==6){ // Asche und Basaltkruste mit Glut in den Rissen
    vec4 z=zell(u*8.+(f-.5)*.4,8.,.95); float e=z.y-z.x, m=smoothstep(.5,.66,fbm(u*3.+1.,3.)), k=(1.-smoothstep(.0,.07,e)); h=smoothstep(0.,.18,e)*(.5+.35*h21(z.zw))+.2*f; col=mix(A*.55,B,h)*(.75+.45*f); E=k*m; col=mix(col,C,E); R=.86; }
  else if(art==7){ // Ziegelmauer
    vec2 q=u*vec2(8.,16.); float zl=floor(q.y); q.x+=mod(zl,2.)*.5; vec2 c=vec2(mod(floor(q.x),8.),mod(zl,16.)), p=fract(q); vec2 d=min(p,1.-p)*vec2(2.,1.); float e=min(d.x,d.y)+(f-.5)*.08, s=smoothstep(.03,.12,e), r=h21(c+2.); h=s*(.6+.3*r)+.15*f; col=mix(A*.3,mix(A,B,r)*(.7+.55*f),s); R=.9; }
  else if(art==8){ // grosse Steinplatten
    vec2 q=u*vec2(6.,6.); float zl=floor(q.y); q.x+=mod(zl,2.)*.5; vec2 c=vec2(mod(floor(q.x),6.),mod(zl,6.)), p=fract(q); vec2 d=min(p,1.-p); float r=h21(c+5.); vec4 z=zell(u*9.+(f-.5)*.3,9.,1.); float cr=1.-smoothstep(0.,.03,z.y-z.x)*1.; cr*=step(.6,r); float s=smoothstep(.015,.06,min(d.x,d.y)+(f-.5)*.03); h=s*(.6+.2*r)+.12*f-cr*.25*s; col=mix(A*.35,mix(A,B,r*.8+.1)*(.72+.5*f),s)*(1.-.45*cr*s); col=mix(col,C,smoothstep(.52,.66,n)*.5); R=mix(.95,.72,s); }
  else { // Sternengestein: dunkel, mit leuchtenden Adern
    float r=1.-abs(2.*fbm(u*5.+(f-.5)*.1,5.)-1.); vec4 z=zell(u*7.+n*.6,7.,.95); float e=z.y-z.x, v=smoothstep(.965,.995,r); h=.5*smoothstep(0.,.25,e)+.3*f+.2*n; col=mix(A*.55,B,h)*(.75+.5*f); E=v*.9; col=mix(col,C,E); R=.6; }
  h=clamp(h,0.,1.); col=clamp(col,0.,1.); }
`;
const FARBE = KOPF + `void main(){ vec3 c; float h,R,E; stoff(vUv,c,h,R,E); gl_FragColor=vec4(sqrt(c),h); }`;
const NORM = KOPF + `uniform float hub; void main(){ vec3 c; float h,a,b,R,E,x,y; stoff(vUv,c,h,R,E); stoff(fract(vUv+vec2(px,0.)),c,a,x,y); stoff(fract(vUv+vec2(0.,px)),c,b,x,y); vec2 n=vec2(h-a,h-b)*hub; n/=sqrt(1.+dot(n,n)); gl_FragColor=vec4(n*.5+.5,R,E); }`;

const lin = c => new THREE.Color().setRGB(c[0]/255,c[1]/255,c[2]/255,THREE.SRGBColorSpace);
/* fünf Lagen je Welt: 0 Wiese, 1 Pflaster/Weg, 2 Felswand, 3 Oberseite der Wände, 4 Erde zwischen den Pflasterinseln */
export const LAGEN = {
  mittgard:P=>[[0,[60,92,44],[112,148,66],[120,112,60],3],[1,[118,112,96],[158,152,134],[70,100,46],4],[2,[112,102,90],[158,148,132],P.top2,7],[0,[36,66,36],[74,112,52],[60,80,40],3],[0,[74,104,48],[132,164,78],[150,142,78],2]],
  eis:P=>[[3,[176,200,222],[236,244,250],[255,255,255],2],[4,[104,158,192],[156,204,226],[232,242,250],2],[2,[92,142,178],[186,222,240],[255,255,255],6],[3,[206,224,238],[246,250,254],[255,255,255],2],[3,[186,206,222],[232,242,250],[255,255,255],3]],
  jotun:P=>[[0,[112,100,48],[176,152,80],[150,104,58],3],[0,[136,110,58],[202,166,92],[164,112,62],2],[2,[116,98,80],[172,152,126],P.top2,8],[5,[92,92,66],[142,136,104],[80,90,50],4],[1,[142,122,84],[172,148,104],[132,116,58],2]],
  muspel:P=>[[6,[52,50,58],[88,82,90],[190,70,16],5],[5,[82,76,82],[128,116,114],[60,50,54],4],[2,[54,48,56],[104,90,92],[255,120,30],8],[6,[38,36,44],[72,66,74],[255,110,24],6],[5,[62,58,64],[98,90,92],[60,50,54],4]],
  helheim:P=>[[5,[46,60,62],[80,96,94],[40,84,78],4],[8,[92,100,112],[138,146,156],[52,92,80],3],[7,[78,86,94],[122,132,138],[40,60,60],6],[8,[62,72,78],[100,112,116],[50,96,78],4],[5,[52,64,60],[86,102,92],[40,90,70],4]],
  ragnarok:P=>[[9,[50,48,78],[82,78,116],[186,104,255],4],[1,[104,98,122],[150,142,164],[74,62,108],4],[2,[84,62,94],[134,108,148],[190,90,255],8],[9,[46,34,60],[78,58,96],[196,100,255],5],[5,[64,60,84],[102,96,124],[92,70,140],3]],
};
export function backe(renderer, welt, PAL, N){
  const L=LAGEN[welt](PAL), mach=()=>{ const t=new THREE.WebGLArrayRenderTarget(N,N,L.length,{ depthBuffer:false, generateMipmaps:true, minFilter:THREE.LinearMipmapLinearFilter, magFilter:THREE.LinearFilter, wrapS:THREE.RepeatWrapping, wrapT:THREE.RepeatWrapping }); t.texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); return t; };
  const a=mach(), b=mach(), cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1), sc=new THREE.Scene(), u={ A:{value:0},B:{value:0},C:{value:0},art:{value:0},px:{value:1.5/N},hub:{value:4} };
  const vs="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }", mk=f=>new THREE.ShaderMaterial({ vertexShader:vs, fragmentShader:f, uniforms:u, depthTest:false, depthWrite:false, toneMapped:false });
  const m1=mk(FARBE), m2=mk(NORM), q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m1); q.frustumCulled=false; sc.add(q); const alt=renderer.getRenderTarget();
  L.forEach(([art,A,B,C,hub],i)=>{ u.art.value=art; u.A.value=lin(A); u.B.value=lin(B); u.C.value=lin(C); u.hub.value=hub*N/1024*6; q.material=m1; renderer.setRenderTarget(a,i); renderer.render(sc,cam); q.material=m2; renderer.setRenderTarget(b,i); renderer.render(sc,cam); });
  renderer.setRenderTarget(alt); m1.dispose(); m2.dispose(); q.geometry.dispose(); return { farbe:a, norm:b, weg(){ a.dispose(); b.dispose(); } };
}
