// Run with node arena-check.cjs from the repository root. No game server needed.
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict")
const src=fs.readFileSync("public/game.js","utf8"),html=fs.readFileSync("public/index.html","utf8")
function part(start,end){
 const i=src.indexOf(start),j=src.indexOf(end,i)
 assert(i>=0&&j>i,start)
 return src.slice(i,j)
}
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1])
for(const id of ["arenaNotice","ann","sub","pause","help","err","gfxB","resB"])assert.equal(html.split('id="'+id+'"').length,2,id)
const t={i:2},player={carrying:null}
const tut={At:{tut:t},x:{mode:"play",player,stats:{caps:0},score:[1,0]},Zc:i=>t.i=i}
vm.runInNewContext(part("function sP(){let t=At.tut","{let t=Jn;Jn=function"),tut)
tut.sP();assert.equal(t.i,2,"teammate capture")
player.carrying={};tut.sP();assert.equal(t.i,3)
player.carrying=null;for(let i=0;i<8;i++)tut.sP()
assert.equal(t.i,2,"retry after drop")
player.carrying={};tut.sP();assert.equal(t.i,3)
tut.x.stats.caps++;tut.sP();assert.equal(t.i,9,"personal capture")
let frame,changes=0
const sim={window:{__dbg:{},requestAnimationFrame:f=>frame=f},document:{hidden:false},x:{mode:"play"},Se:{mode:"auto"},pt:true,df:2,Ho:()=>changes++,On:{shadow:{}},Kn:{},rt:()=>{}}
vm.runInNewContext(part("{window.__gov2=1;",";{/* perf pass 11"),sim)
let now=0
function run(ms,count){for(let i=0;i<count;i++)frame(now+=ms)}
run(16.7,110);assert.equal(changes,0)
sim.x.paused=true;run(45,110);assert.equal(changes,0)
sim.x.paused=false;run(42,200);assert(changes>0)
const state=sim.window.__dbg.gov2
assert(state().lv>0)
sim.Se.mode="high";run(42,120);assert.equal(state().lv,0);assert(!state().lock30)
let n=changes;sim.rt();assert.equal(changes,n)
sim.Se.mode="auto";run(16.7,2);sim.Se.locked=true;n=changes;run(42,120);assert.equal(changes,n)
sim.Se.locked=false;run(42,80);assert(state().lv>0)
run(16.7,1500);assert.equal(state().lv,0,"recover on stable 60Hz")
console.log("PASS: markup, inline scripts, personal capture, dropped flag, pause, slow frames, manual override, lock, recovery")
