/* Goetterwacht 3D. Enthaelt three.js (MIT-Lizenz, Copyright 2010-2026 three.js authors, https://threejs.org/license). Quelle: quelle-3d/ */
(()=>{var Yd=Object.defineProperty;var xu=(s,t)=>{for(var e in t)Yd(s,e,{get:t[e],enumerable:!0})};var Qu=0,nh=1,ju=2;var Ds=1,tf=2,Mr=3,xi=0,rn=1,Pn=2,Ns=0,br=1,_a=2,ih=3,sh=4,Sr=5;var Us=100,ef=101,nf=102,sf=103,rf=104,af=200,rl=201,of=202,lf=203,va=204,Fs=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,Eo=0,wo=1,To=2,hr=3,Ao=4,Ro=5,Co=6,Io=7,rh=0,_f=1,vf=2,_i=0,ah=1,oh=2,lh=3,ya=4,ch=5,hh=6,uh=7;var fh=300,Ni=301,ns=302,Ma=303,ba=304,Ss=1e3,fi=1001,Po=1002,De=1003,al=1004;var dh=1005;var nn=1006,yf=1007;var Ui=1008;var yn=1009,ph=1010,mh=1011,Er=1012,ol=1013,ni=1014,pn=1015,Mn=1016,ll=1017,cl=1018,Bs=1020,gh=35902,xh=35899,_h=1021,vh=1022,Ln=1023,pi=1026,vi=1027,hl=1028,ul=1029,is=1030,fl=1031;var dl=1033,Sa=33776,Ea=33777,wa=33778,Ta=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,vl=37492,yl=37496,Ml=37488,bl=37489,Aa=37490,Sl=37491,El=37808,wl=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Nl=37818,Ul=37819,Fl=37820,Bl=37821,Ol=36492,zl=36494,kl=36495,Hl=36283,Gl=36284,Ra=36285,Vl=36286;var Jr=2300,Lo=2301,bo=2302,Xc=2303,qc=2400,Yc=2401,Jc=2402;var Mf=3200;var Wl=0,bf=1,Fi="",Je="srgb",Es="srgb-linear",Kr="linear",ge="srgb";var So=7680;var Sf=519,Ef=512,wf=513,Tf=514,yh=515,Af=516,Rf=517,Mh=518,bh=519,Cf=35044,ss=35048;var Sh="300 es",zn=2e3,ur=2001;function Jd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function Zd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function If(){let s=Zr("canvas");return s.style.display="block",s}var _u={},fr=null;function Eh(...s){let t="THREE."+s.shift();fr?fr("log",t,...s):console.log(t,...s)}function Pf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Jt(...s){s=Pf(s);let t="THREE."+s.shift();if(fr)fr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=Pf(s);let t="THREE."+s.shift();if(fr)fr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function di(...s){let t=s.join(" ");t in _u||(_u[t]=!0,Jt(...s))}function Lf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Df={[Eo]:Eo,[To]:Co,[Ao]:Ao,[hr]:Ro,[wo]:wo,[Co]:To,[Io]:Io,[Ro]:hr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,Do=180/Math.PI;function wr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function $d(s,t){return(s%t+t)%t}function vc(s,t,e){return(1-e)*s+e*t}function Xl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function wh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var dt=Ph,Be=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],f=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*v;m<0&&(d=-d,p=-p,f=-f,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var H=Lh,yc=new H,vu=new Be,Dh=class Dh{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],v=i[0],m=i[3],g=i[6],_=i[1],b=i[4],y=i[7],w=i[2],S=i[5],x=i[8];return r[0]=a*v+o*_+l*w,r[3]=a*m+o*b+l*S,r[6]=a*g+o*y+l*x,r[1]=c*v+h*_+u*w,r[4]=c*m+h*b+u*S,r[7]=c*g+h*y+u*x,r[2]=d*v+p*_+f*w,r[5]=d*m+p*b+f*S,r[8]=d*g+p*y+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var Zt=Dh,Mc=new Zt,yu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let s={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?Kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Es]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}var ce=tp();function Ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ks,No=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=Zr("canvas")),Ks.width=t.width,Ks.height=t.height;let i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(bc(i[a].image)):r.push(bc(i[a]))}else r=bc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?No.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var np=0,Sc=new H,xn=class s extends mi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=fi,i=fi,r=nn,a=Ui,o=Ln,l=yn,c=s.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=wr(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=fh;xn.DEFAULT_ANISOTROPY=1;var Nh=class Nh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(p+1)/2,w=(g+1)/2,S=(h+d)/4,x=(u+v)/4,M=(f+m)/4;return b>y&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=M/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nh.prototype.isVector4=!0;var we=Nh,Uo=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$r=class extends sn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new pr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Fo=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,n,i,r,a,o,l,c,h,u,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,v,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),a=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;e[0]=d+v*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Gi.crossVectors(n,wn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Gi.crossVectors(n,wn)),Gi.normalize(),Ya.crossVectors(wn,Gi),i[0]=Gi.x,i[4]=Ya.x,i[8]=wn.x,i[1]=Gi.y,i[5]=Ya.y,i[9]=wn.y,i[2]=Gi.z,i[6]=Ya.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],_=n[3],b=n[7],y=n[11],w=n[15],S=i[0],x=i[4],M=i[8],F=i[12],I=i[1],D=i[5],R=i[9],E=i[13],C=i[2],L=i[6],U=i[10],P=i[14],O=i[3],z=i[7],X=i[11],J=i[15];return r[0]=a*S+o*I+l*C+c*O,r[4]=a*x+o*D+l*L+c*z,r[8]=a*M+o*R+l*U+c*X,r[12]=a*F+o*E+l*P+c*J,r[1]=h*S+u*I+d*C+p*O,r[5]=h*x+u*D+d*L+p*z,r[9]=h*M+u*R+d*U+p*X,r[13]=h*F+u*E+d*P+p*J,r[2]=f*S+v*I+m*C+g*O,r[6]=f*x+v*D+m*L+g*z,r[10]=f*M+v*R+m*U+g*X,r[14]=f*F+v*E+m*P+g*J,r[3]=_*S+b*I+y*C+w*O,r[7]=_*x+b*D+y*L+w*z,r[11]=_*M+b*R+y*U+w*X,r[15]=_*F+b*E+y*P+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],v=t[7],m=t[11],g=t[15],_=l*p-c*d,b=o*p-c*u,y=o*d-l*u,w=a*p-c*h,S=a*d-l*h,x=a*u-o*h;return e*(v*_-m*b+g*y)-n*(f*_-m*w+g*S)+i*(f*b-v*w+g*x)-r*(f*y-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,b=e*l-i*a,y=e*c-r*a,w=n*l-i*o,S=n*c-r*o,x=i*c-r*l,M=h*v-u*f,F=h*m-d*f,I=h*g-p*f,D=u*m-d*v,R=u*g-p*v,E=d*g-p*m,C=_*E-b*R+y*D+w*I-S*F+x*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=(o*E-l*R+c*D)*L,t[1]=(i*R-n*E-r*D)*L,t[2]=(v*x-m*S+g*w)*L,t[3]=(d*S-u*x-p*w)*L,t[4]=(l*I-a*E-c*F)*L,t[5]=(e*E-i*I+r*F)*L,t[6]=(m*y-f*x-g*b)*L,t[7]=(h*x-d*y+p*b)*L,t[8]=(a*R-o*I+c*M)*L,t[9]=(n*I-e*R-r*M)*L,t[10]=(f*S-v*y+g*_)*L,t[11]=(u*y-h*S-p*_)*L,t[12]=(o*F-a*D-l*M)*L,t[13]=(e*D-n*F+i*M)*L,t[14]=(v*b-f*w-m*_)*L,t[15]=(h*w-u*b+d*_)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,v=a*h,m=a*u,g=o*u,_=l*c,b=l*h,y=l*u,w=n.x,S=n.y,x=n.z;return i[0]=(1-(v+g))*w,i[1]=(p+y)*w,i[2]=(f-b)*w,i[3]=0,i[4]=(p-y)*S,i[5]=(1-(d+g))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(f+b)*x,i[9]=(m-_)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zs.set(i[0],i[1],i[2]).length(),o=Zs.set(i[4],i[5],i[6]).length(),l=Zs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i),f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===zn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ur)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i),f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===zn)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===ur)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sl.prototype.isMatrix4=!0;var ue=sl,Zs=new H,Jn=new ue,ip=new H(0,0,0),sp=new H(1,1,1),Gi=new H,Ya=new H,wn=new H,bu=new ue,Su=new Be,kn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,Eu=new H,$s=new Be,Ei=new ue,Ja=new H,zr=new H,ap=new H,op=new Be,wu=new H(1,0,0),Tu=new H(0,1,0),Au=new H(0,0,1),Ru={type:"added"},lp={type:"removed"},Qs={type:"childadded",child:null},Ec={type:"childremoved",child:null},wc=!0,Tc=!0,_n=class s extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new kn,n=new Be,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Zt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(zr,Ja,this.up):Ei.lookAt(Ja,zr,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(Ei),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=t}};_n.DEFAULT_UP=new H(0,1,0);var jn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},cp={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Ac(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=$d(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ce.workingToColorSpace(cn.copy(this),t),Math.round(ne(cn.r*255,0,255))*65536+Math.round(ne(cn.g*255,0,255))*256+Math.round(ne(cn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(cn.copy(this),e);let n=cn.r,i=cn.g,r=cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Je){ce.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,i=cn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(xs),Kn.s===0&&(Kn.h=xs.h),xs.s===0&&(xs.h=Kn.h);let n=vc(Kn.h,xs.h,e),i=vc(Kn.s,xs.s,e),r=vc(Kn.l,xs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new zt;zt.NAMES=Nf;var Hn=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new H,wi=new H,Rc=new H,Ti=new H,js=new H,tr=new H,Cu=new H,Cc=new H,Ic=new H,Pc=new H,Lc=new we,Dc=new we,Nc=new we,jr=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Zn.subVectors(t,e),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Zn.subVectors(i,e),wi.subVectors(n,e),Rc.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(wi),l=Zn.dot(Rc),c=wi.dot(wi),h=wi.dot(Rc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(t,e,n,i){return Zn.subVectors(n,e),wi.subVectors(t,e),Zn.cross(wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;js.subVectors(i,n),tr.subVectors(r,n),Cc.subVectors(t,n);let l=js.dot(Cc),c=tr.dot(Cc);if(l<=0&&c<=0)return e.copy(n);Ic.subVectors(t,i);let h=js.dot(Ic),u=tr.dot(Ic);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(js,a);Pc.subVectors(t,r);let p=js.dot(Pc),f=tr.dot(Pc);if(f>=0&&p<=f)return e.copy(r);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(tr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Cu.subVectors(r,i),o=(u-h)/(u-h+(p-f)),e.copy(i).addScaledVector(Cu,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(js,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),Za.subVectors(this.max,kr),er.subVectors(t.a,kr),nr.subVectors(t.b,kr),ir.subVectors(t.c,kr),!Uc(hp,er,nr,ir,Za)))return!1;Vi.subVectors(nr,er),Wi.subVectors(ir,nr),_s.subVectors(er,ir);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-_s.z,_s.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,_s.z,0,-_s.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-_s.y,_s.x,0];return Uc(e,er,nr,ir,Za)?($a.crossVectors(Vi,Wi),e=[$a.x,$a.y,$a.z],Uc(e,er,nr,ir,Za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new H,new H,new H,new H,new H,new H,new H,new H],$n=new H,Ka=new gi,er=new H,nr=new H,ir=new H,Vi=new H,Wi=new H,_s=new H,kr=new H,Za=new H,$a=new H,vs=new H,hp=[1,0,0,0,1,0,0,0,1];function Uc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){vs.fromArray(s,r);let o=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new H,Qa=new dt,up=0,Ce=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cf,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jd(t,this.array)}};var ws=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},fp=new gi,Hr=new H,Fc=new H,qi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Fc)),this.expandByPoint(Hr.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dp=0,On=new ue,Bc=new _n,sr=new H,Tn=new gi,Gr=new gi,hi=new H,ja=new H,to=new H,ve=class s extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?Ts:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Tn.min),to.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(to)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Tn.min,Gr.min),to.addVectors(Tn.max,Gr.max),Tn.expandByPoint(ja),Tn.expandByPoint(to)):(Tn.expandByPoint(Gr.min),Tn.expandByPoint(Gr.max))}Tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(t,c),hi.add(sr)),i=Math.max(i,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new H,l[F]=new H;let h=new H,u=new H,d=new H,p=new dt,f=new dt,v=new dt,m=new H,g=new H;function _(F,I,D){c[F]=c[I]=c[D]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,I),v.fromBufferAttribute(r,D),u.sub(h),d.sub(h),f.sub(p),v.sub(p);let R=1/(f.x*v.y-v.x*f.y);isFinite(R)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(R),o[F].add(m),o[I].add(m),o[D].add(m),l[F].add(g),l[I].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,I=b.length;F<I;++F){let D=b[F],R=D.start,E=D.count;for(let C=R,L=Math.min(t.count,R+E);C<L;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new H,w=new H,S=new H,x=new H;function M(F){S.fromBufferAttribute(i,F),x.copy(S);let I=o[F];y.copy(I),y.sub(S.multiplyScalar(S.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,I);let R=w.dot(l[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,R)}for(let F=0,I=n.count;F<I;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Ce(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new H,pp=new H,mp=new Zt,Qn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oc.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mp.getNormalMatrix(t),i=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gp=0,Yi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=br,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=Fs,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new H,zc=new H,eo=new H,no=new H,Bo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=no.dot(this.direction),l=-no.dot(eo),c=no.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(zc).addScaledVector(eo,d),p}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,b=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,M,F,I,D,R,E,C,L,U,P,O;if(y>=w&&y>=S?(F=l,R=u,L=f,O=g,l>=0?(x=c,M=h,I=d,D=p,E=v,C=m,U=_,P=b):(x=h,M=c,I=p,D=d,E=m,C=v,U=b,P=_)):w>=S?(F=c,R=d,L=v,O=_,c>=0?(x=h,M=l,I=p,D=u,E=m,C=f,U=b,P=g):(x=l,M=h,I=u,D=p,E=f,C=m,U=g,P=b)):(F=h,R=p,L=m,O=b,h>=0?(x=l,M=c,I=u,D=d,E=f,C=v,U=g,P=_):(x=c,M=l,I=d,D=u,E=v,C=f,U=_,P=g)),F===0)return null;let z=x/F,X=M/F,J=1/F,nt=I-z*R,K=D-X*R,W=E-z*L,tt=C-X*L,ot=U-z*O,B=P-X*O,Z=ot*tt-B*W,rt=nt*B-K*ot,Ct=W*K-tt*nt;if(i){if(Z<0||rt<0||Ct<0)return null}else if((Z<0||rt<0||Ct<0)&&(Z>0||rt>0||Ct>0))return null;let mt=Z+rt+Ct;if(mt===0)return null;let Pt=J*(Z*R+rt*L+Ct*O);return(mt>0?Pt<0:Pt>0)?null:this.at(Pt/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gr=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Iu=new ue,ys=new Bo,io=new qi,Pu=new H,so=new H,ro=new H,ao=new H,Lu=new H,Du=new H,Nu=new H,oo=new dt,lo=new dt,co=new dt,kc=new we,ho=new we,Uu=new H,uo=new H,Te=class extends _n{constructor(t=new ve,e=new gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(kc.fromBufferAttribute(a[c],e),o?ho.addScaledVector(kc,u):ho.addScaledVector(kc.sub(n),u))}n.add(ho)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(io.containsPoint(ys.origin)===!1&&(ys.intersectSphere(io,Pu)===null||ys.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,w=b;y<w;y+=3){let S=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);i=fo(this,g,t,n,c,h,u,S,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);i=fo(this,a,t,n,c,h,u,_,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,w=b;y<w;y+=3){let S=y,x=y+1,M=y+2;i=fo(this,g,t,n,c,h,u,S,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let _=m,b=m+1,y=m+2;i=fo(this,a,t,n,c,h,u,_,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function xp(s,t,e,n,i,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===xi,o),l===null)return null;uo.copy(o),uo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:s}}function fo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,so),s.getVertexAttribute("position",l,ro),s.getVertexAttribute("position",c,ao);let h=xp(s,t,e,n,so,ro,ao,Uu);if(h){let u=new H;jr.getBarycoord(Uu,so,ro,ao,u),i&&(s.getVertexAttribute("uv",o,oo),s.getVertexAttribute("uv",l,lo),s.getVertexAttribute("uv",c,co),h.uv=new dt().addScaledVector(oo,u.x).addScaledVector(lo,u.y).addScaledVector(co,u.z)),r&&(s.getVertexAttribute("uv1",o,oo),s.getVertexAttribute("uv1",l,lo),s.getVertexAttribute("uv1",c,co),h.uv1=new dt().addScaledVector(oo,u.x).addScaledVector(lo,u.y).addScaledVector(co,u.z)),a&&(s.getVertexAttribute("normal",o,Lu),s.getVertexAttribute("normal",l,Du),s.getVertexAttribute("normal",c,Nu),h.normal=new H().addScaledVector(Lu,u.x).addScaledVector(Du,u.y).addScaledVector(Nu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};jr.getNormal(so,ro,ao,d.normal),h.face=d,h.barycoord=u}return h}var As=class extends xn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new ue,Fu=new ue,po=[],Bu=new gi,_p=new ue,Vr=new Te,Wr=new qi,Rs=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Bu.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(Bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Wr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),Fu.multiplyMatrices(n,rr),Vr.matrixWorld=Fu,Vr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(i*this.count),i,this.count,hl,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new qi,vp=new dt(.5,.5),mo=new H,Ji=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],v=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,p-h,g-f,w-_).normalize(),i[1].setComponents(c+a,p+h,g+f,w+_).normalize(),i[2].setComponents(c+o,p+u,g+v,w+b).normalize(),i[3].setComponents(c-o,p-u,g-v,w-b).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,p-d,g-m,w-y).normalize();else if(i[4].setComponents(c-l,p-d,g-m,w-y).normalize(),e===zn)i[5].setComponents(c+l,p+d,g+m,w+y).normalize();else if(e===ur)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=vp.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new ue,Oo=class s{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ji),n[i].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ji),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ta=class extends xn{constructor(t=[],e=Ni,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ii=class extends xn{constructor(t,e,n=ni,i,r,a,o=De,l=De,c,h=pi,u=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends Ii{constructor(t,e=ni,n=Ni,i,r,a=De,o=De,l,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ki=class s extends ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function f(v,m,g,_,b,y,w,S,x,M,F){let I=y/x,D=w/M,R=y/2,E=w/2,C=S/2,L=x+1,U=M+1,P=0,O=0,z=new H;for(let X=0;X<U;X++){let J=X*D-E;for(let nt=0;nt<L;nt++){let K=nt*I-R;z[v]=K*_,z[m]=J*b,z[g]=C,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[g]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(nt/x),u.push(1-X/M),P+=1}}for(let X=0;X<M;X++)for(let J=0;J<x;J++){let nt=d+J+L*X,K=d+J+L*(X+1),W=d+(J+1)+L*(X+1),tt=d+(J+1)+L*X;l.push(nt,K,tt),l.push(K,W,tt),O+=6}o.addGroup(p,O,F),p+=O,d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ia=class s extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vn=class s extends ve{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(p,2));function _(){let y=new H,w=new H,S=0,x=(e-t)/n;for(let M=0;M<=r;M++){let F=[],I=M/r,D=I*(e-t)+t;for(let R=0;R<=i;R++){let E=R/i,C=E*l+o,L=Math.sin(C),U=Math.cos(C);w.x=D*L,w.y=-I*n+m,w.z=D*U,u.push(w.x,w.y,w.z),y.set(L,x,U).normalize(),d.push(y.x,y.y,y.z),p.push(E,1-I),F.push(f++)}v.push(F)}for(let M=0;M<i;M++)for(let F=0;F<r;F++){let I=v[F][M],D=v[F+1][M],R=v[F+1][M+1],E=v[F][M+1];(t>0||F!==0)&&(h.push(I,D,E),S+=3),(e>0||F!==r-1)&&(h.push(D,R,E),S+=3)}c.addGroup(g,S,0),g+=S}function b(y){let w=f,S=new dt,x=new H,M=0,F=y===!0?t:e,I=y===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let D=f;for(let R=0;R<=i;R++){let C=R/i*l+o,L=Math.cos(C),U=Math.sin(C);x.x=F*U,x.y=m*I,x.z=F*L,u.push(x.x,x.y,x.z),d.push(0,I,0),S.x=L*.5+.5,S.y=U*.5*I+.5,p.push(S.x,S.y),f++}for(let R=0;R<i;R++){let E=w+R,C=D+R;y===!0?h.push(C,C+1,E):h.push(C+1,C,E),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cs=class s extends vn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class s extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new H,y=new H,w=new H;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],y),p(e[S+2],w),l(b,y,w,_)}function l(_,b,y,w){let S=w+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let F=_.clone().lerp(y,M/S),I=b.clone().lerp(y,M/S),D=S-M;for(let R=0;R<=D;R++)R===0&&M===S?x[M][R]=F:x[M][R]=F.clone().lerp(I,R/D)}for(let M=0;M<S;M++)for(let F=0;F<2*(S-M)-1;F++){let I=Math.floor(F/2);F%2===0?(d(x[M][I+1]),d(x[M+1][I]),d(x[M][I])):(d(x[M][I+1]),d(x[M+1][I+1]),d(x[M+1][I]))}}function c(_){let b=new H;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new H;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(y,1-w)}f(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],w=a[_+4],S=Math.max(b,y,w),x=Math.min(b,y,w);S>.9&&x<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function f(){let _=new H,b=new H,y=new H,w=new H,S=new dt,x=new dt,M=new dt;for(let F=0,I=0;F<r.length;F+=9,I+=6){_.set(r[F+0],r[F+1],r[F+2]),b.set(r[F+3],r[F+4],r[F+5]),y.set(r[F+6],r[F+7],r[F+8]),S.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),M.set(a[I+4],a[I+5]),w.copy(_).add(b).add(y).divideScalar(3);let D=m(w);v(S,I+0,_,D),v(x,I+2,b,D),v(M,I+4,y,D)}}function v(_,b,y,w){w<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(a-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new dt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,i=[],r=[],a=[],o=new H,l=new ue;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ne(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zo=class extends xr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var zu=new H,ku=new H,Hc=new Th,Gc=new Th,Vc=new Th,_r=class extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new H){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ku.subVectors(i[0],i[1]).add(i[0]),c=ku);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(zu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=zu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Hc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,v,m),Gc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,v,m),Vc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,v,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Vc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Hc.calc(l),Gc.calc(l),Vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new H().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hu(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function yp(s,t){let e=1-s;return e*e*t}function Mp(s,t){return 2*(1-s)*s*t}function bp(s,t){return s*s*t}function qr(s,t,e,n){return yp(s,t)+Mp(s,e)+bp(s,n)}function Sp(s,t){let e=1-s;return e*e*e*t}function Ep(s,t){let e=1-s;return 3*e*e*s*t}function wp(s,t){return 3*(1-s)*s*s*t}function Tp(s,t){return s*s*s*t}function Yr(s,t,e,n,i){return Sp(s,t)+Ep(s,e)+wp(s,n)+Tp(s,i)}var ra=class extends Rn{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,i.x,r.x,a.x,o.x),Yr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends Rn{constructor(t=new H,e=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,i.x,r.x,a.x,o.x),Yr(t,i.y,r.y,a.y,o.y),Yr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Rn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Rn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Rn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,i.x,r.x,a.x),qr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Rn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,i.x,r.x,a.x),qr(t,i.y,r.y,a.y),qr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Hu(o,l.x,c.x,h.x,u.x),Hu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new dt().fromArray(i))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:_r,CubicBezierCurve:ra,CubicBezierCurve3:ko,EllipseCurve:xr,LineCurve:aa,LineCurve3:Ho,QuadraticBezierCurve:oa,QuadraticBezierCurve3:Go,SplineCurve:la}),Vo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Kc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ca=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new aa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new oa(this.currentPoint.clone(),new dt(t,e),new dt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ra(this.currentPoint.clone(),new dt(t,e),new dt(n,i),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new la(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new xr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pi=class extends ca{constructor(t){super(t),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ca().fromJSON(i))}return this}};function Ap(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Uf(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Lp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let p=s[d],f=s[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ha(r,a,e,o,l,c,0),a}function Uf(s,t,e,n,i){let r;if(i===Vp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Gu(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Gu(a/n|0,s[a],s[a+1],r);return r&&vr(r,r.next)&&(fa(r),r=r.next),r}function Is(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||Le(e.prev,e,e.next)===0)){if(fa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ha(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Bp(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Cp(s,n,i,r):Rp(s)){t.push(l.i,s.i,c.i),fa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Ip(Is(s),t),ha(s,t,e,n,i,r,2)):a===2&&Pp(s,t,e,n,i,r):ha(Is(s),t,e,n,i,r,1);break}}}function Rp(s){let t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),p=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Xr(i,o,r,l,a,c,f.x,f.y)&&Le(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Cp(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Le(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,p=Math.min(o,l,c),f=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=Zc(p,f,t,e,n),_=Zc(v,m,t,e,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=p&&b.x<=v&&b.y>=f&&b.y<=m&&b!==i&&b!==a&&Xr(o,h,l,u,c,d,b.x,b.y)&&Le(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Xr(o,h,l,u,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=p&&b.x<=v&&b.y>=f&&b.y<=m&&b!==i&&b!==a&&Xr(o,h,l,u,c,d,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Xr(o,h,l,u,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ip(s,t){let e=s;do{let n=e.prev,i=e.next.next;!vr(n,i)&&Bf(n,e,e.next,i)&&ua(n,i)&&ua(i,n)&&(t.push(n.i,e.i,i.i),fa(e),fa(e.next),e=s=i),e=e.next}while(e!==s);return Is(e)}function Pp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kp(a,o)){let l=Of(a,o);a=Is(a,a.next),l=Is(l,l.next),ha(a,t,e,n,i,r,0),ha(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Lp(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Uf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(zp(c))}i.sort(Dp);for(let r=0;r<i.length;r++)e=Np(i[r],e);return e}function Dp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Np(s,t){let e=Up(s,t);if(!e)return t;let n=Of(e,s);return Is(n,n.next),Is(e,e.next)}function Up(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(vr(s,e))return e;do{if(vr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ff(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ua(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Fp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Fp(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function Bp(s,t,e,n){let i=s;do i.z===0&&(i.z=Zc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Op(i)}function Op(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Zc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function zp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ff(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Xr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Ff(s,t,e,n,i,r,a,o)}function kp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Hp(s,t)&&(ua(s,t)&&ua(t,s)&&Gp(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||vr(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function vr(s,t){return s.x===t.x&&s.y===t.y}function Bf(s,t,e,n){let i=xo(Le(s,t,e)),r=xo(Le(s,t,n)),a=xo(Le(e,n,s)),o=xo(Le(e,n,t));return!!(i!==r&&a!==o||i===0&&go(s,e,t)||r===0&&go(s,n,t)||a===0&&go(e,s,n)||o===0&&go(e,t,n))}function go(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function xo(s){return s>0?1:s<0?-1:0}function Hp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ua(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function Gp(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Of(s,t){let e=$c(s.i,s.x,s.y),n=$c(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gu(s,t,e,n){let i=$c(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $c(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Qc=class{static triangulate(t,e,n=2){return Ap(t,e,n)}},bs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Vu(t),Wu(n,t);let a=t.length;e.forEach(Vu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Wu(n,e[l]);let o=Qc.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Wu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Zi=class s extends ve{constructor(t=new Pi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Wp,b,y=!1,w,S,x,M;if(g){b=g.getSpacedPoints(h),y=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Q),S=new H,x=new H,M=new H}d||(m=0,p=0,f=0,v=0);let F=o.extractPoints(c),I=F.shape,D=F.holes;!bs.isClockWise(I)&&(I=I.reverse());for(let Q=0,lt=D.length;Q<lt;Q++){let ft=D[Q];bs.isClockWise(ft)&&(D[Q]=ft.reverse())}function E(Q){let ft=10000000000000001e-36,At=Q[0];for(let gt=1;gt<=Q.length;gt++){let Vt=gt%Q.length,Bt=Q[Vt],ie=Bt.x-At.x,oe=Bt.y-At.y,de=ie*ie+oe*oe,V=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(At.x),Math.abs(At.y)),ze=ft*V*V;if(de<=ze){Q.splice(Vt,1),gt--;continue}At=Bt}}E(I),D.forEach(E);let C=D.length,L=I;for(let Q=0;Q<C;Q++){let lt=D[Q];I=I.concat(lt)}function U(Q,lt,ft){return lt||Xt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(lt,ft)}let P=I.length;function O(Q,lt,ft){let At,gt,Vt,Bt=Q.x-lt.x,ie=Q.y-lt.y,oe=ft.x-Q.x,de=ft.y-Q.y,V=Bt*Bt+ie*ie,ze=Bt*de-ie*oe;if(Math.abs(ze)>Number.EPSILON){let se=Math.sqrt(V),Me=Math.sqrt(oe*oe+de*de),xt=lt.x-ie/se,Ne=lt.y+Bt/se,Wt=ft.x-de/Me,$t=ft.y+oe/Me,N=((Wt-xt)*de-($t-Ne)*oe)/(Bt*de-ie*oe);At=xt+Bt*N-Q.x,gt=Ne+ie*N-Q.y;let T=At*At+gt*gt;if(T<=2)return new dt(At,gt);Vt=Math.sqrt(T/2)}else{let se=!1;Bt>Number.EPSILON?oe>Number.EPSILON&&(se=!0):Bt<-Number.EPSILON?oe<-Number.EPSILON&&(se=!0):Math.sign(ie)===Math.sign(de)&&(se=!0),se?(At=-ie,gt=Bt,Vt=Math.sqrt(V)):(At=Bt,gt=ie,Vt=Math.sqrt(V/2))}return new dt(At/Vt,gt/Vt)}let z=[];for(let Q=0,lt=L.length,ft=lt-1,At=Q+1;Q<lt;Q++,ft++,At++)ft===lt&&(ft=0),At===lt&&(At=0),z[Q]=O(L[Q],L[ft],L[At]);let X=[],J,nt=z.concat();for(let Q=0,lt=C;Q<lt;Q++){let ft=D[Q];J=[];for(let At=0,gt=ft.length,Vt=gt-1,Bt=At+1;At<gt;At++,Vt++,Bt++)Vt===gt&&(Vt=0),Bt===gt&&(Bt=0),J[At]=O(ft[At],ft[Vt],ft[Bt]);X.push(J),nt=nt.concat(J)}let K;if(m===0)K=bs.triangulateShape(L,D);else{let Q=[],lt=[];for(let ft=0;ft<m;ft++){let At=ft/m,gt=p*Math.cos(At*Math.PI/2),Vt=f*Math.sin(At*Math.PI/2)+v;for(let Bt=0,ie=L.length;Bt<ie;Bt++){let oe=U(L[Bt],z[Bt],Vt);rt(oe.x,oe.y,-gt),At===0&&Q.push(oe)}for(let Bt=0,ie=C;Bt<ie;Bt++){let oe=D[Bt];J=X[Bt];let de=[];for(let V=0,ze=oe.length;V<ze;V++){let se=U(oe[V],J[V],Vt);rt(se.x,se.y,-gt),At===0&&de.push(se)}At===0&&lt.push(de)}}K=bs.triangulateShape(Q,lt)}let W=K.length,tt=f+v;for(let Q=0;Q<P;Q++){let lt=d?U(I[Q],nt[Q],tt):I[Q];y?(x.copy(w.normals[0]).multiplyScalar(lt.x),S.copy(w.binormals[0]).multiplyScalar(lt.y),M.copy(b[0]).add(x).add(S),rt(M.x,M.y,M.z)):rt(lt.x,lt.y,0)}for(let Q=1;Q<=h;Q++)for(let lt=0;lt<P;lt++){let ft=d?U(I[lt],nt[lt],tt):I[lt];y?(x.copy(w.normals[Q]).multiplyScalar(ft.x),S.copy(w.binormals[Q]).multiplyScalar(ft.y),M.copy(b[Q]).add(x).add(S),rt(M.x,M.y,M.z)):rt(ft.x,ft.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let lt=Q/m,ft=p*Math.cos(lt*Math.PI/2),At=f*Math.sin(lt*Math.PI/2)+v;for(let gt=0,Vt=L.length;gt<Vt;gt++){let Bt=U(L[gt],z[gt],At);rt(Bt.x,Bt.y,u+ft)}for(let gt=0,Vt=D.length;gt<Vt;gt++){let Bt=D[gt];J=X[gt];for(let ie=0,oe=Bt.length;ie<oe;ie++){let de=U(Bt[ie],J[ie],At);y?rt(de.x,de.y+b[h-1].y,b[h-1].x+ft):rt(de.x,de.y,u+ft)}}}ot(),B();function ot(){let Q=i.length/3;if(d){let lt=0,ft=P*lt;for(let At=0;At<W;At++){let gt=K[At];Ct(gt[2]+ft,gt[1]+ft,gt[0]+ft)}lt=h+m*2,ft=P*lt;for(let At=0;At<W;At++){let gt=K[At];Ct(gt[0]+ft,gt[1]+ft,gt[2]+ft)}}else{for(let lt=0;lt<W;lt++){let ft=K[lt];Ct(ft[2],ft[1],ft[0])}for(let lt=0;lt<W;lt++){let ft=K[lt];Ct(ft[0]+P*h,ft[1]+P*h,ft[2]+P*h)}}n.addGroup(Q,i.length/3-Q,0)}function B(){let Q=i.length/3,lt=0;Z(L,lt),lt+=L.length;for(let ft=0,At=D.length;ft<At;ft++){let gt=D[ft];Z(gt,lt),lt+=gt.length}n.addGroup(Q,i.length/3-Q,1)}function Z(Q,lt){let ft=Q.length;for(;--ft>=0;){let At=ft,gt=ft-1;gt<0&&(gt=Q.length-1);for(let Vt=0,Bt=h+m*2;Vt<Bt;Vt++){let ie=P*Vt,oe=P*(Vt+1),de=lt+At+ie,V=lt+gt+ie,ze=lt+gt+oe,se=lt+At+oe;mt(de,V,ze,se)}}}function rt(Q,lt,ft){l.push(Q),l.push(lt),l.push(ft)}function Ct(Q,lt,ft){Pt(Q),Pt(lt),Pt(ft);let At=i.length/3,gt=_.generateTopUV(n,i,At-3,At-2,At-1);It(gt[0]),It(gt[1]),It(gt[2])}function mt(Q,lt,ft,At){Pt(Q),Pt(lt),Pt(At),Pt(lt),Pt(ft),Pt(At);let gt=i.length/3,Vt=_.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);It(Vt[0]),It(Vt[1]),It(Vt[3]),It(Vt[1]),It(Vt[2]),It(Vt[3])}function Pt(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function It(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Kc[i.type]().fromJSON(i)),new s(n,t.options)}},Wp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],f=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-u),new dt(d,1-f),new dt(v,1-g)]:[new dt(o,1-l),new dt(h,1-u),new dt(p,1-f),new dt(m,1-g)]}};function Xp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Li=class s extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},da=class s extends ve{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new H,d=new dt,p=new H,f=new H,v=new H,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let _=0;_<=e;_++){let b=n+_*h*i,y=Math.sin(b),w=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),o.push(d.x,d.y);let x=l[3*S+0]*y,M=l[3*S+1],F=l[3*S+0]*w;c.push(x,M,F)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,w=y,S=y+t.length,x=y+t.length+1,M=y+1;r.push(w,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Gn=class s extends sa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ti=class s extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let b=0;b<c;b++){let y=b*u-r;f.push(y,-_,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),S=_+1+c*g;p.push(b,y,S),p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cn=class s extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,d=new H,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,y=a+b*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let F=M/e,I=i+F*r;u.x=-S*Math.cos(I),u.y=w,u.z=S*Math.sin(I),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(F+x,1-b),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let b=h[g][_+1],y=h[g][_],w=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&p.push(b,y,S),(g!==n-1||l<Math.PI)&&p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pa=class s extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new H,p=new H,f=new H;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=i;g++){let _=g/i*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,_=(i+1)*(v-1)+m-1,b=(i+1)*(v-1)+m,y=(i+1)*v+m;l.push(g,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Xu(i))i.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Xu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function hn(s){let t={};for(let e=0;e<s.length;e++){let n=Os(s[e]);for(let i in n)t[i]=n[i]}return t}function Xu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function qp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ah(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var zf={clone:Os,merge:hn},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Di=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $i=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _o(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,o=2*e-n;break;case Jc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=t,l=2*n-e;break;case Jc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,b=(-1-p)*m+(1.5+p)*v+.5*f,y=p*m-p*v;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+_*a[c+w]+b*a[l+w]+y*a[u+w];return r}},Yo=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Jo=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends Qi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-e)/(i-e),v=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let v=a[c+f],m=a[l+f],g=p*d+f*2,_=u[g],b=u[g+1],y=t*d+f*2,w=h[y],S=h[y+1],x=Zp(n,e,_,w,i);r[f]=kf(x,v,b,S,m)}return r}};function kf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Kp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Zp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=kf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Kp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),_o(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;_o(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;_o(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Zd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let v=e[u+f];if(v!==e[d+f]||v!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,_o(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function qu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Yu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Lo;var ji=class extends In{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Jr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends In{constructor(t,e,n,i){super(t,e,n,i)}};Zo.prototype.ValueTypeName="color";var $o=class extends In{constructor(t,e,n,i){super(t,e,n,i)}};$o.prototype.ValueTypeName="number";var Qo=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Be.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends In{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends In{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Jr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends In{constructor(t,e,n,i){super(t,e,n,i)}};jo.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ps=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wc=new ue,Ju=new H,Ku=new H,nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),Ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new H,yo=new Be,ui=new H,xa=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,yo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vo,yo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Xi=new H,Zu=new dt,$u=new dt,dn=class extends xa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,$u),e.subVectors($u,Zu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_c*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ei=class extends xa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends nl{constructor(){super(new ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ls=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var or=-90,lr=1,yr=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(or,lr,t,e);i.layers=this.layers,this.add(i);let r=new dn(or,lr,t,e);r.layers=this.layers,this.add(r);let a=new dn(or,lr,t,e);a.layers=this.layers,this.add(a);let o=new dn(or,lr,t,e);o.layers=this.layers,this.add(o);let l=new dn(or,lr,t,e);l.layers=this.layers,this.add(l);let c=new dn(or,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},il=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",$p=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",Qp="[^"+Rh.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",Ch),tm=/(WCOD+)?/.source.replace("WCOD",Qp),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),im=new RegExp("^"+jp+tm+em+nm+"$"),sm=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],th=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(i)||Mo.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=th;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var Uh=class Uh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Uh.prototype.isMatrix2=!0;var eh=Uh;function Ih(s,t,e,n){let i=rm(n);switch(e){case _h:return s*t;case hl:return s*t/i.components*i.byteLength;case ul:return s*t/i.components*i.byteLength;case is:return s*t*2/i.components*i.byteLength;case fl:return s*t*2/i.components*i.byteLength;case vh:return s*t*3/i.components*i.byteLength;case Ln:return s*t*4/i.components*i.byteLength;case dl:return s*t*4/i.components*i.byteLength;case Sa:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(s,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(s,8)*Math.max(t,8)/2;case _l:case vl:case Ml:case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yl:case Aa:case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ol:case zl:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hl:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ra:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(s){switch(s){case yn:case ph:return{byteLength:1,components:1};case Er:case mh:case Mn:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case ni:case ol:case pn:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function om(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let p=0;for(let f=1;f<d.length;f++){let v=d[p],m=d[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,v=d.length;f<v;f++){let m=d[f];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,r0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,a0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,x0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ng=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Tg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ng=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Im,common:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Nm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Bm,colorspace_pars_fragment:Om,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:jm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Km,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:Qm,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:l0,lightprobes_pars_fragment:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:y0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:E0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:N0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:B0,project_vertex:O0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:Z0,specularmap_fragment:$0,specularmap_pars_fragment:Q0,tonemapping_fragment:j0,tonemapping_pars_fragment:tg,transmission_fragment:eg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:sg,uv_vertex:rg,worldpos_vertex:ag,background_vert:og,background_frag:lg,backgroundCube_vert:cg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distance_vert:mg,distance_frag:gg,equirect_vert:xg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:yg,meshbasic_vert:Mg,meshbasic_frag:bg,meshlambert_vert:Sg,meshlambert_frag:Eg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Rg,meshphong_vert:Cg,meshphong_frag:Ig,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Dg,meshtoon_frag:Ng,points_vert:Ug,points_frag:Fg,shadow_vert:Bg,shadow_frag:Og,sprite_vert:zg,sprite_frag:kg},Pa=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ta(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ki(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ns});r.uniforms.tEquirect.value=e;let a=new Te(i,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=nn),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Te(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ni||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(s,t,e){return new Pa(s,{minFilter:Ui,generateMipmaps:t,type:Mn,colorSpace:Es,depthBuffer:e})}function Rr(s,t,e){return new Ge({name:s,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:rn,blending:Ns,depthTest:!1,depthWrite:!1})}function Gf(s){return Rr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vf(s){return Rr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hg=256,Wf=256,Gg=512,Oh=class{constructor(t){this._cubeMapGenerator=new Jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Xl(6/r),16),Hg),o=Math.min(2*a,Wf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Kl(a,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ni||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xl(i),Wf),Gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vg(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Mi={basic:{uniforms:hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:hn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:hn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:hn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:hn([Tt.points,Tt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:hn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:hn([Tt.common,Tt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:hn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:hn([Tt.sprite,Tt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:hn([Tt.common,Tt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:hn([Tt.lights,Tt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Mi.physical={uniforms:hn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var ql={r:0,b:0,g:0},Wg=new ue,hd=new Zt;hd.set(-1,0,0,0,1,0,0,0,1);function Xg(s,t,e,n,i,r){let a=new zt(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ni||x===ns||x===Ma||x===ba)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let F=S.image;if(!(F&&(S.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;f===null&&(f=new Oh(s)),x.renderTarget=f.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(w){let S=!1,x=v(w);x===null?b(a,o):x&&x.isColor&&(b(x,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Te(new Ki(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Os(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==ge,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Te(new ti(2,2),new Ge({name:"BackgroundMaterial",uniforms:Os(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,S){w.getRGB(ql,Ah(s)),e.buffers.color.setClear(ql.r,ql.g,ql.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:g,addToRenderList:_,dispose:y}}function qg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(D,R,E,C,L){let U=!1,P=u(D,C,E,R);r!==P&&(r=P,c(r.object)),U=p(D,C,E,L),U&&f(D,C,E,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(D,R,E,C),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,R,E,C){let L=C.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let P=D.isInstancedMesh===!0?D.id:0,O=U[P];O===void 0&&(O={},U[P]=O);let z=O[E.id];z===void 0&&(z={},O[E.id]=z);let X=z[L];return X===void 0&&(X=d(l()),z[L]=X),X}function d(D){let R=[],E=[],C=[];for(let L=0;L<e;L++)R[L]=0,E[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:C,object:D,attributes:{},index:null}}function p(D,R,E,C){let L=r.attributes,U=R.attributes,P=0,O=E.getAttributes();for(let z in O)if(O[z].location>=0){let J=L[z],nt=U[z];if(nt===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),J===void 0||J.attribute!==nt||nt&&J.data!==nt.data)return!0;P++}return r.attributesNum!==P||r.index!==C}function f(D,R,E,C){let L={},U=R.attributes,P=0,O=E.getAttributes();for(let z in O)if(O[z].location>=0){let J=U[z];J===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let nt={};nt.attribute=J,J&&J.data&&(nt.data=J.data),L[z]=nt,P++}r.attributes=L,r.attributesNum=P,r.index=C}function v(){let D=r.newAttributes;for(let R=0,E=D.length;R<E;R++)D[R]=0}function m(D){g(D,0)}function g(D,R){let E=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;E[D]=1,C[D]===0&&(s.enableVertexAttribArray(D),C[D]=1),L[D]!==R&&(s.vertexAttribDivisor(D,R),L[D]=R)}function _(){let D=r.newAttributes,R=r.enabledAttributes;for(let E=0,C=R.length;E<C;E++)R[E]!==D[E]&&(s.disableVertexAttribArray(E),R[E]=0)}function b(D,R,E,C,L,U,P){P===!0?s.vertexAttribIPointer(D,R,E,L,U):s.vertexAttribPointer(D,R,E,C,L,U)}function y(D,R,E,C){v();let L=C.attributes,U=E.getAttributes(),P=R.defaultAttributeValues;for(let O in U){let z=U[O];if(z.location>=0){let X=L[O];if(X===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let J=X.normalized,nt=X.itemSize,K=t.get(X);if(K===void 0)continue;let W=K.buffer,tt=K.type,ot=K.bytesPerElement,B=tt===s.INT||tt===s.UNSIGNED_INT||X.gpuType===ol;if(X.isInterleavedBufferAttribute){let Z=X.data,rt=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Ct=X.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let mt=0;mt<z.locationSize;mt++)g(z.location+mt,Z.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<z.locationSize;mt++)m(z.location+mt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let mt=0;mt<z.locationSize;mt++)b(z.location+mt,nt/z.locationSize,tt,J,rt*ot,(Ct+nt/z.locationSize*mt)*ot,B)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)g(z.location+Z,X.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<z.locationSize;Z++)m(z.location+Z);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Z=0;Z<z.locationSize;Z++)b(z.location+Z,nt/z.locationSize,tt,J,nt*ot,nt/z.locationSize*Z*ot,B)}}else if(P!==void 0){let J=P[O];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(z.location,J);break;case 3:s.vertexAttrib3fv(z.location,J);break;case 4:s.vertexAttrib4fv(z.location,J);break;default:s.vertexAttrib1fv(z.location,J)}}}}_()}function w(){F();for(let D in n){let R=n[D];for(let E in R){let C=R[E];for(let L in C){let U=C[L];for(let P in U)h(U[P].object),delete U[P];delete C[L]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let R=n[D.id];for(let E in R){let C=R[E];for(let L in C){let U=C[L];for(let P in U)h(U[P].object),delete U[P];delete C[L]}}delete n[D.id]}function x(D){for(let R in n){let E=n[R];for(let C in E){let L=E[C];if(L[D.id]===void 0)continue;let U=L[D.id];for(let P in U)h(U[P].object),delete U[P];delete L[D.id]}}}function M(D){for(let R in n){let E=n[R],C=D.isInstancedMesh===!0?D.id:0,L=E[C];if(L!==void 0){for(let U in L){let P=L[U];for(let O in P)h(P[O].object),delete P[O];delete L[U]}delete E[C],Object.keys(E).length===0&&delete n[R]}}}function F(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Yg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Ln&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==pn&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Kg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Qn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,b=_*4,y=g.clippingState||null;l.value=y,y=h(f,d,b,p);for(let w=0;w!==b;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=p+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=p;b!==v;++b,y+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Xf=256,Zg=3,$g=20,ud=256,fd=16,Qg=3,jg=new H,tx=new zt,Ar=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=jg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(tx));let m=new yr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xf,Xl(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===ns?this._setSize(t.image.length===0?Xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kl(t,!1,!1),n=Math.log2(t)-Zg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Qg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ud*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ex(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nx(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ix(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ma||p===ba)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new Pa(f.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Ma||p===ba,v=p===Ni||p===ns;if(f||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ar(s)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ar(s)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Ma?d.mapping=Ni:p===ba&&(d.mapping=ns),d}function l(d){let p=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function rx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&di("WebGLRenderer: "+n+" extension not supported."),i}}}function ax(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id],a.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,b=m.count>=65535?Ts:ws,y=new b(Math.ceil(_/3)*6,1),w=y.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,F=0;M<_;M+=3){let I=x[M+0],D=x[M+1],R=x[M+2];w[F++]=I,w[F++]=D,w[F++]=D,w[F++]=R,w[F++]=R,w[F++]=I}}else{g=m.version;for(let x=0,M=0;x<_;x+=3){let F=x+0,I=x+1,D=x+2;w[M++]=F,w[M++]=I,w[M++]=I,w[M++]=D,w[M++]=D,w[M++]=F}}y.version=g;let S=r.get(f);S&&t.remove(S),r.set(f,y)}function d(f){let v=r.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in i){let v=i[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function ox(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cx(s,t,e){let n=new WeakMap,i=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;p===!0&&(b=1),f===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*u),x=new pr(S,y,w,u);x.type=pn,x.needsUpdate=!0;let M=b*4;for(let I=0;I<u;I++){let D=m[I],R=g[I],E=_[I],C=y*w*4*I;for(let L=0;L<D.count;L++){let U=L*M;p===!0&&(i.fromBufferAttribute(D,L),S[C+U+0]=i.x,S[C+U+1]=i.y,S[C+U+2]=i.z,S[C+U+3]=0),f===!0&&(i.fromBufferAttribute(R,L),S[C+U+4]=i.x,S[C+U+5]=i.y,S[C+U+6]=i.z,S[C+U+7]=0),v===!0&&(i.fromBufferAttribute(E,L),S[C+U+8]=i.x,S[C+U+9]=i.y,S[C+U+10]=i.z,S[C+U+11]=E.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new dt(y,w)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function hx(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ux={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function fx(s,t,e,n,i,r){let a=new sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Te(h,u),p=new ei(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,_=null,b=[],y=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<b.length;M++){let F=b[M];F.setSize&&F.setSize(S,x)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let x=a.width,M=a.height;b.length>0&&o===null&&(o=new sn(x,M,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(x,M,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let F=i===!0&&b.some(I=>I.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Ii(x,M),r===!0&&(c.format=vi,c.type=Bs)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let I=0;I<b.length;I++){let D=b[I];D.setSize&&D.setSize(x,M),F&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===_i&&b.length===0)return!1;if(_=x,x!==null){let M=x.width,F=x.height;(a.width!==M||a.height!==F)&&this.setSize(M,F)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let F=a,I=o;for(let D=0;D<b.length;D++){let R=b[D];R.enabled!==!1&&(R.render(S,I,F,M),R.needsSwap!==!1&&(F=I,I=I===o?l:o))}if(f!==S.outputColorSpace||v!==S.toneMapping){f=S.outputColorSpace,v=S.toneMapping,u.defines={},ce.getTransfer(f)===ge&&(u.defines.SRGB_TRANSFER="");let D=ux[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,S.setRenderTarget(_),S.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dd=new xn,pd=new Ii(1,1),md=new ea(1),gd=new pr,xd=new Fo,_d=new ta,qf=[],Yf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),Zf=new Float32Array(4);function Cr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=qf[i];if(r===void 0&&(r=new Float32Array(i),qf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $l(s,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function xx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Zf.set(n),s.uniformMatrix2fv(this.addr,!1,Zf),Ze(e,n)}}function _x(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Kf.set(n),s.uniformMatrix3fv(this.addr,!1,Kf),Ze(e,n)}}function vx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Jf.set(n),s.uniformMatrix4fv(this.addr,!1,Jf),Ze(e,n)}}function yx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function Sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function Ex(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Ql(s){return s.version===0&&(s.compareFunction=bh,s.needsUpdate=!0),s}function Rx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ql(pd):r=dd,e.setTexture2D(t||r,i)}function Cx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xd,i)}function Ix(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ql(md):r=_d,e.setTextureCube(t||r,i)}function Px(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gd,i)}function Lx(s){switch(s){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return wx;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(s,t){s.uniform1fv(this.addr,t)}function Nx(s,t){let e=Cr(t,this.size,2);s.uniform2fv(this.addr,e)}function Ux(s,t){let e=Cr(t,this.size,3);s.uniform3fv(this.addr,e)}function Fx(s,t){let e=Cr(t,this.size,4);s.uniform4fv(this.addr,e)}function Bx(s,t){let e=Cr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ox(s,t){let e=Cr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zx(s,t){let e=Cr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function kx(s,t){s.uniform1iv(this.addr,t)}function Hx(s,t){s.uniform2iv(this.addr,t)}function Gx(s,t){s.uniform3iv(this.addr,t)}function Vx(s,t){s.uniform4iv(this.addr,t)}function Wx(s,t){s.uniform1uiv(this.addr,t)}function Xx(s,t){s.uniform2uiv(this.addr,t)}function qx(s,t){s.uniform3uiv(this.addr,t)}function Yx(s,t){s.uniform4uiv(this.addr,t)}function Jx(s,t,e){let n=this.cache,i=t.length,r=$l(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ql(pd):a=dd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Kx(s,t,e){let n=this.cache,i=t.length,r=$l(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||xd,r[a])}function Zx(s,t,e){let n=this.cache,i=t.length,r=$l(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ql(md):a=_d;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function $x(s,t,e){let n=this.cache,i=t.length,r=$l(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||gd,r[a])}function Qx(s){switch(s){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Bx;case 35675:return Ox;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return $x}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function $f(s,t){s.seq.push(t),s.map[t.id]=t}function jx(s,t,e){let n=s.name,i=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){$f(e,c===void 0?new zh(o,s,t):new kh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Hh(o),$f(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Qf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var t1=37297,e1=0;function n1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jf=new Zt;function i1(s){ce._getMatrix(jf,ce.workingColorSpace,s);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Kr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function td(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+n1(s.getShaderSource(t),o)}else return r}function s1(s,t){let e=i1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r1={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ya]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function a1(s,t){let e=r1[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new H;function o1(){ce.getLuminanceCoefficients(Yl);let s=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function c1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ia(s){return s!==""}function ed(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(s){return s.replace(u1,f1)}function f1(s,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(s){return s.replace(d1,p1)}function p1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var m1={[Ds]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function g1(s){return m1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[ns]:"ENVMAP_MODE_REFRACTION"};function _1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[rh]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function y1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":v1[s.combine]||"ENVMAP_BLENDING_NONE"}function M1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=g1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_1(e),u=y1(e),d=l1(e),p=c1(r),f=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(v=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ee.tonemapping_pars_fragment:"",e.toneMapping!==_i?a1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Gh(a),a=ed(a,e),a=nd(a,e),o=Gh(o),o=ed(o,e),o=nd(o,e),a=id(a),o=id(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,b=g+m+o,y=Qf(i,i.VERTEX_SHADER,_),w=Qf(i,i.FRAGMENT_SHADER,b);i.attachShader(f,y),i.attachShader(f,w),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function S(I){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(f)||"",R=i.getShaderInfoLog(y)||"",E=i.getShaderInfoLog(w)||"",C=D.trim(),L=R.trim(),U=E.trim(),P=!0,O=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,y,w);else{let z=td(i,y,"vertex"),X=td(i,w,"fragment");Xt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+z+`
`+X)}else C!==""?Jt("WebGLProgram: Program Info Log:",C):(L===""||U==="")&&(O=!1);O&&(I.diagnostics={runnable:P,programLog:C,vertexShader:{log:L,prefix:v},fragmentShader:{log:U,prefix:m}})}i.deleteShader(y),i.deleteShader(w),x=new Tr(i,f),M=h1(i,f)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(f,t1)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=w,this}var b1=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=b1++,this.code=t,this.usedTimes=0}};function S1(s){return s===is||s===Aa||s===Ra}function E1(s,t,e,n,i,r){let a=new Qr,o=new Vh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,M,F,I,D,R){let E=I.fog,C=D.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=t.get(x.envMap||L,U),O=d[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,J=X!==void 0?X.length:0,nt=0;C.morphAttributes.position!==void 0&&(nt=1),C.morphAttributes.normal!==void 0&&(nt=2),C.morphAttributes.color!==void 0&&(nt=3);let K,W,tt,ot;if(O){let wt=Mi[O];K=wt.vertexShader,W=wt.fragmentShader}else{K=x.vertexShader,W=x.fragmentShader;let wt=o.getVertexShaderStage(x),te=o.getFragmentShaderStage(x);o.update(x,wt,te),tt=wt.id,ot=te.id}let B=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),rt=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,mt=!!x.map,Pt=!!x.matcap,It=!!P,Q=It&&P.isPMREMTexture===!0,lt=!!x.aoMap,ft=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Vt=!!x.displacementMap,Bt=!!x.emissiveMap,ie=!!x.metalnessMap,oe=!!x.roughnessMap,de=x.anisotropy>0,V=x.clearcoat>0,ze=x.diffuseRoughness>0,se=x.dispersion>0,Me=x.retroreflectivity>0,xt=x.iridescence>0,Ne=x.sheen>0,Wt=x.transmission>0,$t=de&&!!x.anisotropyMap,N=V&&!!x.clearcoatMap,T=V&&!!x.clearcoatNormalMap,q=V&&!!x.clearcoatRoughnessMap,ct=ze&&!!x.diffuseRoughnessMap,at=xt&&!!x.iridescenceMap,_t=xt&&!!x.iridescenceThicknessMap,yt=Ne&&!!x.sheenColorMap,it=Ne&&!!x.sheenRoughnessMap,st=!!x.specularMap,vt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,k=Wt&&!!x.transmissionMap,et=Wt&&!!x.thicknessMap,ht=!!x.gradientMap,pt=!!x.alphaMap,St=x.alphaTest>0,Et=!!x.alphaHash,Yt=!!x.extensions,ut=_i;x.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ut=s.toneMapping);let jt=Q?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ot={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:W,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:rt,instancingColor:rt&&D.instanceColor!==null,instancingMorph:rt&&D.morphTexture!==null,outputColorSpace:B===null?s.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:mt,matcap:Pt,envMap:It,envMapMode:It&&P.mapping,envMapPMREM:Q,envMapMaxLod:Q?jt.length-1:null,envMapSize:Q?jt[0].width:null,aoMap:lt,lightMap:ft,bumpMap:At,normalMap:gt,displacementMap:Vt,emissiveMap:Bt,normalMapObjectSpace:gt&&x.normalMapType===bf,normalMapTangentSpace:gt&&x.normalMapType===Wl,packedNormalMap:gt&&x.normalMapType===Wl&&S1(x.normalMap.format),metalnessMap:ie,roughnessMap:oe,anisotropy:de,anisotropyMap:$t,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:ze,diffuseRoughnessMap:ct,dispersion:se,retroreflection:Me,iridescence:xt,iridescenceMap:at,iridescenceThicknessMap:_t,sheen:Ne,sheenColorMap:yt,sheenRoughnessMap:it,specularMap:st,specularColorMap:vt,specularIntensityMap:Lt,transmission:Wt,transmissionMap:k,thicknessMap:et,gradientMap:ht,opaque:x.transparent===!1&&x.blending===br&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:St,alphaHash:Et,combine:x.combine,mapUv:mt&&p(x.map.channel),aoMapUv:lt&&p(x.aoMap.channel),lightMapUv:ft&&p(x.lightMap.channel),bumpMapUv:At&&p(x.bumpMap.channel),normalMapUv:gt&&p(x.normalMap.channel),displacementMapUv:Vt&&p(x.displacementMap.channel),emissiveMapUv:Bt&&p(x.emissiveMap.channel),metalnessMapUv:ie&&p(x.metalnessMap.channel),roughnessMapUv:oe&&p(x.roughnessMap.channel),anisotropyMapUv:$t&&p(x.anisotropyMap.channel),clearcoatMapUv:N&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(x.sheenRoughnessMap.channel),specularMapUv:st&&p(x.specularMap.channel),specularColorMapUv:vt&&p(x.specularColorMap.channel),specularIntensityMapUv:Lt&&p(x.specularIntensityMap.channel),transmissionMapUv:k&&p(x.transmissionMap.channel),thicknessMapUv:et&&p(x.thicknessMap.channel),alphaMapUv:pt&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||de),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(mt||pt),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:nt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:mt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pn,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)M.push(F),M.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=d[x.type],F;if(M){let I=Mi[M];F=zf.clone(I.uniforms)}else F=x.uniforms;return F}function b(x,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new M1(s,M,x,i),c.push(F),h.set(M,F)),F}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function w1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function T1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function rd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ad(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,m,g){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=f,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,p,f,v,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(d,p,f,v,m,g);f.transmission>0?n.push(b):f.transparent===!0?i.push(b):e.push(b)}function c(d,p,f,v,m,g){let _=o(d,p,f,v,m,g);f.transmission>0?n.unshift(_):f.transparent===!0?i.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||T1),n.length>1&&n.sort(p||rd),i.length>1&&i.sort(p||rd)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function A1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new ad,s.set(n,[a])):i>=r.length?(a=new ad,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function R1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new zt};break;case"SpotLight":e={position:new H,direction:new H,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function C1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var I1=0;function P1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function L1(s){let t=new R1,e=C1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,r=new ue,a=new ue;function o(c){let h=0,u=0,d=0,p=0,f=0,v=0,m=0,g=0,_=0,b=0,y=0,w=0,S=0,x=0,M=0,F=0;c.sort(P1);for(let D=0,R=c.length;D<R;D++){let E=c[D],C=E.color,L=E.intensity,U=E.distance,P=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===is?P=E.shadow.map.texture:P=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=C.r*L,u+=C.g*L,d+=C.b*L;else if(E.isSunLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,X=e.get(E);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[f]=X,n.sunShadowMap[f]=P;let J=z.getViewportCount();for(let nt=0;nt<J;nt++)n.sunShadowMatrix[v+nt]=z.getMatrix(nt),n.sunShadowCascade[v+nt]=z._cascadeData[nt];v+=J,f++}n.sun[p]=O,p++}else if(E.isDirectionalLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,X=e.get(E);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=E.shadow.matrix,w++}n.directional[m]=O,m++}else if(E.isSpotLight){let O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(C).multiplyScalar(L),O.distance=U,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[_]=O;let z=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,z.updateMatrices(E),E.castShadow&&F++),n.spotLightMatrix[_]=z.matrix,E.castShadow){let X=e.get(E);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=P,x++}_++}else if(E.isRectAreaLight){let O=t.get(E);O.color.copy(C).multiplyScalar(L),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[b]=O,b++}else if(E.isPointLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let z=E.shadow,X=e.get(E);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=E.shadow.matrix,S++}n.point[g]=O,g++}else if(E.isHemisphereLight){let O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(L),O.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[y]=O,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==f||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,I.sunLength=p,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=f,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=M,n.version=I1++)}function l(c,h){let u=0,d=0,p=0,f=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function od(s){let t=new L1(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new od(s),t.set(i,[o])):r>=a.length?(o=new od(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],B1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ld=new ue,Ca=new H,Bh=new H;function O1(s,t,e){let n=new Ji,i=new dt,r=new dt,a=new we,o=new $i,l=new Xo,c={},h=e.maxTextureSize,u={[xi]:rn,[rn]:xi,[Pn]:Pn},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:N1,fragmentShader:U1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ve;f.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let g=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===tf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let F=s.getRenderTarget(),I=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Ns),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=g!==this.type;E&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=S.length;C<L;C++){let U=S[C],P=U.shadow;if(P===void 0){Jt("WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let O=P.getFrameExtents();i.multiply(O),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,P.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(P.camera._reversedDepth=z,P.map===null||E===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Mr){if(U.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new sn(i.x,i.y,{format:is,type:Mn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),P.map.texture.name=U.name+".shadowMap",P.map.depthTexture=new Ii(i.x,i.y,pn),P.map.depthTexture.name=U.name+".shadowMapDepth",P.map.depthTexture.format=pi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De}else U.isPointLight?(P.map=new Pa(i.x),P.map.depthTexture=new ea(i.x,ni)):(P.map=new sn(i.x,i.y),P.map.depthTexture=new Ii(i.x,i.y,ni)),P.map.depthTexture.name=U.name+".shadowMap",P.map.depthTexture.format=pi,this.type===Ds?(P.map.depthTexture.compareFunction=z?Mh:yh,P.map.depthTexture.minFilter=nn,P.map.depthTexture.magFilter=nn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==i.x||P.map.height!==i.y)&&P.map.setSize(i.x,i.y);let X=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();U.isPointLight!==!0&&P.updateMatrices(U,M);let J=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let nt=0;nt<X;nt++){let K=P.getCamera(nt);if(U.isPointLight){let W=P.camera,tt=P.matrix,ot=U.distance||W.far;ot!==W.far&&(W.far=ot,W.updateProjectionMatrix()),Ca.setFromMatrixPosition(U.matrixWorld),W.position.copy(Ca),Bh.copy(W.position),Bh.add(F1[nt]),W.up.copy(B1[nt]),W.lookAt(Bh),W.updateMatrixWorld(),tt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),ld.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),P._frustum.setFromProjectionMatrix(ld,W.coordinateSystem,W.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)s.setRenderTarget(P.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(P.map),s.clear());let W=P.getViewport(nt);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),R.viewport(a)}n=P.getFrustum(nt),y(x,M,K,U,J,this.type)}P.isPointLightShadow!==!0&&this.type===Mr&&_(P,M),P.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(F,I,D)};function _(S,x){let M=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(i.x,i.y,{format:is,type:Mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,M,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,M,p,v,null)}function b(S,x,M,F){let I=null,D=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)I=D;else if(I=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=I.uuid,E=x.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let L=C[E];L===void 0&&(L=I.clone(),C[E]=L,x.addEventListener("dispose",w)),I=L}if(I.visible=x.visible,I.wireframe=x.wireframe,F===Mr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let R=s.properties.get(I);R.light=M}return I}function y(S,x,M,F,I,D){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let C=t.update(S),L=S.material;if(Array.isArray(L)){let U=C.groups;for(let P=0,O=U.length;P<O;P++){let z=U[P],X=L[z.materialIndex];if(X&&X.visible){let J=b(S,X,F,D);S.onBeforeShadow(s,S,x,M,C,J,z),s.renderBufferDirect(M,null,C,J,S,z),S.onAfterShadow(s,S,x,M,C,J,z)}}}else if(L.visible){let U=b(S,L,F,D);S.onBeforeShadow(s,S,x,M,C,U,null),s.renderBufferDirect(M,null,C,U,S,null),S.onAfterShadow(s,S,x,M,C,U,null)}}let E=S.children;for(let C=0,L=E.length;C<L;C++)y(E[C],x,M,F,I,D)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let F=c[M],I=S.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function z1(s,t){function e(){let k=!1,et=new we,ht=null,pt=new we(0,0,0,0);return{setMask:function(St){ht!==St&&!k&&(s.colorMask(St,St,St,St),ht=St)},setLocked:function(St){k=St},setClear:function(St,Et,Yt,ut,jt){jt===!0&&(St*=ut,Et*=ut,Yt*=ut),et.set(St,Et,Yt,ut),pt.equals(et)===!1&&(s.clearColor(St,Et,Yt,ut),pt.copy(et))},reset:function(){k=!1,ht=null,pt.set(-1,0,0,0)}}}function n(){let k=!1,et=!1,ht=null,pt=null,St=null;return{setReversed:function(Et){if(et!==Et){let Yt=t.get("EXT_clip_control");Et?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),et=Et;let ut=St;St=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(Et){Et?Z(s.DEPTH_TEST):rt(s.DEPTH_TEST)},setMask:function(Et){ht!==Et&&!k&&(s.depthMask(Et),ht=Et)},setFunc:function(Et){if(et&&(Et=Df[Et]),pt!==Et){switch(Et){case Eo:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case To:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Ao:s.depthFunc(s.EQUAL);break;case Ro:s.depthFunc(s.GEQUAL);break;case Co:s.depthFunc(s.GREATER);break;case Io:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Et}},setLocked:function(Et){k=Et},setClear:function(Et){St!==Et&&(St=Et,et&&(Et=1-Et),s.clearDepth(Et))},reset:function(){k=!1,ht=null,pt=null,St=null,et=!1}}}function i(){let k=!1,et=null,ht=null,pt=null,St=null,Et=null,Yt=null,ut=null,jt=null;return{setTest:function(Ot){k||(Ot?Z(s.STENCIL_TEST):rt(s.STENCIL_TEST))},setMask:function(Ot){et!==Ot&&!k&&(s.stencilMask(Ot),et=Ot)},setFunc:function(Ot,wt,te){(ht!==Ot||pt!==wt||St!==te)&&(s.stencilFunc(Ot,wt,te),ht=Ot,pt=wt,St=te)},setOp:function(Ot,wt,te){(Et!==Ot||Yt!==wt||ut!==te)&&(s.stencilOp(Ot,wt,te),Et=Ot,Yt=wt,ut=te)},setLocked:function(Ot){k=Ot},setClear:function(Ot){jt!==Ot&&(s.clearStencil(Ot),jt=Ot)},reset:function(){k=!1,et=null,ht=null,pt=null,St=null,Et=null,Yt=null,ut=null,jt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,_=null,b=null,y=null,w=null,S=null,x=null,M=new zt(0,0,0),F=0,I=!1,D=null,R=null,E=null,C=null,L=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=O>=2);let X=null,J={},nt=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),W=new we().fromArray(nt),tt=new we().fromArray(K);function ot(k,et,ht,pt){let St=new Uint8Array(4),Et=s.createTexture();s.bindTexture(k,Et),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<ht;Yt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(et+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return Et}let B={};B[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),B[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),B[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(hr),gt(!1),Vt(nh),Z(s.CULL_FACE),ft(Ns);function Z(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function rt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ct(k,et){return k===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===et&&d[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),d[s.DRAW_FRAMEBUFFER]=et,d[s.READ_FRAMEBUFFER]=et,!0):d[k]===et?!1:(s.bindFramebuffer(k,et),d[k]=et,!0)}function mt(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),d[k]||null}function Pt(k,et){let ht=f,pt=!1;if(k){ht=p.get(et),ht===void 0&&(ht=[],p.set(et,ht));let St=k.textures;if(ht.length!==St.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Yt=St.length;Et<Yt;Et++)ht[Et]=s.COLOR_ATTACHMENT0+Et;ht.length=St.length,pt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,pt=!0);pt&&s.drawBuffers(ht)}function It(k){return v!==k?(s.useProgram(k),v=k,!0):!1}let Q={[Us]:s.FUNC_ADD,[ef]:s.FUNC_SUBTRACT,[nf]:s.FUNC_REVERSE_SUBTRACT};Q[sf]=s.MIN,Q[rf]=s.MAX;let lt={[af]:s.ZERO,[rl]:s.ONE,[of]:s.SRC_COLOR,[va]:s.SRC_ALPHA,[df]:s.SRC_ALPHA_SATURATE,[uf]:s.DST_COLOR,[cf]:s.DST_ALPHA,[lf]:s.ONE_MINUS_SRC_COLOR,[Fs]:s.ONE_MINUS_SRC_ALPHA,[ff]:s.ONE_MINUS_DST_COLOR,[hf]:s.ONE_MINUS_DST_ALPHA,[pf]:s.CONSTANT_COLOR,[mf]:s.ONE_MINUS_CONSTANT_COLOR,[gf]:s.CONSTANT_ALPHA,[xf]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(k,et,ht,pt,St,Et,Yt,ut,jt,Ot){if(k===Ns){m===!0&&(rt(s.BLEND),m=!1);return}if(m===!1&&(Z(s.BLEND),m=!0),k!==Sr){if(k!==g||Ot!==I){if((_!==Us||w!==Us)&&(s.blendEquation(s.FUNC_ADD),_=Us,w=Us),Ot)switch(k){case br:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _a:s.blendFunc(s.ONE,s.ONE);break;case ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",k);break}else switch(k){case br:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _a:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ih:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",k);break}b=null,y=null,S=null,x=null,M.set(0,0,0),F=0,g=k,I=Ot}return}St=St||et,Et=Et||ht,Yt=Yt||pt,(et!==_||St!==w)&&(s.blendEquationSeparate(Q[et],Q[St]),_=et,w=St),(ht!==b||pt!==y||Et!==S||Yt!==x)&&(s.blendFuncSeparate(lt[ht],lt[pt],lt[Et],lt[Yt]),b=ht,y=pt,S=Et,x=Yt),(ut.equals(M)===!1||jt!==F)&&(s.blendColor(ut.r,ut.g,ut.b,jt),M.copy(ut),F=jt),g=k,I=!1}function At(k,et){k.side===Pn?rt(s.CULL_FACE):Z(s.CULL_FACE);let ht=k.side===rn;et&&(ht=!ht),gt(ht),k.blending===br&&k.transparent===!1?ft(Ns):ft(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let pt=k.stencilWrite;o.setTest(pt),pt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ie(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(k){D!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),D=k)}function Vt(k){k!==Qu?(Z(s.CULL_FACE),k!==R&&(k===nh?s.cullFace(s.BACK):k===ju?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):rt(s.CULL_FACE),R=k}function Bt(k){k!==E&&(P&&s.lineWidth(k),E=k)}function ie(k,et,ht){k?(Z(s.POLYGON_OFFSET_FILL),(C!==et||L!==ht)&&(C=et,L=ht,a.getReversed()&&(et=-et,ht=-ht),s.polygonOffset(et,ht))):rt(s.POLYGON_OFFSET_FILL)}function oe(k){k?Z(s.SCISSOR_TEST):rt(s.SCISSOR_TEST)}function de(k){k===void 0&&(k=s.TEXTURE0+U-1),X!==k&&(s.activeTexture(k),X=k)}function V(k,et,ht){ht===void 0&&(X===null?ht=s.TEXTURE0+U-1:ht=X);let pt=J[ht];pt===void 0&&(pt={type:void 0,texture:void 0},J[ht]=pt),(pt.type!==k||pt.texture!==et)&&(X!==ht&&(s.activeTexture(ht),X=ht),s.bindTexture(k,et||B[k]),pt.type=k,pt.texture=et)}function ze(){let k=J[X];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function se(){try{s.compressedTexImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function xt(){try{s.texSubImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function Wt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function $t(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function N(){try{s.texStorage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function T(){try{s.texStorage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function q(){try{s.texImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function ct(){try{s.texImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function at(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function _t(k,et){u[k]!==et&&(s.pixelStorei(k,et),u[k]=et)}function yt(k){W.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function it(k){tt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),tt.copy(k))}function st(k,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let pt=ht.get(k);pt===void 0&&(pt=s.getUniformBlockIndex(et,k.name),s.uniformBlockBinding(et,pt,pt),ht.set(k,pt))}function vt(k,et,ht){let St=c.get(et).get(k);l[St]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,St,ht),l[St]=ht)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,J={},d={},l={},p=new WeakMap,f=[],v=null,m=!1,g=null,_=null,b=null,y=null,w=null,S=null,x=null,M=new zt(0,0,0),F=0,I=!1,D=null,R=null,E=null,C=null,L=null,W.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:rt,bindFramebuffer:Ct,getBoundFramebuffer:mt,drawBuffers:Pt,useProgram:It,setBlending:ft,setMaterial:At,setFlipSided:gt,setCullFace:Vt,setLineWidth:Bt,setPolygonOffset:ie,setScissorTest:oe,activeTexture:de,bindTexture:V,unbindTexture:ze,compressedTexImage2D:se,compressedTexImage3D:Me,texImage2D:q,texImage3D:ct,pixelStorei:_t,getParameter:at,updateUBOMapping:st,uniformBlockBinding:vt,texStorage2D:N,texStorage3D:T,texSubImage2D:xt,texSubImage3D:Ne,compressedTexSubImage2D:Wt,compressedTexSubImage3D:$t,scissor:yt,viewport:it,reset:Lt}}function k1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,v=new FinalizationRegistry(N=>f.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return m?new OffscreenCanvas(N,T):Zr("canvas")}function _(N,T,q){let ct=1,at=$t(N);if((at.width>q||at.height>q)&&(ct=q/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=Math.floor(ct*at.width),yt=Math.floor(ct*at.height);d===void 0&&(d=g(_t,yt));let it=T?g(_t,yt):d;return it.width=_t,it.height=yt,it.getContext("2d").drawImage(N,0,0,_t,yt),Jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+_t+"x"+yt+")."),it}else return"data"in N&&Jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),N;return N}function b(N){return N.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){s.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,T,q,ct,at,_t=!1){if(N!==null){if(s[N]!==void 0)return s[N];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let yt;ct&&(yt=t.get("EXT_texture_norm16"),yt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===s.RED&&(q===s.FLOAT&&(it=s.R32F),q===s.HALF_FLOAT&&(it=s.R16F),q===s.UNSIGNED_BYTE&&(it=s.R8),q===s.UNSIGNED_SHORT&&yt&&(it=yt.R16_EXT),q===s.SHORT&&yt&&(it=yt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.R8UI),q===s.UNSIGNED_SHORT&&(it=s.R16UI),q===s.UNSIGNED_INT&&(it=s.R32UI),q===s.BYTE&&(it=s.R8I),q===s.SHORT&&(it=s.R16I),q===s.INT&&(it=s.R32I)),T===s.RG&&(q===s.FLOAT&&(it=s.RG32F),q===s.HALF_FLOAT&&(it=s.RG16F),q===s.UNSIGNED_BYTE&&(it=s.RG8),q===s.UNSIGNED_SHORT&&yt&&(it=yt.RG16_EXT),q===s.SHORT&&yt&&(it=yt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RG8UI),q===s.UNSIGNED_SHORT&&(it=s.RG16UI),q===s.UNSIGNED_INT&&(it=s.RG32UI),q===s.BYTE&&(it=s.RG8I),q===s.SHORT&&(it=s.RG16I),q===s.INT&&(it=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RGB8UI),q===s.UNSIGNED_SHORT&&(it=s.RGB16UI),q===s.UNSIGNED_INT&&(it=s.RGB32UI),q===s.BYTE&&(it=s.RGB8I),q===s.SHORT&&(it=s.RGB16I),q===s.INT&&(it=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),q===s.UNSIGNED_INT&&(it=s.RGBA32UI),q===s.BYTE&&(it=s.RGBA8I),q===s.SHORT&&(it=s.RGBA16I),q===s.INT&&(it=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&yt&&(it=yt.RGB16_EXT),q===s.SHORT&&yt&&(it=yt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),T===s.RGBA){let st=_t?Kr:ce.getTransfer(at);q===s.FLOAT&&(it=s.RGBA32F),q===s.HALF_FLOAT&&(it=s.RGBA16F),q===s.UNSIGNED_BYTE&&(it=st===ge?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&yt&&(it=yt.RGBA16_EXT),q===s.SHORT&&yt&&(it=yt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(N,T){let q;return N?T===null||T===ni||T===Bs?q=s.DEPTH24_STENCIL8:T===pn?q=s.DEPTH32F_STENCIL8:T===Er&&(q=s.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ni||T===Bs?q=s.DEPTH_COMPONENT24:T===pn?q=s.DEPTH_COMPONENT32F:T===Er&&(q=s.DEPTH_COMPONENT16),q}function M(N,T){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==De&&N.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function F(N){let T=new WeakRef(N);n.get(N).__ref=T,f.add(T),v.register(N,T,T)}function I(N){let T=n.get(N).__ref;T!==void 0&&(f.delete(T),v.unregister(T))}function D(N){E(N.target)}function R(N){C(N.target)}function E(N){N.removeEventListener("dispose",D),I(N),U(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function C(N){N.removeEventListener("dispose",R),I(N),O(N)}function L(){for(let N of f){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):E(T))}f.clear(),u.clear()}function U(N){let T=n.get(N);if(T.__webglInit===void 0)return;let q=N.source,ct=p.get(q);if(ct){let at=ct[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&P(N),Object.keys(ct).length===0&&p.delete(q)}n.remove(N)}function P(N){let T=n.get(N);s.deleteTexture(T.__webglTexture);let q=N.source,ct=p.get(q);delete ct[T.__cacheKey],a.memory.textures--}function O(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&E(q),N.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let _t=0;_t<T.__webglFramebuffer[at].length;_t++)s.deleteFramebuffer(T.__webglFramebuffer[at][_t]);else s.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)s.deleteFramebuffer(T.__webglFramebuffer[at]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=N.textures;for(let at=0,_t=ct.length;at<_t;at++){let yt=n.get(ct[at]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(ct[at])}n.remove(N)}let z=0;function X(){z=0}function J(){return z}function nt(N){z=N}function K(){let N=z;return N>=i.maxTextures&&Jt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,N}function W(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function tt(N,T){let q=n.get(N);if(N.isVideoTexture&&Ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let ct=N.image;if(ct===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,N,T);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function ot(N,T){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){ft(q,N,T);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function B(N,T){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){ft(q,N,T);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function Z(N,T){let q=n.get(N);if(N.version>0&&q.__version!==N.version){At(q,N,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let rt={[Ss]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[Po]:s.MIRRORED_REPEAT},Ct={[De]:s.NEAREST,[al]:s.NEAREST_MIPMAP_NEAREST,[dh]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[yf]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},mt={[Ef]:s.NEVER,[bh]:s.ALWAYS,[wf]:s.LESS,[yh]:s.LEQUAL,[Tf]:s.EQUAL,[Mh]:s.GEQUAL,[Af]:s.GREATER,[Rf]:s.NOTEQUAL};function Pt(N,T){let q=T.magFilter,ct=T.minFilter;if(T.type===pn&&T.format!==pi&&T.format!==vi&&t.has("OES_texture_float_linear")===!1&&((q!==De||ct!==De&&ct!==al)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=De,ct=ct!==De&&ct!==nn&&T.mipmaps.length>0?al:De),s.texParameteri(N,s.TEXTURE_WRAP_S,rt[T.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,rt[T.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,rt[T.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Ct[q]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Ct[ct]),T.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==dh&&T.minFilter!==Ui||T.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function It(N,T){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",D),F(T));let ct=T.source,at=p.get(ct);at===void 0&&(at={},p.set(ct,at));let _t=W(T);if(_t!==N.__cacheKey){at[_t]===void 0&&(at[_t]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[_t].usedTimes++;let yt=at[N.__cacheKey];yt!==void 0&&(at[N.__cacheKey].usedTimes--,yt.usedTimes===0&&P(T)),N.__cacheKey=_t,N.__webglTexture=at[_t].texture}return q}function Q(N,T,q){return Math.floor(Math.floor(N/q)/T)}function lt(N,T,q,ct){let _t=N.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,ct,T.data);else{_t.sort((Lt,k)=>Lt.start-k.start);let yt=0;for(let Lt=1;Lt<_t.length;Lt++){let k=_t[yt],et=_t[Lt],ht=k.start+k.count,pt=Q(et.start,T.width,4),St=Q(k.start,T.width,4);et.start<=ht+1&&pt===St&&Q(et.start+et.count-1,T.width,4)===pt?k.count=Math.max(k.count,et.start+et.count-k.start):(++yt,_t[yt]=et)}_t.length=yt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,k=_t.length;Lt<k;Lt++){let et=_t[Lt],ht=Math.floor(et.start/4),pt=Math.ceil(et.count/4),St=ht%T.width,Et=Math.floor(ht/T.width),Yt=pt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,St),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,St,Et,Yt,ut,q,ct,T.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function ft(N,T,q){let ct=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=s.TEXTURE_3D);let at=It(N,T),_t=T.source;e.bindTexture(ct,N.__webglTexture,s.TEXTURE0+q);let yt=n.get(_t);if(_t.version!==yt.__version||at===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ut=ce.getPrimaries(ce.workingColorSpace),jt=T.colorSpace===Fi?null:ce.getPrimaries(T.colorSpace),Ot=T.colorSpace===Fi||ut===jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let st=_(T.image,!1,i.maxTextureSize);st=Wt(T,st);let vt=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),k=S(T.internalFormat,vt,Lt,T.normalized,T.colorSpace,T.isVideoTexture);Pt(ct,T);let et,ht=T.mipmaps,pt=T.isVideoTexture!==!0,St=yt.__version===void 0||at===!0,Et=_t.dataReady,Yt=M(T,st);if(T.isDepthTexture)k=x(T.format===vi,T.type),St&&(pt?e.texStorage2D(s.TEXTURE_2D,1,k,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,k,st.width,st.height,0,vt,Lt,null));else if(T.isDataTexture)if(ht.length>0){pt&&St&&e.texStorage2D(s.TEXTURE_2D,Yt,k,ht[0].width,ht[0].height);for(let ut=0,jt=ht.length;ut<jt;ut++)et=ht[ut],pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,vt,Lt,et.data):e.texImage2D(s.TEXTURE_2D,ut,k,et.width,et.height,0,vt,Lt,et.data);T.generateMipmaps=!1}else pt?(St&&e.texStorage2D(s.TEXTURE_2D,Yt,k,st.width,st.height),Et&&lt(T,st,vt,Lt)):e.texImage2D(s.TEXTURE_2D,0,k,st.width,st.height,0,vt,Lt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pt&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,k,ht[0].width,ht[0].height,st.depth);for(let ut=0,jt=ht.length;ut<jt;ut++)if(et=ht[ut],T.format!==Ln)if(vt!==null)if(pt){if(Et)if(T.layerUpdates.size>0){let Ot=Ih(et.width,et.height,T.format,T.type);for(let wt of T.layerUpdates){let te=et.data.subarray(wt*Ot/et.data.BYTES_PER_ELEMENT,(wt+1)*Ot/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,wt,et.width,et.height,1,vt,te)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,vt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,k,et.width,et.height,st.depth,0,et.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,vt,Lt,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,k,et.width,et.height,st.depth,0,vt,Lt,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pt&&St&&e.texStorage2D(s.TEXTURE_2D,Yt,k,ht[0].width,ht[0].height);for(let ut=0,jt=ht.length;ut<jt;ut++)et=ht[ut],T.format!==Ln?vt!==null?pt?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,vt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,k,et.width,et.height,0,et.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,vt,Lt,et.data):e.texImage2D(s.TEXTURE_2D,ut,k,et.width,et.height,0,vt,Lt,et.data)}else if(T.isDataArrayTexture)if(pt){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,k,st.width,st.height,st.depth),Et)if(T.layerUpdates.size>0){let ut=Ih(st.width,st.height,T.format,T.type);for(let jt of T.layerUpdates){let Ot=st.data.subarray(jt*ut/st.data.BYTES_PER_ELEMENT,(jt+1)*ut/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,jt,st.width,st.height,1,vt,Lt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Lt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,st.width,st.height,st.depth,0,vt,Lt,st.data);else if(T.isData3DTexture)pt?(St&&e.texStorage3D(s.TEXTURE_3D,Yt,k,st.width,st.height,st.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Lt,st.data)):e.texImage3D(s.TEXTURE_3D,0,k,st.width,st.height,st.depth,0,vt,Lt,st.data);else if(T.isFramebufferTexture){if(St)if(pt)e.texStorage2D(s.TEXTURE_2D,Yt,k,st.width,st.height);else{let ut=st.width,jt=st.height;for(let Ot=0;Ot<Yt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,k,ut,jt,0,vt,Lt,null),ut>>=1,jt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ut){ut.appendChild(st),u.add(T),ut.onpaint=te=>{let ke=te.changedElements;for(let qn of u)ke.includes(qn.image)&&(qn.needsUpdate=!0)},ut.requestPaint();return}let jt;try{jt=ut.getElementImageDefaultSize(st)}catch(te){if(te.name!=="InvalidStateError")throw te;ut.requestPaint();return}let Ot=Math.ceil(jt.width),wt=Math.ceil(jt.height);if(Ot===0||wt===0)return;(St||N.__width!==Ot||N.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ot,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Ot,N.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:Ot,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(pt&&St){let ut=$t(ht[0]);e.texStorage2D(s.TEXTURE_2D,Yt,k,ut.width,ut.height)}for(let ut=0,jt=ht.length;ut<jt;ut++)et=ht[ut],pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,vt,Lt,et):e.texImage2D(s.TEXTURE_2D,ut,k,vt,Lt,et);T.generateMipmaps=!1}else if(pt){if(St){let ut=$t(st);e.texStorage2D(s.TEXTURE_2D,Yt,k,ut.width,ut.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Lt,st)}else e.texImage2D(s.TEXTURE_2D,0,k,vt,Lt,st);b(T)&&T.mipmapsAutoUpdate===!0&&y(ct),yt.__version=_t.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function At(N,T,q){if(T.image.length!==6)return;let ct=It(N,T),at=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+q);let _t=n.get(at);if(at.version!==_t.__version||ct===!0){e.activeTexture(s.TEXTURE0+q);let yt=ce.getPrimaries(ce.workingColorSpace),it=T.colorSpace===Fi?null:ce.getPrimaries(T.colorSpace),st=T.colorSpace===Fi||yt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,k=[];for(let wt=0;wt<6;wt++)!vt&&!Lt?k[wt]=_(T.image[wt],!0,i.maxCubemapSize):k[wt]=Lt?T.image[wt].image:T.image[wt],k[wt]=Wt(T,k[wt]);let et=k[0],ht=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),St=S(T.internalFormat,ht,pt,T.normalized,T.colorSpace),Et=T.isVideoTexture!==!0,Yt=_t.__version===void 0||ct===!0,ut=at.dataReady,jt=M(T,et);Pt(s.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(St=x(T.format===vi,T.type),Yt)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,St,et.width,et.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,et.width,et.height,0,ht,pt,null)}else if(vt){Et&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,St,et.width,et.height);for(let wt=0;wt<6;wt++){Ot=k[wt].mipmaps;for(let te=0;te<Ot.length;te++){let ke=Ot[te];T.format!==Ln?ht!==null?Et?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,ke.width,ke.height,ht,ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,St,ke.width,ke.height,0,ke.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,ke.width,ke.height,ht,pt,ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,St,ke.width,ke.height,0,ht,pt,ke.data)}}}else{if(Ot=T.mipmaps,Et&&Yt){Ot.length>0&&jt++;let wt=$t(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,St,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,k[wt].width,k[wt].height,ht,pt,k[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,k[wt].width,k[wt].height,0,ht,pt,k[wt].data);for(let te=0;te<Ot.length;te++){let qn=Ot[te].image[wt].image;Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,qn.width,qn.height,ht,pt,qn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,St,qn.width,qn.height,0,ht,pt,qn.data)}}else{Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ht,pt,k[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,ht,pt,k[wt]);for(let te=0;te<Ot.length;te++){let ke=Ot[te];Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,ht,pt,ke.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,St,ht,pt,ke.image[wt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),_t.__version=at.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function gt(N,T,q,ct,at,_t){let yt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),st=S(q.internalFormat,yt,it,q.normalized,q.colorSpace),vt=n.get(T),Lt=n.get(q);if(Lt.__renderTarget=T,!vt.__hasExternalTextures){let k=Math.max(1,T.width>>_t),et=Math.max(1,T.height>>_t);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,_t,st,k,et,T.depth,0,yt,it,null):e.texImage2D(at,_t,st,k,et,0,yt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),xt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,at,Lt.__webglTexture,0,Me(T)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,at,Lt.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(N,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,N),T.depthBuffer){let ct=T.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,_t=x(T.stencilBuffer,at),yt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(T),_t,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(T),_t,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,_t,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,N)}else{let ct=T.textures;for(let at=0;at<ct.length;at++){let _t=ct[at],yt=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),st=S(_t.internalFormat,yt,it,_t.normalized,_t.colorSpace);xt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(T),st,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(T),st,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,st,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(N,T,q){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(T.depthTexture);at.__renderTarget=T;let _t=ct?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||_t.width!==T.width||_t.height!==T.height)&&(_t.width=T.width,_t.height=T.height,T.depthTexture.needsUpdate=!0),ct?Z(T.depthTexture,0):tt(T.depthTexture,0);let yt=at.__webglTexture,it=Me(T),st=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,vt=T.depthTexture.format===vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)xt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,st,yt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,vt,st,yt,0);else if(T.depthTexture.format===vi)xt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,st,yt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,vt,st,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(N){let T=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let ct=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=ct}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)Bt(T.__webglFramebuffer[ct],N,ct);else N.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],N,0):Bt(T.__webglFramebuffer,N,0);else if(q){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=s.createRenderbuffer(),Vt(T.__webglDepthbuffer[ct],N,!1);else{let at=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,_t)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Vt(T.__webglDepthbuffer,N,!1);else{let at=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(N,T,q){let ct=n.get(N);T!==void 0&&gt(ct.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ie(N)}function de(N){let T=N.texture,q=n.get(N),ct=n.get(T);N.addEventListener("dispose",R),F(N);let at=N.textures,_t=N.isWebGLCubeRenderTarget===!0,yt=at.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=T.version,a.memory.textures++),_t){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let st=0;st<T.mipmaps.length;st++)q.__webglFramebuffer[it][st]=s.createFramebuffer()}else q.__webglFramebuffer[it]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)q.__webglFramebuffer[it]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(yt)for(let it=0,st=at.length;it<st;it++){let vt=n.get(at[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&xt(N)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let st=at[it];q.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let vt=r.convert(st.format,st.colorSpace),Lt=r.convert(st.type),k=S(st.internalFormat,vt,Lt,st.normalized,st.colorSpace,N.isXRRenderTarget===!0),et=Me(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,k,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,q.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Vt(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)gt(q.__webglFramebuffer[it][st],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else gt(q.__webglFramebuffer[it],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let it=0,st=at.length;it<st;it++){let vt=at[it],Lt=n.get(vt),k=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,Lt.__webglTexture),Pt(k,vt),gt(q.__webglFramebuffer,N,vt,s.COLOR_ATTACHMENT0+it,k,0),b(vt)&&y(k)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),Pt(it,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)gt(q.__webglFramebuffer[st],N,T,s.COLOR_ATTACHMENT0,it,st);else gt(q.__webglFramebuffer,N,T,s.COLOR_ATTACHMENT0,it,0);b(T)?y(it):T.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ie(N)}function V(N){let T=N.textures;for(let q=0,ct=T.length;q<ct;q++){let at=T[q];if(b(at)&&at.mipmapsAutoUpdate===!0){let _t=w(N),yt=n.get(at).__webglTexture;e.bindTexture(_t,yt),y(_t),e.unbindTexture()}}}let ze=[];function se(N){if(N.samples>0){if(xt(N)===!1){let T=N.textures,q=N.width,ct=N.height,at=s.COLOR_BUFFER_BIT,_t=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(N),it=T.length>1;if(it)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Lt=n.get(T[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,q,ct,0,0,q,ct,at,s.NEAREST),l===!0&&(ze.length=0,ze.push(s.COLOR_ATTACHMENT0+vt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ze.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Lt=n.get(T[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Me(N){return Math.min(i.maxSamples,N.samples)}function xt(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(N){let T=a.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Wt(N,T){let q=N.colorSpace,ct=N.format,at=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Es&&q!==Fi&&(ce.getTransfer(q)===ge?(ct!==Ln||at!==yn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",q)),T}function $t(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=nt,this.setTexture2D=tt,this.setTexture2DArray=ot,this.setTexture3D=B,this.setTextureCube=Z,this.rebindTextures=oe,this.setupRenderTarget=de,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=xt,this.dispose=L}function H1(s,t){function e(n,i=Fi){let r,a=ce.getTransfer(i);if(n===yn)return s.UNSIGNED_BYTE;if(n===ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return s.BYTE;if(n===mh)return s.SHORT;if(n===Er)return s.UNSIGNED_SHORT;if(n===ol)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===Mn)return s.HALF_FLOAT;if(n===_h)return s.ALPHA;if(n===vh)return s.RGB;if(n===Ln)return s.RGBA;if(n===pi)return s.DEPTH_COMPONENT;if(n===vi)return s.DEPTH_STENCIL;if(n===hl)return s.RED;if(n===ul)return s.RED_INTEGER;if(n===is)return s.RG;if(n===fl)return s.RG_INTEGER;if(n===dl)return s.RGBA_INTEGER;if(n===Sa||n===Ea||n===wa||n===Ta)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===yl||n===Ml||n===bl||n===Aa||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===vl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===zl||n===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Gl||n===Ra||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends mi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=typeof XRWebGLBinding<"u",m=new Xh,g={},_=e.getContextAttributes(),b=null,y=null,w=[],S=[],x=new dt,M=null,F=null,I=new dn;I.viewport=new we;let D=new dn;D.viewport=new we;let R=[I,D],E=new il,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=w[W];return tt===void 0&&(tt=new mr,w[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=w[W];return tt===void 0&&(tt=new mr,w[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=w[W];return tt===void 0&&(tt=new mr,w[W]=tt),tt.getHandSpace()};function U(W){let tt=S.indexOf(W.inputSource);if(tt===-1)return;let ot=w[tt];ot!==void 0&&(ot.update(W.inputSource,W.frame,c||a),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function P(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",O);for(let W=0;W<w.length;W++){let tt=S[W];tt!==null&&(S[W]=null,w[W].disconnect(tt))}C=null,L=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(b),p=null,d=null,u=null,i=null,y=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),F!==null){let W=F.camera;W.fov=F.fov,W.zoom=F.zoom,W.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",P),i.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,B=null,Z=null;_.depth&&(Z=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?vi:pi,B=_.stencil?Bs:ni);let rt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new sn(d.textureWidth,d.textureHeight,{format:Ln,type:yn,depthTexture:new Ii(d.textureWidth,d.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new sn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(W){for(let tt=0;tt<W.removed.length;tt++){let ot=W.removed[tt],B=S.indexOf(ot);B>=0&&(S[B]=null,w[B].disconnect(ot))}for(let tt=0;tt<W.added.length;tt++){let ot=W.added[tt],B=S.indexOf(ot);if(B===-1){for(let rt=0;rt<w.length;rt++)if(rt>=S.length){S.push(ot),B=rt;break}else if(S[rt]===null){S[rt]=ot,B=rt;break}if(B===-1)break}let Z=w[B];Z&&Z.connect(ot)}}function z(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let tt=W.near,ot=W.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),E.near=D.near=I.near=tt,E.far=D.far=I.far=ot,(C!==E.near||L!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,L=E.far),E.layers.mask=W.layers.mask|6,I.layers.mask=E.layers.mask&-5,D.layers.mask=E.layers.mask&-3;let B=W.parent,Z=E.cameras;z(E,B);for(let rt=0;rt<Z.length;rt++)z(Z[rt],B);E.projectionMatrix.copy(I.projectionMatrix),E.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&W.isPerspectiveCamera&&(F={camera:W,fov:W.fov,zoom:W.zoom}),X(W,E,B)};function X(W,tt,ot){ot===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Do*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(W){return g[W]};let J=null;function nt(W,tt){if(h=tt.getViewerPose(c||a),f=tt,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let B=!1;ot.length!==E.cameras.length&&(E.cameras.length=0,B=!0);for(let mt=0;mt<ot.length;mt++){let Pt=ot[mt],It=null;if(p!==null)It=p.getViewport(Pt);else{let lt=u.getViewSubImage(d,Pt);It=lt.viewport,mt===0&&(t.setRenderTargetTextures(y,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(y))}let Q=R[mt];Q===void 0&&(Q=new dn,Q.layers.enable(mt),Q.viewport=new we,R[mt]=Q),Q.matrix.fromArray(Pt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Pt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(It.x,It.y,It.width,It.height),mt===0&&(E.matrix.copy(Q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),B===!0&&E.cameras.push(Q)}let Z=i.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let mt=u.getDepthInformation(ot[0]);mt&&mt.isValid&&mt.texture&&m.init(mt,i.renderState)}if(Z&&Z.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let mt=0;mt<ot.length;mt++){let Pt=ot[mt].camera;if(Pt){let It=g[Pt];It||(It=new na,g[Pt]=It);let Q=u.getCameraImage(Pt);It.sourceTexture=Q}}}}for(let ot=0;ot<w.length;ot++){let B=S[ot],Z=w[ot];B!==null&&Z!==void 0&&Z.update(B,tt,c||a)}J&&J(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),f=null}let K=new cd;K.setAnimationLoop(nt),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},W1=new ue,vd=new Zt;vd.set(-1,0,0,0,1,0,0,0,1);function X1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ah(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function q1(s,t,e,n){let i={},r={};function a(_,b){let y=b.program;n.uniformBlockBinding(_,y,i[_.id])}function o(_,b){let y=i[_.id];y===void 0&&(f(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(_,w);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=s.createBuffer(),y=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,x=y.length;S<x;S++){let M=y[S];if(Array.isArray(M))for(let F=0,I=M.length;F<I;F++)h(M[F],S,F,w);else h(M,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,b,y,w){if(d(_,b,y,w)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let F=0;F<x.length;F++){let I=x[F],D=v(I,!0);u(I,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function d(_,b,y,w){let S=_.value,x=b+"_"+y;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let M=w[x],F=!1;for(let I=0;I<S.length;I++)p(S[I],M,I)===!0&&(F=!0);return F}return p(S,w,x)}function p(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let w=b[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function f(_){let b=_.uniforms,y=0,w=16;for(let x=0,M=b.length;x<M;x++){let F=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,D=F.length;I<D;I++){let R=F[I],E=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(b[x])||Array.isArray(R.value),L=y;for(let P=0,O=E.length;P<O;P++){let z=E[P],X=v(z,C),J=y%w,nt=J%X.boundary,K=J+nt;y+=nt,K!==0&&w-K<X.storage&&(y+=w-K),P===0&&(L=y),y+=X.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((y-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let S=y%w;return S>0&&(y+=w-S),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function J1(){return yi===null&&(yi=new As(Y1,16,16,is,Mn),yi.name="DFG_LUT",yi.minFilter=nn,yi.magFilter=nn,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Zl=class{constructor(t={}){let{canvas:e=If(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=yn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=p,m=new Set([dl,fl,ul]),g=new Set([yn,ni,Er,Bs,ll,cl]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],M=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,R=null,E=null,C=null,L=null;this._outputColorSpace=Je;let U=0,P=0,O=null,z=-1,X=null,J=new we,nt=new we,K=null,W=new zt(0),tt=0,ot=e.width,B=e.height,Z=1,rt=null,Ct=null,mt=new we(0,0,ot,B),Pt=new we(0,0,ot,B),It=!1,Q=new Ji,lt=new Oo,ft=!1,At=!1,gt=new ue,Vt=new H,Bt=new we,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function de(){return O===null?Z:1}let V=n;function ze(A,G){return e.getContext(A,G)}let se,Me,xt,Ne,Wt,$t,N,T,q,ct,at,_t,yt,it,st,vt,Lt,k,et,ht,pt,St,Et;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){let G="webgl2";if(V=ze(G,A),V===null)throw ze(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(A){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Xt("WebGLRenderer: "+A.message),A}function Yt(){se=new rx(V),se.init(),pt=new H1(V,se),Me=new Jg(V,se,t,pt),xt=new z1(V,se),Me.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),E=V.createFramebuffer(),C=V.createFramebuffer(),L=V.createFramebuffer(),Ne=new lx(V),Wt=new w1,$t=new k1(V,se,xt,Wt,Me,pt,Ne),N=new sx(I),T=new om(V),St=new qg(V,T),q=new ax(V,T,Ne,St),ct=new hx(V,q,T,St,Ne),k=new cx(V,Me,$t),st=new Kg(Wt),at=new E1(I,N,se,Me,St,st),_t=new X1(I,Wt),yt=new A1,it=new D1(se),Lt=new Xg(I,N,xt,ct,f,l),vt=new O1(I,ct,Me),Et=new q1(V,Ne,Me,xt),et=new Yg(V,se,Ne),ht=new ox(V,se,Ne),Ne.programs=at.programs,I.capabilities=Me,I.extensions=se,I.properties=Wt,I.renderLists=yt,I.shadowMap=vt,I.state=xt,I.info=Ne}v!==yn&&(F=new fx(v,e.width,e.height,o,i,r));let ut=new qh(I,V);this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A===void 0||A===Z||(Z=A,this.setSize(ot,B,!1))},this.getSize=function(A){return A.set(ot,B)},this.setSize=function(A,G,j=!0){if(ut.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=A,B=G,e.width=Math.floor(A*Z),e.height=Math.floor(G*Z),j===!0&&(e.style.width=A+"px",e.style.height=G+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ot*Z,B*Z).floor()},this.setDrawingBufferSize=function(A,G,j){ot=A,B=G,Z=j,e.width=Math.floor(A*j),e.height=Math.floor(G*j),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v===yn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,G,j,Y){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,G,j,Y),xt.viewport(J.copy(mt).multiplyScalar(de()).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,G,j,Y){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,G,j,Y),xt.scissor(nt.copy(Pt).multiplyScalar(de()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(A){xt.setScissorTest(It=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){Ct=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,j=!0){let Y=0;if(A){let $=!1;if(O!==null){let Mt=O.texture.format;$=m.has(Mt)}if($){let Mt=O.texture.type,Dt=g.has(Mt),bt=Lt.getClearColor(),Rt=Lt.getClearAlpha(),Gt=bt.r,Kt=bt.g,le=bt.b;Dt?(_[0]=Gt,_[1]=Kt,_[2]=le,_[3]=Rt,V.clearBufferuiv(V.COLOR,0,_)):(b[0]=Gt,b[1]=Kt,b[2]=le,b[3]=Rt,V.clearBufferiv(V.COLOR,0,b))}else Y|=V.COLOR_BUFFER_BIT}G&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),F!==null&&F.dispose(),Lt.dispose(),yt.dispose(),it.dispose(),$t.dispose(),Wt.dispose(),N.dispose(),ct.dispose(),q.dispose(),St.dispose(),Et.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",ou),ut.removeEventListener("sessionend",lu),ps.stop()};function jt(A){A.preventDefault(),Eh("WebGLRenderer: Context Lost."),D=!0}function Ot(){Eh("WebGLRenderer: Context Restored."),D=!1;let A=Ne.autoReset,G=vt.enabled,j=vt.autoUpdate,Y=vt.needsUpdate,$=vt.type;Yt(),Ne.autoReset=A,vt.enabled=G,vt.autoUpdate=j,vt.needsUpdate=Y,vt.type=$}function wt(A){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function te(A){let G=A.target;G.removeEventListener("dispose",te),ke(G)}function ke(A){qn(A),Wt.remove(A)}function qn(A){let G=Wt.get(A).programs;G!==void 0&&(G.forEach(function(j){at.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,j,Y,$,Mt){G===null&&(G=ie);let Dt=$.isMesh&&$.matrixWorld.determinantAffine()<0,bt=Wd(A,G,j,Y,$);xt.setMaterial(Y,Dt);let Rt=j.index,Gt=1;if(Y.wireframe===!0){if(Rt=q.getWireframeAttribute(j),Rt===void 0)return;Gt=2}let Kt=j.drawRange,le=j.attributes.position,Ft=Kt.start*Gt,re=(Kt.start+Kt.count)*Gt;Mt!==null&&(Ft=Math.max(Ft,Mt.start*Gt),re=Math.min(re,(Mt.start+Mt.count)*Gt)),Rt!==null?(Ft=Math.max(Ft,0),re=Math.min(re,Rt.count)):le!=null&&(Ft=Math.max(Ft,0),re=Math.min(re,le.count));let Ue=re-Ft;if(Ue<0||Ue===1/0)return;St.setup($,Y,bt,j,Rt);let Ee,be=et;if(Rt!==null&&(Ee=T.get(Rt),be=ht,be.setIndex(Ee)),$.isMesh)Y.wireframe===!0?(xt.setLineWidth(Y.wireframeLinewidth*de()),be.setMode(V.LINES)):be.setMode(V.TRIANGLES);else if($.isLine){let an=Y.linewidth;an===void 0&&(an=1),xt.setLineWidth(an*de()),$.isLineSegments?be.setMode(V.LINES):$.isLineLoop?be.setMode(V.LINE_LOOP):be.setMode(V.LINE_STRIP)}else $.isPoints?be.setMode(V.POINTS):$.isSprite&&be.setMode(V.TRIANGLES);if($.isBatchedMesh)if(se.get("WEBGL_multi_draw"))be.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let an=$._multiDrawStarts,Nt=$._multiDrawCounts,fn=$._multiDrawCount,me=Rt?T.get(Rt).bytesPerElement:1,ms=Wt.get(Y).currentProgram.getUniforms();for(let on=0;on<fn;on++)ms.setValue(V,"_gl_DrawID",on),be.render(an[on]/me,Nt[on])}else if($.isInstancedMesh)be.renderInstances(Ft,Ue,$.count);else if(j.isInstancedBufferGeometry){let an=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Nt=Math.min(j.instanceCount,an);be.renderInstances(Ft,Ue,Nt)}else be.render(Ft,Ue)};function au(A,G,j,Y){R!==null&&A.isNodeMaterial&&R.setObject(Y,A),ft===!0&&st.setState(A,j,!1),A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Or(A,G,Y),A.side=xi,A.needsUpdate=!0,Or(A,G,Y),A.side=Pn):Or(A,G,Y)}this.compile=function(A,G,j=null){j===null&&(j=A),R!==null&&R.renderStart(A,G,j),S=it.get(j),S.init(G),M.push(S),j.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),A!==j&&A.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),At=this.localClippingEnabled,ft=st.init(this.clippingPlanes,At),ft===!0&&st.setGlobalState(this.clippingPlanes,G),R!==null&&vt.render(S.state.shadowsArray,j,G);let Y=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Mt=$.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let bt=Mt[Dt];au(bt,j,G,$),Y.add(bt)}else au(Mt,j,G,$),Y.add(Mt)}),S=M.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(A,G,j=null){let Y=this.compile(A,G,j);return new Promise($=>{function Mt(){if(Y.forEach(function(Dt){let Rt=Wt.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&Y.delete(Dt)}),Y.size===0){$(A);return}setTimeout(Mt,10)}se.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let gc=null;function Gd(A){gc&&gc(A)}function ou(){ps.stop()}function lu(){ps.start()}let ps=new cd;ps.setAnimationLoop(Gd),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(A){gc=A,ut.setAnimationLoop(A),A===null?ps.stop():ps.start()},ut.addEventListener("sessionstart",ou),ut.addEventListener("sessionend",lu),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(A,G);let j=ut.enabled===!0&&ut.isPresenting===!0,Y=F!==null&&(O===null||j)&&F.begin(I,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,G,O),S=it.get(A,M.length),S.init(G),S.state.textureUnits=$t.getTextureUnits(),M.push(S),gt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?lt.setFromArrayCamera(G):Q.setFromProjectionMatrix(gt,zn,G.reversedDepth),At=this.localClippingEnabled,ft=st.init(this.clippingPlanes,At),w=yt.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Dt=I.xr.getDepthSensingMesh();Dt!==null&&xc(Dt,G,-1/0,I.sortObjects)}xc(A,G,0,I.sortObjects),w.finish(),R!==null&&R.updateLights(S.state.lightsArray),I.sortObjects===!0&&w.sort(rt,Ct),oe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,oe&&Lt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ft===!0&&st.beginShadows();let $=S.state.shadowsArray;if(vt.render($,A,G),ft===!0&&st.endShadows(),(Y&&F.hasRenderPass())===!1){let Dt=w.opaque,bt=w.transmissive;if(S.setupLights(),G.isArrayCamera){let Rt=G.cameras;if(bt.length>0)for(let Gt=0,Kt=Rt.length;Gt<Kt;Gt++){let le=Rt[Gt];hu(Dt,bt,A,le)}oe&&Lt.render(A);for(let Gt=0,Kt=Rt.length;Gt<Kt;Gt++){let le=Rt[Gt];cu(w,A,le,le.viewport)}}else bt.length>0&&hu(Dt,bt,A,G),oe&&Lt.render(A),cu(w,A,G)}O!==null&&P===0&&($t.updateMultisampleRenderTarget(O),$t.updateRenderTargetMipmap(O)),Y&&F.end(I),A.isScene===!0&&A.onAfterRender(I,A,G),St.resetDefaultState(),z=-1,X=null,M.pop(),M.length>0?(S=M[M.length-1],$t.setTextureUnits(S.state.textureUnits),ft===!0&&st.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,R!==null&&R.renderEnd()};function xc(A,G,j,Y){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Dt=G.isArrayCamera?lt:Q;if(!A.frustumCulled||A.intersectsFrustum(Dt)){Y&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);let bt=ct.update(A),Rt=A.material;Rt.visible&&w.push(A,bt,Rt,j,Bt.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=G.isArrayCamera?lt:Q;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let bt=ct.update(A),Rt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Bt.copy(bt.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(Rt)){let Gt=bt.groups;for(let Kt=0,le=Gt.length;Kt<le;Kt++){let Ft=Gt[Kt],re=Rt[Ft.materialIndex];re&&re.visible&&w.push(A,bt,re,j,Bt.z,Ft,G)}}else Rt.visible&&w.push(A,bt,Rt,j,Bt.z,null,G)}}}let Mt=A.children;for(let Dt=0,bt=Mt.length;Dt<bt;Dt++)xc(Mt[Dt],G,j,Y)}function cu(A,G,j,Y){let{opaque:$,transmissive:Mt,transparent:Dt}=A;S.setupLightsView(j),ft===!0&&st.setGlobalState(I.clippingPlanes,j),Y&&xt.viewport(J.copy(Y)),$.length>0&&Xa($,G,j),Mt.length>0&&Xa(Mt,G,j),Dt.length>0&&Xa(Dt,G,j),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function hu(A,G,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Ft=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new sn(1,1,{generateMipmaps:!0,type:Ft?Mn:yn,minFilter:Ui,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Mt=S.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||J;Mt.setSize(Dt.z*I.transmissionResolutionScale,Dt.w*I.transmissionResolutionScale);let bt=I.getRenderTarget(),Rt=I.getActiveCubeFace(),Gt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor(W),tt=I.getClearAlpha(),tt<1&&I.setClearColor(16777215,.5),I.clear(),oe&&Lt.render(j);let Kt=I.toneMapping;I.toneMapping=_i;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),ft===!0&&st.setGlobalState(I.clippingPlanes,Y),Xa(A,j,Y),$t.updateMultisampleRenderTarget(Mt),$t.updateRenderTargetMipmap(Mt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let re=0,Ue=G.length;re<Ue;re++){let Ee=G[re],{object:be,geometry:an,material:Nt,group:fn}=Ee;if(Nt.side===Pn&&be.layers.test(Y.layers)){let me=Nt.side;Nt.side=rn,Nt.needsUpdate=!0,uu(be,j,Y,an,Nt,fn),Nt.side=me,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&($t.updateMultisampleRenderTarget(Mt),$t.updateRenderTargetMipmap(Mt))}I.setRenderTarget(bt,Rt,Gt),I.setClearColor(W,tt),le!==void 0&&(Y.viewport=le),I.toneMapping=Kt}function Xa(A,G,j){let Y=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Mt=A.length;$<Mt;$++){let Dt=A[$],{object:bt,geometry:Rt,group:Gt}=Dt,Kt=Dt.material;Kt.allowOverride===!0&&Y!==null&&(Kt=Y),bt.layers.test(j.layers)&&uu(bt,G,j,Rt,Kt,Gt)}}function uu(A,G,j,Y,$,Mt){R!==null&&$.isNodeMaterial&&R.setObject(A,$),A.onBeforeRender(I,G,j,Y,$,Mt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(I,G,j,Y,A,Mt),$.transparent===!0&&$.side===Pn&&$.forceSinglePass===!1?($.side=rn,$.needsUpdate=!0,I.renderBufferDirect(j,G,Y,$,A,Mt),$.side=xi,$.needsUpdate=!0,I.renderBufferDirect(j,G,Y,$,A,Mt),$.side=Pn):I.renderBufferDirect(j,G,Y,$,A,Mt),A.onAfterRender(I,G,j,Y,$,Mt)}function fu(A){let G=0;for(let j of A)j.texture!==null&&G++;return G}function Or(A,G,j){G.isScene!==!0&&(G=ie);let Y=Wt.get(A),$=S.state.lights,Mt=S.state.shadowsArray,Dt=$.state.version,bt=at.getParameters(A,$.state,Mt,G,j,S.state.lightProbeGridArray),Rt=at.getProgramCacheKey(bt),Gt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=N.get(A.envMap||Y.environment,Kt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",te),Gt=new Map,Y.programs=Gt,Y.programVariants=new Map);let le=Gt.get(Rt);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===Dt)return pu(A,bt),le}else bt.uniforms=at.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,j,bt),A.onBeforeCompile(bt,I),le=at.acquireProgram(bt,Rt),Gt.set(Rt,le),Y.uniforms=bt.uniforms;let Ft=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=st.uniform),pu(A,bt),Y.needsLights=qd(A),Y.lightsStateVersion=Dt,Y.needsLights&&(Ft.ambientLightColor.value=$.state.ambient,Ft.sunLights.value=$.state.sun,Ft.sunLightShadows.value=$.state.sunShadow,Ft.directionalLights.value=$.state.directional,Ft.directionalLightShadows.value=$.state.directionalShadow,Ft.spotLights.value=$.state.spot,Ft.spotLightShadows.value=$.state.spotShadow,Ft.rectAreaLights.value=$.state.rectArea,Ft.ltc_1.value=$.state.rectAreaLTC1,Ft.ltc_2.value=$.state.rectAreaLTC2,Ft.pointLights.value=$.state.point,Ft.pointLightShadows.value=$.state.pointShadow,Ft.hemisphereLights.value=$.state.hemi,Ft.sunShadowMatrix.value=$.state.sunShadowMatrix,Ft.sunShadowCascade.value=$.state.sunShadowCascade,Ft.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ft.spotLightMatrix.value=$.state.spotLightMatrix,Ft.spotLightMap.value=$.state.spotLightMap,Ft.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=fu(S.state.lightProbeGridArray),Y.currentProgram=le,Y.uniformsList=null,le}function Vd(A,G,j,Y,$){let Mt=Wt.get(A),Dt=Mt.currentProgram.id+","+Y+","+$,bt=Mt.programVariants.get(Dt);return bt===void 0?(bt=Or(A,G,j),Mt.programVariants.set(Dt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=Y,Mt.toneMapping=$),bt}function du(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Tr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function pu(A,G){let j=Wt.get(A);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Wd(A,G,j,Y,$){G.isScene!==!0&&(G=ie),$t.resetTextureUnits();let Mt=G.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,bt=O===null?I.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ce.workingColorSpace,Rt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Gt=N.get(Y.envMap||Dt,Rt),Kt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,le=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!j.morphAttributes.position,re=!!j.morphAttributes.normal,Ue=!!j.morphAttributes.color,Ee=_i;Y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ee=I.toneMapping);let be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,an=be!==void 0?be.length:0,Nt=Wt.get(Y),fn=S.state.lights;if(ft===!0&&(At===!0||A!==X)){let Ae=A===X&&Y.id===z;st.setState(Y,A,Ae)}let me=!1,ms=!1;Y.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==fn.state.version||$.isBatchedMesh&&Nt.batching===!1||!$.isBatchedMesh&&Nt.batching===!0||$.isBatchedMesh&&Nt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Nt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Nt.instancing===!1||!$.isInstancedMesh&&Nt.instancing===!0||$.isSkinnedMesh&&Nt.skinning===!1||!$.isSkinnedMesh&&Nt.skinning===!0||$.isInstancedMesh&&Nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Nt.instancingMorph===!1&&$.morphTexture!==null||Nt.envMap!==Gt||Y.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==st.numPlanes||Nt.numIntersection!==st.numIntersection)||Nt.vertexAlphas!==Kt||Nt.vertexTangents!==le||Nt.morphTargets!==Ft||Nt.morphNormals!==re||Nt.morphColors!==Ue||Nt.morphTargetsCount!==an||Nt.numLightProbeGrids!==fu(S.state.lightProbeGridArray)?me=!0:(Nt.outputColorSpace!==bt||Nt.toneMapping!==Ee)&&(ms=!0):(me=!0,Nt.__version=Y.version);let on=Nt.currentProgram;(me===!0||ms===!0)&&(on=ms===!0?Vd(Y,G,$,bt,Ee):Or(Y,G,$),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,on,Nt));let qa=!1,Hi=!1,gs=!1,fe=on.getUniforms(),je=Nt.uniforms;if(xt.useProgram(on.program)&&(qa=!0,Hi=!0,gs=!0),Y.id!==z&&(z=Y.id,Hi=!0),qa||X!==A){xt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),fe.setValue(V,"projectionMatrix",A.projectionMatrix),fe.setValue(V,"viewMatrix",A.matrixWorldInverse);let Ye=fe.map.cameraPosition;Ye!==void 0&&Ye.setValue(V,Vt.setFromMatrixPosition(A.matrixWorld)),Me.logarithmicDepthBuffer&&fe.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&fe.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Hi=!0,gs=!0)}if(Nt.needsLights&&(fn.state.sunShadowMap.length>0&&fe.setValue(V,"sunShadowMap",fn.state.sunShadowMap,$t),fn.state.directionalShadowMap.length>0&&fe.setValue(V,"directionalShadowMap",fn.state.directionalShadowMap,$t),fn.state.spotShadowMap.length>0&&fe.setValue(V,"spotShadowMap",fn.state.spotShadowMap,$t),fn.state.pointShadowMap.length>0&&fe.setValue(V,"pointShadowMap",fn.state.pointShadowMap,$t)),$.isSkinnedMesh){fe.setOptional(V,$,"bindMatrix"),fe.setOptional(V,$,"bindMatrixInverse");let Ae=$.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),fe.setValue(V,"boneTexture",Ae.boneTexture,$t))}$.isBatchedMesh&&(fe.setOptional(V,$,"batchingTexture"),fe.setValue(V,"batchingTexture",$._matricesTexture,$t),fe.setOptional(V,$,"batchingIdTexture"),fe.setValue(V,"batchingIdTexture",$._indirectTexture,$t),fe.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&fe.setValue(V,"batchingColorTexture",$._colorsTexture,$t));let Yn=j.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&k.update($,j,on),(Hi||Nt.receiveShadow!==$.receiveShadow)&&(Nt.receiveShadow=$.receiveShadow,fe.setValue(V,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(je.envMapIntensity.value=G.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=J1()),Hi){if(fe.setValue(V,"toneMappingExposure",I.toneMappingExposure),Nt.needsLights&&Xd(je,gs),Mt&&Y.fog===!0&&_t.refreshFogUniforms(je,Mt),_t.refreshMaterialUniforms(je,Y,Z,B,S.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ae=y,Ye=0;for(let ci of S.state.lightProbeGridArray)ci.texture!==null&&(Ae.textures[Ye]=ci.texture,Ae.min[Ye]=ci.boundingBox.min,Ae.max[Ye]=ci.boundingBox.max,Ae.resolution[Ye]=ci.resolution,Ae.intensity[Ye]=ci.intensity,Ye++);for(let ci in Ae)Ae[ci].length=Ye;je.probesSH.value=Ae.textures,je.probesMin.value=Ae.min,je.probesMax.value=Ae.max,je.probesResolution.value=Ae.resolution,je.probesIntensity.value=Ae.intensity}Tr.upload(V,du(Nt),je,$t)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Tr.upload(V,du(Nt),je,$t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&fe.setValue(V,"center",$.center),fe.setValue(V,"modelViewMatrix",$.modelViewMatrix),fe.setValue(V,"normalMatrix",$.normalMatrix),fe.setValue(V,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Ae=Y.uniformsGroups;for(let Ye=0,ci=Ae.length;Ye<ci;Ye++){let gu=Ae[Ye];Et.update(gu,on),Et.bind(gu,on)}}return on}function Xd(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function qd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,G,j){let Y=Wt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Wt.get(A.texture).__webglTexture=G,Wt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let j=Wt.get(A);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,j=0){O=A,U=G,P=j;let Y=null,$=!1,Mt=!1;if(A){let bt=Wt.get(A);if(bt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(V.FRAMEBUFFER,bt.__webglFramebuffer),J.copy(A.viewport),nt.copy(A.scissor),K=A.scissorTest,xt.viewport(J),xt.scissor(nt),xt.setScissorTest(K),z=-1;return}else if(bt.__webglFramebuffer===void 0)$t.setupRenderTarget(A);else if(bt.__hasExternalTextures)$t.rebindTextures(A,Wt.get(A.texture).__webglTexture,Wt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Kt=A.depthTexture;if(bt.__boundDepthTexture!==Kt){if(Kt!==null&&Wt.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(A)}}let Rt=A.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);let Gt=Wt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?Y=Gt[G][j]:Y=Gt[G],$=!0):A.samples>0&&$t.useMultisampledRTT(A)===!1?Y=Wt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[j]:Y=Gt,J.copy(A.viewport),nt.copy(A.scissor),K=A.scissorTest}else J.copy(mt).multiplyScalar(Z).round(),nt.copy(Pt).multiplyScalar(Z).round(),K=It;if(j!==0&&(Y=E),xt.bindFramebuffer(V.FRAMEBUFFER,Y)&&xt.drawBuffers(A,Y),xt.viewport(J),xt.scissor(nt),xt.setScissorTest(K),$){let bt=Wt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,bt.__webglTexture,j)}else if(Mt){let bt=G;for(let Rt=0;Rt<A.textures.length;Rt++){let Gt=Wt.get(A.textures[Rt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Rt,Gt.__webglTexture,j,bt)}}else if(A!==null&&j!==0){let bt=Wt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bt.__webglTexture,j)}z=-1};function mu(A){let G=Wt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Me.textureFormatReadable(A.format),G.__typeReadable=Me.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,j,Y,$,Mt,Dt,bt=0){if(!(A&&A.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Gt=xt.getBoundFramebuffer(V.READ_FRAMEBUFFER);xt.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);try{let Kt=A.textures[bt],le=Kt.format,Ft=Kt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+bt);let re=mu(Kt);if(re.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Y&&j>=0&&j<=A.height-$&&V.readPixels(G,j,Y,$,pt.convert(le),pt.convert(Ft),Mt)}finally{xt.bindFramebuffer(V.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,G,j,Y,$,Mt,Dt,bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(G>=0&&G<=A.width-Y&&j>=0&&j<=A.height-$){let Gt=xt.getBoundFramebuffer(V.READ_FRAMEBUFFER);xt.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);let Kt=A.textures[bt],le=Kt.format,Ft=Kt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+bt);let re=mu(Kt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ue),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(G,j,Y,$,pt.convert(le),pt.convert(Ft),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(V.READ_FRAMEBUFFER,Gt);let Ee=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Lf(V,Ee,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ue),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ue),V.deleteSync(Ee),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,j=0){let Y=Math.pow(2,-j),$=Math.floor(A.image.width*Y),Mt=Math.floor(A.image.height*Y),Dt=G!==null?G.x:0,bt=G!==null?G.y:0;$t.setTexture2D(A,0),xt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Dt,bt,$,Mt),xt.unbindTexture()},this.copyTextureToTexture=function(A,G,j=null,Y=null,$=0,Mt=0){let Dt,bt,Rt,Gt,Kt,le,Ft,re,Ue,Ee=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(j!==null)Dt=j.max.x-j.min.x,bt=j.max.y-j.min.y,Rt=j.isBox3?j.max.z-j.min.z:1,Gt=j.min.x,Kt=j.min.y,le=j.isBox3?j.min.z:0;else{let fe=Math.pow(2,-$);Dt=Math.floor(A.width*fe),bt=Math.floor(A.height*fe),A.isDataArrayTexture?Rt=Ee.depth:A.isData3DTexture?Rt=Math.floor(Ee.depth*fe):Rt=1,Gt=0,Kt=0,le=0}Y!==null?(Ft=Y.x,re=Y.y,Ue=Y.z):(Ft=0,re=0,Ue=0);let be=pt.convert(G.format),an=pt.convert(G.type),Nt;G.isData3DTexture?($t.setTexture3D(G,0),Nt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?($t.setTexture2DArray(G,0),Nt=V.TEXTURE_2D_ARRAY):($t.setTexture2D(G,0),Nt=V.TEXTURE_2D),xt.activeTexture(V.TEXTURE0),xt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),xt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let fn=xt.getParameter(V.UNPACK_ROW_LENGTH),me=xt.getParameter(V.UNPACK_IMAGE_HEIGHT),ms=xt.getParameter(V.UNPACK_SKIP_PIXELS),on=xt.getParameter(V.UNPACK_SKIP_ROWS),qa=xt.getParameter(V.UNPACK_SKIP_IMAGES);xt.pixelStorei(V.UNPACK_ROW_LENGTH,Ee.width),xt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee.height),xt.pixelStorei(V.UNPACK_SKIP_PIXELS,Gt),xt.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),xt.pixelStorei(V.UNPACK_SKIP_IMAGES,le);let Hi=A.isDataArrayTexture||A.isData3DTexture,gs=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let fe=Wt.get(A),je=Wt.get(G),Yn=Wt.get(fe.__renderTarget),Ae=Wt.get(je.__renderTarget);xt.bindFramebuffer(V.READ_FRAMEBUFFER,Yn.__webglFramebuffer),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ye=0;Ye<Rt;Ye++)Hi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.get(A).__webglTexture,$,le+Ye),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.get(G).__webglTexture,Mt,Ue+Ye)),V.blitFramebuffer(Gt,Kt,Gt+Dt,Kt+bt,Ft,re,Ft+Dt,re+bt,V.DEPTH_BUFFER_BIT,V.NEAREST);xt.bindFramebuffer(V.READ_FRAMEBUFFER,null),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Wt.has(A)){let fe=Wt.get(A),je=Wt.get(G);xt.bindFramebuffer(V.READ_FRAMEBUFFER,C),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let Yn=0;Yn<Rt;Yn++)Hi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fe.__webglTexture,$,le+Yn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,fe.__webglTexture,$),gs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,je.__webglTexture,Mt,Ue+Yn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,je.__webglTexture,Mt),$!==0?V.blitFramebuffer(Gt,Kt,Gt+Dt,Kt+bt,Ft,re,Ft+Dt,re+bt,V.COLOR_BUFFER_BIT,V.NEAREST):gs?V.copyTexSubImage3D(Nt,Mt,Ft,re,Ue+Yn,Gt,Kt,Dt,bt):V.copyTexSubImage2D(Nt,Mt,Ft,re,Gt,Kt,Dt,bt);xt.bindFramebuffer(V.READ_FRAMEBUFFER,null),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else gs?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Nt,Mt,Ft,re,Ue,Dt,bt,Rt,be,an,Ee.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,Mt,Ft,re,Ue,Ee.width,Ee.height,Rt,be,Ee.data):V.texSubImage3D(Nt,Mt,Ft,re,Ue,Dt,bt,Rt,be,an,Ee):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,Ft,re,Dt,bt,be,an,Ee.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,Ft,re,Ee.width,Ee.height,be,Ee.data):V.texSubImage2D(V.TEXTURE_2D,Mt,Ft,re,Dt,bt,be,an,Ee);xt.pixelStorei(V.UNPACK_ROW_LENGTH,fn),xt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,me),xt.pixelStorei(V.UNPACK_SKIP_PIXELS,ms),xt.pixelStorei(V.UNPACK_SKIP_ROWS,on),xt.pixelStorei(V.UNPACK_SKIP_IMAGES,qa),Mt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Nt),xt.unbindTexture()},this.initRenderTarget=function(A){Wt.get(A).__webglFramebuffer===void 0&&$t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$t.setTextureCube(A,0):A.isData3DTexture?$t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$t.setTexture2DArray(A,0):$t.setTexture2D(A,0),xt.unbindTexture()},this.resetState=function(){U=0,P=0,O=null,xt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var K1=`
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p,float per){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); vec2 a=mod(i,per), b=mod(i+1.,per);
  return mix(mix(h21(a),h21(vec2(b.x,a.y)),f.x),mix(h21(vec2(a.x,b.y)),h21(b),f.x),f.y); }
float vn2(vec2 p,vec2 per){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 a=mod(i,per), b=mod(i+1.,per); return mix(mix(h21(a),h21(vec2(b.x,a.y)),f.x),mix(h21(vec2(a.x,b.y)),h21(b),f.x),f.y); }
float fbm(vec2 p,float per){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*vn(p+float(i)*17.,per); p*=2.; per*=2.; a*=.5; } return s; }
vec4 zell(vec2 p,float per,float jit){ vec2 i=floor(p), f=fract(p); float d1=9.,d2=9.; vec2 id=vec2(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), c=mod(i+g,per), o=.5+(h22(c)-.5)*jit, r=g+o-f; float d=dot(r,r); if(d<d1){ d2=d1; d1=d; id=c; } else if(d<d2) d2=d; }
  return vec4(sqrt(d1),sqrt(d2),id); }
`,yd=`precision highp float; varying vec2 vUv; uniform vec3 A,B,C; uniform int art; uniform float px;
${K1}
// Ergebnis: Farbe, H\xF6he; R = Rauheit, E = Glut
void stoff(vec2 u, out vec3 col, out float h, out float R, out float E){
  float n=fbm(u*6.,6.), f=fbm(u*24.+3.,24.), g=vn(u*200.,200.); E=0.; R=.92;
  if(art==0){ // Gras: B\xFCschel mit feinen Halmen, vom Wind verwirbelt
    vec2 w=(vec2(vn(u*12.+3.,12.),vn(u*12.+40.,12.))-.5)*.05; vec4 z=zell(u*46.+w*46.,46.,1.); float ri=h21(z.zw+7.), b=1.-smoothstep(.05,.62,z.x); float ha=vn2(vec2((u.x+w.x)*120.,(u.y+w.y)*34.),vec2(120.,34.)); h=b*.4+ha*.25+n*.4; col=mix(A*.62,B*1.08,smoothstep(.2,.9,h+.12*(ri-.5))); col*=.84+.3*f; col=mix(col,C,smoothstep(.6,.8,n)*.3); }
  else if(art==1){ // Pflastersteine
    vec2 q=u*11.; q.x+=.0; vec4 z=zell(q+vec2(0.,0.)+(f-.5)*.18,11.,.62); float e=z.y-z.x, r=h21(z.zw+4.); float s=smoothstep(.03,.2,e); h=s*(.55+.3*r)+.12*f*s+.03*g; col=mix(A*.5,mix(A,B,r)*(.72+.5*f),s); col*=mix(.8,1.08,smoothstep(.1,.35,e)); R=mix(.98,.78-.12*r,s); col=mix(col,C,(1.-s)*.45*smoothstep(.45,.6,n)); }
  else if(art==2){ // geschichteter Fels
    float w=fbm(u*5.+9.,5.), l=abs(fract(u.y*7.+w*2.2)-.5)*2., r=1.-abs(2.*fbm(u*9.,9.)-1.); h=.35*l+.45*r*r+.25*f; vec4 z=zell(u*7.+w*.5,7.,.9); h*=.65+.5*smoothstep(.0,.16,z.y-z.x); col=mix(A*.5,B*1.1,smoothstep(.15,.85,h)); col*=.8+.4*f; R=.88; }
  else if(art==3){ // Schnee
    h=n*.7+f*.2+g*.05; col=mix(A,B,smoothstep(.3,.7,n)); col*=.95+.08*f; R=.72; E=0.; }
  else if(art==4){ // Eisplatten: glatt, mit weissen Rissen
    vec4 z=zell(u*5.+(f-.5)*.25,5.,.9), y=zell(u*13.+n,13.,1.); float e=z.y-z.x, k=1.-smoothstep(.0,.05,e), k2=1.-smoothstep(0.,.03,y.y-y.x); h=.6-.35*k-.08*k2+.08*n; col=mix(A,B,h21(z.zw)*.6+n*.4); col=mix(col,vec3(.93,.98,1.),k*.75+k2*.25); col=mix(col,C,smoothstep(.55,.75,fbm(u*4.+5.,4.))*.6); R=mix(.24,.7,clamp(k+smoothstep(.55,.75,fbm(u*4.+5.,4.)),0.,1.)); }
  else if(art==5){ // Erde mit Kies
    vec4 z=zell(u*26.,26.,.95), y=zell(u*9.+2.,9.,1.); float s=1.-smoothstep(.18,.42,z.x), q=step(.55,h21(z.zw)); s*=q; float cr=smoothstep(0.,.07,y.y-y.x); h=.4*n+.3*f+.35*s; h*=.75+.25*cr; col=mix(A*.62,B,n*.6+f*.5); col=mix(col,B*1.18*(.75+.5*h21(z.zw+3.)),s*.8); col*=.72+.28*cr; R=.95; }
  else if(art==6){ // Asche und Basaltkruste mit Glut in den Rissen
    vec4 z=zell(u*8.+(f-.5)*.4,8.,.95); float e=z.y-z.x, m=smoothstep(.5,.66,fbm(u*3.+1.,3.)), k=(1.-smoothstep(.0,.07,e)); h=smoothstep(0.,.18,e)*(.5+.35*h21(z.zw))+.2*f; col=mix(A*.55,B,h)*(.75+.45*f); E=k*m; col=mix(col,C,E); R=.86; }
  else if(art==7){ // Ziegelmauer
    vec2 q=u*vec2(8.,16.); float zl=floor(q.y); q.x+=mod(zl,2.)*.5; vec2 c=vec2(mod(floor(q.x),8.),mod(zl,16.)), p=fract(q); vec2 d=min(p,1.-p)*vec2(2.,1.); float e=min(d.x,d.y)+(f-.5)*.08, s=smoothstep(.03,.12,e), r=h21(c+2.); h=s*(.6+.3*r)+.15*f; col=mix(A*.3,mix(A,B,r)*(.7+.55*f),s); R=.9; }
  else if(art==8){ // grosse Steinplatten
    vec2 q=u*vec2(6.,6.); float zl=floor(q.y); q.x+=mod(zl,2.)*.5; vec2 c=vec2(mod(floor(q.x),6.),mod(zl,6.)), p=fract(q); vec2 d=min(p,1.-p); float r=h21(c+5.); vec4 z=zell(u*9.+(f-.5)*.3,9.,1.); float cr=1.-smoothstep(0.,.03,z.y-z.x)*1.; cr*=step(.6,r); float s=smoothstep(.015,.06,min(d.x,d.y)+(f-.5)*.03); h=s*(.6+.2*r)+.12*f-cr*.25*s; col=mix(A*.35,mix(A,B,r*.8+.1)*(.72+.5*f),s)*(1.-.45*cr*s); col=mix(col,C,smoothstep(.52,.66,n)*.5); R=mix(.95,.72,s); }
  else { // Sternengestein: dunkel, mit leuchtenden Adern
    float r=1.-abs(2.*fbm(u*5.+(f-.5)*.1,5.)-1.); vec4 z=zell(u*7.+n*.6,7.,.95); float e=z.y-z.x, v=smoothstep(.965,.995,r); h=.5*smoothstep(0.,.25,e)+.3*f+.2*n; col=mix(A*.55,B,h)*(.75+.5*f); E=v*.9; col=mix(col,C,E); R=.6; }
  h=clamp(h,0.,1.); col=clamp(col,0.,1.); }
`,Z1=yd+"void main(){ vec3 c; float h,R,E; stoff(vUv,c,h,R,E); gl_FragColor=vec4(sqrt(c),h); }",$1=yd+"uniform float hub; void main(){ vec3 c; float h,a,b,R,E,x,y; stoff(vUv,c,h,R,E); stoff(fract(vUv+vec2(px,0.)),c,a,x,y); stoff(fract(vUv+vec2(0.,px)),c,b,x,y); vec2 n=vec2(h-a,h-b)*hub; n/=sqrt(1.+dot(n,n)); gl_FragColor=vec4(n*.5+.5,R,E); }",Yh=s=>new zt().setRGB(s[0]/255,s[1]/255,s[2]/255,Je),Q1={mittgard:s=>[[0,[60,92,44],[112,148,66],[120,112,60],3],[1,s.path,[158,148,122],[70,100,46],5],[2,[112,102,90],[158,148,132],s.top2,7],[0,[36,66,36],[74,112,52],[60,80,40],3],[5,[104,92,62],[150,132,90],[92,114,54],3]],eis:s=>[[3,[176,200,222],[236,244,250],[255,255,255],2],[4,[104,158,192],[156,204,226],[232,242,250],2],[2,[92,142,178],[186,222,240],[255,255,255],6],[3,[206,224,238],[246,250,254],[255,255,255],2],[3,[186,206,222],[232,242,250],[255,255,255],3]],jotun:s=>[[0,[92,100,50],[146,142,82],[130,104,66],3],[5,[128,106,76],[182,160,122],[90,96,56],5],[2,[116,98,80],[172,152,126],s.top2,8],[5,[92,92,66],[142,136,104],[80,90,50],4],[1,[120,104,80],[176,158,124],[90,96,56],5]],muspel:s=>[[6,[66,50,48],[104,82,74],[190,70,16],5],[5,[104,76,66],[150,116,98],[60,40,38],5],[2,[62,42,40],[106,76,68],[255,120,30],8],[6,[44,34,38],[80,60,58],[255,110,24],6],[5,[74,60,56],[112,92,82],[60,40,38],4]],helheim:s=>[[5,[48,64,58],[82,100,88],[40,90,70],4],[8,[92,102,104],[134,146,146],[50,90,74],4],[7,[78,86,94],[122,132,138],[40,60,60],6],[8,[62,72,78],[100,112,116],[50,96,78],4],[5,[52,64,60],[86,102,92],[40,90,70],4]],ragnarok:s=>[[9,[62,46,82],[98,76,122],[196,104,255],4],[1,[112,92,122],[152,130,166],[84,54,110],5],[2,[84,62,94],[134,108,148],[190,90,255],8],[9,[46,34,60],[78,58,96],[196,100,255],5],[5,[72,58,82],[112,92,126],[110,60,150],4]]};function Md(s,t,e,n){let i=Q1[t](e),r=()=>{let g=new $r(n,n,i.length,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ui,magFilter:nn,wrapS:Ss,wrapT:Ss});return g.texture.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),g},a=r(),o=r(),l=new ei(-1,1,1,-1,0,1),c=new Hn,h={A:{value:0},B:{value:0},C:{value:0},art:{value:0},px:{value:1.5/n},hub:{value:4}},u="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",d=g=>new Ge({vertexShader:u,fragmentShader:g,uniforms:h,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=d(Z1),f=d($1),v=new Te(new ti(2,2),p);v.frustumCulled=!1,c.add(v);let m=s.getRenderTarget();return i.forEach(([g,_,b,y,w],S)=>{h.art.value=g,h.A.value=Yh(_),h.B.value=Yh(b),h.C.value=Yh(y),h.hub.value=w*n/1024*6,v.material=p,s.setRenderTarget(a,S),s.render(c,l),v.material=f,s.setRenderTarget(o,S),s.render(c,l)}),s.setRenderTarget(m),p.dispose(),f.dispose(),v.geometry.dispose(),{farbe:a,norm:o,weg(){a.dispose(),o.dispose()}}}var j1=1/Math.sqrt(1-.74*.74),t_={mittgard:[40,26],eis:[50,24],jotun:[58,30],muspel:[46,16],helheim:[52,9],ragnarok:[50,18]},La=(s,t,e)=>s+(t-s)*e,rs=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),jl=class{constructor(t,e,n,i){this.r=t,this.sz=e,this.g=n,this.opt=i,this.grp=null,this.u={zeit:{value:0}},this.tiles=new Map}bau(){let t=this.g,e=t.WORLD,n=470,i=this.opt.schritt,r=Math.ceil((e+n)*2/i)+1,a=-(r-1)*i/2,o=t.welt(),l=t.PAL[o];this.weg(),this.art=o;let[c,h]=t_[o],u=t.terr().filter(R=>R.k!=="trap"),d=t.nz,p=o==="helheim",f=t.SDF,v=t.DN,m=t.DC,g=R=>{let E=1-R;return[E*E*E/6,(3*R*R*R-6*R*R+4)/6,(3*E*E*E-6*E*E+4)/6,R*R*R/6]},_=(R,E)=>{let C=(R+e)/m,L=(E+e)/m,U=Math.floor(C),P=Math.floor(L),O=g(C-U),z=g(L-P),X=0;for(let J=0;J<4;J++){let nt=Math.min(v-1,Math.max(0,P+J-1))*v;for(let K=0;K<4;K++)X+=O[K]*z[J]*f[nt+Math.min(v-1,Math.max(0,U+K-1))]}return X},b=this.H=new Float32Array(r*r),y=this.D=new Float32Array(r*r),w=new Float32Array(r*r*4),S=new Float32Array(r*r*3);this.N=r,this.O=a,this.ST=i;let x=new Map;for(let R of u)for(let E=Math.floor((R.y-R.ry*1.4)/200);E<=(R.y+R.ry*1.4)/200;E++)for(let C=Math.floor((R.x-R.rx*1.4)/200);C<=(R.x+R.rx*1.4)/200;C++){let L=C*1e3+E;x.has(L)||x.set(L,[]),x.get(L).push(R)}for(let R=0;R<r;R++)for(let E=0;E<r;E++){let C=R*r+E,L=a+E*i,U=a+R*i,P=Math.max(Math.abs(L),Math.abs(U))-e,O=_(L,U);P>0&&(O=Math.min(O,-P-60));let z=d(L*.11,U*.11),X=d(L*.035+50,U*.035+9),J=d(L*.4,U*.4);y[C]=O;let nt=p?O:O+(z-.5)*10,K=0,W=0,tt=1,ot=0,B=rs(4,-h,nt);p?K=c*B*(.9+.2*(X>.5?1:0)*rs(-10,-26,O)):o==="muspel"?K=c*B*(.72+.5*Math.floor(d(Math.floor(L/26)*7.3,Math.floor(U/26)*5.1)*4)/4):K=c*B*(.8+.45*z)+rs(-20,-90,O)*46*X+B*J*7,P>0&&(K+=Math.min(1,P/260)*(110+120*X)*(p?.5:1));let Z=rs(28,74,O-X*60+18);W=Z,K+=(1-B)*(z-.5)*4*(1-Z),tt=La(1,.52+.48*Math.min(1,Math.max(0,O)/30),1-B),B>0&&(tt=La(tt,.62+.38*Math.min(1,K/c),B));let rt=x.get(Math.floor(L/200)*1e3+Math.floor(U/200));if(rt)for(let mt of rt){let Pt=(L-mt.x)/mt.rx,It=(U-mt.y)/mt.ry,Q=Math.sqrt(Pt*Pt+It*It);if(!(Q>1.4))if(mt.k==="hill"){let lt=Math.min(1,Math.max(0,(1-Q)/.34));K+=t.HILLH*j1*lt*lt*(3-2*lt),W=La(W,.2,rs(1,.7,Q)),Q>.95&&(tt*=La(.72,1,Math.min(1,Math.abs(Q-1.02)/.12)))}else if(mt.k==="low"){let lt=rs(1.04,.7,Q+z*.12-.06);K-=lt*17,ot=Math.max(ot,rs(1.16,.9,Q))}else{let lt=rs(1,.84,Q+(J-.5)*.08);K-=lt*150,tt*=La(1,.25,lt),Q>.95&&Q<1.12&&(K+=3.5*(1-Math.abs(Q-1.03)/.09))}}b[C]=K,w[C*4]=W,w[C*4+1]=B,w[C*4+2]=tt,w[C*4+3]=ot;let Ct=.8+.42*X;S[C*3]=Ct*(1+.1*(z-.5)),S[C*3+1]=Ct,S[C*3+2]=Ct*(1-.12*(z-.5))}let M=new Float32Array(r*r*3);for(let R=0;R<r;R++)for(let E=0;E<r;E++){let C=R*r+E,L=b[R*r+Math.max(0,E-1)],U=b[R*r+Math.min(r-1,E+1)],P=b[Math.max(0,R-1)*r+E],O=b[Math.min(r-1,R+1)*r+E],z=L-U,X=P-O,J=2*i,nt=Math.hypot(z,J,X);M[C*3]=z/nt,M[C*3+1]=J/nt,M[C*3+2]=X/nt}this.tex=Md(this.r,o,l,this.opt.tex);let F=this.mat=this.stoff(o),I=this.grp=new jn,D=48;for(let R=0;R<r-1;R+=D)for(let E=0;E<r-1;E+=D){let C=Math.min(D,r-1-E),L=Math.min(D,r-1-R),U=(C+1)*(L+1),P=new Float32Array(U*3),O=new Float32Array(U*3),z=new Float32Array(U*4),X=new Float32Array(U*3),J=new Uint16Array(C*L*6),nt=0,K=0;for(let ot=0;ot<=L;ot++)for(let B=0;B<=C;B++,nt++){let Z=(R+ot)*r+E+B;P[nt*3]=a+(E+B)*i,P[nt*3+1]=b[Z],P[nt*3+2]=a+(R+ot)*i;for(let rt=0;rt<3;rt++)O[nt*3+rt]=M[Z*3+rt],X[nt*3+rt]=S[Z*3+rt];for(let rt=0;rt<4;rt++)z[nt*4+rt]=w[Z*4+rt]}for(let ot=0;ot<L;ot++)for(let B=0;B<C;B++){let Z=ot*(C+1)+B,rt=Z+1,Ct=Z+C+1,mt=Ct+1;B+ot&1?(J[K++]=Z,J[K++]=Ct,J[K++]=rt,J[K++]=rt,J[K++]=Ct,J[K++]=mt):(J[K++]=Z,J[K++]=Ct,J[K++]=mt,J[K++]=Z,J[K++]=mt,J[K++]=rt)}let W=new ve;W.setAttribute("position",new Ce(P,3)),W.setAttribute("normal",new Ce(O,3)),W.setAttribute("aQ",new Ce(z,4)),W.setAttribute("color",new Ce(X,3)),W.setIndex(new Ce(J,1)),W.computeBoundingSphere();let tt=new Te(W,F);tt.receiveShadow=!0,tt.castShadow=!0,tt.matrixAutoUpdate=!1,tt.renderOrder=0,I.add(tt)}this.wasser(u,o,l),this.sz.add(I)}rand(t,e){let n=Math.min(this.N-1,Math.max(0,Math.round((t-this.O)/this.ST))),i=Math.min(this.N-1,Math.max(0,Math.round((e-this.O)/this.ST)));return this.D[i*this.N+n]}hoehe(t,e){let{H:n,N:i,O:r,ST:a}=this,o=Math.min(i-1.01,Math.max(0,(t-r)/a)),l=Math.min(i-1.01,Math.max(0,(e-r)/a)),c=o|0,h=l|0,u=o-c,d=l-h,p=h*i+c;return(n[p]*(1-u)+n[p+1]*u)*(1-d)+(n[p+i]*(1-u)+n[p+i+1]*u)*d}stoff(t){let e=new Di({vertexColors:!0,roughness:1,metalness:0}),n=this.tex,i=this.u,r=t==="eis"?1:0;return e.onBeforeCompile=a=>{a.uniforms.tF={value:n.farbe.texture},a.uniforms.tN={value:n.norm.texture},a.uniforms.zeit=i.zeit,a.uniforms.glutF={value:new zt(t==="ragnarok"?10502399:16734736)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aQ; varying vec4 vQ; varying vec3 vW, vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=aQ; vW=position; vWN=normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; float ih(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float iw(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(ih(i),ih(i+vec2(1,0)),f.x),mix(ih(i+vec2(0,1)),ih(i+vec2(1,1)),f.x),f.y); } uniform sampler2DArray tF, tN; uniform float zeit; uniform vec3 glutF; varying vec4 vQ; varying vec3 vW, vWN; vec4 gC, gN; vec3 gW;
void lage(vec2 uv,float l,float w,inout vec4 c,inout vec4 n){ vec4 a=texture(tF,vec3(uv,l)); c+=vec4(a.rgb*a.rgb,a.a)*w; n+=texture(tN,vec3(uv,l))*w; }`).replace("#include <map_fragment>",`
{ vec3 wn=normalize(vWN); float steil=smoothstep(.80,.58,wn.y), auf=smoothstep(.55,.95,vQ.y)*(1.-steil); vec2 p=vW.xz;
  float wegM=.5; vec4 c0=vec4(0.),n0=vec4(0.),c1=vec4(0.),n1=vec4(0.),cu=vec4(0.),nu=vec4(0.);
  if(auf<.99){ float gr=smoothstep(.35,.65,.5+.5*sin(p.x*.0061+sin(p.y*.0047)*2.)); lage(p/250.,0.,1.-gr*.5,c0,n0); lage(vec2(p.y,-p.x)/391.+.37,0.,gr*.5,c0,n0); lage(p/${t==="helheim"?"330.":t==="mittgard"||t==="ragnarok"?"190.":"265."},1.,1.,c1,n1);
    vec4 ce=vec4(0.),ne=vec4(0.); lage(p/310.+.21,4.,1.,ce,ne); float g1=iw(p*.0105), g2=iw(p*.034+7.), insel=smoothstep(.0,.16,g1*.7+g2*.3-${{mittgard:".56",eis:".47",jotun:".62",muspel:".5",helheim:".36",ragnarok:".5"}[t]}+(c1.a-.5)*.22); c1=mix(ce,c1,insel); n1=mix(ne,n1,insel); wegM=g2; }
  if(auf>.01){ lage(p/290.+.13,3.,1.,cu,nu); }
  // H\xF6henmischung: die h\xF6heren Steine schauen zuerst aus dem Gras
  float w=clamp((vQ.x*1.5-.25+(c1.a-c0.a)*.8-.2-(wegM-.42)*.95*(1.-smoothstep(.8,1.,vQ.x)*.55))/.5,0.,1.); vec4 cg=mix(c0,c1,w), ng=mix(n0,n1,w); cg=mix(cg,cu,auf); ng=mix(ng,nu,auf);
  vec2 nx=ng.xy*2.-1.; gW=normalize(vec3(wn.x+nx.x*1.1,wn.y,wn.z+nx.y*1.1));
  if(steil>.01){ vec3 b=pow(abs(wn),vec3(3.)); b.y=0.; b/=b.x+b.z+1e-4; vec4 cr=vec4(0.),nr=vec4(0.),t; if(b.z>.02){ t=vec4(0.); lage(vec2(vW.x,-vW.y*1.1)/170.,2.,b.z,cr,t); nr+=t; vec2 q=(t.xy/b.z*2.-1.)*b.z*steil; gW+=vec3(q.x,-q.y,0.)*1.0; } if(b.x>.02){ t=vec4(0.); lage(vec2(vW.z,-vW.y*1.1)/170.+.4,2.,b.x,cr,t); nr+=t; vec2 q=(t.xy/b.x*2.-1.)*b.x*steil; gW+=vec3(0.,-q.y,q.x)*1.0; } cg=mix(cg,cr,steil); ng=mix(ng,nr,steil); gW=normalize(gW); }
  float nass=vQ.w*(1.-vQ.y); cg.rgb*=mix(1.,.5,nass); ng.z=mix(ng.z,.25,nass*.8);
  gC=cg; gN=ng; diffuseColor.rgb*=cg.rgb; float tief=smoothstep(-12.,-120.,vW.y); diffuseColor.rgb*=1.-.85*tief; }`).replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb;").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gN.z,.12,1.);").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(gW,0.)).xyz);").replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=glutF*gN.w*gN.w*(${t==="muspel"||t==="ragnarok"?"1.6+.7*sin(zeit*1.3+vW.x*.012+vW.z*.009)":"0."});`).replace("#include <aomap_fragment>","float ao3=vQ.z*mix(.62,1.,smoothstep(.0,.55,gC.a)); reflectedLight.indirectDiffuse*=ao3; reflectedLight.directDiffuse*=mix(1.,ao3,.45); reflectedLight.indirectSpecular*=ao3*.6;")},e.customProgramCacheKey=()=>"boden"+t,e}wasser(t,e,n){let i=l=>new zt().setRGB(l[0]/255,l[1]/255,l[2]/255,Je),r=e==="muspel",a=new ia(1,48).rotateX(-Math.PI/2),o=l=>new Ge({transparent:!1,blending:Sr,blendSrc:va,blendDst:Fs,depthWrite:!1,uniforms:{zeit:this.u.zeit,A:{value:i(l?n.pit:n.low)},B:{value:i(l?n.pg:n.foam)},art:{value:l?1:r?2:0},glut:{value:r?1:0}},vertexShader:"varying vec2 vP; varying vec3 vW; void main(){ vP=position.xz; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vP; varying vec3 vW; uniform vec3 A,B; uniform float zeit,glut; uniform int art;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){ float r=length(vP); if(r>1.) discard; vec2 p=vW.xz*.03; float a=n(p*1.5+vec2(zeit*.25,zeit*.12)), b=n(p*3.1-vec2(zeit*.3,-zeit*.2)), k=a*.6+b*.4; vec3 col; float al;
  if(art==0){ float gl=smoothstep(.66,.72,k)*.55, sch=smoothstep(.80,.9,r+(k-.5)*.14)*(1.-smoothstep(.95,1.,r)); col=A*(.55+.7*k)+vec3(.8,.95,1.)*gl*.55; col=mix(col,B,sch*.7); al=mix(.72,.9,sch)*(1.-smoothstep(.96,1.,r)); }
  else if(art==2){ float g2=smoothstep(.45,.75,k); col=mix(vec3(.5,.05,.01),vec3(2.6,1.0,.18),g2*g2); al=1.-smoothstep(.95,1.,r); }
  else { float g2=smoothstep(.4,.85,k); col=glut>.5? mix(vec3(.7,.08,.01),vec3(3.2,1.3,.2),g2) : mix(A*.35,B*1.3,g2*g2*(.6+.4*sin(zeit+vW.x*.02))); al=1.; }
  gl_FragColor=vec4(col,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.wm=[o(!1),o(!0)],this.wg=a;for(let l of t){if(l.k==="hill")continue;let c=l.k==="pit",h=new Te(a,this.wm[c?1:0]);h.position.set(l.x,c?-95:-7,l.y+(c?4:0)),h.scale.set(l.rx*(c?1:1.02),1,l.ry*(c?1:1.02)),h.renderOrder=1,this.grp.add(h)}}weg(){this.grp&&(this.sz.remove(this.grp),this.grp.traverse(t=>{t.geometry&&t.geometry!==this.wg&&t.geometry.dispose()}),this.wg.dispose(),this.mat.dispose(),this.wm.forEach(t=>t.dispose()),this.tex.weg(),this.grp=null)}};var Ir=H,Jh=Math.PI*2,kt=s=>s instanceof zt?s:Array.isArray(s)?new zt(s[0],s[1],s[2]):new zt(s),Ve=s=>()=>(s=s*16807%2147483647,s/2147483647),xe=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.k=[],this.ix=[]}add(t,e={}){e.flach&&(t=t.index?t.toNonIndexed():t,t.computeVertexNormals());let n=new ue,i=new Be;e.dreh&&i.setFromEuler(new kn(...e.dreh,e.folge||"XYZ")),e.quat&&i.copy(e.quat);let r=e.gr==null?[1,1,1]:typeof e.gr=="number"?[e.gr,e.gr,e.gr]:e.gr;n.compose(new Ir(...e.pos||[0,0,0]),i,new Ir(...r)),e.mat&&n.premultiply(e.mat);let a=new Zt().getNormalMatrix(n),o=t.attributes.position,l=t.attributes.normal,c=kt(e.farbe??16777215),h=this.p.length/3,u=new Ir,d=new Ir,p=Array.isArray(e.kn)?e.kn:[e.kn|0,e.kn|0],f=new zt,v=n.determinant()<0;for(let _=0;_<o.count;_++){u.fromBufferAttribute(o,_),d.fromBufferAttribute(l,_);let b=u.x,y=u.y,w=u.z;u.applyMatrix4(n),d.applyMatrix3(a).normalize(),this.p.push(u.x,u.y,u.z),this.n.push(d.x,d.y,d.z),f.copy(c),e.fk&&e.fk(u.x,u.y,u.z,f,b,y,w),this.c.push(f.r,f.g,f.b),this.m.push(e.rau??.8,e.met||0,e.glut||0),this.k.push(p[0],p[1],e.w?Math.min(1,Math.max(0,e.w(u.x,u.y,u.z))):0)}let m=t.index,g=m?m.count:o.count;for(let _=0;_<g;_+=3){let b=m?m.getX(_):_,y=m?m.getX(_+1):_+1,w=m?m.getX(_+2):_+2;v?this.ix.push(h+b,h+w,h+y):this.ix.push(h+b,h+y,h+w)}return this}zwei(t){return t(1),t(-1),this}gestalt(t,e){let n=this.p.length/3,i=[0,0,0],r=(a,o,l,c,h)=>{let u=t[a*3],d=t[a*3+1],p=t[a*3+2],f=1,v=1,m=1,g=0;if(a===2)f=v=m=e.kopf;else if(a===5||a===8)f=v=m=e.hand;else if(a===4||a===7)f=m=e.arm;else if(a===3||a===6)f=m=1+(e.arm-1)*.6;else if(a===10||a===12)f=m=e.fuss;else if(a<2){let _=1-e.taille*Math.exp(-(((l-44.5)/5)**2));i[0]+=h*o*(_-1),i[2]+=h*c*(_-1);return}a>2&&a<9&&(g=(a<6?-1:1)*e.breit),i[0]+=h*((o-u)*(f-1)+g),i[1]+=h*(l-d)*(v-1),i[2]+=h*(c-p)*(m-1)};for(let a=0;a<n;a++){let o=this.p[a*3],l=this.p[a*3+1],c=this.p[a*3+2],h=this.k[a*3+2]||0;i[0]=i[1]=i[2]=0,r(this.k[a*3],o,l,c,1-h),h>0&&r(this.k[a*3+1],o,l,c,h),this.p[a*3]+=i[0],this.p[a*3+1]+=i[1],this.p[a*3+2]+=i[2]}for(let a=3;a<9;a++)t[a*3]+=(a<6?-1:1)*e.breit;return this}geo(){let t=new ve;t.setAttribute("position",new qt(this.p,3));let e=new Int8Array(this.n.length);this.n.forEach((a,o)=>e[o]=Math.round(a*127)),t.setAttribute("normal",new Ce(e,3,!0));let n=new Uint16Array(this.c.length);this.c.forEach((a,o)=>n[o]=Math.min(65535,Math.round(Math.max(0,a)*65535))),t.setAttribute("color",new Ce(n,3,!0));let i=new Uint8Array(this.m.length/3*4);for(let a=0;a<this.m.length/3;a++)i[a*4]=this.m[a*3]*255,i[a*4+1]=this.m[a*3+1]*255,i[a*4+2]=Math.min(255,this.m[a*3+2]*64);t.setAttribute("aM",new Ce(i,4,!0));let r=new Uint8Array(this.k.length/3*4);for(let a=0;a<this.k.length/3;a++)r[a*4]=this.k[a*3],r[a*4+1]=this.k[a*3+1],r[a*4+2]=Math.round(this.k[a*3+2]*255);return t.setAttribute("aK",new Ce(r,4,!1)),t.setIndex(this.p.length/3>65535?new Ts(this.ix,1):new ws(this.ix,1)),t.computeBoundingSphere(),t}get dreiecke(){return this.ix.length/3}},_e=(s=1,t=14)=>new Cn(s,t,Math.max(5,Math.round(t*.7))),$e=(s,t,e,n=12,i=!1)=>new vn(s,t,e,n,1,i),Se=(s,t,e=8)=>new Cs(s,t,e,1),Fe=(s,t,e=20,n=8,i=Jh)=>new pa(s,t,n,e,i),Pr=(s,t=18,e=0,n=Jh)=>new da(s.map(([i,r])=>new dt(i,r)),t,e,n);function pe(s,t,e,n=.12){let i=new Pi,r=s/2-n,a=t/2-n;i.moveTo(-r,-a),i.lineTo(r,-a),i.lineTo(r,a),i.lineTo(-r,a),i.closePath();let o=new Zi(i,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:1,steps:1});return o.translate(0,0,-(e-2*n)/2),o}function mn(s,t,e){s.reduce((o,l,c)=>{let h=s[(c+1)%s.length];return o+l[0]*h[1]-h[0]*l[1]},0)<0&&(s=s.slice().reverse());let n=s.length,i=e||s.reduce((o,l)=>[o[0]+l[0]/n,o[1]+l[1]/n],[0,0]),r=[];for(let o of[1,-1])for(let l=0;l<n;l++){let c=s[l],h=s[(l+1)%n],u=[i[0],i[1],o*t/2];o>0?r.push(...u,...c,0,...h,0):r.push(...u,...h,0,...c,0)}let a=new ve;return a.setAttribute("position",new qt(r,3)),a.computeVertexNormals(),a}function as(s,t,e=.25,n=1){let i=new Pi;s.forEach((a,o)=>a.length===4?i.quadraticCurveTo(a[0],a[1],a[2],a[3]):o?i.lineTo(a[0],a[1]):i.moveTo(a[0],a[1])),i.closePath();let r=new Zi(i,{depth:Math.max(.01,t-2*e),bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:1,steps:1,curveSegments:n*6});return r.translate(0,0,-(t-2*e)/2),r}function Ie(s,t,e=8,n=0){let i=new _r(s.map(p=>new Ir(...p))),r=n||s.length*4,a=i.computeFrenetFrames(r,!1),o=[],l=[],c=[],h=p=>{let f=p*(t.length-1),v=Math.min(t.length-2,Math.floor(f));return t[v]+(t[v+1]-t[v])*(f-v)},u=new Ir;for(let p=0;p<=r;p++){let f=p/r,v=i.getPoint(f),m=h(f);for(let g=0;g<e;g++){let _=g/e*Jh;u.copy(a.normals[p]).multiplyScalar(Math.cos(_)).addScaledVector(a.binormals[p],Math.sin(_)),o.push(v.x+u.x*m,v.y+u.y*m,v.z+u.z*m),l.push(u.x,u.y,u.z)}}for(let p=0;p<r;p++)for(let f=0;f<e;f++){let v=p*e+f,m=p*e+(f+1)%e,g=v+e,_=m+e;c.push(v,m,g,m,_,g)}for(let[p,f]of[[0,1],[r,-1]]){let v=i.getPoint(p/r),m=i.getTangent(p/r),g=o.length/3;o.push(v.x-m.x*f*h(p/r)*.4,v.y-m.y*f*h(p/r)*.4,v.z-m.z*f*h(p/r)*.4),l.push(-m.x*f,-m.y*f,-m.z*f);for(let _=0;_<e;_++){let b=p*e+_,y=p*e+(_+1)%e;f>0?c.push(g,y,b):c.push(g,b,y)}}let d=new ve;return d.setAttribute("position",new qt(o,3)),d.setAttribute("normal",new qt(l,3)),d.setIndex(c),d}function os(s,t=10,e=12,n=.35){let i=[],r=[],a=t+1;for(let f=0;f<=e;f++)for(let v=0;v<=t;v++)i.push(...s(v/t,f/e));let o=new ve;o.setAttribute("position",new qt(i,3));for(let f=0;f<e;f++)for(let v=0;v<t;v++){let m=f*a+v;r.push(m,m+a,m+1,m+1,m+a,m+a+1)}o.setIndex(r),o.computeVertexNormals();let l=o.attributes.normal.array,c=i.length/3,h=i.slice(),u=Array.from(l);for(let f=0;f<c;f++)h.push(i[f*3]-l[f*3]*n,i[f*3+1]-l[f*3+1]*n,i[f*3+2]-l[f*3+2]*n),u.push(-l[f*3],-l[f*3+1],-l[f*3+2]);let d=r.slice();for(let f=0;f<r.length;f+=3)d.push(r[f]+c,r[f+2]+c,r[f+1]+c);let p=new ve;return p.setAttribute("position",new qt(h,3)),p.setAttribute("normal",new qt(u,3)),p.setIndex(d),p}function e_(s,t=1,e={}){let n=s.map(L=>{let[U,P,O,z,X]=L,J=L[L.length-1]&&L[L.length-1].constructor===Object?L[L.length-1]:{},nt=J.s??e.s??1.5,K,W,tt,ot=B=>Array.isArray(B)?new ue().makeRotationFromEuler(new kn(...B)).transpose().elements:null;if(U==="k"){let B=O[0]-P[0],Z=O[1]-P[1],rt=O[2]-P[2],Ct=B*B+Z*Z+rt*rt||1e-6,mt=typeof X=="number"?X:z;K=(It,Q,lt)=>{let ft=It-P[0],At=Q-P[1],gt=lt-P[2],Vt=Math.min(1,Math.max(0,(ft*B+At*Z+gt*rt)/Ct));return Math.hypot(ft-B*Vt,At-Z*Vt,gt-rt*Vt)-(z+(mt-z)*Vt)};let Pt=Math.max(z,mt);W=[0,1,2].map(It=>Math.min(P[It],O[It])-Pt),tt=[0,1,2].map(It=>Math.max(P[It],O[It])+Pt)}else if(U==="e"){let B=ot(z),Z=Math.max(...O),rt=Math.min(...O);K=(Ct,mt,Pt)=>{let It=Ct-P[0],Q=mt-P[1],lt=Pt-P[2];if(B){let gt=B[0]*It+B[4]*Q+B[8]*lt,Vt=B[1]*It+B[5]*Q+B[9]*lt,Bt=B[2]*It+B[6]*Q+B[10]*lt;It=gt,Q=Vt,lt=Bt}let ft=Math.hypot(It/O[0],Q/O[1],lt/O[2]),At=Math.hypot(It/(O[0]*O[0]),Q/(O[1]*O[1]),lt/(O[2]*O[2]));return At<1e-6?-rt:ft*(ft-1)/At},W=P.map(Ct=>Ct-Z),tt=P.map(Ct=>Ct+Z)}else{let B=ot(X),Z=Math.hypot(...O)+z;K=(rt,Ct,mt)=>{let Pt=rt-P[0],It=Ct-P[1],Q=mt-P[2];if(B){let lt=B[0]*Pt+B[4]*It+B[8]*Q,ft=B[1]*Pt+B[5]*It+B[9]*Q,At=B[2]*Pt+B[6]*It+B[10]*Q;Pt=lt,It=ft,Q=At}return Pt=Math.abs(Pt)-O[0]+z,It=Math.abs(It)-O[1]+z,Q=Math.abs(Q)-O[2]+z,Math.hypot(Math.max(Pt,0),Math.max(It,0),Math.max(Q,0))+Math.min(0,Math.max(Pt,It,Q))-z},W=P.map(rt=>rt-Z),tt=P.map(rt=>rt+Z)}return{fn:K,k:nt,mi:W,ma:tt,minus:J.minus,kn:J.kn??e.kn??0,f:J.farbe?kt(J.farbe):null}}),i=n.filter(L=>!L.minus),r=[0,1,2].map(L=>Math.min(...i.map(U=>U.mi[L]))-2*t),a=[0,1,2].map(L=>Math.max(...i.map(U=>U.ma[L]))+2*t),o=[0,1,2].map(L=>Math.ceil((a[L]-r[L])/t)+2),l=6,c=o.map(L=>Math.ceil(L/l)),h=o[0],u=o[0]*o[1],d=new Float32Array(u*o[2]).fill(99),p=e.stoer,f=(L,U,P)=>{if(P<=0)return Math.min(L,U);let O=Math.max(P-Math.abs(L-U),0)/P;return Math.min(L,U)-O*O*P*.25},v=[];for(let L=0;L<c[2];L++)for(let U=0;U<c[1];U++)for(let P=0;P<c[0];P++){let O=r[0]+(P+.5)*l*t,z=r[1]+(U+.5)*l*t,X=r[2]+(L+.5)*l*t,J=l*t*.9+t;v.length=0;let nt=99;for(let K of n){let W=K.fn(O,z,X);K.minus||(nt=Math.min(nt,W)),W<J*1.6+K.k*2&&v.push(K)}if(!(nt>J*1.6+3))for(let K=L*l;K<Math.min(o[2],(L+1)*l);K++)for(let W=U*l;W<Math.min(o[1],(U+1)*l);W++)for(let tt=P*l;tt<Math.min(o[0],(P+1)*l);tt++){let ot=r[0]+tt*t,B=r[1]+W*t,Z=r[2]+K*t,rt=99;for(let Ct of v)rt=Ct.minus?-f(-rt,Ct.fn(ot,B,Z),Ct.k):f(rt,Ct.fn(ot,B,Z),Ct.k);p&&(rt+=p(ot,B,Z)),d[K*u+W*h+tt]=rt}}let m=new Int32Array(d.length).fill(-1),g=[],_=[],b=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],y=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],w=new Float32Array(8);for(let L=0;L<o[2]-1;L++)for(let U=0;U<o[1]-1;U++)for(let P=0;P<o[0]-1;P++){let O=L*u+U*h+P,z=0;for(let W=0;W<8;W++){let tt=b[W];w[W]=d[O+tt[0]+tt[1]*h+tt[2]*u],w[W]<0&&z++}if(!z||z===8)continue;let X=0,J=0,nt=0,K=0;for(let[W,tt]of y)if(w[W]<0!=w[tt]<0){let ot=w[W]/(w[W]-w[tt]);X+=b[W][0]+(b[tt][0]-b[W][0])*ot,J+=b[W][1]+(b[tt][1]-b[W][1])*ot,nt+=b[W][2]+(b[tt][2]-b[W][2])*ot,K++}m[O]=g.length/3,g.push(r[0]+(P+X/K)*t,r[1]+(U+J/K)*t,r[2]+(L+nt/K)*t)}let S=(L,U,P,O,z)=>{L<0||U<0||P<0||O<0||(z?_.push(L,U,P,L,P,O):_.push(L,P,U,L,O,P))};for(let L=1;L<o[2]-1;L++)for(let U=1;U<o[1]-1;U++)for(let P=1;P<o[0]-1;P++){let O=L*u+U*h+P,z=d[O]<0;z!==d[O+1]<0&&S(m[O-h-u],m[O-u],m[O],m[O-h],z),z!==d[O+h]<0&&S(m[O-1-u],m[O-1],m[O],m[O-u],z),z!==d[O+u]<0&&S(m[O-1-h],m[O-h],m[O],m[O-1],z)}let x=(L,U,P)=>{let O=99;for(let z of n)O=z.minus?-f(-O,z.fn(L,U,P),z.k):f(O,z.fn(L,U,P),z.k);return p?O+p(L,U,P):O},M=g.length/3,F=[],I=new Uint8Array(M*2),D=new Float32Array(M),R=new Float32Array(M*3).fill(-1),E=t*.5;for(let L=0;L<M;L++){let U=g[L*3],P=g[L*3+1],O=g[L*3+2],z=x(U+E,P,O)-x(U-E,P,O),X=x(U,P+E,O)-x(U,P-E,O),J=x(U,P,O+E)-x(U,P,O-E),nt=Math.hypot(z,X,J)||1;F.push(z/nt,X/nt,J/nt);let K=null,W=99,tt=null,ot=99,B=null,Z=99;for(let Ct of i){let mt=Ct.fn(U,P,O);mt<Z&&(Z=mt,B=Ct.f),K&&Ct.kn===K.kn?(W=Math.min(W,mt),mt<=W&&(K=Ct)):mt<W?(K&&(tt=K,ot=W),K=Ct,W=mt):tt&&Ct.kn===tt.kn?ot=Math.min(ot,mt):mt<ot&&(tt=Ct,ot=mt)}I[L*2]=K.kn,I[L*2+1]=tt?tt.kn:K.kn;let rt=e.weichheit||4;D[L]=tt?Math.max(0,.5-(ot-W)/(2*rt)):0,B&&(R[L*3]=B.r,R[L*3+1]=B.g,R[L*3+2]=B.b)}let C=new ve;return C.setAttribute("position",new qt(g,3)),C.setAttribute("normal",new qt(F,3)),C.setIndex(_),C.userData={kn:I,w:D,fa:R},C}function Ht(s,t,e={}){let n=e_(t,e.zelle||1,e),i=s.p.length/3,r=n.attributes.position.array,a=n.attributes.normal.array,{kn:o,w:l,fa:c}=n.userData,h=kt(e.farbe??16777215),u=new zt;for(let d=0;d<r.length/3;d++)s.p.push(r[d*3],r[d*3+1],r[d*3+2]),s.n.push(a[d*3],a[d*3+1],a[d*3+2]),c[d*3]>=0?u.setRGB(c[d*3],c[d*3+1],c[d*3+2],Es):u.copy(h),e.fk&&e.fk(r[d*3],r[d*3+1],r[d*3+2],u),s.c.push(u.r,u.g,u.b),s.m.push(e.rau??.75,e.met||0,e.glut||0),s.k.push(o[d*2],o[d*2+1],l[d]);for(let d of n.index.array)s.ix.push(i+d);return s}var ls=(s,t,e,n)=>n.copy(kt(s)).lerp(kt(t),e);function tc(s,t,e,n,i,r,a={}){let o=new xe,l=Ve(e),c=new Li(1,a.fein??2),h=c.attributes.position,u=Array.from({length:9},()=>{let p=l()*6.283,f=l()*1.6-.5;return new H(Math.cos(p),f,Math.sin(p)).normalize().multiplyScalar(1)}),d=new H;for(let p=0;p<h.count;p++){d.fromBufferAttribute(h,p);let f=1;for(let v of u){let m=d.dot(v);m>.01&&(f=Math.min(f,.8/m))}d.multiplyScalar(f),h.setXYZ(p,d.x*s,Math.max(-.25,d.y)*s*t,d.z*s)}if(o.add(c,{flach:!0,rau:a.rau??.9,glut:0,fk:(p,f,v,m)=>{let g=Math.min(1,Math.max(0,f/(s*t)*.6+.35));ls(n,i,g,m)}}),r){let p=o.n;for(let f=0;f<o.p.length/3;f++)if(p[f*3+1]>.62){let v=kt(r);o.c[f*3]=v.r,o.c[f*3+1]=v.g,o.c[f*3+2]=v.b}}return o}function bd(s,t,e,n){let i=new xe,r=Ve(n);i.add($e(2.6,5,34,7),{pos:[0,16,0],farbe:4862756,rau:.95});let a=[[26,40,34],[52,34,28],[76,27,24],[98,18,20],[116,10,17]];for(let[o,l,c]of a){let u=[],d=new ve,p=r()*6;for(let f=0;f<11;f++){let v=p+f/11*6.283,m=p+(f+1)/11*6.283,g=(v+m)/2,_=l*(.88+r()*.24),b=[Math.cos(g)*_,o-5-r()*4,Math.sin(g)*_],y=[Math.cos(v)*l*.62,o+3,Math.sin(v)*l*.62],w=[Math.cos(m)*l*.62,o+3,Math.sin(m)*l*.62],S=[0,o+c,0];u.push(...S,...b,...y,...S,...w,...b,...y,...b,0,o+4,0,...b,...w,0,o+4,0)}d.setAttribute("position",new qt(u,3)),d.computeVertexNormals(),i.add(d,{rau:.95,fk:(f,v,m,g)=>{let _=Math.hypot(f,m)/l;ls(s,t,Math.min(1,_*.95+v/130*.35),g),e&&_<.99&&_>.2&&v>o+1&&g.lerp(kt(16055039),.86),e&&_<=.2&&g.lerp(kt(16777215),.9)}})}for(let o=0;o<i.p.length/3;o++){if(i.p[o*3+1]<20)continue;let l=Math.hypot(i.p[o*3],i.p[o*3+2])||1;for(let[h,u]of[[0,i.p[o*3]/l*.7],[1,.55],[2,i.p[o*3+2]/l*.7]])i.n[o*3+h]=i.n[o*3+h]*.45+u*.55;let c=Math.hypot(i.n[o*3],i.n[o*3+1],i.n[o*3+2]);for(let h=0;h<3;h++)i.n[o*3+h]/=c}return i}function ec(s,t,e,n={}){let i=new xe,r=Ve(e),a=n.busch?0:46;if(!n.busch){i.add(Ie([[0,-4,0],[1,20,1],[-1,46,0]],[8,5.5,4],8),{farbe:5718061,rau:.95});for(let l of[1,-1])i.add(Ie([[0,30,0],[l*11,46,l*5],[l*19,56,l*7]],[3.4,2.4,1.5],6),{farbe:5718061,rau:.95})}let o=n.busch?[[0,8,0,13],[11,6,5,9],[-10,6,6,10],[2,6,-10,9],[4,15,2,8]]:[[-19,58,4,19],[20,60,6,20],[0,54,17,18],[2,58,-17,18],[-9,78,2,20],[12,80,-3,18],[0,95,2,14]];for(let[l,c,h,u]of o){let d=new Li(u,1),p=d.attributes.position,f=new Map;for(let m=0;m<p.count;m++){let g=[p.getX(m),p.getY(m),p.getZ(m)].map(b=>b.toFixed(2)).join();f.has(g)||f.set(g,.84+r()*.34);let _=f.get(g);p.setXYZ(m,p.getX(m)*_,p.getY(m)*_*.86,p.getZ(m)*_)}i.add(d,{pos:[l,c,h],flach:!0,rau:.95,fk:(m,g,_,b)=>{ls(s,t,Math.min(1,Math.max(0,(g-c)/u*.45+.42+(g-a)/160)),b)}});let v=i.p.length/3-p.count;for(let m=v;m<i.p.length/3;m++){let g=[i.p[m*3]-l,i.p[m*3+1]-c,i.p[m*3+2]-h],_=Math.hypot(...g);for(let b=0;b<3;b++)i.n[m*3+b]=i.n[m*3+b]*.5+g[b]/_*.5}}return i}function Kh(s,t,e,n){let i=new xe,r=Ve(n);for(let[a,o,l,c,h,u]of[[0,0,74,10,0,.05],[11,5,46,7,.25,-.3],[-11,4,52,7.5,.1,.32],[3,-10,38,6,-.35,0],[-4,11,28,5.5,.4,.1]]){let d=new vn(c*.8,c,l*.72,6,1);d.translate(0,l*.36,0);let p=new Cs(c*.8,l*.28,6,1);p.translate(0,l*.86,0);for(let f of[d,p])i.add(f,{flach:!0,pos:[a,-3,o],dreh:[h,r()*3,u],rau:.16,met:.05,glut:e*.3,fk:(v,m,g,_)=>ls(s,t,Math.min(1,m/l),_)})}return i}function Zh(s,t,e){let n=new xe,i=Ve(e);n.add(Ie([[0,-4,0],[3,22,1],[-2,48,-1],[4,76,2]],[8,5,3.6,1.2],8),{farbe:s,rau:.95});for(let[r,a,o,l]of[[30,1,.3,30],[40,-1,.2,32],[52,.7,-.7,24],[60,-.6,.8,22],[24,-.5,-.9,20]]){let c=[a*l,r+l*.75,o*l],h=[a*l*.55,r+l*.28,o*l*.55];n.add(Ie([[0,r,0],h,c],[2.8,1.9,.5],6),{farbe:s,rau:.95}),n.add(Ie([h,[h[0]+o*9,h[1]+13,h[2]-a*9],[h[0]+o*13,h[1]+25,h[2]-a*13]],[1.4,.9,.3],5),{farbe:s,rau:.95}),t&&n.add(_e(1.7,6),{pos:c,farbe:t,glut:3})}return n}function nc(s,t,e,n,i){let r=new xe,a=Ve(n),o=(u,d,p,f)=>ls(s,t,Math.min(1,d/90+.1+a()*.12),f);r.add(pe(30,9,30,1.5),{pos:[0,3,0],fk:o,rau:.85}),r.add(pe(24,7,24,1.5),{pos:[0,10,0],fk:o,rau:.85});let l=i?52:74,c=new vn(8.6,10,l,14,6),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=Math.atan2(h.getZ(u),h.getX(u)),p=1-.07*Math.pow(Math.abs(Math.sin(d*7)),2),f=h.getY(u);i&&f>l/2-1&&(f+=Math.sin(d*2+1)*7+a()*3),h.setXYZ(u,h.getX(u)*p,f,h.getZ(u)*p)}if(c.computeVertexNormals(),r.add(c,{pos:[0,13+l/2,0],fk:o,rau:.85}),i||(r.add(pe(25,7,25,1.5),{pos:[0,90,0],fk:o,rau:.85}),r.add(pe(20,5,20,1),{pos:[0,84,0],fk:o,rau:.85})),e)for(let u=0;u<4;u++)for(let[d,p,f,v]of[[0,-9,0,9],[0,2,5,8],[0,-3,5,3]].slice(0,1+(u+n)%3)){let m=Math.hypot(f-d,v-p);r.add(pe(1.7,m,1,.2),{pos:[(d+f)/2,(i?36:46)+u%2*12+(p+v)/2,9.4],dreh:[0,0,Math.atan2(d-f,v-p)],mat:new ue().makeRotationY(u*1.571),farbe:e,glut:2.6})}return r}function n_(){let s=new xe;return s.add(as([[-13,0],[13,0],[13,26],[13,41,0,42],[-13,41,-13,26]],7,1.1,2),{dreh:[-.07,.12,.05],farbe:9148308,rau:.9,fk:(t,e,n,i)=>i.multiplyScalar(.6+e/60)}),s.add(pe(3,19,1.6,.3),{pos:[1.2,23,4.2],dreh:[-.07,.12,.05],farbe:5134936}),s.add(pe(12,3,1.6,.3),{pos:[1.2,27,4.3],dreh:[-.07,.12,.05],farbe:5134936}),s.add(_e(1,9),{gr:[17,4.5,13],pos:[0,0,9],farbe:4608063,rau:1}),s}function i_(){let s=new xe;return s.add(mn([[-3.4,-8],[3.4,-8],[3.1,42],[-3.1,42]],2.4),{dreh:[.12,.5,.2],farbe:11187394,met:.9,rau:.35}),s.add(pe(18,3.4,3.6,.8),{pos:[-8.4,42,4.4],dreh:[.12,.5,.2],farbe:11569732,met:.8,rau:.4}),s.add($e(1.6,1.6,13,8),{pos:[-10,50,5],dreh:[.12,.5,.2],farbe:5718061}),s.add(_e(2.6,8),{pos:[-11.6,57,5.8],farbe:11569732,met:.8,rau:.4}),s.add(_e(1,8),{gr:[11,4,9],pos:[0,0,0],farbe:6116934,rau:1}),s}function Td(s,t){let e=new xe;for(let n=0;n<3;n++){let i=n*2.094+.4;e.add(Ie([[Math.cos(i)*15,-2,Math.sin(i)*15],[Math.cos(i)*7,15,Math.sin(i)*7],[Math.cos(i)*13,30,Math.sin(i)*13]],[2,1.7,1.9],6),{farbe:5591118,met:.8,rau:.5})}return e.add(Pr([[0,22],[8,23],[14.5,29],[16,35],[14.4,35],[12.5,30],[0,28]],18),{farbe:7169116,met:.8,rau:.45}),Ad(e,t,0,32,0,1.35),e}function Ad(s,t,e,n,i,r){let a=kt(t).lerp(kt(16777215),.35),o=Ve(3);for(let l=0;l<7;l++){let c=l*.9,h=l?4.6*r:0,u=(l?9+o()*7:22)*r;s.add(Ie([[e+Math.cos(c)*h,n-2,i+Math.sin(c)*h],[e+Math.cos(c+.5)*h*.9,n+u*.45,i+Math.sin(c+.5)*h*.9],[e+Math.cos(c+1)*h*.35,n+u,i+Math.sin(c+1)*h*.35]],[(l?2.6:4.4)*r,(l?2:3.1)*r,.1],6),{farbe:l%3===0?a:t,glut:l%3===0?2.6:1.9})}}function s_(s,t,e,n){let i=new xe,r=Ve(s),[a,o,l]=t;for(let c=0;c<2+s%2;c++){let h=-24+c%2*-5;for(;h<22;){let u=10+r()*7,d=9+r()*2.4;if(c===2&&r()<.5){h+=u;continue}c===1&&r()<.13||i.add(pe(u-.6,d,12.5-c*1.6+r()*2,1.7),{pos:[h+u/2,d/2-3+c*9.6,(r()-.5)*1.8],dreh:[(r()-.5)*.08,(r()-.5)*.14,(r()-.5)*.09],rau:.92,fk:(p,f,v,m)=>{let g=Math.min(1,Math.max(0,(f+3)/30));ls(a,o,g*.8+h*7%3*.06,m),f>d-4.2+c*9.6&&Math.sin(p*.7+v*.9+s)>-.25&&m.lerp(kt(l),.8)}}),h+=u}}return e&&(i.add(pe(11,40,11,1.8),{pos:[0,17,0],rau:.9,fk:(c,h,u,d)=>ls(a,o,Math.min(1,h/40+.2),d)}),i.add(pe(14,5,14,1.4),{pos:[0,38,0],rau:.9,farbe:o}),i.add(Pr([[0,40],[5,41],[8,46],[8.6,50],[7,50],[0,46]],12),{farbe:4866624,met:.7,rau:.5}),Ad(i,n,0,48,0,.95)),i}var r_={mittgard:[3948872,8160396,6064692],eis:[5666958,11061980,16055039],jotun:[5917758,10521712,9079880],muspel:[2760738,6047812,4860448],helheim:[3029564,7110266,3963484],ragnarok:[3484230,7890576,6962326]};function a_(s){let t=new xe,e=Ve(s);for(let n=0;n<11;n++){let i=n,r=i*2.4,a=Math.sqrt(i)*8.4,o=62*(1-i/15)*(.7+e()*.5),l=new vn(7.4,7.9,o,6,1);t.add(l,{flach:!0,pos:[Math.cos(r)*a,o/2-5,Math.sin(r)*a],dreh:[0,e()*.3,0],rau:.75,fk:(c,h,u,d)=>ls(2300445,7034194,Math.min(1,Math.max(0,h/o)),d)})}return t}var o_=(s,t)=>()=>Td(s,t),Sd={pine:()=>bd(1059100,4885054,0,5),leaf:()=>ec(1719580,8829002,9),snowpine:()=>bd(2314332,7975869,1,7),rock:()=>tc(28,.95,3,3883854,10134446),mossrock:()=>tc(26,.85,11,4144435,9868160,7246920),icerock:()=>tc(28,.9,17,4949672,13495030,16252159,{rau:.35}),basalt:()=>a_(5),purprock:()=>tc(27,1.1,23,3351359,9795238),ice3:()=>Kh(6271196,15268095,.12,3),obsid:()=>Kh(1314066,5521738,0,8),violet:()=>Kh(5975964,14727423,1.5,6),dead:()=>Zh(5062713,0,4),char:()=>Zh(2891808,16742944,6),ghosttree:()=>Zh(6254186,7208888,8),pillar:()=>nc(6249298,12894130,0,2,!0),runepillar:()=>nc(4410199,10529206,7658751,3),hellpillar:()=>nc(3490374,9149336,7208884,5),purpillar:()=>nc(4075852,10257576,13138175,4,!0),grave:n_,sword:i_,bush:()=>ec(2445355,8829534,21,{busch:1}),icebush:()=>ec(8235200,16055295,22,{busch:1}),drybush:()=>ec(5525548,12103272,23,{busch:1}),bowl:o_(0,16748592)},Ed={mittgard:16747048,eis:8049919,jotun:16747048,muspel:16738840,helheim:5832608,ragnarok:12611839},l_={pine:1,leaf:1.2,snowpine:.8,bush:.9,icebush:.5,drybush:.8,dead:.3,char:.3,ghosttree:.5};function wd(s,t={}){let e=(r,a)=>{r.uniforms.zeit=s.zeit,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float zeit; attribute vec4 aM; attribute vec2 aI; varying vec3 vM, vR; varying float vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vR=position*instanceMatrix[1][1]; vM=aM.xyz; vA=aI.y; { float w=aI.x*max(0.,transformed.y)*.00034*transformed.y; vec3 o=instanceMatrix[3].xyz; float t=zeit*1.15+o.x*.011+o.z*.013; transformed.x+=(sin(t)+.4*sin(t*2.7+transformed.y*.06))*w; transformed.z+=cos(t*.8)*w*.6; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vM, vR; varying float vA; float zh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float zn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(zh(i),zh(i+vec3(1,0,0)),f.x),mix(zh(i+vec3(0,1,0)),zh(i+vec3(1,1,0)),f.x),f.y),mix(mix(zh(i+vec3(0,0,1)),zh(i+vec3(1,0,1)),f.x),mix(zh(i+vec3(0,1,1)),zh(i+vec3(1,1,1)),f.x),f.y),f.z); } float bay(vec2 p){ p=mod(floor(p),4.); float a=mod(p.x*2.+p.y*3.+floor(p.y*.5)*p.x,4.), b=mod(p.x+p.y*2.,4.); return (a*4.+b+.5)/16.; }`).replace("#include <map_fragment>","if(vA<bay(gl_FragCoord.xy)) discard;"),a||(r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float gruen=smoothstep(.0,.06,vColor.g-max(vColor.r,vColor.b)*1.02); float z1=zn(vR*.16), z2=zn(vR*vec3(.42,.5,.42)), z3=zn(vR*1.1); float zhoehe=mix(.8*z1+.5*z2+.16*z3,1.3*z2+.7*z3,gruen); diffuseColor.rgb*=mix(.72+.36*z1+.22*z2,.5+.62*z2+.42*z3,gruen);`).replace("#include <normal_fragment_maps>","{ vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition), R1=cross(py,normal), R2=cross(normal,px); float de=dot(px,R1)*faceDirection; vec2 dh=vec2(dFdx(zhoehe),dFdy(zhoehe))*1.5; normal=normalize(abs(de)*normal-sign(de)*(dh.x*R1+dh.y*R2)); }").replace("#include <roughnessmap_fragment>","float roughnessFactor=max(.05,vM.x);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vColor.rgb*(.18+.82*vColor.rgb)*vM.z*2.7;"))},n=new Di({vertexColors:!0,side:t.beid?Pn:xi}),i=new $i({side:Pn});return n.onBeforeCompile=r=>e(r,!1),i.onBeforeCompile=r=>e(r,!0),n.customProgramCacheKey=()=>"kul"+(t.beid?1:0),i.customProgramCacheKey=()=>"kulT",[n,i]}var ic=class{constructor(t,e,n,i){this.sz=t,this.g=e,this.w=n,this.opt=i,this.u=n.u,[this.mat,this.tie]=wd(this.u),this.ar={},this.M=new ue,this.Q=new Be,this.P=new H,this.S=new H,this.Y=new H(0,1,0),this.gras=null}art(t){let e=t==="bowl"||t.startsWith("mauer"),n=e?t+this.w.art:t;if(this.ar[n])return this.ar[n];let i=(t==="bowl"?()=>Td(0,Ed[this.w.art]):t.startsWith("mauer")?()=>s_(+t[5],r_[this.w.art],t[5]==="9",Ed[this.w.art]):Sd[t]||Sd.rock)(),r=i.geo(),a=t==="bowl"?60:260,o=new Rs(r,this.mat,a);return r.setAttribute("aI",new An(new Float32Array(a*2),2)),r.attributes.aI.setUsage(ss),o.instanceMatrix.setUsage(ss),o.customDepthMaterial=this.tie,o.frustumCulled=!1,o.castShadow=!0,o.receiveShadow=!0,o.count=0,o.renderOrder=3,this.sz.add(o),this.ar[n]={me:o,n:a,w:l_[t]||0}}bau(){this.D=this.g.decor();for(let t of this.D)t.h3=Math.min(this.w.hoehe(t.x,t.y),this.w.hoehe(t.x+8,t.y),this.w.hoehe(t.x-8,t.y))-2,t.r3=(t.x*7+t.y*13)%628/100,(t.k==="runepillar"||t.k==="hellpillar"||t.k==="purpillar"||t.k==="grave")&&(t.r3=(t.r3-3.14)*.18);this.mauern(),this.grasBau()}mauern(){let t=this.w,e=this.g.WORLD-40,n=this.D2=[],i=Ve(41),r=new Map,a=(l,c)=>Math.floor(l/44)*1e3+Math.floor(c/44),o=this.g.nz;for(let l=-e;l<e;l+=15)for(let c=-e;c<e;c+=15){let h=t.rand(c,l);if(h<-3||h>9||o(c*.02+90,l*.02+33)<.53)continue;let u=t.rand(c+9,l)-t.rand(c-9,l),d=t.rand(c,l+9)-t.rand(c,l-9),p=Math.hypot(u,d);if(p<6)continue;let f=!0,v=a(c,l);for(let w of[-1001,-1e3,-999,-1,0,1,999,1e3,1001])for(let S of r.get(v+w)||[])(S.x-c)**2+(S.y-l)**2<1681&&(f=!1);if(!f)continue;let m=c+u/p*2,g=l+d/p*2,_=Math.min(t.hoehe(m,g+6),t.hoehe(m+12,g),t.hoehe(m-12,g));if(_<-4||_>26)continue;let b=n.length,y={k:b%6===2?"mauer9":"mauer"+(1+b*7%4),x:m,y:g,s:.95+i()*.2,h3:_-2,r3:Math.atan2(u,d)};n.push(y),r.has(v)||r.set(v,[]),r.get(v).push(y)}n.sort((l,c)=>l.y-c.y)}setze(t,e,n,i,r,a,o=1){let l=this.art(t);if(l.me.count>=l.n)return;let c=l.me.count++;this.Q.setFromAxisAngle(this.Y,r),this.M.compose(this.P.set(e,n,i),this.Q,this.S.set(a,a,a)),l.me.setMatrixAt(c,this.M);let h=l.me.geometry.attributes.aI.array;h[c*2]=l.w,h[c*2+1]=o}bild(t,e,n,i,r){for(let c in this.ar)this.ar[c].me.count=0;let a=this.D,o=0,l=a.length;for(;o<l;){let c=o+l>>1;a[c].y<e-70?o=c+1:l=c}for(;o<a.length&&a[o].y<i+190;o++){let c=a[o];if(c.x<t-90||c.x>n+90)continue;let h=1;for(let u of r)c.y>u.x*0+u.y+4&&c.y<u.y+150&&Math.abs(c.x-u.x)<58&&c.w&&(h=.4);this.setze(c.k,c.x,c.h3,c.y,c.r3,c.s,h)}{let c=this.D2,h=0,u=c.length;for(;h<u;){let d=h+u>>1;c[d].y<e-40?h=d+1:u=d}for(;h<c.length&&c[h].y<i+110;h++){let d=c[h];d.x>t-60&&d.x<n+60&&this.setze(d.k,d.x,d.h3,d.y,d.r3,d.s)}}for(let c of this.g.schreine())this.setze("runepillar",c.x,this.w.hoehe(c.x,c.y),c.y,0,1,Math.min(1,c.life/3));for(let c in this.ar){let h=this.ar[c];h.me.visible=h.me.count>0,h.me.count&&(h.me.instanceMatrix.clearUpdateRanges(),h.me.instanceMatrix.addUpdateRange(0,h.me.count*16),h.me.instanceMatrix.needsUpdate=!0,h.me.geometry.attributes.aI.needsUpdate=!0)}}grasBau(){if(this.grasWeg(),!this.opt.gras)return;let t=this.w,e=t.art,n={mittgard:[3103272,10275928,15259744],eis:[10274522,16186623,16777215],jotun:[6120240,12891240,13666892],muspel:[3810850,8276532,16742944],helheim:[2376764,6460540,9109444],ragnarok:[3810896,9726140,14721279]}[e],i=Ve(99),r=new ve,a=[],o=[],l=[],c=[],h=kt(n[0]),u=kt(n[1]);for(let _=0;_<7;_++){let b=_/7*6.283+i(),y=i()*4,w=Math.cos(b)*y,S=Math.sin(b)*y,x=9+i()*8,M=1.15,F=Math.cos(b)*(3+i()*4),I=Math.sin(b)*(3+i()*4),D=-Math.sin(b)*M,R=Math.cos(b)*M;a.push(w-D,0,S-R,w+D,0,S+R,w+F,x,S+I);for(let E=0;E<3;E++){o.push(F*.03,1,I*.03);let C=E===2?u:h;l.push(C.r,C.g,C.b),c.push(230,0,0,0)}}r.setAttribute("position",new qt(a,3)),r.setAttribute("normal",new qt(o,3)),r.setAttribute("color",new qt(l,3)),r.setAttribute("aM",new Ce(new Uint8Array(c),4,!0));let[d]=wd(this.u,{beid:1});d.roughness=1,this.gm=d,this.gg=r;let p=this.gras=new jn,f=this.g.WORLD,v=480,m=this.opt.gras,g=t.N;for(let _=-f;_<f;_+=v)for(let b=-f;b<f;b+=v){let y=[];for(let x=_;x<_+v;x+=m)for(let M=b;M<b+v;M+=m){let F=M+i()*m,I=x+i()*m,D=Math.round((F-t.O)/t.ST),R=Math.round((I-t.O)/t.ST),E=t.D[R*g+D];if(E<3||E>70+i()*40||E>34&&i()<.55||i()<.12)continue;let C=t.hoehe(F,I);C<-3||y.push([F,C-.5,I])}if(!y.length)continue;let w=new Rs(r.clone(),d,y.length),S=new Float32Array(y.length*2);w.geometry.setAttribute("aI",new An(S,2)),y.forEach((x,M)=>{let F=.75+i()*.7;this.M.compose(this.P.set(...x),this.Q.setFromAxisAngle(this.Y,i()*6.28),this.S.set(F,F*(.8+i()*.5),F)),w.setMatrixAt(M,this.M),S[M*2]=14,S[M*2+1]=1}),w.receiveShadow=!0,w.renderOrder=3,w.computeBoundingSphere(),p.add(w)}this.pflanzen(p,d,i),this.sz.add(p)}pflanzen(t,e,n){let i=this.w,r=i.art,a=this.g.WORLD,o=480,l={mittgard:[[16751164,16773312,8023295],[2054694,7123012],8418922],eis:[[12577023,16777215,9095423],[4885148,13168890],12113124],jotun:[[16761418,15231546,16773320],[5663272,11578444],10126440],muspel:[[16738842,16756784,16726544],[4857880,10504740],4995640],helheim:[[8060864,13172712,5951743],[1854016,5809284],6057064],ragnarok:[[14713087,16744640,10125567],[3809880,9459896],6969472]}[r],c=r==="helheim"||r==="ragnarok"||r==="muspel"?45:0,h=r==="muspel"?.3:r==="eis"||r==="helheim"?.55:1,u=()=>({p:[],n:[],c:[],m:[]}),d=(y,w,S,x,M,F,I,D=0)=>{(S[2]-w[2])*(x[0]-w[0])-(S[0]-w[0])*(x[2]-w[2])<0&&([S,x]=[x,S],[F,I]=[I,F]);for(let[R,E]of[[w,M],[S,F],[x,I]])y.p.push(...R),y.n.push(0,1,.15),y.c.push(E.r,E.g,E.b),y.m.push(225,0,D,0)},p=y=>{let w=new ve;return w.setAttribute("position",new qt(y.p,3)),w.setAttribute("normal",new qt(y.n,3)),w.setAttribute("color",new qt(y.c,3)),w.setAttribute("aM",new Ce(new Uint8Array(y.m),4,!0)),w},f=kt(l[1][0]),v=kt(l[1][1]),m=y=>{let w=u(),S=kt(y),x=kt(16769136);for(let M=0;M<5;M++){let F=M*1.9,I=2+M*2.1,D=Math.cos(F)*I,R=Math.sin(F)*I,E=6+M*5%6;d(w,[D-.4,0,R],[D+.4,0,R],[D,E,R],f,f,v);for(let C=0;C<5;C++){let L=C*1.2566,U=2.5;d(w,[D,E,R],[D+Math.cos(L-.42)*U,E+.9,R+Math.sin(L-.42)*U],[D+Math.cos(L+.42)*U,E+.9,R+Math.sin(L+.42)*U],x,S,S,c)}}return p(w)},g=()=>{let y=u();for(let w=0;w<8;w++){let S=w*.785+w%2*.2,x=13+w*7%7,M=Math.cos(S),F=Math.sin(S),I=3.4,D=[[0,1,0],[M*x*.5-F*I,9,F*x*.5+M*I],[M*x*.5+F*I,9,F*x*.5-M*I],[M*x,5,F*x]];d(y,D[0],D[2],D[1],f,v,v),d(y,D[1],D[2],D[3],v,f,v)}return p(y)},_=()=>{let y=u(),w=kt(l[2]).multiplyScalar(.55),S=kt(l[2]);for(let[x,M,F]of[[0,0,3.6],[5,2,2.2],[-3,4,1.7],[2,-5,1.4]])for(let I=0;I<6;I++){let D=I*1.047,R=D+1.047,E=[x+Math.cos(D)*F,-.3,M+Math.sin(D)*F],C=[x+Math.cos(R)*F,-.3,M+Math.sin(R)*F],L=[x+Math.cos(D+.5)*F*.35,F*.72,M+Math.sin(D+.5)*F*.35];d(y,C,E,L,w,w,S)}return p(y)},b=[[m(l[0][0]),74,3,130,.55,16],[m(l[0][1]),96,3,130,.5,16],[m(l[0][2]),120,3,120,.5,16],[g(),86,4,46,.62,9],[_(),62,3,400,.6,0]];for(let[y,w,S,x,M,F]of b){let I=new Map;for(let D=-a;D<a;D+=w)for(let R=-a;R<a;R+=w){if(n()>M*(F>10?h:1))continue;let E=F>10?2+Math.floor(n()*3):1;for(let C=0;C<E;C++){let L=R+n()*w*(C?.5:1),U=D+n()*w*(C?.5:1),P=Math.round((L-i.O)/i.ST),O=Math.round((U-i.O)/i.ST),z=i.D[O*i.N+P];if(!(z>=S&&z<=x))continue;let X=i.hoehe(L,U);if(X<-3)continue;let J=Math.floor((L+a)/o)*100+Math.floor((U+a)/o);I.has(J)||I.set(J,[]),I.get(J).push([L,X-.4,U])}}for(let D of I.values()){let R=new Rs(y.clone(),e,D.length),E=new Float32Array(D.length*2);R.geometry.setAttribute("aI",new An(E,2)),D.forEach((C,L)=>{let U=.8+n()*.6;this.M.compose(this.P.set(...C),this.Q.setFromAxisAngle(this.Y,n()*6.28),this.S.set(U,U,U)),R.setMatrixAt(L,this.M),E[L*2]=F,E[L*2+1]=1}),R.receiveShadow=!0,R.renderOrder=3,R.computeBoundingSphere(),t.add(R)}}}grasWeg(){this.gras&&(this.sz.remove(this.gras),this.gras.children.forEach(t=>{t.geometry.dispose(),t.dispose()}),this.gm.dispose(),this.gras=null)}};var Bi=0,rc=1,Da=2,$h=3,Cd=4,Qh=5,ac=6,Id=7,Pd=8,Ld=9,Dd=10;var Rd=700,sc=class{constructor(t,e){this.w=e;let n=new Ls,i=new ti(2,2);n.setAttribute("position",i.attributes.position),n.setIndex(i.index);let r=o=>{let l=new An(new Float32Array(Rd*o),o);return l.setUsage(ss),l};this.a=r(4),this.b=r(4),this.c=r(4),this.d=r(4),n.setAttribute("iA",this.a),n.setAttribute("iB",this.b),n.setAttribute("iC",this.c),n.setAttribute("iD",this.d),this.g=n,this.n=0;let a=new Ge({depthWrite:!1,blending:Sr,blendSrc:rl,blendDst:Fs,uniforms:{zeit:e.u.zeit},vertexShader:`attribute vec4 iA,iB,iC,iD; varying vec2 vP; varying vec2 vS; varying vec4 vC,vD;
void main(){ vP=position.xy*1.12; vS=iB.xy; vC=iC; vD=iD; vec2 p=position.xy*1.12*iB.xy; float c=cos(iB.z), s=sin(iB.z); vec3 w=vec3(iA.x+p.x*c-p.y*s, iA.y+3., iA.z+p.x*s+p.y*c); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=iA.w*gl_Position.w; }`,fragmentShader:`uniform float zeit; varying vec2 vP,vS; varying vec4 vC,vD;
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
 else { a=smoothstep(1.,.96,r); add=k; }
 a=clamp(a,0.,1.4)*vC.a; if(a<.004) discard; gl_FragColor=vec4(c*a,min(1.,a)*(1.-add));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.me=new Te(n,a),this.me.frustumCulled=!1,this.me.renderOrder=2,t.add(this.me)}auf(){this.n=0}setze(t,e,n,i,r,a,o,l,c,h,u=0,d=0,p=1,f=.012){let v=this.n;if(v>=Rd||h<=.004)return;this.n++;let m=v*4,g=this.a.array,_=this.b.array,b=this.c.array,y=this.d.array;g[m]=e,g[m+1]=this.w.hoehe(e,n),g[m+1]<0&&(g[m+1]=0),g[m+2]=n,g[m+3]=f,_[m]=i,_[m+1]=r,_[m+2]=a,b[m]=o*o,b[m+1]=l*l,b[m+2]=c*c,b[m+3]=h,y[m]=t,y[m+1]=u,y[m+2]=d,y[m+3]=p}zu(){this.g.instanceCount=this.n,this.me.visible=this.n>0;for(let t of[this.a,this.b,this.c,this.d])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}};var oc=class{constructor(t,e){this.r=t,this.sz=new Hn,this.cam=new ei(-1,1,1,-1,0,1),this.q=new Te(new ti(2,2)),this.q.frustumCulled=!1,this.sz.add(this.q),this.g=e;let n="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",i=(r,a)=>new Ge({vertexShader:n,fragmentShader:"varying vec2 v; "+r,uniforms:a,depthTest:!1,depthWrite:!1,toneMapped:!1});this.hell=i("uniform sampler2D t; uniform vec2 p; void main(){ vec3 c=vec3(0.); float s=0.; for(int y=-1;y<=1;y+=2) for(int x=-1;x<=1;x+=2){ vec3 q=texture2D(t,v+vec2(x,y)*p).rgb; if(!(q.r+q.g+q.b<1e5)) q=vec3(0.); q=min(q,vec3(12.)); float w=1./(1.+max(q.r,max(q.g,q.b))); c+=q*w; s+=w; } c/=s; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(1.0,2.2,l),1.); }",{t:{value:null},p:{value:new dt}}),this.ab=i("uniform sampler2D t; uniform vec2 p; void main(){ vec3 c=texture2D(t,v).rgb*4.; for(int y=-1;y<=1;y+=2) for(int x=-1;x<=1;x+=2) c+=texture2D(t,v+vec2(x,y)*p).rgb; gl_FragColor=vec4(c/8.,1.); }",{t:{value:null},p:{value:new dt}}),this.hoch=i("uniform sampler2D t; uniform vec2 p; void main(){ vec3 c=vec3(0.); c+=texture2D(t,v+vec2(-2,0)*p).rgb+texture2D(t,v+vec2(2,0)*p).rgb+texture2D(t,v+vec2(0,-2)*p).rgb+texture2D(t,v+vec2(0,2)*p).rgb; c+=2.*(texture2D(t,v+vec2(-1,1)*p).rgb+texture2D(t,v+vec2(1,1)*p).rgb+texture2D(t,v+vec2(-1,-1)*p).rgb+texture2D(t,v+vec2(1,-1)*p).rgb); gl_FragColor=vec4(c/12.,1.); }",{t:{value:null},p:{value:new dt}}),this.hoch.blending=_a,this.hoch.transparent=!0,this.ende=i(`uniform sampler2D t,b; uniform float st,hel; uniform vec3 ton; vec3 aces(vec3 x){ x*=.62*hel; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec3 c=texture2D(t,v).rgb; if(!(c.r+c.g+c.b<1e5)) c=vec3(0.); c+=texture2D(b,v).rgb*st; c=aces(c*ton); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.14); c=mix(c,c*c*(3.-2.*c),.18); c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c)); float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(c+g/255.,1.); }`,{t:{value:null},b:{value:null},st:{value:.75},hel:{value:1},ton:{value:new zt(1,1,1)}}),this.rt=null,this.k=[]}gross(t,e){if(!(this.w===t&&this.h===e)){this.w=t,this.h=e,this.weg(),this.rt=new sn(t,e,{type:Mn,samples:4});for(let n=0;n<5;n++)this.k.push(new sn(Math.max(2,t>>n+1),Math.max(2,e>>n+1),{type:Mn,depthBuffer:!1}))}}weg(){this.rt&&this.rt.dispose(),this.k.forEach(t=>t.dispose()),this.k=[]}pass(t,e,n){t.uniforms.t.value=e.texture,t.uniforms.p&&t.uniforms.p.value.set(1/e.width,1/e.height),this.q.material=t,this.r.setRenderTarget(n),this.r.render(this.sz,this.cam)}zeige(t,e,n){let i=this.r,r=this.k,a=i.autoClear;if(i.setRenderTarget(this.rt),i.render(t,e),i.autoClear=!1,n){this.pass(this.hell,this.rt,r[0]);for(let o=0;o<4;o++)this.pass(this.ab,r[o],r[o+1]);for(let o=4;o>0;o--)this.pass(this.hoch,r[o],r[o-1])}this.ende.uniforms.b.value=r[0].texture,this.ende.uniforms.st.value=n?.55:0,this.pass(this.ende,this.rt,null),i.autoClear=a}};var jh={};xu(jh,{BRUST:()=>tn,CAPE1:()=>cs,CAPE2:()=>Oi,EXTRA:()=>d_,HAL:()=>Hs,HAR:()=>Dr,HUEFTE:()=>ks,KOPF:()=>Ut,OAL:()=>Ba,OAR:()=>Fa,OBL:()=>u_,OBR:()=>c_,UAL:()=>ri,UAR:()=>lc,UBL:()=>f_,UBR:()=>h_,ZW:()=>hs,clamp:()=>Oe,gang:()=>Dn,gangart:()=>hc,gl:()=>gn,mensch:()=>ai,rechne:()=>cc,rot:()=>ae,vier:()=>Nr,wurzel:()=>si});var ks=0,tn=1,Ut=2,Fa=3,lc=4,Dr=5,Ba=6,ri=7,Hs=8,c_=9,h_=10,u_=11,f_=12,cs=13,Oi=14,d_=15,p_=[-1,0,1,1,3,4,1,6,7,0,9,0,11,1,13,1],m_=[-1,0,1,1,3,2,1,6,1,0,9,0,11,0,13,1],hs=48,Pe=new Float32Array(192),Oe=(s,t,e)=>s<t?t:s>e?e:s,gn=s=>(s=Oe(s,0,1),s*s*(3-2*s)),ae=new Float32Array(48),si={x:0,y:0,z:0,dreh:0,kipp:0,roll:0,gr:1};function cc(s,t,e,n){let i=t?m_:p_;for(let r=0;r<16;r++){let a=ae[r*3],o=ae[r*3+1],l=ae[r*3+2],c,h,u,d=1,p=Math.cos(a),f=Math.sin(a),v=Math.cos(o),m=Math.sin(o),g=Math.cos(l),_=Math.sin(l),b=v*g+m*f*_,y=-v*_+m*f*g,w=m*p,S=p*_,x=p*g,M=-f,F=-m*g+v*f*_,I=m*_+v*f*g,D=v*p,R=r*12,E=i[r];if(E<0){let P=si,O=Math.cos(P.dreh),z=Math.sin(P.dreh),X=Math.cos(P.kipp),J=Math.sin(P.kipp),nt=P.gr,K=[O,z*J,z*X,0,X,-J,-z,O*J,O*X],W=s[0],tt=s[1]+si.huepf||s[1],ot=s[2];Pe[R]=nt*(K[0]*b+K[1]*S+K[2]*F),Pe[R+1]=nt*(K[0]*y+K[1]*x+K[2]*I),Pe[R+2]=nt*(K[0]*w+K[1]*M+K[2]*D),Pe[R+3]=P.x+nt*(K[0]*W+K[1]*tt+K[2]*ot),Pe[R+4]=nt*(K[4]*S+K[5]*F),Pe[R+5]=nt*(K[4]*x+K[5]*I),Pe[R+6]=nt*(K[4]*M+K[5]*D),Pe[R+7]=P.y+nt*(K[4]*tt+K[5]*ot),Pe[R+8]=nt*(K[6]*b+K[7]*S+K[8]*F),Pe[R+9]=nt*(K[6]*y+K[7]*x+K[8]*I),Pe[R+10]=nt*(K[6]*w+K[7]*M+K[8]*D),Pe[R+11]=P.z+nt*(K[6]*W+K[7]*tt+K[8]*ot)}else{c=s[r*3]-s[E*3],h=s[r*3+1]-s[E*3+1],u=s[r*3+2]-s[E*3+2];let P=E*12;for(let O=0;O<3;O++){let z=Pe[P+O*4],X=Pe[P+O*4+1],J=Pe[P+O*4+2];Pe[R+O*4]=z*b+X*S+J*F,Pe[R+O*4+1]=z*y+X*x+J*I,Pe[R+O*4+2]=z*w+X*M+J*D,Pe[R+O*4+3]=z*c+X*h+J*u+Pe[P+O*4+3]}}let C=s[r*3],L=s[r*3+1],U=s[r*3+2];for(let P=0;P<3;P++){let O=n+(r*3+P)*4,z=Pe[R+P*4],X=Pe[R+P*4+1],J=Pe[R+P*4+2];e[O]=z,e[O+1]=X,e[O+2]=J,e[O+3]=Pe[R+P*4+3]-z*C-X*L-J*U}}}var he=(s,t,e=0,n=0)=>{ae[s*3]=t,ae[s*3+1]=e,ae[s*3+2]=n},g_=(s,t,e,n=0,i=0)=>{let r=s*3;ae[r]+=(e-ae[r])*t,ae[r+1]+=(n-ae[r+1])*t,ae[r+2]+=(i-ae[r+2])*t},Nd={schwung:[{1:[.05,-.85],3:[-1.35,-1.25],4:[-.35],5:[1.05],6:[-1,-.9],7:[-1],9:[-.25],11:[.3],10:[.35]},{1:[.18,.55],3:[-1.45,.1],4:[-.08],5:[1.4],6:[-.9,.5],7:[-.9],9:[.35],11:[-.55],12:[.5]},{1:[.16,1],3:[-1.35,.75],4:[-.25],5:[1.35],6:[-.5,.6],7:[-.7],9:[.4],11:[-.55],12:[.5]}],hammer:[{1:[-.32,-.28],2:[.2],3:[-2.75,.25],4:[-.75],5:[.15],6:[-2.6,-.35],7:[-.85],9:[.25],11:[-.35],12:[.4]},{1:[.62,.25],2:[-.3],3:[-1.15,.3],4:[-.12],5:[1.15],6:[-1.15,-.45],7:[-.3],9:[.5],10:[.25],11:[-.95],12:[.85]},{1:[.7,.2],2:[-.35],3:[-.85,.25],4:[-.2],5:[1.05],6:[-.85,-.4],7:[-.4],9:[.5],10:[.3],11:[-.95],12:[.85]}],hieb:[{1:[-.12,-.55],3:[-2.5,-.45],4:[-1],5:[.2],6:[-.5],7:[-.8],9:[.2],11:[-.25],12:[.2]},{1:[.3,.45],3:[-1.25,.3],4:[-.1],5:[1.05],6:[.3],7:[-.6],9:[.4],11:[-.65],12:[.55]},{1:[.32,.6],3:[-.65,.55],4:[-.15],5:[.9],6:[.4],7:[-.6],9:[.4],11:[-.6],12:[.5]}],stoss:[{1:[.05,-.75],3:[.55,-.2],4:[-1.75],5:[1.2],6:[-1.1,-.2],7:[-.7],9:[.3],11:[-.3],12:[.3]},{1:[.22,.6],3:[-1.4,-.3],4:[-.08],5:[1.42],6:[-.1],7:[-1],9:[.6],10:[.15],11:[-.8],12:[.75]},{1:[.18,.45],3:[-1.2,-.2],4:[-.35],5:[1.4],6:[-.3],7:[-1],9:[.5],11:[-.7],12:[.65]}],bogen:[{1:[0,-.95],2:[0,.8],6:[-1.5,.9],7:[-.05],8:[0],3:[-1.45,-.75],4:[-2],9:[.15],11:[-.2]},{1:[-.05,-1],2:[0,.8],6:[-1.5,.95],7:[-.05],3:[-1.2,-1.4],4:[-1.7],9:[.15],11:[-.2]},{1:[0,-.8],2:[0,.7],6:[-1.3,.8],7:[-.15],3:[-.9,-1],4:[-1.2],9:[.1],11:[-.1]}],zauber:[{1:[-.12],2:[-.1],3:[-2.4,-.5],4:[-.5],5:[.3],6:[-2.4,.5],7:[-.5]},{1:[.28],3:[-1.45,.1],4:[-.05],5:[.6],6:[-1.5,-.1],7:[-.1],11:[-.4],12:[.3]},{1:[.15],3:[-1.1],4:[-.4],5:[.4],6:[-1.1],7:[-.4]}]},Na=(s,t)=>{if(!(t<=0))for(let e in s){let n=s[e];g_(+e,t,n[0],n[1]||0,n[2]||0)}},Dn={step:17,duty:.36};function hc(s,t,e=1){return t?(Dn.step=Oe(7+s*.05,7,17),Dn.duty=Oe(.62-s*.0013,.34,.6)):(Dn.step=Oe(8+s*.062,8,20)*Math.min(1,e*1.05),Dn.duty=Oe(.62-s*.0014,.34,.6)),2*Dn.step/Dn.duty}var Ua=[0,0];function Fd(s,t){s-=Math.floor(s);let e=Dn.duty,n=Dn.step;if(s<e)Ua[0]=n*(1-2*s/e),Ua[1]=0;else{let i=(s-e)/(1-e);Ua[0]=n*(2*gn(i)-1),Ua[1]=t*Math.sin(Math.PI*Math.pow(i,.8))}return Ua}var zs=17,Lr=20;function Ud(s,t,e,n,i,r,a,o,l=0){let c=Fd(e,r),h=c[0]*n+l*(1-n),u=37+i-c[1]*n,d=Oe(Math.hypot(h,u),8,zs+Lr-.06),p=Math.atan2(h,u),f=Math.acos(Oe((zs*zs+d*d-Lr*Lr)/(2*zs*d),-1,1)),v=Math.acos(Oe((zs*zs+Lr*Lr-d*d)/(2*zs*Lr),-1,1));he(s,-(p+f),a,o),he(t,Math.PI-v)}function ai(s,t,e,n,i,r,a){ae.fill(0);let o=Math.cos(s-Dn.duty*.6),l=t,c=Math.sin(r*1.9+(a.v||0))*.03,h=a.buckel||0,u=a.schritt||1,d=Dn.step*l,p=s/(2*Math.PI),f=Oe((.6-Dn.duty)/.26,0,1),v=-(37-Math.sqrt(Math.max(1,36.9*36.9-d*d)))*.72-(a.tief||0)-.35-(a.st?(a.st.tief||0)+.5:0)*(1-l);si.huepf=a.schwebt?0:v+Math.sin((p-Dn.duty/2)*4*Math.PI+Math.PI*1.5)*-(.7+f*.9)*l-1e-4,he(0,.02,o*.13*l),he(1,.05+h+l*(.05+.15*f)+c,-o*.26*l,o*.03*l),he(2,-h*.8-l*(.03+.11*f)-c*.5,o*.12*l);let m=a.st,g=(5+f*9)*u;Ud(9,10,p,l,si.huepf,g,(1-l)*(m?m.r[1]:-.12),(1-l)*(m?m.r[2]:-.05),m?m.r[0]:0),Ud(11,12,p+.5,l,si.huepf,g,(1-l)*(m?m.l[1]:.2),(1-l)*(m?m.l[2]:.06),m?m.l[0]:0);let _=a.halt||"seite";if(_==="schulter"?(he(3,-.42+o*.12*l,-.35,-.12),he(4,-1.35),he(5,-.55+c,-.62)):_==="speer"?(he(3,-.25+o*.25*l,-.25,-.1),he(4,-1.15),he(5,.05,-.2)):_==="haengt"?(he(3,.05+o*.2*l,-.1,-.2),he(4,-.42),he(5,.86+c)):(he(3,-.18+o*.4*l,-.2,-.16),he(4,-.75),he(5,.35)),he(6,.02-o*(.35+.4*f)*l,.1,.16),he(7,-.3-(.2+.75*f)*l-Math.max(0,o)*.25*l),he(8,0),a.zweih&&e<=0&&n<0&&(he(6,-.62+o*.1*l,-.55,.1),he(7,-1.05)),a.st&&l<1){let w=(1-l)*(n>=0?0:1),S=Math.sin(r*1.7),x=Math.sin(r*.55),M=Math.sin(r*.41)+.7*Math.sin(r*.93+1.3);Na(a.st.p,w),ae[2]+=x*.028*w,ae[29]-=x*.028*w,ae[35]-=x*.028*w,ae[3]+=S*.022*w,ae[5]-=x*.03*w,ae[4]+=M*.03*w,ae[7]+=M*.13*w,ae[6]-=S*.015*w,ae[11]-=(S*.5+.5)*.035*w,ae[20]+=(S*.5+.5)*.035*w,ae[15]+=Math.sin(r*1.7-.6)*.03*w}let b=.1+l*(.16+.24*f)+c*2;he(13,b+Math.abs(o)*.08*l,o*.06*l),he(14,b*.9+Math.sin(r*3+s)*.07*(1+l)),he(15,Math.sin(r*2.2)*.05);let y=Nd[i]||Nd.hieb;if(n>=0){let w=n;if(Na(y[0],1),Na(y[1],gn(w/.32)),Na(y[2],gn((w-.32)/.3)),w>.7){let S=gn((w-.7)/.3),x=ae.slice();ai(s,t,0,-1,i,r,a);for(let M=0;M<48;M++)ae[M]=x[M]+(ae[M]-x[M])*S}ae[39]+=.5*(1-w)}else e>0&&Na(y[0],gn(e))}function Nr(s,t,e,n,i,r){ae.fill(0);let a=Math.sin(s),o=Math.cos(s),l=t,c=r.galopp?1:0,h=Math.sin(i*2+(r.v||0))*.03;si.huepf=(Math.abs(a)*2.6*c-1)*l,he(0,c*Math.sin(s)*.13*l),he(1,h-c*a*.12*l),he(2,.05-h+c*a*.05*l);let u=(p,f)=>{let v=Fd((s+f)/(2*Math.PI),1);he(p,-Math.asin(Oe(v[0]/34,-.9,.9))*l-v[1]*.25*l),he(p+1,v[1]*(p<9?1.15:.75)*l)};c?(u(3,0),u(6,.7),u(9,Math.PI-.35),u(11,Math.PI+.3)):(u(3,0),u(6,Math.PI),u(9,Math.PI),u(11,0)),he(13,.25+h*3,Math.sin(i*2.6+s*.5)*.3),he(14,-.1,Math.sin(i*2.6+s*.5-.8)*.4),he(5,.08);let d=Math.sin(i*(3+l*3))*.45;if(he(8,0,0,-.35-d),he(15,0,0,.35+d),e>0||n>=0){let p=n>=0?1-gn(n/.25):gn(e),f=n>=0?gn(n/.25)*(1-gn((n-.55)/.45)):0;ae[3]+=-.25*p+.18*f,ae[6]+=-.25*p+.35*f,ae[15]+=.75*p*1+.55*f*(n<.35?1:.1),ae[0]+=-.1*p-.22*f,ae[9]-=.35*p+1.2*f,ae[18]-=.35*p+1*f,ae[12]+=.5*p,ae[21]+=.5*p}}var ka={};xu(ka,{arm:()=>Ur,armschiene:()=>Si,bein:()=>za,beinschiene:()=>ki,brustpanzer:()=>qs,faust:()=>Oa,fell:()=>bi,fluegel:()=>nu,fuss:()=>Xs,guertel:()=>en,handschuh:()=>eu,haut:()=>un,hell:()=>Ws,horn:()=>Bn,hose:()=>Fn,kopf:()=>Wn,metall:()=>bn,misch:()=>tu,punkte:()=>Qe,rock:()=>Sn,rumpf:()=>Vn,schulter:()=>En,schurz:()=>us,seite:()=>Un,stiefel:()=>Fr,straehnen:()=>zi,umhang:()=>Xn});var{HUEFTE:Vs,BRUST:Gs,KOPF:Nn,OAR:x_,UAR:__,HAR:v_,OAL:y_,UAL:M_,HAL:b_,OBR:Bd,UBR:S_,OBL:Od,UBL:E_,CAPE1:w_,CAPE2:T_,EXTRA:rb}=jh,Un=s=>s<0?{oa:x_,ua:__,ha:v_,ob:Bd,ub:S_}:{oa:y_,ua:M_,ha:b_,ob:Od,ub:E_};function Qe(s={}){let t=s.sx??9.8,e=s.sy??57,n=s.hx??4.6,i=[[0,38,0],[0,42,0],[0,61,0],[-t,e,0],[-t-.6,45.5,0],[-t-.8,33.4,0],[t,e,0],[t+.6,45.5,0],[t+.8,33.4,0],[-n,37,0],[-n-.3,20,0],[n,37,0],[n+.3,20,0],[0,57,-5],[0,37,-7],[0,50,-6]];return s.extra&&(i[15]=s.extra),new Float32Array(i.flat())}var Ws=(s,t)=>kt(s).clone().multiplyScalar(t),tu=(s,t,e)=>kt(s).clone().lerp(kt(t),e);function Vn(s,t=0){let e=s.br??1,n=s.frau,i={kn:Gs},r={kn:Vs},a=s.sx??9.8,o=[["e",[0,53,0],[(n?6.6:8.4)*e+t,7.4+t*.5,(n?4.6:5.5)*e+t],0,i],["k",[0,47.5,.3],[0,41.5,.2],(n?4.7:6)*e+t,(n?5.4:6.1)*e+t,i],["e",[0,38.8,-.2],[(n?6.9:6.7)*e+t,4.6+t,(n?5:4.9)*e+t],0,r]];for(let l of[1,-1])o.push(["e",[l*3.5*e,54,3.1*e],[(n?2.9:4.2)*e+t,(n?2.8:3.3)+t,(n?2.9:2.7)+t],0,i],["k",[l*(a-2.4),58,-.4],[l*1.5,61,-.6],2.3+t*.6,2.4+t*.6,i]),!n&&!t&&o.push(["e",[l*1.7,47,4.6*e],[1.6,2,1.2],0,i],["e",[l*1.7,43.2,4.7*e],[1.6,1.9,1.1],0,i]);return s.bauch&&o.push(["e",[0,45.5,2.4],[6.4*e+t,6+t,5*e+t],0,i]),o}function Ur(s,t,e=0,n=0,i=2){let r=Un(s),a=(t.mus??1)*(t.frau?.78:1),o=(t.sx??9.8)*s,l=[],c={kn:r.oa},h={kn:r.ua};return n<=0&&l.push(["e",[o,56,0],[3.5*a+e,4.2*a+e,3.6*a+e],0,c],["k",[o+.3*s,54.5,.2],[o+.6*s,46.4,0],2.9*a+e,2.3*a+e,c]),!e&&n<=0&&l.push(["e",[o+.4*s,51,1.1*a],[2.4*a,3.4,2.4*a],0,c]),i>=1&&l.push(["k",[o+.6*s,45.4,0],[o+.8*s,35.4,0],2.6*a+e,1.65*a+e,h],["e",[o+.7*s,42.4,0],[2.7*a+e,3.6+e,2.6*a+e],0,h]),l}function Oa(s,t,e=0){let n=Un(s),i=(t.sx??9.8)*s+.8*s,r=(t.frau?.84:1)*(t.hand??1);return[...[-1.55,-.5,.55,1.55].flatMap((o,l)=>{let c={kn:n.ha,s:.16},h=(l===3?.5:.6)*r+e*.8;return[["k",[i+1.35*s*r,32,.3+o*r],[i+.35*s*r,30.1,.35+o*1.04*r],h,h,c],["k",[i+.35*s*r,30.1,.35+o*1.04*r],[i-1.2*s*r,30.9,.4+o*r],h,h*.9,c]]}),["e",[i+.35*s,33,.3],[1.45*r+e,2*r+e,2.05*r+e],0,{kn:n.ha}],["k",[i-.6*s*r,33.4,1.7*r],[i-1.35*s*r,31.5,2.3*r],.72*r+e,.6*r+e,{kn:n.ha,s:.3}]]}function za(s,t,e=0,n=0,i=2){let r=Un(s),a=(t.bmus??t.mus??1)*(t.frau?.92:1),o=(t.hx??4.6)*s,l=[],c={kn:r.ob},h={kn:r.ub};return n<=0&&l.push(["k",[o,37,0],[o+.3*s,21.5,.2],4.3*a+e,2.9*a+e,c]),i>=1&&l.push(["k",[o+.3*s,20.4,.2],[o+.3*s,5.5,-.6],2.9*a+e,1.75*a+e,h],["e",[o+.3*s,15,-1.1],[2.7*a+e,4.8+e,2.8*a+e],0,h]),l}function Xs(s,t,e=0){let n=Un(s),i=(t.hx??4.6)*s,r=t.frau?.88:1;return[["k",[i+.3*s,2.7,-1.2],[i+.8*s,1.7,5.2*r],2.1*r+e,1.5*r+e,{kn:n.ub}],["k",[i+.3*s,6.5,-.7],[i+.3*s,3,-.8],1.9*r+e,2*r+e,{kn:n.ub}]]}function Wn(s,t,e){let n=t.frau,i={kn:Nn},r=t.ky??0,a=[["e",[0,70+r,-.7],[n?4.25:4.5,4.9,5.1],0,i],["e",[0,67.3+r,1],[n?3.55:3.8,5,4.1],0,i],["e",[0,64.6+r,1.9],[n?2.4:3.7,2.2,2.9],0,i],["e",[0,63.4+r,3.7],[n?1.05:1.6,1,1.05],0,i],["k",[0,69+r,4.9],[0,67+r,n?6:6.4],.5,n?.72:1.16,{kn:Nn,s:.7}],["k",[-2.5,70.4+r,4.1],[2.5,70.4+r,4.1],n?.5:1.12,n?.5:1.12,i],["k",[0,58,-.4],[0,65+r,-.4],(n?1.95:2.8)*(t.hals??1),(n?1.95:2.7)*(t.hals??1),i]];for(let o of[1,-1])a.push(["e",[o*2.5,66.6+r,3.4],[n?1.4:1.75,n?1.3:1.35,n?1.4:1.7],0,i],["e",[o*4.45,68.2+r,-.4],[.65,1.55,1.05],0,{kn:Nn,s:.6}],["e",[o*1.85,68.95+r,5.4],[1.25,.72,1],0,{kn:Nn,minus:1,s:.7}]);a.push(["e",[0,65.55+r,4.75],[1.15,.26,.62],0,{kn:Nn,s:.2}],["e",[0,64.95+r,4.65],[1,.32,.62],0,{kn:Nn,s:.2}]),Ht(s,a,{zelle:.52*e,s:1.5,farbe:t.haut,rau:.62,fk:(o,l,c,h)=>{t.hautfk&&t.hautfk(o,l,c,h);{let u=l-r,d=Math.exp(-(((Math.abs(o)-1.85)/1.5)**2+((u-69)/1.15)**2))*(c>2?1:0),p=Math.min(1,Math.max(0,(64-u)/3))*(c<4.4?1:.4),f=Math.exp(-(((Math.abs(o)-1.15)/.5)**2+((u-66.7)/.8)**2))*(c>3?1:0);h.multiplyScalar(1-.36*d-.34*p-.25*f)}c>3.2&&Math.abs(o)>1.4&&l>65.6+r&&l<67.6+r&&h.lerp(kt(t.wange??12607568),.1),c>4.2&&Math.abs(o)<1.5&&Math.abs(l-65.25-r)<.62-Math.abs(o)*.22&&h.lerp(t.lippen!=null?kt(t.lippen):Ws(t.haut,.6),.8)}});for(let o of[1,-1])s.add(_e(.92,10),{pos:[o*1.85,68.85+r,4.3],farbe:13616826,rau:.25,kn:Nn}),s.add(_e(.58,8),{pos:[o*1.8,68.8+r,4.86],farbe:t.auge??5017552,rau:.15,glut:t.augeglut||.55,kn:Nn}),t.augeglut||s.add(_e(.27,6),{pos:[o*1.8,68.8+r,5.2],farbe:328965,rau:.1,kn:Nn}),s.add(pe(n?2.5:2.9,n?.42:.95,n?.7:1,n?.1:.25),{pos:[o*1.95,70.35+r,5],dreh:[0,o*.28,o*(t.boese??.22)],farbe:t.braue??t.haar,rau:.9,kn:Nn}),s.add(pe(n?2.1:1.9,n?.26:.34,.5,.08),{pos:[o*1.85,69.5+r,5.08],dreh:[0,o*.3,o*(n?.12:.16)],farbe:n?1708560:Ws(t.haut,.42),kn:Nn});return s}function un(s,t,e,n={}){let i={zelle:.95*e,s:2.2,farbe:t.haut,rau:.6,weichheit:3,fk:t.hautfk};n.rumpf!==0&&Ht(s,Vn(t),i);for(let r of[1,-1])Ht(s,Ur(r,t),{...i,zelle:.85*e}),Ht(s,Oa(r,t),{...i,zelle:.7*e,s:.8}),n.beine!==0&&Ht(s,za(r,t),i)}function zi(s,t,e,n=Nn,i={}){t.forEach(([r,a],o)=>s.add(Ie(r,a,i.n||7),{farbe:Ws(e,.82+o*37%10/28),rau:.72,kn:n,...i}))}function Sn(s,t,e,n,i,r,a,o={}){for(let l of[1,-1]){let c=Un(l),h=o.n||12,u=o.zack||0;s.add(os((d,p)=>{let f=(d-.5)*Math.PI*1.02+(l>0?Math.PI/2:-Math.PI/2),v=1+Math.sin(f*9)*.05*p,m=(r+(a-r)*Math.pow(p,.8))*v,g=n+(i-n)*p+(p>.9&&u?-(Math.round(d*h)%2)*u:0);return[Math.sin(f)*m,g,Math.cos(f)*m*(o.tief||.78)]},h,6,.3),{farbe:e,rau:o.rau??.9,met:o.met||0,kn:[Vs,c.ob],w:(d,p,f)=>Math.min(i<18?.42:.8,Math.max(0,(n-p)/(n-i)))*Math.min(1,Math.abs(d)/3.5),fk:o.fk})}}function Xn(s,t,e,n={}){let i=n.w??9.5,r=n.l??50,a=n.y??59,o=n.fetz||0,l=Ve(7),c=Array.from({length:15},()=>l());s.add(os((h,u)=>{let d=(h-.5)*2,p=i*(1+u*(n.weit??.55)),f=Math.sin(h*Math.PI*5)*(.35+1.4*u),v=a-r*u;return o&&u>.86&&(v+=c[Math.round(h*14)]*o*(u-.86)/.14),[d*p,v-Math.abs(d)*Math.abs(d)*1.5*(1-u),-(n.z??4.4)-1.4*Math.cos(d*1.3)*(1-u*.4)-u*1.5+f*.8]},14,12,.35),{rau:.88,kn:[w_,T_],w:(h,u)=>Math.min(1,Math.max(0,(a-10-u)/22)),fk:(h,u,d,p)=>p.copy(kt(t)).lerp(kt(e),Math.min(1,Math.max(0,(a-u)/r)))})}function bi(s,t,e,n,i,r,a={}){let o=a.n??22,l=Ve(a.seed??11);for(let c=0;c<(a.lagen??2);c++)for(let h=0;h<o;h++){let u=h/o*6.283+c*.14,d=Math.sin(u)*i*(1-c*.12),p=Math.cos(u)*r*(1-c*.12),f=(a.l??5.2)*(.8+l()*.5);s.add(Se(a.r??1.75,f,5),{pos:[n[0]+d,n[1]+c*1.6+l()*.6-Math.max(0,Math.cos(u))*(a.vorn??2.6),n[2]+p],quat:new Be().setFromUnitVectors(new H(0,1,0),new H(Math.sin(u)*.9,-.55-l()*.4+c*.35,Math.cos(u)*.9).normalize()),farbe:tu(t,e,l()),rau:.96,kn:a.kn??Gs})}}var bn=(s,t=.32)=>({farbe:s,met:.92,rau:t});function en(s,t,e,n,i){let r=(t.br??1)*(t.frau?.88:1);s.add(Fe(6.9*r,1.15,24,6),{pos:[0,41.8,0],dreh:[Math.PI/2,0,0],gr:[1,.8,1.7],farbe:e,rau:.75,kn:Vs}),s.add($e(2.5,2.5,1.2,t.eck||6),{pos:[0,41.8,5.9*r],dreh:[Math.PI/2,0,0],...bn(n),kn:Vs}),i&&s.add(_e(1.2,8),{pos:[0,41.8,6.7*r],farbe:i,glut:2.4,kn:Vs})}function qs(s,t,e,n,i,r,a){Ht(s,Vn(t,.95).filter(c=>c[c.length-1].kn===Gs),{zelle:.9*e,s:1.6,...bn(n,.3),fk:(c,h,u,d)=>{h<48.5&&d.multiplyScalar(.74+.26*(Math.abs((h-39)/3.1%1-.5)>.12?1:0)),Math.abs(c)<.5&&u>0&&d.multiplyScalar(.6)}});let o=t.br??1,l=t.frau;if(s.add(Fe((l?5.6:6.6)*o,.75,24,6),{pos:[0,59.4,-.2],dreh:[Math.PI/2-.12,0,0],gr:[1,.82,1],...bn(i,.25),kn:Gs}),r&&(s.add(new Gn(1.7,0),{pos:[0,54.6,(l?6.5:7)*o],gr:[1,1.4,.7],farbe:r,glut:2.8,kn:Gs}),a>=10))for(let c of[1,-1])for(let[h,u,d,p]of[[2.6,55,4,.9],[5,53,3.4,.5],[2.4,51.4,3.2,2]])s.add(pe(.42,d,.4,.1),{pos:[c*h*o,u,(l?5.8:6.6)*o-Math.abs(h)*.28],dreh:[0,c*.32,c*p],farbe:r,glut:2.2,kn:Gs})}function En(s,t,e,n,i,r,a){let o=Un(t),l=(e.sx??9.8)*t,c=(e.frau?.85:1)*(1+Math.min(r,5)*.06);for(let h=0;h<3;h++)s.add(new Cn((5.2-h*.45)*c,16,8,0,6.283,0,1.45),{pos:[l+t*(.9+h*.25),56.6-h*2.3,0],dreh:[0,0,-t*(.42+h*.1)],gr:[1,.86,1.02],...bn(h===0?n:Ws(n,.82),.3),kn:o.oa});if(s.add(Fe(5.15*c,.5,20,6),{pos:[l+t*1.5,56.9,0],dreh:[Math.PI/2,t*.42,0],...bn(i,.25),kn:o.oa}),r>=2)for(let h=0;h<Math.min(r,5);h++){let u=(h-(Math.min(r,5)-1)/2)*.52,d=4+r*1.1-Math.abs(u)*2;s.add(Se(1.15,d,6),{pos:[l+t*(3.2-Math.abs(u)*.6),60.6+d*.32-Math.abs(u),Math.sin(u)*5],dreh:[u*.8,0,-t*.62],...bn(i,.22),kn:o.oa})}a&&r>=3&&s.add(_e(1.3,8),{pos:[l+t*4.7,57.4,2.6],farbe:a,glut:2.4,kn:o.oa})}function Si(s,t,e,n,i,r,a,o){let l=Un(t),c=((e.sx??9.8)+.7)*t,h=(e.mus??1)*(e.frau?.78:1);s.add($e(3.6*h,2.6*h,8,12),{pos:[c,39.8,0],...i,kn:l.ua});for(let u of[43.6,36])s.add(Fe((u>40?3.6:2.6)*h,.42,16,5),{pos:[c,u,0],dreh:[Math.PI/2,0,0],...bn(r,.25),kn:l.ua});for(let u=0;u<a;u++)s.add(Se(.85,3.6+a*.4,5),{pos:[c+t*3.7*h,37.6+u*2.7,-.4],dreh:[0,0,-t*1.35],...bn(r,.22),kn:l.ua});o&&s.add(pe(.5,5,.5,.1),{pos:[c,39.8,3.3*h],farbe:o,glut:2.2,kn:l.ua})}function eu(s,t,e,n,i){Ht(s,Oa(t,e,.42),{zelle:.7*n,s:.6,...bn(i,.35)})}function ki(s,t,e,n,i,r,a){let o=Un(t),l=((e.hx??4.6)+.3)*t;Ht(s,za(t,e,.75,1).concat(Xs(t,e,.55)),{zelle:.9*n,s:1.4,...bn(i,.34),fk:(c,h,u,d)=>{h<5&&Math.abs((h*.7+u*.35)%1.6)<.4&&d.multiplyScalar(.55)}}),s.add(new Cn(3.3,12,7),{pos:[l,20.6,1.2],gr:[1,1.15,.9],...bn(r,.28),kn:o.ub}),a&&s.add(Se(1.1,5,6),{pos:[l,22,4.6],dreh:[.9,0,0],...bn(r,.22),kn:o.ub})}function us(s,t,e,n,i=5){for(let r=0;r<i;r++)for(let a of[1,-1]){let o=(r/(i-1)-.5)*2.5+(a<0?Math.PI:0),l=Math.sin(o),c=l>.25?Od:l<-.25?Bd:Vs;s.add(as([[-2.1,0],[2.1,0],[1.9,-8],[0,-10.6],[-1.9,-8]],.8,.22),{pos:[l*7.5*(t.br??1),41.4,Math.cos(o)*6.1*(t.br??1)],dreh:[-.16,o,0],folge:"YXZ",...bn(r%2?e:Ws(e,.84),.36),kn:[Vs,c],w:(h,u)=>Math.min(.8,(41-u)/9)})}}function Fr(s,t,e,n,i,r){if(Ht(s,za(t,e,.5,1).map(a=>a).concat(Xs(t,e,.4)),{zelle:.95*n,s:1.6,farbe:i,rau:.85}),r){let a=Un(t),o=((e.hx??4.6)+.3)*t;bi(s,r,Ws(r,.7),[o,17.6,0],3.1,3.1,{n:12,lagen:1,l:3.6,r:1.3,kn:a.ub})}}function Fn(s,t,e,n,i){Ht(s,za(t,e,.35),{zelle:1*n,s:1.8,farbe:i,rau:.92})}function Bn(s,t,e,n,i={}){s.add(Ie(t,e,9),{rau:.45,kn:Nn,...i,fk:(r,a,o,l)=>{l.copy(kt(n)),l.multiplyScalar(.8+.2*Math.sin((r+a+o)*2.4)),i.fk&&i.fk(r,a,o,l)}})}function nu(s,t,e,n,i,r=7){for(let a=0;a<2;a++)for(let o=0;o<r-a*2;o++){let l=o/(r-1),c=(24-l*11)*(a?.62:1),h=1.05-l*1.55;s.add(mn([[0,0],[1.6,c*.25],[1.3,c*.8],[0,c],[-1.3,c*.75],[-1,c*.2]],.7),{pos:[t*(3+l*3.4),57-l*7,-6.4-a*.9],dreh:[-.35,t*.5,-t*(1.45-h*.72)],farbe:tu(e,n,l*.7+a*.3),rau:.38,met:i?.3:.75,glut:i||0,kn:Gs})}}var{hell:Ys,misch:We,metall:ye}=ka,uc=(s,t,e)=>new zt().setHSL((s%360+360)%360/360,Math.min(1,t),Math.min(.95,e),Je),A_={donar:[214,.34,.36],ulfr:[24,.42,.32],skadi:[204,.42,.62],hel:[158,.36,.2],vidar:[96,.34,.26]},Qt=[-10.6,32.4,.3],Xe=(s={})=>({kn:5,...s});function Ha(s,t,e,n,i,r){if(s.add($e(n,n*1.08,e-t,9),Xe({pos:[Qt[0],Qt[1],(t+e)/2],dreh:[Math.PI/2,0,0],farbe:i,rau:.7})),r)for(let a=t+2;a<t+r;a+=1.5)s.add(Fe(n*1.12,.28,10,4),Xe({pos:[Qt[0],Qt[1],a],farbe:3811868,rau:.9}))}var Br=(s,t,e,n)=>[mn(s,t),Xe({pos:[Qt[0],Qt[1],e],dreh:[Math.PI/2,0,0],...n})];function zd(s,t,e,n){let i=new xe,r=I=>t>=I,a=A_[s],o=e&&e[1]!=null?e[1]:a[0],l=a[1]*(e&&e[2]?Math.min(2.1,e[2]):1),c=a[2]*(e&&e[3]?Math.min(1.35,Math.max(.62,e[3])):1),h=uc(e&&e[4]!=null?e[4]:{donar:202,ulfr:36,skadi:190,hel:152,vidar:96}[s],.95,.6),u=kt(e&&e[5]||"#b9c2cf"),d=uc(o,l,c),p=uc(o,l*.8,c*.55),f=Math.min(1,Math.max(0,(t-8)/12)),v=We(We(12765912,d,.34),3422794,f*.55),m=r(7)?h:null,g=t<8?0:Math.min(5,1+Math.floor((t-6)/2.5)),_,b,y,w=(I={})=>{r(1)&&en(i,_,4862754,u,r(6)?h:null);for(let D of[1,-1])r(2)&&ki(i,D,_,n,v,u,r(9)),r(1)&&Si(i,D,_,n,r(3)?ye(v):{farbe:5914152,rau:.8},u,r(9)?Math.min(3,Math.floor((t-6)/3)):0,r(12)?h:null),r(6)&&eu(i,D,_,n,v),(r(4)||r(3)&&D<0)&&En(i,D,_,v,u,g,r(11)?h:null);if(r(4)&&qs(i,_,n,v,u,m,t),r(6)&&us(i,_,v,u),r(5)&&!I.keinUmhang&&Xn(i,r(10)?We(d,h,.25):d,Ys(p,.6),{w:_.frau?8.6:10.2,l:r(9)?54:48,fetz:r(13)?9:0}),r(9)&&!I.keinFell&&bi(i,I.fell??6969932,I.fell2??2892831,[0,59.4,-.6],8.8*(_.br??1),6.4,{l:5.6}),r(14)&&(t%2===0||t>=19))for(let D of[1,-1])nu(i,D,u,h,.5);if(t===13||t===17)for(let D of[1,-1])for(let R=0;R<3;R++)i.add(mn([[-1.3,0],[1.3,0],[1.7,15],[0,21],[-1.7,15]],1),{pos:[D*(3+R*2.8),54-R*3,-7.6],dreh:[-.25,0,-D*(.45+R*.4)],...ye(u,.24),kn:1});if(r(15))for(let D=0;D<5;D++){let R=D/5*6.283;i.add(new Gn(1.5,0),{pos:[Math.sin(R)*17,50+Math.cos(R*2)*7,Math.cos(R)*13-3],gr:[.7,2.1,.7],farbe:h,glut:2.4,rau:.2,kn:13})}},S=(I,D,R,E)=>{for(let C=0;C<R;C++){let L=C/R*6.283,U=C%2?.62:1;i.add(mn([[-.95,0],[.95,0],[0,E*U]],.7),{pos:[Math.sin(L)*D,I,Math.cos(L)*D-.6],dreh:[.12,L,0],folge:"YXZ",...ye(u,.2),kn:2})}i.add(Fe(D,.7,24,6),{pos:[0,I,-.6],dreh:[Math.PI/2,0,0],...ye(u,.2),kn:2}),i.add(new Gn(1.2),{pos:[0,I+.6,D-.2],farbe:h,glut:3,kn:2})},x=(I,D,R={})=>{let E=[["e",[0,70.2,-.7],[5.5,5.7,6.1],0],["k",[0,68,-1.6],[0,63.4,-1.8],5.1,4.6]];if(D===2){E.push(["e",[0,68.4,1.3],[4.6,4.8,5.2],0],["q",[0,62.6,6],[2.7,2.7,5],1,[0,0,0],{minus:1,s:.5}]);for(let C of[1,-1])E.push(["e",[C*1.95,68.8,6.4],[1.5,.95,2.2],[0,0,C*.22],{minus:1,s:.25}])}else if(D<3)E.push(["q",[0,66.4,6.4],[2.9,4.2,5.2],1.2,[0,0,0],{minus:1,s:.5}]);else{E.push(["e",[0,67.4,1.2],[5,5.6,5.1],0],["q",[0,62.8,6.2],[1.75,4.6,5.4],.9,[0,0,0],{minus:1,s:.4}]);for(let C of[1,-1])E.push(["e",[C*2.05,68.75,6.2],[2.05,1.25,2.6],[0,0,C*.26],{minus:1,s:.3}])}Ht(i,E,{zelle:.62*n,s:1.6,kn:2,...ye(I,.28),fk:(C,L,U,P)=>{Math.abs(C)<.55&&L>70&&P.copy(u),D===3&&U>1.5&&L<66&&Math.abs(C)>2&&Math.abs(C)<2.75&&P.copy(u)}}),i.add(Fe(5.55,.62,26,6),{pos:[0,70.1,-.5],dreh:[Math.PI/2-.04,0,0],gr:[1,1.09,1],...ye(u,.22),kn:2}),D===1&&i.add(pe(1.3,5.6,.9,.25),{pos:[0,67.9,6.1],dreh:[-.08,0,0],...ye(u,.24),kn:2});for(let C of[1,-1])D===1&&i.add(as([[-1.7,0],[1.7,0],[1.4,-5],[0,-7.4],[-1.5,-4]],.7,.2),{pos:[C*4.2,68.4,2.9],dreh:[0,C*1.05,0],...ye(I,.3),kn:2})},M={auge:r(10)?h:null,augeglut:r(10)?2.2:0};if(s==="donar"){_={br:1.14,mus:1.18,sx:11,haut:13208164,haar:11028508,auge:5813488,boese:.44,...r(10)?M:{},hautfk:(E,C,L,U)=>{let P=Math.abs(E);if(P>9&&C>44&&C<52){let O=(C-44)/2.6%1,z=Math.atan2(L,P-11.3)*2.2;(Math.abs(Math.sin(z+O*6.28))<.2||Math.abs(O-.5)<.07)&&U.lerp(kt(3114692),.75)}}},b=Qe(_),y="hammer",un(i,_,n,{rumpf:0,beine:0}),Wn(i,_,n),Ht(i,Vn(_,.55),{zelle:n,s:2,farbe:d,rau:.9,fk:(E,C,L,U)=>{let P=Math.abs(E);L>0&&P<1.7&&U.copy(u).multiplyScalar(Math.abs(Math.sin(C*1.25)*1.1)<P&&P<1.35?.32:.72),C>57&&U.multiplyScalar(.7),Math.abs(Math.sin(E*1.1+Math.sin(C*.5)))<.12&&C<50&&U.multiplyScalar(.72)}});for(let E of[1,-1])i.add(Ie([[E*7.4,59,2.4],[E*4.6,55.4,6.9],[0,49.6,7.6],[-E*5,44.4,6.2],[-E*7.6,42.4,2]],[1.05,1.05,1.05,1.05,.9],6),{farbe:5518879,rau:.7,kn:1});i.add($e(2.7,2.5,1.4,14),{pos:[0,49.8,8.4],dreh:[Math.PI/2,0,0],...ye(u,.3),kn:1}),i.add(new Gn(1.25),{pos:[0,49.8,9.2],gr:[1,1.3,.7],farbe:h,glut:r(4)?2.6:1.5,kn:1});for(let E of[1,-1])Ht(i,[["k",[E*11,57,0],[E*11.3,53,0],4.9,4.6,{kn:E<0?3:6}]],{zelle:n,farbe:d,rau:.9}),i.add(Fe(4.75,.6,18,5),{pos:[E*11.4,50,0],dreh:[Math.PI/2,0,0],...ye(u,.35),kn:E<0?3:6}),Fn(i,E,_,n,3879982),Fr(i,E,_,n,4862756,9073752);if(Sn(i,_,d,43,25,7.7,11,{fk:(E,C,L,U)=>{if(C<29.4){let P=Math.atan2(E,L)*9;U.copy(u).multiplyScalar(Math.abs(Math.sin(P)*1.6-(C-27.2))<.42||Math.abs(-Math.sin(P)*1.6-(C-27.2))<.42?.8:.3)}else Math.abs(Math.sin(E*1.4+L))<.1&&U.multiplyScalar(.7)}}),!r(1)){en(i,_,4861984,11043662);for(let E of[1,-1])Si(i,E,_,n,{farbe:5125154,rau:.75},kt(10123852),0,null)}i.add(pe(4,4.4,2.6,.8),{pos:[7.6,38.4,3.6],dreh:[0,.9,0],farbe:6044706,rau:.8,kn:0}),i.add(pe(4.2,1.6,2.9,.5),{pos:[7.7,40.2,3.7],dreh:[0,.9,0],farbe:4073238,rau:.8,kn:0}),r(16),zi(i,[-1.25,-.85,-.45,0,.45,.85,1.25].map(E=>[[[Math.sin(E)*3.4,73.4,-1.5],[Math.sin(E)*5.2,69,-3.8*Math.cos(E)-.6],[Math.sin(E)*5.9,62.5,-4.6*Math.cos(E)-.8],[Math.sin(E)*6.6,56,-5.6*Math.cos(E)-1.4]],[1.9,2.1,1.9,.5]]),11028508),Ht(i,[["e",[0,71.4,-1.3],[4.85,4.4,5.2],0],["q",[0,68.6,6],[4,2.4,3.4],1,[0,0,0],{minus:1,s:1}]],{zelle:.6*n,kn:2,farbe:11028508,rau:.75,stoer:(E,C,L)=>Math.sin(E*3.1+C)*.16}),Ht(i,[["e",[0,63.4,3.2],[3.5,2.7,2.7],0],["k",[0,62.4,4.4],[0,55.6,5.6],2.9,.9],["k",[-3.4,66.6,1.6],[-2.2,63,3.3],1.1,1.5],["k",[3.4,66.6,1.6],[2.2,63,3.3],1.1,1.5],["k",[-2.1,65.5,5.1],[0,66.05,5.7],.45,.75],["k",[2.1,65.5,5.1],[0,66.05,5.7],.45,.75],["e",[0,65.1,5.8],[1.05,.4,1],0,{minus:1,s:.3}]],{zelle:.5*n,s:1,kn:2,farbe:11028508,rau:.78,stoer:(E,C,L)=>Math.sin(E*4.2+Math.sin(C*.9)*1.4)*.2,fk:(E,C,L,U)=>U.multiplyScalar(.82+.3*Math.sin(E*4+C))});for(let E of[1,-1])zi(i,[[[[E*1.8,61,5.2],[E*2.4,57,6.6],[E*2.2,52.6,7.2]],[1.2,1,.5]]],11028508),i.add(Fe(1.15,.4,10,5),{pos:[E*2.35,56,6.8],dreh:[1.4,0,0],...ye(u),kn:2});if(r(9)||bi(i,9073752,4075558,[0,58.6,-1],11.6,7.4,{l:8,r:2.3,n:22,lagen:3}),i.add(pe(.34,4.6,.3,.08),{pos:[2.7,68.2,5.05],dreh:[0,.35,.16],farbe:14723216,rau:.6,kn:2}),w({fell:7635086,fell2:3423304}),r(5)&&x(v,r(12)?3:r(8)?2:1),r(5)&&!r(10))for(let E of[1,-1])for(let C=0;C<4;C++)i.add(mn([[-1,0],[1,0],[.8,7-C],[0,9-C*1.4],[-.9,5-C]],.6),{pos:[E*5.4,70-C*.8,-1.6-C*.6],dreh:[-.5-C*.35,0,-E*.42],farbe:We(16777215,u,.35),rau:.4,met:.4,kn:2});if(r(10))for(let E of[1,-1])Bn(i,[[E*4.6,71,-.4],[E*9.6,71.4,-.2],[E*13.4,75.4,1.2],[E*13.6,82,3.4],[E*11.2,86.4,5]],[2.3,2.1,1.6,.9,.15],r(13)?2893872:14207140);r(18)&&S(74.4,4.4,10,6);let D=1+Math.min(t,20)*.012,R=16;Ha(i,-5,R,1.15,5913638,12),i.add(_e(1.7,8),Xe({pos:[Qt[0],Qt[1],-5.6],...ye(u)}));{let E=15*D,C=9.6*D;i.add(pe(C,E,C,1.6),Xe({pos:[Qt[0],Qt[1],R+2.4],...ye(We(11187912,v,.5),.3)}));for(let L of[1,-1]){i.add(pe(C*1.12,2.3,C*1.12,.7),Xe({pos:[Qt[0],Qt[1]+L*E*.33,R+2.4],...ye(u,.24)})),r(8)&&i.add(Se(C*.42,5+t*.12,4),Xe({pos:[Qt[0],Qt[1]+L*(E*.5+2.4),R+2.4],dreh:[L>0?0:Math.PI,.785,0],...ye(u,.22)}));for(let U of[1,-1])i.add(mn([[-.4,-3.4],[1.5,.5],[.2,.4],[.7,3.4],[-1.5,-.4],[-.2,-.4]],.5),Xe({pos:[Qt[0]+U*C*.53,Qt[1],R+2.4],dreh:[0,U*Math.PI/2,Math.PI/2],farbe:h,glut:r(7)?3.4:1.8}))}}}else if(s==="ulfr"){let D=We(uc(o,.26*(e&&e[2]?Math.min(1.8,e[2]):1),.34*(e&&e[3]?Math.min(1.7,e[3]):1)),3813416,.18),R=Ys(D,.42),E=r(1)?h:kt(2775692);_={br:1,mus:1.14,sx:10.2,haut:12419160,haar:13214302,auge:r(4)?h:9355480,augeglut:r(8)?1.8:0,boese:.42,hautfk:(U,P,O,z)=>{O>2&&P>68&&P<70.2&&Math.abs(U)<4.2&&Math.abs(U)>.7&&z.lerp(E,.62),O>0&&P<59&&P>43&&Math.abs(Math.sin(P*.62+Math.abs(U)*.75))<.24&&Math.abs(U)>1.6&&Math.abs(U)<7&&z.lerp(E,.72),Math.abs(U)>8&&P>47&&P<54&&Math.abs((P+U*.3)/2.2%1)<.36&&z.lerp(E,.7)}},b=Qe(_),y="schwung",un(i,_,n,{beine:0}),Wn(i,_,n);for(let U of[1,-1])Fn(i,U,_,n,Ys(d,.62)),Fr(i,U,_,n,4403231,D);Sn(i,_,Ys(D,.7),42,27,7,9.6,{zack:2.4}),r(1)||en(i,_,3811352,10127984),Ht(i,[["e",[0,63.6,3.1],[3,2.2,2.3],0],["k",[0,62.6,4.2],[0,56,5.6],2.2,.7],["k",[-3.2,66.4,1.8],[-1.9,63.2,3.3],.9,1.2],["k",[3.2,66.4,1.8],[1.9,63.2,3.3],.9,1.2],["k",[-1.9,65.5,5.1],[0,66,5.6],.4,.6],["k",[1.9,65.5,5.1],[0,66,5.6],.4,.6],["e",[0,65.1,5.7],[1.1,.42,1],0,{minus:1,s:.3}]],{zelle:.5*n,s:.9,kn:2,farbe:13214302,rau:.78,stoer:(U,P)=>Math.sin(U*4.6+Math.sin(P)*1.2)*.18}),zi(i,[-1,-.5,.5,1].map(U=>[[[Math.sin(U)*4,70,-2],[Math.sin(U)*5.4,64,-1.5],[Math.sin(U)*6.4,57,1.6],[Math.sin(U)*6,52,3]],[1.4,1.5,1.2,.4]]),13214302);let C=r(10);{let U=[["e",[0,71.6,-1.4],[5.6,5.2,6.4],0],["k",[0,72.6,3],[0,70.8,10.6],3.1,1.7],["k",[0,69,-3],[0,60,-5],5.2,5.6],["e",[0,64.8,5.4],[4.1,5.4,5.6],0,{minus:1,s:.8}]];for(let P of[1,-1])U.push(["k",[P*3.6,75.4,-2],[P*4.6,81,-3.4],1.9,.35],["e",[P*2.9,73.8,4.2],[1.3,1.1,1.6],0]);Ht(i,U,{zelle:.62*n,s:1.5,kn:2,...C?ye(We(v,D,.3),.32):{farbe:D,rau:.95},stoer:C?null:(P,O,z)=>Math.sin(P*2.6+z*1.9)*Math.sin(O*2.2)*.2,fk:(P,O,z,X)=>{C||X.lerp(R,Math.min(1,Math.max(0,(O-73)/5))*.65),z>9.4&&O>70.6&&X.set(1182988)}});for(let P of[1,-1]){i.add(_e(.85,8),{pos:[P*2.35,74.4,5.6],farbe:r(3)?h:16760906,glut:r(3)?3:.9,kn:2});for(let O=0;O<2;O++)i.add(Se(.4,O===0?1.9:1.2,5),{pos:[P*(1.9+O*.55),70-(O===0?.4:0),9.6-O*1.6],dreh:[Math.PI,0,0],farbe:16183260,rau:.3,kn:2})}}bi(i,D,R,[0,58.8,-1],10.4,7,{l:7.4,r:2.1,n:20,lagen:3});for(let U=0;U<4;U++)for(let P=0;P<7;P++)i.add(Se(2.2,9,5),{pos:[(P-3)*2.5*(1-U*.08),54-U*7,-6.2-U*.35],dreh:[Math.PI+.22,0,(P-3)*.06],farbe:We(D,R,(P*3+U*5)%7/7),rau:.96,kn:U<2?13:14});i.add(Ie([[0,34,-7],[0,26,-10],[1,18,-10.5],[0,12,-8.5]],[2.2,3.2,2.8,.4],8),{farbe:R,rau:.96,kn:14}),w({keinUmhang:!0,keinFell:!0}),r(18)&&S(76.4,4.4,8,6);let L=1+t*.013;Ha(i,-13,31,1.15,4993568,9);for(let U of r(6)?[1,-1]:[1]){let P=[[0,-5],[5,-7.5],[11.4,-10.6],[13.6,-4],[13.9,2],[12.4,8.4],[5,5],[0,4.4]].map(([O,z])=>[U*O*L,z*L]);i.add(...Br(P,2.6,26,{...ye(We(12897496,v,.45),.24)})),i.add(...Br([[11.2,-10],[13.8,-4],[14.2,2],[12.4,8.2],[11.6,1.6]].map(([O,z])=>[U*O*L,z*L]),1,26,{farbe:r(7)?h:kt(16054527),met:r(7)?0:.9,rau:.15,glut:r(7)?2.4:0})),r(9)&&i.add(Se(1.2,6,5),Xe({pos:[Qt[0],Qt[1]-U*5*L,34],dreh:[Math.PI/2+U*.5,0,0],...ye(u,.22)}))}i.add(pe(3.4,5.4,8,.8),Xe({pos:[Qt[0],Qt[1],26],...ye(u,.28)})),i.add(Se(1.4,7,6),Xe({pos:[Qt[0],Qt[1],34],dreh:[Math.PI/2,0,0],...ye(u,.24)}))}else if(s==="skadi"){_={frau:1,br:.98,sx:8.3,hx:4.2,haut:15781304,haar:15331058,braue:12107976,auge:5028080,lippen:12610160,wange:14712960,boese:.14,...r(10)?M:{}},b=Qe(_),y="schwung",un(i,_,n,{rumpf:0,beine:0}),Wn(i,_,n),Ht(i,Vn(_,.4),{zelle:.9*n,s:2,farbe:d,rau:.85,fk:(R,E,C,L)=>{C>0&&E<58&&Math.abs(Math.abs(R)-(E-40)*.16)<.42&&L.copy(kt(16186367))}});for(let R of[1,-1])Fn(i,R,_,n,Ys(p,.9)),Fr(i,R,_,n,14673646,16186111),Ht(i,Ur(R,_,.45,0,1).slice(0,4),{zelle:.9*n,farbe:d,rau:.88}),bi(i,16777215,12899552,[R*9,36.2,0],2,2,{n:9,lagen:1,l:3,r:1.1,kn:R<0?4:7});Sn(i,_,d,43,19,5.9,11.5,{zack:2,fk:(R,E,C,L)=>{E<24&&L.lerp(kt(16317695),.8)}}),Sn(i,_,kt(15923195),43.4,32,6.1,9.4,{zack:3}),r(1)||en(i,_,8019008,13621476),Ht(i,[["e",[0,71,-1.2],[4.75,4.6,5.35],0],["q",[0,67.4,6.2],[3.1,3.6,3.7],1.2,[0,0,0],{minus:1,s:1}],["k",[-4.1,70,1.4],[-4.3,63,1.6],1.1,.7],["k",[4.1,70,1.4],[4.3,63,1.6],1.1,.7]],{zelle:.55*n,s:1,kn:2,farbe:15331058,rau:.55,stoer:(R,E,C)=>Math.sin(R*3.8)*.12});{let R=[];for(let E=0;E<9;E++)R.push(["e",[Math.sin(E*2.6)*.5,64-E*3.5,-5.6-Math.sin(E*.4)*1.6],[2.2-E*.13,2.3,1.9-E*.09],0,{kn:E<2?2:E<6?13:14}]);Ht(i,R,{zelle:.65*n,s:.8,farbe:15331058,rau:.55}),i.add(Fe(1.4,.5,10,5),{pos:[0,34.4,-6.4],dreh:[Math.PI/2,0,0],...ye(u),kn:14})}if(bi(i,16777215,12373724,[0,59,-.5],6.9,5.4,{l:4.8,r:1.6,n:20}),r(5)||(i.add(Fe(4.75,.5,24,6),{pos:[0,71,-.6],dreh:[Math.PI/2-.1,0,0],gr:[1,1.1,1],...ye(14674164),kn:2}),i.add(new Gn(1),{pos:[0,71.6,4.8],farbe:h,glut:2,kn:2})),w({fell:16777215,fell2:11453654}),r(5)){x(We(v,15267071,.35),r(12)?3:r(8)?2:0);for(let R of[1,-1])if(!r(10))for(let E=0;E<5;E++)i.add(mn([[-1,0],[1,0],[.9,8-E],[0,11-E*1.5],[-.9,6-E]],.6),{pos:[R*5.2,69.6-E*.7,-1-E*.8],dreh:[-.55-E*.3,0,-R*.36],farbe:We(16777215,h,E*.12),rau:.3,met:.3,kn:2})}if(r(10))for(let R of[1,-1]){let E={rau:.12,glut:r(12)?.5:.25,farbe:We(15268095,h,.3)},C=(L,U)=>i.add(Ie(L,U,6),{...E,kn:2});C([[R*3.8,74,-1],[R*7,79,-2],[R*9,86,-1],[R*8,92,1]],[1.5,1.2,.9,.12]),C([[R*6.6,78.4,-2],[R*11.4,82,-1.4],[R*13.6,88,1]],[1,.8,.12]),C([[R*8.7,84.6,-1.2],[R*12,89.6,-2.6]],[.8,.1]),C([[R*5.6,76.6,-1.6],[R*5.4,81.4,3]],[.8,.1])}r(18)&&S(74.6,4.2,12,7);let D=1+t*.012;Ha(i,-24,30,.85,14673646,0);for(let R of[-22,8,28])i.add(Fe(1.05,.42,10,5),Xe({pos:[Qt[0],Qt[1],R],...ye(u)}));{let R={farbe:We(14677247,h,.4),rau:.08,glut:r(7)?.9:.35};if(i.add(...Br([[-1.6,-6],[1.6,-6],[4.4*D,1],[2.2,8],[0,17*D],[-2.2,8],[-4.4*D,1]],3.2,34,R)),r(4))for(let E of[1,-1])i.add(...Br([[0,-3],[E*7*D,2],[E*9*D,9*D],[E*4,4],[0,2]],1.8,31,R));r(9)&&i.add(...Br([[-1.4,5],[1.4,5],[0,-9]],2,-26,R))}r(3)||Xn(i,15923195,We(d,16777215,.4),{w:7.4,l:34,weit:.3})}else if(s==="hel"){let D=kt(5078904);_={frau:1,br:.94,sx:8,hx:4,haut:15126468,haar:1381660,auge:h,augeglut:2,lippen:4856876,wange:10518672,boese:.24,hautfk:(C,L,U,P)=>{let O=Math.min(1,Math.max(0,(C+.25+Math.sin(L*1.3)*.4)*1.8));P.lerp(D,O),O>.5&&Math.abs(Math.sin(L*1.7+U*1.1+C)*Math.sin(C*1.9-L*.6))<.1&&P.multiplyScalar(.4)}},b=Qe(_),y="schwung",un(i,_,n,{rumpf:0}),Wn(i,_,n),Ht(i,Vn(_,.35),{zelle:.9*n,s:1.8,farbe:p,rau:.7,fk:(C,L,U,P)=>{U>1&&Math.abs((L+Math.abs(C)*.8)/3%1-.5)<.1&&L>42&&L<56&&P.copy(u).multiplyScalar(.55)}});for(let C of[1,-1])i.add(os((L,U)=>{let P=(L-.5)*5.6;return[C*(8.4+U*1.5)+Math.sin(P)*(2.6+U*3.2),53-U*19-(U>.85?Math.round(L*10)%2*3.4:0),Math.cos(P)*(2.6+U*3)-U*1.5]},10,7,.25),{farbe:Ys(p,.75),rau:.9,kn:C<0?[3,4]:[6,7],w:(L,U)=>(48-U)/6});Sn(i,_,p,43,5,5.7,14.5,{zack:7,n:16,fk:(C,L,U,P)=>{P.lerp(We(331789,h,.16),Math.min(1,(43-L)/40))}}),Sn(i,_,Ys(d,.8),43.4,24,5.9,10.4,{zack:5}),r(1)||en(i,_,2105375,14208692);for(let C=0;C<4;C++)for(let L of[1,-1])i.add(Ie([[L*.6,55.6-C*2.7,5.9],[L*3.8,55-C*2.7,5.4],[L*6,53.2-C*2.6,2.6]],[.62,.55,.3],6),{farbe:14471864,rau:.55,kn:1});if(Ht(i,[["e",[0,71.2,-1.3],[4.8,4.6,5.4],0],["q",[0,67.6,6.2],[2.9,3.9,3.7],1.2,[0,0,0],{minus:1,s:1}]],{zelle:.55*n,s:1,kn:2,farbe:1381660,rau:.62,stoer:(C,L,U)=>Math.sin(C*3.6)*.14}),zi(i,[-1.5,-1.15,-.75,-.38,0,.38,.75,1.15,1.5].map((C,L)=>[[[Math.sin(C)*3.6,73,-1.5],[Math.sin(C)*5,67.4,-3.7*Math.cos(C)+.2],[Math.sin(C)*5.6,58,-4.6*Math.cos(C)-.6],[Math.sin(C)*(6.4+L%2),46,-6*Math.cos(C)-1.2],[Math.sin(C)*(7+L%3),39+L%3*3,-6.4*Math.cos(C)-1.6]],[1.4,1.8,1.9,1.4,.15]]),1381660,2,{rau:.38}),((C,L,U,P,O)=>{for(let z=0;z<C;z++){let X=(z/(C-1)-.5)*3.5+Math.PI,J=L*(1-Math.abs(z/(C-1)-.5)*.75);i.add(Se(.72,J,5),{pos:[Math.sin(X)*U,P+J*.36,Math.cos(X)*U-.5],quat:new Be().setFromUnitVectors(new H(0,1,0),new H(Math.sin(X)*.75,1,Math.cos(X)*.55).normalize()),farbe:O,rau:.35,met:.5,kn:2})}})(9,9+Math.min(10,t)*.7,4.7,73,r(8)?u:kt(2763824)),i.add(Fe(4.9,.55,24,6),{pos:[0,71.8,-.8],dreh:[Math.PI/2-.14,0,0],gr:[1,1.08,1],...ye(r(1)?u:4869200),kn:2}),w({fell:2763314,fell2:789520}),r(8)&&Ht(i,r(12)?[["e",[0,68,1.6],[4.4,5,4.6],0],["k",[0,64.6,3.4],[0,62.6,4.2],2.2,1.1],...[1,-1].map(C=>["e",[C*2,68.4,6.4],[1.35,1.15,1.6],0,{minus:1,s:.4}]),["e",[0,66.2,6.6],[.7,.8,1],0,{minus:1,s:.3}]]:[["e",[1.9,68.4,1.7],[3,4.8,4.5],0],["e",[2,68.4,6.4],[1.35,1.15,1.6],0,{minus:1,s:.4}]],{zelle:.5*n,s:1,kn:2,farbe:15129794,rau:.5,fk:(C,L,U,P)=>{L<65.2&&U>3&&Math.abs(C/.9%1)<.2&&P.multiplyScalar(.25)}}),r(10))for(let C of[1,-1])Bn(i,[[C*4.2,72.6,-1],[C*9,76,-2.6],[C*11.4,83,-2.4],[C*8.6,91,1.4],[C*4.6,94,4.4]],[1.9,1.7,1.3,.8,.12],r(13)?1841696:13616294);r(18)&&S(74.8,4.3,12,6);let E=1+t*.012;Ha(i,-26,34,.95,r(6)?14274484:4864816,0);for(let C=0;C<4;C++)i.add(_e(1.35,7),Xe({pos:[Qt[0],Qt[1],-24+C*18],farbe:14274484,rau:.5}));{let C=[];for(let O=0;O<=9;O++){let z=O/9;C.push([(2+z*27)*E,(3.4+Math.sin(z*2.2)*7.6-z*7.6)*E])}for(let O=8;O>=0;O--){let z=O/9;C.push([(2+z*27)*E,(-2.6+Math.sin(z*2.2)*5.2-z*5.6)*E])}let U=new Pi;C.forEach((O,z)=>z?U.lineTo(...O):U.moveTo(...O));let P=new Zi(U,{depth:.4,bevelEnabled:!0,bevelThickness:.7,bevelSize:.8,bevelSegments:1});i.add(P,Xe({pos:[Qt[0]+.2,Qt[1],33],dreh:[Math.PI/2,0,0],...ye(We(12110020,v,.4),.2),fk:(O,z,X,J)=>{X<31.4-(Qt[1]-z)*0&&J.lerp(h,.35)}})),i.add(os((O,z)=>{let X=(1-O)*9,J=Math.floor(Math.min(8,X)),nt=X-J,K=C[18-J]||C[9],W=C[18-J-1]||C[9],tt=K[0]+(W[0]-K[0])*nt,ot=K[1]+(W[1]-K[1])*nt;return[tt,ot-z*1.5,0]},12,1,.25),Xe({pos:[Qt[0],Qt[1],33],dreh:[Math.PI/2,0,0],farbe:h,glut:r(4)?3:1.8})),i.add(_e(3,10),Xe({pos:[Qt[0],Qt[1],33.4],gr:[.9,1,1.1],farbe:14866622,rau:.5}));for(let O of[1,-1])i.add(_e(.75,6),Xe({pos:[Qt[0]+O*2.3,Qt[1]+1.3,34.4],farbe:h,glut:3}))}}else{_={br:1.02,mus:1.05,haut:13210736,haar:4863012,auge:10149744,augeglut:1.2,boese:.34},b=Qe(_),y="schwung";let D=kt(5007924),R=kt(13152368),E=kt(9279650);un(i,_,n,{rumpf:0,beine:0}),Wn(i,_,n),Ht(i,Vn(_,.5),{zelle:n,s:2,farbe:4866096,rau:.9}),qs(i,_,n,We(E,D,.35),R,kt(10215516),4);for(let L of[1,-1])Fn(i,L,_,n,3814438),L<0?ki(i,L,_,n,E,R,!0):Fr(i,L,_,n,4863010),Si(i,L,_,n,{farbe:5914664,rau:.8},R,0),En(i,L,_,We(E,D,.3),R,2);us(i,_,We(E,D,.35),R),en(i,_,3811352,R),Ht(i,[["e",[0,71,-1.6],[5.6,5.8,6.2],0],["k",[0,67,-2.4],[0,59.6,-2.6],5.4,6.6],["e",[0,66.8,6],[3.7,5.2,5.4],0,{minus:1,s:1}]],{zelle:.7*n,s:2,kn:2,farbe:D,rau:.95}),Ht(i,[["e",[0,63.7,3],[3.1,2.2,2.4],0],["k",[0,62.6,4],[0,59.4,4.8],1.9,.8],["e",[0,65.2,5.8],[1.2,.7,1],0,{minus:1,s:.3}]],{zelle:.5*n,s:.9,kn:2,farbe:4863012,rau:.8}),Xn(i,D,2373148,{w:10,l:50,fetz:8});let C=Ve(5);for(let L=0;L<46;L++){let U=C()*2-1,P=C()*.9;i.add(mn([[0,-2.4],[1.5,-.4],[0,2.8],[-1.5,-.4]],.4),{pos:[U*10*(1+P*.5),57-P*46,-6.4-P*1.8],dreh:[C()*.5,C()-.5,C()*3],farbe:We(7313984,10123824,C()),rau:.9,kn:P<.4?13:14})}for(let L of[1,-1])Bn(i,[[L*3.6,75,-1],[L*6.6,80,-1.6],[L*7,86,-.4]],[1.1,.8,.12],6966320),Bn(i,[[L*6,79,-1.5],[L*10,82.6,-.4]],[.8,.1],6966320);Ha(i,-5,4,1.05,3811352,8),i.add(_e(1.8,8),Xe({pos:[Qt[0],Qt[1],-6],...ye(R)})),i.add(pe(2.6,13,2.4,.7),Xe({pos:[Qt[0],Qt[1],4.6],...ye(R)})),i.add(...Br([[-2.5,0],[2.5,0],[2.1,30],[0,37],[-2.1,30]],1.8,5,{...ye(12897494,.18)})),i.add(pe(2.1,.6,22,.1),Xe({pos:[Qt[0],Qt[1],18],farbe:10215516,glut:2.4}))}if(s==="hel")for(let[I,D,R,E,C]of[[0,29.6,3.4,2.1,6],[-1.1,29.4,2.8,1.3,4],[1.2,29.4,3.8,1.2,4.4]])i.add(Ie([[-Qt[0]+I,D,R],[-Qt[0]+I*1.5,D-C*0,R+C*.55],[-Qt[0]+I*.4,D,R+C*1.3]],[E,E*.8,.1],7),{farbe:h,glut:2.2,kn:8});i.gestalt(b,_.frau?{kopf:1.15,hand:1.12,arm:1.06,fuss:1.08,taille:.07,breit:.5}:{kopf:1.2,hand:1.26,arm:1.16,fuss:1.18,taille:.14,breit:1.3});let F={donar:{r:[-4,-.42,-.17],l:[4.5,.38,.17],tief:.8,p:{0:[.02,-.1],1:[.02,.26,.02],2:[.1,-.34,.05],3:[-.5,-.2,-.42],4:[-1.8],5:[.1,-.35],6:[.22,0,.72],7:[-.3,0,-1.5]}},ulfr:{r:[-8,-.5,-.17],l:[8,.3,.15],tief:3.4,p:{0:[.1,-.2],1:[.34,.3,.03],2:[-.3,-.42,.08],3:[-.4,-.35,-.3],4:[-1.45],5:[-.4,-.6],6:[-.55,0,.62],7:[-1.1,0,-.35]}},skadi:{r:[-1,-.3,-.1],l:[4.5,.45,.12],tief:.3,p:{0:[0,-.12,.075],1:[-.05,.2,-.12],2:[.05,-.26,.1],3:[-.25,-.25,-.26],4:[-1.15],5:[.05,-.12],6:[.24,0,.6],7:[-.35,0,-1.42]}},hel:{r:[0,-.2,-.06],l:[3,.3,.08],tief:0,p:{0:[0,-.1,.05],1:[-.09,.2,-.07],2:[.18,-.3,.14],6:[-.62,0,.42],7:[-1.25,0,-.1],8:[.2,0,0]}},vidar:{r:[-5,-.45,-.15],l:[5,.3,.13],tief:1.4,p:{0:[.04,-.16],1:[.12,.26],2:[.14,-.32,.04],6:[.1,0,.4],7:[-.7,0,-.6]}}}[s];return{M:i,P:b,o:{gr:s==="donar"?.93:.9,art:y,kreis:!0,halt:s==="donar"?"seite":s==="ulfr"?"schulter":s==="hel"?"haengt":"speer",zweih:s==="ulfr"||s==="hel",st:F,v:0}}}var{hell:R_,misch:C_,metall:qe}=ka,li=s=>({kn:5,...s}),Js=s=>[-(s.sx??9.8)-.8,32.4,.3],fs=(s,t,e,n,i,r)=>{let a=Js(t);s.add($e(i,i*1.1,n-e,7),li({pos:[a[0],a[1],(e+n)/2],dreh:[Math.PI/2,0,0],farbe:r,rau:.85}))},Ga=(s,t,e,n,i,r)=>{let a=Js(t);s.add(mn(e,n),li({pos:[a[0],a[1],i],dreh:[Math.PI/2,0,0],...r}))},kd=(s,t,e,n,i)=>{fs(s,t,-4,3,1,3811870);let r=Js(t);s.add(pe(9,1.8,1.8,.4),li({pos:[r[0],r[1],3.4],...qe(i||8022602,.45)})),Ga(s,t,[[-1.9,0],[1.9,0],[1.7,e*.55],[2.1,e*.6],[1.3,e*.9],[0,e],[-1.6,e*.82],[-1.2,e*.4]],1.4,4,{...qe(n,.42)})},dc=(s,t,e,n,i,r=.8,a=2)=>{for(let o of[1,-1])s.add(_e(r,7),{pos:[o*e,n,i],farbe:t,glut:3,kn:a})},iu=(s,t,e=1)=>{for(let n of[1,-1])Bn(s,[[n*4,72,0],[n*8*e,74,0],[n*10*e,79,2],[n*8.6*e,84,4]],[1.7,1.5,1,.1],t)};function fc(s,t,e,n,i={}){let r=i.gr||1,a=[["e",[0,70,-.4],[4.7*r,4.9*r,5.2*r],0],["e",[0,66.4,1.6],[3.7*r,3.6*r,3.9*r],0],["e",[0,63.8,2.4],[2.9*r,1.7,2.7],0],["k",[-2.6,70.6,4.2],[2.6,70.6,4.2],.9,.9]];for(let o of[1,-1])a.push(["e",[o*1.95,68.8,5.6],[1.5,1.25,1.6],0,{minus:1,s:.6}]);i.nase?a.push(["k",[0,68.8,5],[0,66,5+i.nase],.7,1.2]):a.push(["e",[0,66.6,6.2],[.75,1.1,1.1],0,{minus:1,s:.4}]),Ht(s,a,{zelle:.8*t,s:1.2,kn:2,farbe:e,rau:i.rau??.7,fk:(o,l,c,h)=>{c>3&&l<65.6&&l>63.6&&!i.lippe&&h.multiplyScalar(Math.abs(o/.95%1)<.28?.25:1.1),i.fk&&i.fk(o,l,c,h)}}),dc(s,n,1.95,68.7,4.5,.85)}var su=(s,t,e,n=22)=>Sn(s,t,e,42.6,42-n,7*(t.br??1),9.4*(t.br??1),{zack:4,n:9}),oi=(s,t,e)=>({M:s,P:t,o:e}),pc={draugr(s,t){let e=new xe,n={br:.98,mus:.88,haut:8823948};t*=1.7,un(e,n,t,{beine:0}),fc(e,t,10270876,s?16730672:8843519,{fk:(i,r,a,o)=>{Math.sin(i*1.9+r)*Math.sin(a*1.7)>.55&&o.multiplyScalar(.6)}});for(let i of[1,-1])Fn(e,i,n,t,3489855),Ht(e,Xs(i,n),{zelle:t,farbe:3813158});return su(e,n,4477519),Ht(e,Vn(n,.6).slice(0,3),{zelle:t,s:2,farbe:5596767,rau:.95,fk:(i,r,a,o)=>{Math.abs((r+i*.2)/2.4%1)<.3&&o.multiplyScalar(.62)}}),en(e,n,4863010,9075288),En(e,-1,n,7108740,10126424,s?3:1),s&&En(e,1,n,5857902,10126424,3),e.add(new Cn(5.7,14,7,0,6.283,0,1.5),{pos:[0,69.8,-.3],gr:[1,1,1.08],...qe(7240326,.5),kn:2}),e.add(Fe(5.6,.6,18,5),{pos:[0,70.2,-.3],dreh:[Math.PI/2,0,0],gr:[1,1.08,1],...qe(9074768,.5),kn:2}),e.add(pe(1.2,5,.9,.2),{pos:[0,68.4,5.6],...qe(9074768,.5),kn:2}),iu(e,s?2761248:12101768,s?1.05:.72),kd(e,n,27,10003630),e.add($e(8.6,8.6,1.3,16),{pos:[11.6+2.4,37,2],dreh:[0,0,Math.PI/2],farbe:5915696,rau:.9,kn:7}),e.add(Fe(8.6,.7,18,5),{pos:[11.6+2.4,37,2],dreh:[0,Math.PI/2,0],...qe(8029328,.5),kn:7}),e.add(_e(2.2,8),{pos:[11.6+3.2,37,2],...qe(10134704,.4),kn:7}),oi(e,Qe(n),{gr:.8,art:"hieb",buckel:.12})},archer(s,t){let e=new xe,n={br:.86,mus:.74,haut:9743504};t*=1.7,un(e,n,t,{beine:0}),fc(e,t,11058334,s?16730672:16765024);for(let i of[1,-1])Fn(e,i,n,t,3817520),Ht(e,Xs(i,n,.3),{zelle:t,farbe:4864038});Ht(e,Vn(n,.6).slice(0,3),{zelle:t,s:2,farbe:5661506,rau:.95}),su(e,n,4871736,18),en(e,n,4863010,9075288),Ht(e,[["e",[0,70.6,-1.2],[5.8,5.8,6.2],0],["k",[0,67,-3],[0,60,-3],5.2,7],["e",[0,67,6],[3.7,5,5.2],0,{minus:1,s:1}]],{zelle:.95*t,s:2,kn:2,farbe:3556910,rau:.95}),s&&iu(e,2761248,.8),Xn(e,3951664,1844758,{w:8,l:38,fetz:7}),e.add($e(2.5,2,17,8),{pos:[-4,55,-7],dreh:[0,0,-.4],farbe:5915948,kn:1});for(let i=0;i<4;i++)e.add(Se(1.1,4,4),{pos:[-7.6+i*1.1,65.5+i%2,-7-i%3*.8],dreh:[0,0,-.4],farbe:14208176,kn:1});{e.add(Ie([[10.6,14.5,3.4],[10.6,20,6.6],[10.6,29,4.4],[10.6,33,3.4],[10.6,37,4.4],[10.6,46,6.6],[10.6,51.5,3.4]].map(([r,a,o])=>[r,a,o]),[.4,.9,1.25,1.4,1.25,.9,.4],6),{farbe:9069110,rau:.6,kn:8});for(let[r,a]of[[14.8,33],[33,51.2]])e.add($e(.22,.22,a-r,4),{pos:[10.6,(r+a)/2,1.6],dreh:[r<20?.19:-.19,0,0],farbe:15263960,kn:8})}return oi(e,Qe(n),{gr:.78,art:"bogen",halt:"haengt"})},troll(s,t){let e=new xe,n={br:1.42,mus:1.5,bmus:1.25,sx:14.4,hx:6,hand:1.6,haut:8361040,bauch:1,sy:57};t*=1.9;let i=(r,a,o,l)=>{o>2&&Math.abs(r)<7&&a<55&&l.lerp(kt(12765322),.5),Math.sin(r*.9+a*.4)*Math.sin(a*.8-o)>.72&&l.multiplyScalar(.6)};n.hautfk=i,un(e,n,t),Ht(e,[["e",[0,66.6,1.6],[6.2,6,6.2],0],["e",[0,62.8,4],[5.6,3.4,4.4],0],["k",[0,67.4,7],[0,65,10],1.4,2.3],["k",[-3.4,69.4,6],[3.4,69.4,6],1.5,1.5],["k",[4,67,0],[12,70,-2],1.7,.4],["k",[-4,67,0],[-12,70,-2],1.7,.4]],{zelle:1.1*t*.8,s:1.6,kn:2,farbe:9676894,rau:.75}),dc(e,s?16726560:16760896,2.6,67.6,6.9,1);for(let r of[1,-1])e.add(Se(1.2,5.6,6),{pos:[r*3.4,64,7.4],dreh:[-.15,0,-r*.12],farbe:15919824,rau:.4,kn:2});for(let r=0;r<5;r++)e.add(Se(1.4,7-Math.abs(r-2),5),{pos:[0,72-r*.4,2-r*2.4],dreh:[-.3-r*.25,0,0],farbe:3815972,rau:.95,kn:2});su(e,n,5914920,20),en(e,{br:1.4},4861976,13154448),s&&(En(e,1,n,5857902,10520656,4),En(e,-1,n,5857902,10520656,4),iu(e,2366488,1)),fs(e,n,-8,14,1.8,5914662);{let r=Js(n);e.add(Pr([[1.8,0],[3.6,6],[5.2,14],[5.4,20],[3.6,24],[0,25]],9),li({pos:[r[0],r[1],10],dreh:[Math.PI/2,0,0],farbe:6966316,rau:.95}));for(let a=0;a<9;a++){let o=a*2.4,l=18+a*1.7;e.add(Se(1,4,5),li({pos:[r[0]+Math.cos(o)*5.6,r[1]+Math.sin(o)*5.6,l],quat:new Be().setFromUnitVectors(new H(0,1,0),new H(Math.cos(o),Math.sin(o),0)),...qe(11055288,.4)}))}}return oi(e,Qe(n),{gr:.72,art:"hammer",buckel:.22,schritt:.8,tief:2})},skelett(s,t,e=0){let n=new xe,i=e?15524554:14083802,r=e?16728112:6094760,a={br:e?1.12:.95,sx:e?10.6:9};t*=1.5,fc(n,t*.9,i,r,{gr:.98});let o=[["k",[0,41,-1.4],[0,62,-1.8],1.5,1.3,{kn:1}],["e",[0,39,-.4],[5.2,3,3.4],0,{kn:0}]];for(let l of[1,-1]){let c=Un(l),h=a.sx*l,u=e?1.35:1;o.push(["k",[l*2,58.6,2],[h,58,0],.8*u,1.1*u,{kn:1}]),n.add(_e(2*u,8),{pos:[h,56.4,0],farbe:i,kn:c.oa}),n.add($e(1.15*u,1*u,11,7),{pos:[h+.4*l,51,0],farbe:i,kn:c.oa}),n.add(_e(1.6*u,7),{pos:[h+.6*l,45.6,0],farbe:i,kn:c.ua});for(let d of[-.7,.7])n.add($e(.6*u,.55*u,11,5),{pos:[h+.7*l+d,39.6,0],farbe:i,kn:c.ua});Ht(n,Oa(l,a,-.35),{zelle:t,farbe:i,s:.6}),n.add($e(1.5*u,1.15*u,16,7),{pos:[l*4.8,29,0],farbe:i,kn:c.ob}),n.add(_e(1.9*u,8),{pos:[l*4.9,20.4,.4],farbe:i,kn:c.ub}),n.add($e(1.15*u,.9*u,16,6),{pos:[l*4.9,11.6,-.2],farbe:i,kn:c.ub}),Ht(n,Xs(l,a,-.5).slice(0,1),{zelle:t,farbe:i});for(let d=0;d<5;d++)n.add(Ie([[0,57-d*2.9,-2],[l*(5.6-d*.35),56.4-d*3,-.8],[l*(5-d*.4),54.6-d*3,4],[l*.8,54.2-d*2.6,4.9]],[.62*u,.75*u,.7*u,.55],5,8),{farbe:i,rau:.6,kn:1})}if(Ht(n,o,{zelle:t,s:.8,farbe:i,rau:.6}),Sn(n,a,e?5909020:2181178,42,24,6.4,8,{zack:5,n:8}),en(n,a,3811870,e?11569744:7319184),e){for(let c of[1,-1])Bn(n,[[c*4,72,0],[c*10,71,1],[c*12,76,3.4],[c*10,81,6]],[1.8,1.6,1,.1],13615260);En(n,-1,a,9075292,14734512,4),fs(n,a,-8,24,1.5,14208176);let l=Js(a);for(let c of[1,-1])n.add(_e(3.4,9),li({pos:[l[0]+c*2.6,l[1],27],farbe:i,rau:.55}));n.add($e(2.4,1.6,8,8),li({pos:[l[0],l[1],22],dreh:[Math.PI/2,0,0],farbe:i}))}else kd(n,a,25,10274996,4880996);return oi(n,Qe(a),{gr:e?.8:.62,art:"hieb",buckel:.08})},knochen(s,t){return pc.skelett(s,t,1)},grab(s,t){let e=new xe,n={br:1.16,mus:1.1,sx:11.2,haut:9085580};t*=1.7,un(e,n,t,{beine:0}),fc(e,t,10138776,16765008);let i=7108998,r=11573858;for(let a of[1,-1])Fn(e,a,n,t,3554886),ki(e,a,n,t,i,r,!1),Si(e,a,n,t,qe(i),r,1),En(e,a,n,i,r,2),Bn(e,[[a*4.4,71,0],[a*11,71,0],[a*13.6,77,2],[a*12,84,4.4]],[2,1.7,1.1,.1],14735034);return qs(e,n,t,i,r,null,0),us(e,n,i,r),en(e,n,4863010,r),e.add(new Cn(5.8,14,7,0,6.283,0,1.6),{pos:[0,69.8,-.3],gr:[1,1,1.08],...qe(i,.42),kn:2}),e.add(Fe(5.8,.7,18,5),{pos:[0,69.8,-.3],dreh:[Math.PI/2,0,0],gr:[1,1.08,1],...qe(r,.4),kn:2}),Xn(e,3951192,1712684,{w:10,l:44,fetz:6}),fs(e,n,-22,28,1.05,5914662),Ga(e,n,[[-1.4,-4],[1.4,-4],[3.6,2],[0,14],[-3.6,2]],2,31,qe(12897494,.3)),e.add(as([[-7,-13],[-8.4,4],[-7.4,11],[0,14],[7.4,11],[8.4,4],[7,-13],[0,-17]],2,.5),{pos:[13.6+2,37,3],dreh:[0,Math.PI/2,0],farbe:5521452,rau:.8,kn:7}),e.add(Fe(8.4,.8,18,5),{pos:[13.6+3,37,3],dreh:[0,Math.PI/2,0],gr:[1,1.5,1],...qe(r,.4),kn:7}),e.add(_e(3,9),{pos:[13.6+3.4,37,3],gr:[.6,1,1],...qe(12897494,.3),kn:7}),oi(e,Qe(n),{gr:.8,art:"stoss",halt:"speer",schritt:.85})},hexe(s,t){let e=new xe,n={frau:1,br:.92,sx:8,hx:4,haut:10271364,haar:4870232,auge:13172560,augeglut:2.4,lippen:4857904,boese:.5};t*=1.6,un(e,n,t,{rumpf:0}),Wn(e,n,t*1.1),e.add(Se(1.2,4,6),{pos:[0,66.8,7.4],dreh:[1.9,0,0],farbe:9218932,kn:2}),Ht(e,Vn(n,.5),{zelle:t,s:2,farbe:4995686,rau:.9}),Sn(e,n,4995686,43,5,6,14,{zack:6,n:12,fk:(i,r,a,o)=>o.multiplyScalar(.5+r/80)}),en(e,n,2760752,13152352,10551136),Xn(e,3812436,1576996,{w:9,l:52,fetz:9}),zi(e,[-1.4,-.9,-.4,.4,.9,1.4].map((i,r)=>[[[Math.sin(i)*3.8,72,-1],[Math.sin(i)*5.4,66,-3*Math.cos(i)],[Math.sin(i)*6.6,56,-4*Math.cos(i)+1],[Math.sin(i)*8,47+r%2*4,-3]],[1.3,1.5,1.2,.1]]),6054508),e.add(Pr([[0,0],[11,-1.6],[11.4,-.8],[5.8,1.2],[5,5],[3.2,13],[1.4,21],[0,23]],16),{pos:[0,72.6,-.8],dreh:[-.16,0,.07],farbe:3352138,rau:.9,kn:2}),e.add(Fe(5.6,.8,18,5),{pos:[0,74.6,-.9],dreh:[Math.PI/2-.16,.07,0],...qe(13152352,.4),kn:2}),fs(e,n,-28,26,1,5126696);{let i=Js(n);for(let r=0;r<3;r++){let a=r*2.094;e.add(Ie([[i[0],i[1],25],[i[0]+Math.cos(a)*4.4,i[1]+Math.sin(a)*4.4,30],[i[0]+Math.cos(a)*2,i[1]+Math.sin(a)*2,36]],[.9,.8,.15],5),li({farbe:5126696}))}e.add(new Li(3,1),li({pos:[i[0],i[1],30.5],farbe:11599712,glut:3.2}))}return oi(e,Qe(n),{gr:.8,art:"zauber",halt:"speer",schritt:.6})},geist(s,t){let e=new xe,n={br:.94,mus:.7,haut:10479836};t*=1.7;let i=kt(13172720),r=kt(2787968),a=(o,l,c,h)=>h.copy(i).lerp(r,Math.min(1,Math.max(0,(56-l)/46)));Ht(e,[["e",[0,69.5,0],[6.4,7,6.6],0,{kn:2}],["k",[0,62,-1],[0,56,-1],5,8.4,{kn:1}],["k",[0,54,0],[0,36,-1],8,6.8,{kn:1}],["k",[0,36,-1],[1,20,-6],6.4,4,{kn:13}],["k",[1,20,-6],[-1,6,-13],4,.7,{kn:14}],["e",[0,67.6,7],[4,5,5],0,{minus:1,s:1.4}]],{zelle:t,s:3,glut:.22,farbe:10479836,rau:.4,fk:a});for(let o of[1,-1]){Ht(e,Ur(o,n,.6),{zelle:t,s:2,glut:.2,farbe:10479836,fk:a});for(let l=0;l<4;l++)e.add(Se(.7,6,5),{pos:[o*(9.4+l*.9),29.6,.6-(l-1.5)*.9],dreh:[Math.PI,0,o*.1],farbe:14221300,glut:.8,kn:o<0?5:8})}return e.add(_e(5,10),{pos:[0,68,1],farbe:404008,rau:1,kn:2}),dc(e,15269887,2,69,5.4,1.15),oi(e,Qe(n),{gr:.78,art:"zauber",halt:"haengt",schwebt:15,schritt:.1})},golem(s,t){let e=new xe,n=Ve(3),i=3112884,r=11066612,a=(l,c,h,u=1)=>{let d=new Li(1,1),p=d.attributes.position,f=new Map;for(let v=0;v<p.count;v++){let m=[p.getX(v),p.getY(v),p.getZ(v)].map(_=>_.toFixed(2)).join();f.has(m)||f.set(m,.82+n()*.34);let g=f.get(m);p.setXYZ(v,p.getX(v)*g,p.getY(v)*g,p.getZ(v)*g)}e.add(d,{pos:l,gr:c,flach:!0,rau:.2,met:.1,kn:h,fk:(v,m,g,_,b,y)=>_.copy(kt(i)).lerp(kt(r),Math.min(1,Math.max(0,y*.5+.5))*.9)})},o={sx:16,hx:7};a([0,53,0],[13,10.5,9.4],1),a([0,41,0],[8.6,6.6,7],0),a([0,67,3],[6,5.6,6],2),dc(e,6353151,2.4,67.6,8.2,1.2),e.add(new Gn(3.2),{pos:[0,53,8.6],farbe:9499903,glut:3,kn:1});for(let l of[1,-1]){let c=Un(l);a([l*16,57,0],[7,6.6,6.8],c.oa),a([l*17,49,0],[4.4,6,4.4],c.oa),a([l*17.4,40,0],[6,7.4,6],c.ua),a([l*17.6,31.6,1],[6.6,6,6.8],c.ha),a([l*7,30,0],[5,8.6,5],c.ob),a([l*7.4,12,0],[5.6,9.4,5.8],c.ub),a([l*7.6,3.4,2],[6,3.6,7.6],c.ub);for(let h=0;h<3;h++){let u=13+n()*8;e.add(new vn(0,2,u,5),{flach:!0,pos:[l*(4+h*5),61+u*.3-h,-5-h],dreh:[-.6,0,-l*(.15+h*.25)],rau:.1,glut:.12,farbe:10476788,kn:h<2?1:c.oa})}}return oi(e,Qe(o),{gr:.66,art:"hammer",halt:"haengt",buckel:.15,schritt:.7,tief:1})},wolf(s,t){return ru(t*1.5,{c:5857902,b:11450562,d:2896442,auge:16760896,gr:.62,galopp:1})},baer(s,t){return ru(t*1.8,{c:6176808,b:9201732,d:3351055,auge:16742960,gr:.58,baer:1})},hrimwolf(s,t){return ru(t*1.2,{c:10274014,b:16055295,d:5012638,auge:5300479,gr:.66,galopp:1,eis:1})},jotunn(s,t){let e=new xe,n={br:1.3,mus:1.42,sx:13,hx:5.6,hand:1.3,haut:8830172,haar:15924223,auge:7401727,augeglut:2.6,boese:.45,lippen:5012632};t*=1.25,un(e,n,t,{beine:0}),Wn(e,n,t),Ht(e,[["e",[0,62.8,3.2],[3.8,3,2.8],0],["k",[0,61.6,4.4],[0,49,7],3.2,.6],["e",[0,65.1,5.8],[1.2,.5,1],0,{minus:1,s:.3}]],{zelle:.6*t,s:1,kn:2,farbe:15924223,rau:.5,stoer:(i,r)=>Math.sin(i*3.4+r*.6)*.25});for(let i=0;i<7;i++){let r=(i-3)*.42;e.add(new vn(0,1.4,9-Math.abs(i-3)*1.2+i%2*3,5),{flach:!0,pos:[Math.sin(r)*4.6,77-Math.abs(r)*2,Math.cos(r)*3-1],dreh:[.2,0,-r*.55],farbe:13432063,rau:.1,glut:.5,kn:2})}for(let i of[1,-1])Fn(e,i,n,t,3494508),ki(e,i,n,t,6063784,14676218,!0),Si(e,i,n,t,qe(6063784),14676218,2),En(e,i,n,6063784,14676218,4,7399679);Sn(e,n,14543346,42.6,24,9.6,13,{zack:4}),en(e,{br:1.32},3820638,14729328,7399679),bi(e,16777215,11848412,[0,59.4,-.6],12,7.6,{l:7.6,r:2.4}),Xn(e,15003896,7903412,{w:12,l:50,fetz:6}),fs(e,n,-14,26,1.5,5917244);for(let i of[1,-1])Ga(e,n,[[0,-6],[i*8,-10],[i*16,-8],[i*18,1],[i*14,10],[i*6,6],[0,6]],4.4,24,{farbe:12381439,rau:.08,glut:.35});return oi(e,Qe(n),{gr:.8,art:"hammer",schritt:.8})},surt(s,t){let e=new xe,n={br:1.3,mus:1.4,sx:13,hx:5.6,hand:1.3,haut:3810338,haar:16747040,braue:16751152,auge:16769136,augeglut:3.6,boese:.55,lippen:16738832,wange:3810338};t*=1.25;let i=(l,c,h,u)=>{Math.abs(Math.sin(l*.62+Math.sin(c*.5)*1.6)*Math.sin(c*.55+h*.5))<.055&&u.set(16742936).multiplyScalar(3)};n.hautfk=i,un(e,n,t,{beine:0}),Wn(e,n,t),(l=>l.forEach(([c,h,u],d)=>e.add(Ie([c,[c[0]*1.08,c[1]+h*.5,c[2]-1.4],[c[0]*1.02+(d%2?1:-1),c[1]+h,c[2]-3.4]],[1.7,1.3,.1],6),{farbe:d%2?16756784:16734736,glut:3,kn:u})))([[-3.4,74,0],[-1.6,75.6,-1],[0,76,-.4],[1.6,75.6,-1],[3.4,74,0],[-2.4,75,-3.4],[2.4,75,-3.4]].map((l,c)=>[l,9+c%3*3,2])),Ht(e,[["e",[0,62.8,3.2],[3.6,2.8,2.6],0],["k",[0,61.6,4.4],[0,50,7],2.8,.4]],{zelle:.6*t,s:1,kn:2,farbe:16738836,glut:2.4,stoer:(l,c)=>Math.sin(l*3.4+c*.8)*.35});let a=3352620,o=14187052;for(let l of[1,-1])Fn(e,l,n,t,2365978),ki(e,l,n,t,a,o,!0),Si(e,l,n,t,qe(a),o,3,16742936),En(e,l,n,a,o,5,16742936),Bn(e,[[l*4.4,72,1],[l*10,74,1],[l*13,81,3],[l*10,88,6]],[2.2,1.9,1.2,.1],1840150);us(e,n,a,o),en(e,{br:1.32},1708562,o,16747040),Xn(e,6035984,1313290,{w:12,l:52,fetz:10}),fs(e,n,-8,5,1.4,2759704);{let l=Js(n);e.add(pe(15,2.6,2.6,.6),li({pos:[l[0],l[1],5.6],...qe(o,.3)})),Ga(e,n,[[-3.4,0],[3.4,0],[4,14],[2.8,24],[4.2,32],[0,47],[-4,34],[-2.6,24],[-4,14]],2.4,6,{farbe:16751146,glut:3}),e.add(pe(2,1.4,34,.3),li({pos:[l[0],l[1],25],farbe:2758164}))}return oi(e,Qe(n),{gr:.8,art:"schwung",schritt:.8})},modgud(s,t){let e=new xe,n={frau:1,br:1.06,sx:9,hx:4.4,haut:12899532,haar:15002856,auge:6356912,augeglut:3,lippen:3824208,boese:.4};t*=1.2,un(e,n,t,{beine:0}),Wn(e,n,t);let i=3951696,r=12114112;for(let a of[1,-1])Fn(e,a,n,t,1844776),ki(e,a,n,t,i,r,!0),Si(e,a,n,t,qe(i),r,2,6356912),En(e,a,n,i,r,4,6356912),Bn(e,[[a*4.2,72.4,-.6],[a*8.6,77,-1.4],[a*8.4,86,0],[a*4.6,92,3]],[1.9,1.6,1.1,.1],14212296);return qs(e,n,t,i,r,kt(6356912),12),us(e,n,i,r),Sn(e,n,2110512,43,8,6,13,{zack:7}),en(e,n,1581088,r,6356912),zi(e,[-1.4,-1,-.55,0,.55,1,1.4].map((a,o)=>[[[Math.sin(a)*3.6,73,-1.4],[Math.sin(a)*5.2,67,-3.6*Math.cos(a)],[Math.sin(a)*6.4,54,-5*Math.cos(a)-1],[Math.sin(a)*8,38+o%2*5,-7]],[1.5,1.8,1.6,.1]]),15002856),e.add(Fe(5,.8,22,6),{pos:[0,71.6,-.8],dreh:[Math.PI/2-.1,0,0],gr:[1,1.08,1],...qe(r,.25),kn:2}),Xn(e,2771524,661012,{w:9.6,l:54,fetz:10}),fs(e,n,-28,30,1.1,2765360),Ga(e,n,[[-1.4,-6],[1.4,-6],[6,1],[3,8],[0,20],[-3,8],[-6,1]],2.4,33,{farbe:10289104,glut:1.4,rau:.15}),oi(e,Qe(n),{gr:.86,art:"stoss",halt:"speer"})},nidhogg(s,t){return Hd(t*1.35,{c:3031606,b:8822892,d:1318682,auge:12123968,horn:12103816,fl:3955268,glut:10288960})},fafnir(s,t){return Hd(t*1.35,{c:10119712,b:15780972,d:4860944,auge:16734752,horn:15787200,fl:9058844,glut:16756784})}};function ru(s,t){let e=new xe,n=!!t.baer,i=n?1.32:1,r=(f,v,m,g)=>{v<27&&m>-20||v<24?g.lerp(kt(t.b),.75):v>40&&g.lerp(kt(t.d),.55);let _=Math.sin(f*1.3+m*.8)*Math.sin(v*1.1-m*.5);g.multiplyScalar(1+_*.16)},a=(f,v,m)=>Math.sin(m*1.5+Math.sin(f*1.2+v)*1.2)*Math.sin(v*1.4+f*.7)*.42,o={zelle:s,s:3.4,farbe:t.c,rau:.95,fk:r,stoer:a,weichheit:5},l=[["e",[0,34,12],[7.6*i,9.4*i,10*i],0,{kn:1}],["k",[0,33.6,8],[0,34,-13],7*i,5.6*i*(n?1.2:1),{kn:0}],["e",[0,33.6,-14],[6.2*i,7.6*i,7.6*i],0,{kn:0}],["k",[0,37,15],[0,n?41:44,25],6*i,4.5*i,{kn:1}]];n&&l.push(["e",[0,43,9],[6,5,8],0,{kn:1}]),Ht(e,l,o);for(let f of[1,-1]){let v=f<0?3:6,m=f<0?9:11,g=f*4.8*i;Ht(e,[["k",[g,33,14],[g,18,12.5],4*i,2.4*i,{kn:v}],["k",[g,17.6,12.5],[g,4,14],2.1*i,1.6*i,{kn:v+1}],["k",[g,2.2,13.4],[g,1.8,17.4],2.1*i,1.7*i,{kn:v+1}]],{...o,s:1.8,zelle:s*.95}),Ht(e,[["k",[g,34,-15],[g,20,-13],5.4*i,2.8*i,{kn:m}],["k",[g,19.6,-13],[g,11,-19],2.4*i,1.7*i,{kn:m+1}],["k",[g,11,-19],[g,3.4,-16.4],1.7*i,1.5*i,{kn:m+1}],["k",[g,2.2,-16.6],[g,1.8,-12.6],2.1*i,1.6*i,{kn:m+1}]],{...o,s:1.8,zelle:s*.95});for(let[_,b]of[[17.8,v+1],[-12.2,m+1]])for(let y=-1;y<=1;y++)e.add(Se(.55,2.6,4),{pos:[g+y*1.3,1.2,_+1.3*i],dreh:[1.9,0,0],farbe:1709588,rau:.4,kn:b})}let c=n?43:46,h=26,u=[["e",[0,c+1,h+1],[5.4*i,5.2*i,6*i],0],["k",[0,c,h+5],[0,c-2,h+(n?12:15)],3.6*i,n?2.8:1.9],["e",[0,c+2.4,h+4.6],[3.6*i,1.6,2.6],0]];for(let f of[1,-1])u.push(n?["e",[f*5,c+6.4,h-1],[2.2,2.4,1.2],0]:["k",[f*3.2,c+5,h-1],[f*4.2,c+11.6,h-2.4],1.9,.3],["e",[f*3.4,c-1.6,h+3],[2.6,2.6,3.4],0]);Ht(e,u,{...o,zelle:s*.75,s:1.6,kn:2,fk:(f,v,m,g)=>{v<c-1&&g.lerp(kt(t.b),.7),m>h+(n?13.2:15.2)&&g.set(789002)}}),Ht(e,[["k",[0,c-4.6,h+3],[0,c-5,h+(n?10.4:12.6)],2*i,1.2]],{zelle:s*.8,farbe:R_(t.b,.8),kn:5,rau:.9});for(let f of[1,-1]){e.add(_e(.95,7),{pos:[f*2.9*i,c+2.4,h+6.6*Math.sqrt(i)],farbe:t.auge,glut:3,kn:2});for(let v=0;v<3;v++)e.add(Se(.55,v?1.8:3.4,4),{pos:[f*(1.3+v*.4),c-4.1,h+(n?11:13.4)-v*2.2],dreh:[Math.PI,0,0],farbe:16446692,rau:.3,kn:2}),e.add(Se(.45,v?1.5:2.8,4),{pos:[f*(1.1+v*.4),c-3.2,h+(n?9.6:11.8)-v*2],farbe:16446692,rau:.3,kn:5})}let d=Ve(9);for(let f=0;f<(n?16:30);f++){let v=d(),m=(d()-.5)*3.6,g=(6.6-v*1.4)*i,_=24-v*18,b=(n?41:42)-v*5;e.add(Se(1.5,6.5+d()*3,4),{pos:[Math.sin(m)*g,b+Math.cos(m)*g*.75,_],quat:new Be().setFromUnitVectors(new H(0,1,0),new H(Math.sin(m)*.8,Math.cos(m)*.5,-1).normalize()),farbe:C_(t.d,t.c,d()*.8),rau:.96,kn:1})}if(t.eis)for(let f=0;f<9;f++)e.add(new vn(0,1.8,13-Math.abs(f-3),5),{flach:!0,pos:[(f%3-1)*3.4,45-f*.6,17-f*4.4],dreh:[-.65,0,-(f%3-1)*.4],farbe:13956863,rau:.08,glut:.55,kn:f<5?1:0});e.add(Ie(n?[[0,37,-21],[0,36,-25]]:[[0,37,-20],[0,38,-28],[0,34,-37],[0,31,-45]],n?[2.4,.8]:[1.8,3.3,3.2,.3],8),{farbe:t.c,rau:.96,kn:[13,14],w:(f,v,m)=>(-28-m)/8,fk:(f,v,m,g)=>{m<-40&&g.lerp(kt(t.d),.7)}});let p=new Float32Array([0,34,-4,0,35,8,0,n?41:43,23,-4.8*i,33,14,-4.8*i,18,12.5,0,c-3,h+3,4.8*i,33,14,4.8*i,18,12.5,-5,40,8,-4.8*i,34,-15,-4.8*i,20,-13,4.8*i,34,-15,4.8*i,20,-13,0,37,-20,0,37,-30,5,40,8]);return{M:e,P:p,o:{gr:t.gr,vier:!0,galopp:t.galopp}}}function Hd(s,t){let e=new xe,n=(l,c,h,u)=>{c<30-Math.abs(l)*.2?u.lerp(kt(t.b),.8):u.lerp(kt(t.d),Math.max(0,Math.sin(h*.9))*.35);let p=Math.sin(l*1.7+h*1.7)*Math.sin(l*1.7-h*1.7+c);u.multiplyScalar(.88+.26*p)},i={zelle:s,s:3.6,farbe:t.c,rau:.42,met:.18,fk:n,weichheit:6};Ht(e,[["e",[0,36,8],[10,10.6,12],0,{kn:1}],["k",[0,35,4],[0,34,-14],9.6,7.4,{kn:0}],["k",[0,40,16],[0,52,26],6.6,4.6,{kn:1}],["k",[0,52,26],[0,60,34],4.6,4,{kn:1}],["k",[0,34,-16],[0,30,-34],6.4,4,{kn:13}],["k",[0,30,-34],[0,20,-50],4,2.4,{kn:14}],["k",[0,20,-50],[0,16,-66],2.4,.5,{kn:14}]],i);for(let l of[1,-1]){let c=l<0?3:6,h=l<0?9:11,u=l*8;Ht(e,[["k",[u,34,12],[u+l*2,18,10],5,3,{kn:c}],["k",[u+l*2,18,10],[u+l*2,4,14],2.7,2.1,{kn:c+1}],["e",[u+l*2,2,16.4],[3,2,4.4],0,{kn:c+1}]],{...i,s:2}),Ht(e,[["k",[u,34,-13],[u+l*2,19,-9],6.2,3.6,{kn:h}],["k",[u+l*2,19,-9],[u+l*2,5,-14],3,2.2,{kn:h+1}],["e",[u+l*2,2,-11.6],[3.2,2,4.8],0,{kn:h+1}]],{...i,s:2});for(let[g,_]of[[20,c+1],[-7.6,h+1]])for(let b=-1;b<=1;b++)e.add(Se(.9,4.4,5),{pos:[u+l*2+b*1.8,1.4,g+1.4],dreh:[1.9,0,0],farbe:t.horn,rau:.35,kn:_});let d=[l*6,44,4],p=[l*24,62,-4],f=[[l*56,66,-6],[l*52,50,-22],[l*38,40,-30],[l*18,38,-26]],v=l<0?8:15;e.add(Ie([d,p],[2.4,1.7],7),{farbe:t.c,kn:v}),f.slice(0,3).forEach(g=>e.add(Ie([p,[(p[0]+g[0])/2,(p[1]+g[1])/2+3,(p[2]+g[2])/2],g],[1.5,1.1,.3],6),{farbe:t.c,kn:v}));let m=[...f,d];for(let g=0;g<4;g++){let _=m[g],b=m[g+1];e.add(os((y,w)=>{let S=.16*Math.sin(y*Math.PI)*w,x=[0,1,2].map(M=>_[M]+(b[M]-_[M])*y);return[0,1,2].map(M=>p[M]+(x[M]-p[M])*(w-S))},6,5,.3),{farbe:t.fl,rau:.7,kn:v,fk:(y,w,S,x)=>x.multiplyScalar(.65+.35*Math.abs(Math.sin(y*.4+S*.3)))})}e.add(Se(1.2,6,5),{pos:[p[0],p[1]+3,p[2]],farbe:t.horn,kn:v})}let r=62,a=36;Ht(e,[["e",[0,r,a],[5.4,4.8,6.4],0],["k",[0,r-.4,a+4],[0,r-1.6,a+16],3.7,2.3],["k",[-3.6,r+3,a+4],[3.6,r+3,a+4],1.4,1.4],["e",[2,r+.4,a+16],[1.2,1.2,1.4],0],["e",[-2,r+.4,a+16],[1.2,1.2,1.4],0]],{...i,zelle:s*.75,s:1.6,kn:2}),Ht(e,[["k",[0,r-5,a+1],[0,r-5.6,a+13.6],2.9,1.6]],{...i,zelle:s*.8,kn:5});for(let l of[1,-1]){e.add(_e(1.25,8),{pos:[l*3.7,r+1.8,a+6],farbe:t.auge,glut:3.6,kn:2});for(let[c,h,u,d]of[[3,9,-14,1.9],[5,3,-11,1.4],[5,-2,-8,1]])Bn(e,[[l*c,r+3+h*.1,a-2],[l*(c+3),r+3+h*.7,a+u*.5],[l*(c+3.6),r+3+h,a+u]],[d,d*.8,.1],t.horn);for(let c=0;c<5;c++)e.add(Se(.7,c?2.4:4,5),{pos:[l*(1.6+c*.42),r-3.6,a+15-c*2.4],dreh:[Math.PI,0,0],farbe:16446172,rau:.3,kn:2}),e.add(Se(.6,2.2,5),{pos:[l*(1.2+c*.4),r-3.4,a+13-c*2.2],farbe:16446172,rau:.3,kn:5})}e.add(_e(2,8),{pos:[0,r-3.6,a+6],gr:[1.2,.6,2.2],farbe:t.glut,glut:2.6,kn:2});for(let l=0;l<17;l++){let c=l/16,h=[[60,33,2],[52,25,1],[44,14,1],[46.5,5,1],[43,-6,0],[41,-15,0],[34,-34,13],[23,-50,14],[17,-62,14]],u=c*(h.length-1),d=Math.min(h.length-2,Math.floor(u)),p=u-d,f=8.6*(1-Math.abs(c-.35)*.95);e.add(mn([[-2.4,0],[2.4,0],[-1.4,f]],1),{pos:[0,h[d][0]+(h[d+1][0]-h[d][0])*p+1,h[d][1]+(h[d+1][1]-h[d][1])*p-2],dreh:[0,Math.PI/2,0],farbe:t.horn,rau:.4,kn:h[Math.round(u)][2]})}let o=new Float32Array([0,35,-4,0,38,6,0,60,33,-8,34,12,-10,18,10,0,58,36,8,34,12,10,18,10,-6,44,4,-8,34,-13,-10,19,-9,8,34,-13,10,19,-9,0,34,-15,0,30,-34,6,44,4]);return{M:e,P:o,o:{gr:.68,vier:!0,schritt:.8}}}var Wa=40,Va=Wa*18,I_=400,mc=class{constructor(t,e,n,i,r){this.aus={value:new H(1,1,1)},this.sz=t,this.g=e,this.w=n,this.opt=i,this.r=r,this.daten=new Float32Array(hs*Va*4),this.tex=new As(this.daten,hs*Wa,Va/Wa,Ln,pn),this.tex.needsUpdate=!0,this.n=0,this.arten={},this.merk=new WeakMap,this.mats=[this.stoff(!1),this.stoff(!0)],this.tod=new WeakMap}stoffe(){return[this.mats[0]]}stoff(t){let e=t?new $i:new Di({vertexColors:!0});return e.onBeforeCompile=n=>{n.uniforms.kT={value:this.tex},n.uniforms.uZ=this.uZ||(this.uZ={value:0}),n.uniforms.uAus=this.aus,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform highp sampler2D kT; uniform float uZ; varying vec3 vR;
 attribute vec4 aM, aK, iT; attribute vec2 iZ; varying vec3 vM; varying vec4 vT; varying float vF;
vec3 weh(vec3 p){ bool s=aK.x>12.5&&aK.x<14.5||aK.z>0.&&aK.y>12.5&&aK.y<14.5; if(s){ float t=clamp((52.-p.y)/44.,0.,1.); p.z-=t*(sin(uZ*4.2-p.y*.11+p.x*.10+iZ.x)*2.3+sin(uZ*7.1+p.x*.33-p.y*.06)*.9); p.x+=t*sin(uZ*3.1-p.y*.09)*.8; } return p; }
mat4 kn(float b){ int z=int(iZ.x+.5), y=z/40, x=(z-y*40)*48+int(b+.5)*3; vec4 a=texelFetch(kT,ivec2(x,y),0),c=texelFetch(kT,ivec2(x+1,y),0),d=texelFetch(kT,ivec2(x+2,y),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }`),t?n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","mat4 KM=kn(aK.x); if(aK.z>0.) KM=KM*(1.-aK.z/255.)+kn(aK.y)*(aK.z/255.); vec3 transformed=(KM*vec4(weh(position),1.)).xyz; vR=position; vF=iZ.y;"):n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>","mat4 KM=kn(aK.x); if(aK.z>0.) KM=KM*(1.-aK.z/255.)+kn(aK.y)*(aK.z/255.); vec3 objectNormal=normalize(mat3(KM)*normal+vec3(0.,1e-4,0.)); vM=aM.xyz; vT=iT;").replace("#include <begin_vertex>","vec3 transformed=(KM*vec4(weh(position),1.)).xyz; vR=position; vF=iZ.y;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vM, vR; varying vec4 vT; varying float vF; float zh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } uniform vec3 uAus; float zn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(zh(i),zh(i+vec3(1,0,0)),f.x),mix(zh(i+vec3(0,1,0)),zh(i+vec3(1,1,0)),f.x),f.y),mix(mix(zh(i+vec3(0,0,1)),zh(i+vec3(1,0,1)),f.x),mix(zh(i+vec3(0,1,1)),zh(i+vec3(1,1,1)),f.x),f.y),f.z); } float bay(vec2 p){ p=mod(floor(p),4.); float a=mod(p.x*2.+p.y*3.+floor(p.y*.5)*p.x,4.), b=mod(p.x+p.y*2.,4.); return (a*4.+b+.5)/16.; }`).replace("#include <map_fragment>","if(vF<bay(gl_FragCoord.xy)) discard;"),t||(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float zM=step(.3,vM.y), zg=zn(vR*.55), zf=zn(vR*vec3(2.6,2.2,2.6)), zk=zn(vec3(vR.x*.7+vR.y*.4,vR.y*5.5-vR.x*3.,vR.z*.7)); float zW=.5+.5*sin((vR.x+vR.z)*6.)*sin(vR.y*6.); float zfein=clamp(1.3-length(fwidth(vR))*1.6,0.,1.); float zStoff=(1.-zM)*step(.83,vM.x)*step(vM.x,.935)*zfein; float zhoehe=mix(.1*zg,.3*zg,zM)+zfein*mix(.035*zf+zStoff*.045*zW,.05*zf,zM); diffuseColor.rgb*=mix(.86+.24*zg+.1*zf*zfein-.08*zStoff*(1.-zW),.84+.28*zg+.1*smoothstep(.7,.84,zk)*zfein-.1*smoothstep(.5,.2,zf)*zfein*(1.-zg),zM); diffuseColor.rgb*=mix(.66,1.1,smoothstep(0.,66.,vR.y))*uAus; diffuseColor.rgb=mix(diffuseColor.rgb,vT.rgb*(.35+.65*dot(diffuseColor.rgb,vec3(.4))),vT.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vM.x+zM*((1.-zg)*.2-.06+.12*zf)+(1.-zM)*(zf-.5)*.12,.06,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;").replace("#include <normal_fragment_maps>","{ vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition), R1=cross(py,normal), R2=cross(normal,px); float de=dot(px,R1)*faceDirection; vec2 dh=vec2(dFdx(zhoehe),dFdy(zhoehe))*mix(.8,1.05,zM); normal=normalize(abs(de)*normal-sign(de)*(dh.x*R1+dh.y*R2)); }").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vColor.rgb*(.18+.82*vColor.rgb)*vM.z*2.7; if(vT.a>.9) totalEmissiveRadiance+=vT.rgb*(vT.a-.9)*9.; { float ra=1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.); totalEmissiveRadiance+=diffuseColor.rgb*(.10+pow(ra,2.5)*1.5)+vec3(.10,.12,.15)*pow(ra,3.); }"))},e.customProgramCacheKey=()=>"fig"+(t?"T":""),e}art(t,e){let n=this.arten[t];if(n)return n;let i=performance.now(),r=e(),a=r.M.geo(),o=new Ls;for(let p in a.attributes)o.setAttribute(p,a.attributes[p]);o.setIndex(a.index);let l=r.max||I_,c=p=>{let f=new An(new Float32Array(l*p),p);return f.setUsage(ss),f},h=c(2),u=c(4);o.setAttribute("iZ",h),o.setAttribute("iT",u);let d=new Te(o,this.mats[0]);return d.customDepthMaterial=this.mats[1],d.frustumCulled=!1,d.castShadow=d.receiveShadow=!0,d.renderOrder=4,o.instanceCount=0,this.sz.add(d),n=this.arten[t]={me:d,g:o,z:h,t:u,n:0,max:l,P:r.P,o:r.o||{},dr:r.M.dreiecke,ms:performance.now()-i,zuletzt:0},n}gott(t,e){let n="G_"+t+"_"+e;return this.art(n,()=>({...zd(t,e,this.g.look(t,e),this.opt.fein||1),max:8}))}gegner(t,e){let n=e>=3&&(t==="draugr"||t==="archer"||t==="troll")?1:0,i=pc[t]||pc.draugr;return this.art("E_"+t+n,()=>i(n,this.opt.fein||1))}dazu(t,e,n,i,r,a=1){if(t.n>=t.max||this.n>=Va)return;let o=this.n++;cc(t.P,t.o.vier,this.daten,o*hs*4);let l=t.n++;t.z.array[l*2]=o,t.z.array[l*2+1]=a,t.t.array.set([e,n,i,r],l*4)}winkel(t,e,n,i,r,a){let o=this.merk.get(t);(!o||o.gn!==t.gn)&&(o={x:e,y:n,w:i??0,gn:t.gn,v:0,sp:0,ph:(e*7+n*3)%6.283},this.merk.set(t,o));let l=e-o.x,c=n-o.y,h=Math.hypot(l,c),u=i;u==null&&h>.25&&h<90&&(u=Math.atan2(l,c)),o.x=e,o.y=n;let d=h<90?h/Math.max(r,.004):0;if(o.sp+=(d-o.sp)*Math.min(1,r*9),a&&h<90&&(o.ph=(o.ph+h/(hc(o.sp/(a.gr*(t.scale||1)),a.vier,a.schritt||1)*a.gr*(t.scale||1))*6.2832)%6.2832),o.v+=((h/Math.max(r,.004)>12?1:0)-o.v)*Math.min(1,r*10),u!=null){let p=u-o.w;p=Math.atan2(Math.sin(p),Math.cos(p)),o.w+=p*Math.min(1,r*(t.dreht||11))}return o}bild(t,e,n,i,r){let a=this.g,o=a.G(),l=a.T(),c=this.w;this.n=0,this.uZ&&(this.uZ.value=l%1e3);for(let f in this.arten)this.arten[f].n=0;let h=si,u=a.tint(),d=a.spieler(),p=(f,v,m,g)=>{h.x=f,h.y=Math.max(-20,c.hoehe(f,v+10)),h.z=v+10,h.dreh=m,h.kipp=0,h.gr=g};for(let f of a.alleSpieler()){if(f.gone)continue;let v=this.gott(f.god,Math.min(20,f.hl|0)),m=v.o,g=this.winkel(f,f.x,f.y,null,r,m),_=f.atkT>0;if(g.a||(g.a=0),f.down){ai(0,0,0,-1,m.art,l,m),p(f.x,f.y,g.w,m.gr),h.kipp=-1.5,h.y+=4,this.dazu(v,.4,.4,.5,.35);continue}let b=_?Oe(1-f.atkT/a.ATKL,0,1):-1,y=0;if(!_){let M=a.ladung(f);y=M>.5?gn((M-.5)/.4):0}if(ai(g.ph,g.v,y,b,m.art,l,m),p(f.x,f.y,g.w,m.gr),_&&m.kreis){let M=b<.75?gn(b/.75):1;h.dreh+=M*Math.PI*2}let w=f.inv>0&&Math.floor(l*20)%2,S=f.hurtT>0?Math.min(.6,f.hurtT*3):0;this.dazu(v,1,.35,.28,S,w?.5:1);for(let M of f.mins||[]){let F=this.gegner("skelett",0),I=this.winkel(M,M.x,M.y,null,r,F.o);ai(I.ph,I.v,0,M.at>0?Oe(1-M.at/.3,0,1):-1,"hieb",l,F.o),p(M.x,M.y,I.w,F.o.gr*(M.army?1.15:1)),M.up>0&&(h.y-=60*M.up*2*.6),this.dazu(F,.3,1,.65,.18,M.army?1:Math.min(1,M.t/1.2))}for(let M of f.einh||[]){let F=this.gott("ulfr",10),I=this.winkel(M,M.x,M.y,null,r,F.o);ai(I.ph,I.v,0,l*2.2%1,"schwung",l,F.o),p(M.x,M.y,I.w,F.o.gr),this.dazu(F,.55,.85,1,.75,.75)}for(let M of f.pack||[]){let F=this.gegner("wolf",0),I=this.winkel(M,M.x,M.y,null,r,F.o);Nr(I.ph,I.v,0,M.hit>.25?Oe((.45-M.hit)/.2,0,1):-1,l,F.o),p(M.x,M.y,I.w,F.o.gr*1.05),this.dazu(F,.5,.85,1,.6)}let x=f.vidar;if(x&&x.st!=="away"){let M=this.gott("vidar",0),F=this.winkel(x,x.x,x.y,null,r,M.o),I=x.st==="fight";ai(F.ph,I?F.v:0,0,I&&x.hit>0?Oe(1-x.hit/.32,0,1):-1,"schwung",l,M.o),p(x.x,x.y,F.w,M.o.gr),I&&x.hit>0&&(h.dreh+=gn(1-x.hit/.32)*6.283);let D=1;if(!I){let R=Oe((x.lt-1.1)/1,0,1);h.y-=R*90,D=R<1?1:0}D&&this.dazu(M,1,.9,.8,x.fl>0?.6:0)}}for(let f of a.E){if(!f.on||f.x<t-40||f.x>n+40||f.y<e-40||f.y>i+110)continue;let v=this.gegner(f.kind,f.tier||0),m=v.o,g=null,_=0,b=-1;if(f.st==="melee"){g=Math.atan2(f.mx-f.x,f.my-f.y),Math.abs(f.mx-f.x)+Math.abs(f.my-f.y)<2&&(g=null);let R=Oe(1-f.stT/(f.stM||1),0,1);R<.72?_=R/.5:b=(R-.72)/.28*.55}else if(f.st==="aim")g=Math.atan2(Math.cos(f.aimA),Math.sin(f.aimA)),_=Oe((1-f.stT/.85)*2,0,1);else if(f.st==="wind")_=1;else if(f.st==="dash"||f.st==="breath")b=.35;else if(f.sw>0){let R=Oe(1-f.sw/(f.swM||1),0,1);R<.35?_=R/.35:b=(R-.35)/.65}if(g==null&&f.mv===!1){let R=1e9;for(let E of d){let C=(E.x-f.x)**2+(E.y-f.y)**2;C<R&&(R=C,g=Math.atan2(E.x-f.x,E.y-f.y))}}let y=this.winkel(f,f.x,f.y,g,r,m),w=f.frozen>0||f.stun>0?0:y.v,S=f.frozen>0?0:l;m.v=f.bob%7,m.vier?Nr(y.ph,w,_,b,S,m):ai(y.ph,w,_,b,m.art,S,m);let x=f.scale*m.gr*(1+(f.tier||0)*.05);p(f.x,f.y,y.w,x),f.fl>0&&!f.big&&(h.kipp=-.22*Math.min(1,f.fl*9)),m.schwebt&&(h.y+=m.schwebt*x*(1+.25*Math.sin(S*2.4+f.bob)));let M=1,F=1,I=1,D=0;f.fl>0?D=f.big?.4:.98:f.frozen>0?(M=.55,F=.85,I=1,D=.8):f.slow>0&&!f.big?(M=.5,F=.8,I=1,D=.35):f.ice&&u?([M,F,I]=u,D=u[3]*.45):f.tier&&(M=.75,F=.2,I=.12,D=Math.min(.34,f.tier*.09)),this.dazu(v,M,F,I,D,m.sicht||1)}for(let f of a.gefallen()){if(f.x<t||f.x>n||f.y<e||f.y>i)continue;let v=this.gegner(f.kind,f.tier||0),m=v.o,g=Oe(1-f.t/f.m,0,1);m.vier?Nr(0,0,0,-1,0,m):ai(1,.3,0,-1,m.art,0,m);let _=f.s*m.gr;p(f.x,f.y,f.w3??(f.w3=(f.face>0?1.3:-1.3)+(f.x*7%1-.5)),_),h.kipp=-1.5*Math.min(1,(1-(1-g)*(1-g))*1.25),h.y+=Math.sin(Math.min(1,g*1.3)*Math.PI)*9-Math.max(0,g-.6)*30;let b=g<.18;this.dazu(v,b?1:.12,b?1:.1,b?1:.12,b?.95:.35*g,Math.min(1,(1-g)*2)*(m.sicht||1))}for(let f in this.arten){let v=this.arten[f];if(v.g.instanceCount=v.n,v.me.visible=v.n>0,v.n){v.zuletzt=l;for(let m of[v.z,v.t])m.clearUpdateRanges(),m.addUpdateRange(0,v.n*m.itemSize),m.needsUpdate=!0}}if(this.n){this.tex.clearUpdateRanges();for(let f=0;f<this.n;f+=Wa)this.tex.addUpdateRange(f*hs*4,Math.min(Wa,this.n-f)*hs*4);this.tex.needsUpdate=!0}}portrait(t,e,n={}){let i=this.pv||(this.pv=(()=>{let v=new Hn,m=new dn(24,1,10,1200),g=new es(16770760,3.5),_=new es(10274047,5),b=new Ps(9479376,3810328,.7);return g.position.set(-90,95,85),_.position.set(85,60,-80),v.add(g,_,b),{s:v,c:m,b:_}})());this.pvEnv||(this.pvEnv=this.himmel());let r=[this.mats[0].envMap,this.mats[0].envMapIntensity];this.mats[0].envMap=this.pvEnv.texture,this.mats[0].envMapIntensity=.9,r[0]||(this.mats[0].needsUpdate=!0);let a=this.aus.value.clone();if(this.aus.value.set(1,1,1),n.v&&hc(n.v,!1),this.g.gottRgb&&!n.gegner){let v=this.g.gottRgb(t).split(",");i.b.color.setRGB(.35+v[0]/390,.35+v[1]/390,.35+v[2]/390)}let o=n.gegner?this.gegner(t,e):this.gott(t,e),l=o.o;for(let v in this.arten)this.arten[v].me.visible=!1;let c=this.sz.children.filter(v=>v!==o.me&&v.visible);ai(n.ph||0,n.lauf||0,n.hol||0,n.tr??-1,l.art,n.t||0,l),l.vier&&Nr(n.ph||0,n.lauf||0,n.hol||0,n.tr??-1,n.t||0,l),Object.assign(si,{x:0,y:0,z:0,dreh:n.dreh??.35,kipp:0,gr:1}),n.tr>=0&&l.kreis&&(si.dreh+=gn(n.tr/.75)*Math.PI*2),cc(o.P,l.vier,this.daten,(Va-1)*hs*4),o.z.array[0]=Va-1,o.z.array[1]=1,o.t.array.set([1,1,1,0],0),o.z.clearUpdateRanges(),o.t.clearUpdateRanges(),o.z.needsUpdate=o.t.needsUpdate=!0,this.tex.clearUpdateRanges(),this.tex.needsUpdate=!0,o.g.instanceCount=1,o.me.visible=!0,this.sz.remove(o.me),i.s.add(o.me);let h=this.r,u=n.px||512,d=n.y??37,p=n.weit||235;i.c.aspect=1,i.c.position.set(0,d+34,p),i.c.lookAt(0,d,0),i.c.updateProjectionMatrix();let f=h.getClearAlpha();return h.setRenderTarget(null),h.setSize(u,u,!1),h.setClearAlpha(0),h.toneMappingExposure=.95,h.render(i.s,i.c),h.setClearAlpha(f),h.toneMappingExposure=1,r[0]&&([this.mats[0].envMap,this.mats[0].envMapIntensity]=r),i.s.remove(o.me),this.sz.add(o.me),this.aus.value.copy(a),h.domElement}};var P_={mittgard:[16771524,3.3,11061503,5003828,1.25,[1.03,1,.94]],eis:[16773336,2.9,11852031,7114928,1.35,[.95,1,1.07]],jotun:[16768942,3.4,12110048,5918776,1.15,[1.05,1,.92]],muspel:[16762004,2.9,11569296,9058328,1.25,[1.08,.98,.92]],helheim:[15135980,3.1,10272964,3163710,1.35,[1,1.02,1]],ragnarok:[15256831,2.8,11047136,5254256,1.35,[1.02,.96,1.08]]},ds=s=>{let t=ds.m.get(s);if(t)return t;let e=s.split(",").slice(0,3).map(n=>(+n||0)/255);return ds.m.set(s,e),e};ds.m=new Map;var L_={mittgard:[1,.5,.16],eis:[.4,.75,1],jotun:[1,.52,.18],muspel:[1,.38,.08],helheim:[.25,1,.55],ragnarok:[.75,.35,1]};function D_(s,t){let e=t.MOBILE,n={alpha:!1,antialias:e,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!t.zwang,stencil:!1},i=new Zl({canvas:s,...n});if(!i.capabilities.isWebGL2)throw i.dispose(),new Error("kein WebGL2");if(!t.zwang){let P=i.getContext(),O=P.getExtension("WEBGL_debug_renderer_info"),z=String(P.getParameter(O?O.UNMASKED_RENDERER_WEBGL:P.RENDERER));if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(z))throw i.dispose(),new Error("keine Grafikkarte")}i.setClearColor(329484,1),i.info.autoReset=!0,i.shadowMap.enabled=!0,i.shadowMap.type=Ds,i.toneMapping=ya,i.toneMappingExposure=1;let r=new Hn,a=new ei(-1,1,1,-1,10,5e3),o=.74,l=Math.sqrt(1-o*o),c={schritt:e?13:9.5,tex:e?512:1024,gras:e?46:25},h=new es(16777215,3),u=new Ps(16777215,4473924,1);r.add(h,h.target,u),h.castShadow=!0,h.shadow.bias=-6e-4,h.shadow.normalBias=1.6,h.shadow.intensity=.86;let d=new H(-.6,1,.4).normalize(),p=new H(0,0,1).cross(d).normalize(),f=new H().crossVectors(d,p),v=new Ar(i),m=null,g=P=>{let O=new Hn,z=(nt,K,W,tt,ot,B,Z)=>{let rt=new Te(new Ki(ot,B,ot),new gr({color:new zt(nt).multiplyScalar(Z)}));rt.position.set(K,W,tt),O.add(rt)},X=new Te(new Cn(50,24,16),new Ge({side:rn,uniforms:{a:{value:new zt(P[2])},b:{value:new zt(P[3])}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b; void main(){ float h=normalize(p).y; gl_FragColor=vec4(mix(b*.5,a*1.1,smoothstep(-.25,.55,h)),1.); }"}));return O.add(X),z(P[0],-22,26,14,9,9,14),z(16777215,20,20,-14,5,10,5),z(P[2],0,34,-6,16,2,4),v.fromScene(O,.02)},_=new jl(i,r,t,c),b=new ic(r,t,_,c),y=new sc(r,_),w=e?null:new oc(i),S=new mc(r,t,_,c,i);S.himmel=()=>g([16773340,0,11060464,5260344]);let x=-1,M=e?2:3,F=0,I=0,D=0,R=0,E=P=>{M=P,h.castShadow=P>=2,h.shadow.mapSize.setScalar(P>=3?2048:e?1024:1536),h.shadow.map&&(h.shadow.map.dispose(),h.shadow.map=null),b.gras&&(b.gras.visible=P>=2),I=0};E(M);let C=()=>{let P=performance.now();x=t.ver();let O=t.welt(),z=P_[O];h.color.set(z[0]),h.intensity=z[1],u.color.set(z[2]),u.groundColor.set(z[3]),u.intensity=z[4];{let X=new zt(z[0]).multiplyScalar(.62).add(new zt(z[2]).multiplyScalar(.38)),J=X.r*.3+X.g*.55+X.b*.15,nt=K=>Math.pow(J/K,.95);S.aus.value.set(nt(X.r*z[5][0]),nt(X.g*z[5][1]),nt(X.b*z[5][2])).multiplyScalar(1.12)}w&&w.ende.uniforms.ton.value.setRGB(...z[5]),m&&m.dispose(),m=g(z),_.bau(),b.bau(),b.gras&&(b.gras.visible=M>=2);for(let X of[b.mat,...S.stoffe()])X.envMap=m.texture,X.envMapIntensity=.7,X.needsUpdate=!0;R=performance.now()-P};function L(P,O,z,X){let J=t.T(),nt=t.G();y.auf();let K=(B,Z,rt)=>B>P-rt&&B<z+rt&&Z>O-rt&&Z<X+rt,W={speer:0,eis:1,dorn:2,schlot:3,hand:4},tt=W[t.falle()]??5;for(let B of t.terr())B.k==="trap"&&K(B.x,B.y,60)&&y.setze(Ld,B.x,B.y,36,36,0,1,1,1,1,tt,B.s%7,B.cd>0?.3:1);let ot=t.ziel();if(ot){let B=Math.min(1,(J-ot.t)/.35),Z=26+24*(1-B);y.setze(Pd,ot.x,ot.y,Z,Z,J*.6,.55,1,.62,.95)}for(let B of t.krater())if(K(B.x,B.y,B.r*1.3)){let Z=ds(t.gottRgb(B.god));y.setze(Id,B.x,B.y,B.r*1.2,B.r*1.2,0,...Z,Math.min(1,B.t/2),Math.max(0,Math.min(1,(B.t-5)/3)),B.x%6.28)}for(let B of t.becken())if(K(B.x,B.y,B.r)){let Z=Math.min(1,B.t);if(B.pull){y.setze(Dd,B.x,B.y,B.r,B.r,0,.4,1,.75,.85*Z);continue}let rt=B.god?ds(t.gottRgb(B.god)):B.col==="green"?[.4,1,.5]:B.col==="frost"?[.6,.9,1]:[1,.45,.12];y.setze(Bi,B.x,B.y,B.r*1.05,B.r*1.05,0,...rt,.95*Z),y.setze(Da,B.x,B.y,B.r*.94,B.r*.94,0,...rt,.4*Z,1.2),B.god&&y.setze(ac,B.x,B.y,B.r*.92,B.r*.92,0,...rt,.55*Z,-.35)}for(let B of t.teles()){let Z=1-B.t/B.m;if(K(B.x,B.y,(B.r||B.len||30)+20))if(B.kind==="cone")y.setze(Cd,B.x,B.y,B.len,B.len,B.a,1,.42,.16,.75,B.half,Z);else if(B.kind==="drop")y.setze(Da,B.x,B.y,21,21,0,...B.icicle?[.6,.9,1]:[1,.68,.32],.8,1.6);else if(B.kind==="slam"&&B.god){let rt=ds(t.gottRgb(B.god));y.setze(rc,B.x,B.y,B.r,B.r,0,...rt,.5+.4*Z,1-Z),y.setze(ac,B.x,B.y,B.r*.97,B.r*.97,0,...rt,.4+.6*Z,.5)}else B.kind==="slam"?y.setze(rc,B.x,B.y,B.r,B.r,0,...B.enemy?[1,.24,.16]:[1,.85,.45],.55+.45*Z,Z):B.kind==="line"&&y.setze(Qh,B.x+Math.cos(B.a)*B.len/2,B.y+Math.sin(B.a)*B.len/2,B.len/2,B.w/2,B.a,1,.26,.16,.6+.35*Z,Z)}for(let B of nt.shrines||[])if(K(B.x,B.y,60)){let Z=Math.min(1,B.life/3),rt=new zt(B.col),Ct=[Math.sqrt(rt.r),Math.sqrt(rt.g),Math.sqrt(rt.b)];y.setze(Bi,B.x,B.y,74,74,0,...Ct,.6*Z*(.7+.3*Math.sin(J*4))),y.setze(ac,B.x,B.y,48,48,0,...Ct,.8*Z,.3),B.prog>0&&y.setze($h,B.x,B.y,50,50,0,...Ct,Z,B.prog,2.6)}for(let B of t.E)!B.on||!K(B.x,B.y,60)||(B.st==="melee"?y.setze(rc,B.mx,B.my,B.mr,B.mr,0,1,.2,.13,.35+.6*(1-B.stT/B.stM),1-B.stT/B.stM):B.st==="aim"&&y.setze(Qh,B.x+Math.cos(B.aimA)*210,B.y+Math.sin(B.aimA)*210,210,2.6,B.aimA,1,.24,.15,.3+.6*(1-B.stT/.7),0),B.elite&&y.setze(Da,B.x,B.y,B.r*1.7,B.r*1.7,0,.98,.78,.3,.95,1.6),B.boss&&y.setze(Bi,B.x,B.y,B.scale*46,B.scale*46,0,...B.kind==="surt"?[1,.4,.1]:B.big?[.5,.8,1]:[1,.75,.3],.55),M<2&&y.setze(Bi,B.x+4,B.y,B.scale*22,B.scale*18,0,0,0,0,.8));for(let B of t.spieler())M<2&&y.setze(Bi,B.x+4,B.y,30,24,0,0,0,0,.8),t.ringe(B,(Z,rt,Ct)=>{let mt=ds(Ct);y.setze(Da,B.x,B.y,Z,Z,0,...mt,.28,.8),y.setze($h,B.x,B.y,Z,Z,0,...mt,.5+rt*.4,rt,1.6),rt>.75&&y.setze(Bi,B.x,B.y,Z,Z,0,...mt,(rt-.75)*1.6)}),y.setze(Bi,B.x,B.y,40,40,0,...ds(t.gottRgb(B.god)),.34);for(let B of[b.D2,b.D])for(let Z of B||[])if((Z.k==="mauer9"||Z.k==="bowl")&&K(Z.x,Z.y,170)){let rt=L_[_.art],Ct=.8+.12*Math.sin(J*9+Z.x)+.08*Math.sin(J*23+Z.y);y.setze(Bi,Z.x,Z.y+26,150,130,0,...rt,.42*Ct)}y.zu()}function U(P){x!==t.ver()&&C();let O=P.Z,z=Math.min(P.dpr,M>=3?1.6:M===2?e?1.4:1.25:1),X=Math.max(2,Math.round(P.VW*z)),J=Math.max(2,Math.round(P.VH*z));(X!==I||J!==D)&&(I=X,D=J,i.setPixelRatio(1),i.setSize(X,J,!1),w&&w.gross(X,J));let nt=P.VW/2/O,K=P.VH/2/O,W=P.camX-P.sx/O,tt=P.camY-P.sy/O/o;a.left=-nt,a.right=nt,a.top=K,a.bottom=-K,a.position.set(W,o*2e3,tt+l*2e3),a.lookAt(W,0,tt),a.updateProjectionMatrix(),a.updateMatrixWorld();let ot=W-nt,B=W+nt,Z=tt-K/o,rt=tt+K/o;if(_.u.zeit.value=t.T(),M>=2){let mt=Math.hypot(nt,K/o)+110,Pt=h.shadow.camera,It=2*mt/h.shadow.mapSize.x,Q=Math.round((W*p.x+tt*p.z)/It)*It,lt=Math.round((W*f.x+tt*f.z)/It)*It,ft=W*d.x+tt*d.z;Pt.right!==mt&&(Pt.left=Pt.bottom=-mt,Pt.right=Pt.top=mt,Pt.near=50,Pt.far=4200,Pt.updateProjectionMatrix()),h.target.position.set(p.x*Q+f.x*lt+d.x*ft,p.y*Q+f.y*lt+d.y*ft,p.z*Q+f.z*lt+d.z*ft),h.position.copy(h.target.position).addScaledVector(d,2e3),h.target.updateMatrixWorld()}else h.target.position.set(W,0,tt),h.position.set(W,0,tt).addScaledVector(d,2e3);L(ot,Z,B,rt);let Ct=t.spieler();b.bild(ot,Z,B,rt,Ct),S.bild(ot,Z,B,rt,P.dt),w?w.zeige(r,a,M>=3):(i.setRenderTarget(null),i.render(r,a))}return{bild:U,setStufe:E,fig:S,get stufe(){return M},get dauer(){return R},info:()=>({...i.info.render,tex:i.info.memory.textures,geo:i.info.memory.geometries,dauer:R}),portrait:(...P)=>(I=0,i.shadowMap.enabled=!0,S.portrait(...P)),bereit:()=>x===t.ver(),vorbereiten:C,renderer:i,nach:w,sz:r,cam:a,welt:_,kul:b,mar:y}}typeof window<"u"&&(window.GW3D={start:D_});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
