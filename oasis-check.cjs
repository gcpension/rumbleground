const fs=require("fs"),vm=require("vm"),assert=require("node:assert/strict")
const s=fs.readFileSync("public/game.js","utf8")
function cut(a,b){
 const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)
}
const env={window:{},console,assert,URLSearchParams,location:{search:""}}
vm.runInNewContext(s.slice(0,s.indexOf("function la(t,e=!1)"))+
 cut("function FR(t){","var _s=FR")+s.slice(s.indexOf("// Oasis art pass."))+
 `
 const box={min:{x:-1,y:0,z:-1},max:{x:1,y:2,z:1}}
 const barrel=oasisCask(box).children[0]
 assert.equal(barrel.geometry,oasisCask(box).children[0].geometry)
 const lilies=oasisLilies(x=>4*Math.sin(x*Math.PI/13),[-13,0,13])
 for(const obj of [barrel,lilies]){
 const g=obj.geometry
 g.computeBoundingBox()
 for(const name of ["position","normal","color"]){
  const a=g.attributes[name]
  assert(a.count>0&&a.count===g.attributes.position.count&&a.array.every(Number.isFinite))
 }
 console.log("Mesh",g.attributes.position.count/3,"triangles")
 }
 const testCanvas={beginPath(){},lineTo(){},moveTo(){},closePath(){},fill(){},fillRect(){}}
 oasisStone(testCanvas,512)
 oasisGround.tile={}
 let shader={uniforms:{},fragmentShader:"#include <normal_fragment_begin>"}
 oasisGround(shader)
 assert(shader.fragmentShader.includes("texture2D(oasisTile"))
 `,env)
vm.runInNewContext(cut('function la(t,e=!1)','function Hb(t,e)')+
 cut('function ji(t,e=60)','var D1=(t,e,n)=>os')+
 cut('var _o=(t,e)=>','So=(t,e,n,a=.5)=>').replace(/,$/,';')+
 `
 const Te=Math.PI*2,T=(a,b)=>(a+b)/2,mt=()=>new V(),xe=(x,a,b)=>Math.max(a,Math.min(b,x)),bt=(x,y,f)=>x+(y-x)*f;
 const palm=(()=>{let t=(i,s=62)=>ji(la(i,!1),s),a=()=>{`+
 cut('let s=new dt(.145,.275',';return[e(new ue(.13,.4')+
 `;return a()})();
 palm.computeBoundingBox()
 assert(palm.boundingBox.max.y>4.4)
 const inst=new Ia(palm,new ct(),2);
 inst.setMatrixAt(0,new Je().matrix)
 assert(palm.attributes.position.array.every(Number.isFinite))
 console.log("Palm",palm.index.count/3,"triangles")
 `, env)
vm.runInNewContext(cut('var To=new Qt',';{let t=new le(new jt(1400,6.04)')+
 `;assert(To.uniforms.oasis);assert(To.fragmentShader.includes("uniform float t,oasis"))
 let Up={sand:{value:1},snow:{value:0}},Ci={},ck=0,xm=()=>null;
 `+cut('function y8()','function M8()')+cut('function mi(t,e=.6','var Da=(t,e)=>')+
 `const sh={uniforms:{},fragmentShader:"#include <map_fragment>\\n#include <color_fragment>\\n#include <normal_fragment_begin>"}
 mi(y8()).onBeforeCompile(sh)
 assert(sh.uniforms.oasisTile && sh.uniforms.uSand && sh.uniforms.tDirt)
 assert(sh.fragmentShader.includes("float grain="))
 console.log("Ground and river shader hooks passed")`,env)
