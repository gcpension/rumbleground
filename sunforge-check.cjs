const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const bundle=fs.readFileSync('public/game.js','utf8');
const preview=fs.readFileSync('sunforge.js','utf8');
const prelude=bundle.slice(0,bundle.indexOf('function la(t,e=!1)'))+bundle.slice(bundle.indexOf('function FR(t){'),bundle.indexOf('var _s=FR'));
vm.runInNewContext(prelude+preview+`
const parent=new Je(),Vr={barrel_large:{min:{x:-1,y:0,z:-1},max:{x:1,y:2,z:1}}},Ga=[{g:new Je()},{g:new Je()}];
for(const item of Ga)item.g.add(new le());
sfCasks();sfPalace(parent);sfGroves(parent,{trees:[[8,8],[18,6],[21,14],[6,19],[-7,10],[-19,12],[-23,7]]});
assert.equal(Ga[0].g.children[0].geometry,Ga[1].g.children[0].geometry);
for(const mesh of [...parent.children,Ga[0].g.children[0]]){
 const g=mesh.geometry;
 assert(g.attributes.position.count>0);
 for(const key of ['position','color','normal']){
  assert(g.attributes[key].array.every(Number.isFinite),key);
  assert.equal(g.attributes[key].count,g.attributes.position.count);
 }
 console.log('Triangles',g.attributes.position.count/3);
}
let Le=()=>{},rf=()=>{},x={t:0};const sa=[],HM={fire:()=>o};
sunforgeFire();
const o=new Je();o.userData.tg=new le();o.userData.hl=new le();sa.push({o,k:'fire'});
HM.fire();HM.fire();Le(.02);
assert.equal(o.children.length,1);assert(o.userData.comet.material.isShaderMaterial);
console.log('PASS shared meshes and reused projectile');
`,{assert,console,window:{},URLSearchParams,location:{search:''}});
