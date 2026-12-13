// Run with node perf-check.cjs from the repository root. No game server needed.
// Guards perf pass 13/12: the engine-level changes inside public/game.js are still there, and the frame-time evening behaves on simulated displays.
const fs=require("node:fs"),assert=require("node:assert/strict")
const src=fs.readFileSync("public/game.js","utf8"),html=fs.readFileSync("public/index.html","utf8")
const once=(s,why)=>assert.equal(src.split(s).length,2,why)
once("const RGP=(()=>{","perf switchboard at the top of game.js")
once("let innerWidth=window.innerWidth,innerHeight=window.innerHeight;","screen size kept in memory")
once("RGP.ds?rgOne(de,F,pe)?","double-sided see-through draw path")
once("if(RGP.ds)if(rgOne(F,he,he.geometry))Rh(F,re,he);","shader warm-up builds the same programs the draw uses")
once("c.pa===this.parent&&c.m===this.matrix&&RGP.mw)return;","matrices rebuilt only when something moved")
once("if ( pointLight.color != vec3( 0.0 ) ) {","flash light costs nothing while off")
once("let n=rgDt(Math.min(.05,e));","even frame steps in the main loop")
once("let $e=de.material;if($e&&de.geometry)if(Array.isArray($e))","warm-up skips objects without geometry")
once("function bw(t){rgBushMat(t.g,b4)}","burning bush swaps materials on meshes, not on the group")
once("function uw(t){requestAnimationFrame(uw);rgPaceTick(t);","main loop reports each frame to the steady-30 pacer")
once("o=0,/[?&]fpsab=1/.test(location.search)&&M(w,R)}","?fps=1 overlay no longer switches effects on and off during a match")
assert(src.includes("RGP.pace={on:0")&&src.includes("?nopace=1"),"steady-30 pacer with its off switch")
once("h.mixer.update(b),h._rgDt=b,rgLevel(h),h.full&&f(h,h.full,h.fullW)","faces levelled after each animation update")
once("RGP.roll?rgRoll(v,k,cn):cn(v,k,1,.42)","whole dodge roll")
once("t.dashT=RGP.roll?.4:.2,","dash spread over the roll")
assert(src.includes("const rgReweight=")&&src.includes("window.__MFIX={knight:{mixamorigLeftArm:[0,1,0]}}"),"hood weights handed to the head; old crooked head offsets off")
assert(!/for\(let \w of \w\.g\.children\)\w\.userData\.m0/.test(src),"no code may put a material on a bush group")
assert(/game\.js\?v=[\w-]+/.test(html))
// frame-time evening: same source text as the game
const m=src.match(/const rgDt=\(\(\)=>\{[\s\S]*?\}\)\(\);/);assert(m,"rgDt")
const mk=()=>{const RGP={dt:true};return{RGP,fn:new Function("RGP",m[0]+";return rgDt")(RGP)}}
let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff}
function run(gen,N=3000){const{fn}=mk();let real=0,game=0,t=0,prev=0,out=[],maxDrift=0
 for(let i=0;i<N;i++){t=gen(i,t);const stamp=Math.floor(t),e=(stamp-prev)/1e3;prev=stamp;if(!i)continue;const n=Math.min(.05,e),o=fn(n);real+=n;game+=o;out.push(o);maxDrift=Math.max(maxDrift,Math.abs(real-game))}
 const tail=out.slice(200),mean=tail.reduce((a,b)=>a+b,0)/tail.length,sd=Math.sqrt(tail.reduce((a,b)=>a+(b-mean)**2,0)/tail.length)
 return{mean,sd,maxDrift,distinct:new Set(tail.map(v=>v.toFixed(6))).size}}
let r=run((i,t)=>t+1000/60);assert(r.distinct===1&&Math.abs(r.mean-1/60)<1e-6&&r.maxDrift<.004,"60Hz with 1 ms timestamps (iPhone Safari) must give equal steps")
r=run(i=>(i+1)*1000/60+(rnd()-.5)*2.4);assert(r.distinct===1&&r.maxDrift<.004,"60Hz with late/early timestamps")
r=run((i,t)=>t+1000/120);assert(r.distinct===1&&Math.abs(r.mean-1/120)<1e-6,"120Hz")
r=run((i,t)=>t+1000/30);assert(r.distinct===1&&Math.abs(r.mean-1/30)<1e-6,"30Hz (battery saver)")
r=run((i,t)=>t+(rnd()<.1?2:1)*1000/60);assert(r.distinct===2&&r.maxDrift<.004,"dropped frames are whole multiples of the refresh")
r=run((i,t)=>t+1000/59.94,6000);assert(r.maxDrift<.006,"59.94Hz: game clock stays on the real clock")
r=run((i,t)=>t+12+rnd()*16);assert(r.maxDrift<.016,"irregular frames are left as they are")
r=run((i,t)=>t+(i%200===199?300:1000/60));assert(r.maxDrift<.004,"long stalls pass through")
{const{RGP,fn}=mk();RGP.dt=false;assert.equal(fn(.0163),.0163,"switch off = untouched")}
console.log("PASS: engine changes present, steady-30 pacer, faces and roll, warm-up guard, bush fix, frame-time evening on 60/120/30/59.94Hz, dropped frames, irregular frames, stalls, off switch")
