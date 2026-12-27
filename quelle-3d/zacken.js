/* Eiszacken (oder Dornen und Fels mit eigener Farbe), die aus dem Boden brechen: echte Körper mit Schatten, ein Aufruf für alle. */
import * as THREE from "three";
const N=700;
export class Zacken {
  constructor(sz,welt,stein){ this.w=welt; const g=new THREE.ConeGeometry(.5,1,5,1).toNonIndexed(); g.translate(0,.5,0); g.computeVertexNormals(); this.me=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial(stein?{ color:stein, roughness:.95, metalness:0, flatShading:true }:{ color:0xbfeaff, emissive:0x3a9ad8, emissiveIntensity:.55, roughness:.18, metalness:0, flatShading:true }),N); this.me.frustumCulled=false; this.me.castShadow=true; this.me.receiveShadow=true; this.me.count=0; sz.add(this.me); this.o=new THREE.Object3D(); this.o.rotation.order="YXZ"; this.n=0; }
  auf(){ this.n=0; }
  setze(x,y,h,b,an,neig){ if(this.n>=N||h<1) return; const o=this.o; o.position.set(x,Math.max(-4,this.w.hoehe(x,y))-2,y); o.rotation.set(neig,Math.PI/2-an,0); o.scale.set(b,h,b); o.updateMatrix(); this.me.setMatrixAt(this.n++,o.matrix); }
  zu(){ this.me.count=this.n; this.me.visible=this.n>0; if(this.n){ this.me.instanceMatrix.clearUpdateRanges(); this.me.instanceMatrix.addUpdateRange(0,this.n*16); this.me.instanceMatrix.needsUpdate=true; } }
}
