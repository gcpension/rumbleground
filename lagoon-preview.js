// Only appended to the Firebase preview build. Keep v=3 for comparison.
function lagoonV4(){
 const map=ki.findIndex(m=>m.n==="Sunken Canyon"),layout=window.__newMaps.IDX[map];
 if(!layout)return;
 layout.trees.push([8,8],[18,6],[21,14],[6,19],[-7,10],[-19,12],[-23,7]);
 layout.crates[0]=[10,13];layout.crates[1]=[22,10];
 layout.barrels[0]=[17,11];layout.barrels[1]=[9,10];
 layout.grass.push([19,8,1.55],[7.3,6,1.4],[-21,9,1.8],[-7,12,1.5]);
 const start=rt;
 rt=function(...args){
  const show=x.map===map&&x.gm===1&&!z.on;
  const intro=q4;
  if(show)q4=()=>{};
  try{start(...args)}finally{q4=intro}
  if(!show)return;
  let allies=0,foes=0;
  for(const c of x.chars){
   const [px,pz]=c.isPlayer?[13,14]:c.team===0?[16+allies++*2,20]:foes++===0?[12,-5]:[16,-9];
   for(const dx of [0,1,-1,2,-2,3,-3])if(!Ya(px+dx,pz,ai)){c.pos.set(px+dx,0,pz);c.g.position.copy(c.pos);break}
  }
  x.view=3;x.zoom=1;Qc=fw[1];
  Object.assign(f4[3],{h:[9.7,10],b:[14.6,14],a:[6.5,5]});
  Object.assign(Pr,{h:9.7,b:14.6,a:6.5});
  St.set(x.player.pos.x,1.2,x.player.pos.z-6.5*Qc);
  ut.fov=54;ut.updateProjectionMatrix();
  On.color.set(0xffe5c0);On.intensity=3.65;
  Il.color.set(0xc5e2ff);Il.groundColor.set(0xe5b79a);
  Ie.fog.color.set(0xfee2bd);Ie.fog.near=35;Ie.fog.far=125;
  if(!lagoonV4.garden){
   const verts=[],colors=[],seed=FR(7701);
   const tri=(a,b,c,col)=>{verts.push(...a,...b,...c);colors.push(...col,...col,...col)};
   // Curved rosettes, yellow stamens, shades of jade on the river banks.
   for(const [cx,cz] of layout.trees.concat([[8,4],[18,4],[-20,6],[-7,6]])){
    for(const sign of [1,-1])for(let i=0;i<9;i++){
     const angle=i*2.4,r=.75+seed()*1.1,X=cx*sign+Math.sin(angle)*r,Z=cz*sign+Math.cos(angle)*r;
     const bloom=i%3===0,h=bloom?.48:.03;
     const color=bloom?(i===0?[1,.64,.04]:[1,.16,.32]):[.06+seed()*.16,.34+seed()*.32,.048];
     for(let j=0;j<7;j++){
      const a=j*.898+angle,dx=Math.sin(a),dz=Math.cos(a),l=bloom?.29:.36+seed()*.48;
      const mid=[X+dx*l*.5,h+l*.52,Z+dz*l*.5],tip=[X+dx*l,h+l*.37,Z+dz*l];
      for(const d of [-1,1]){
       const side=[mid[0]+dz*l*.24*d,h+l*.28,mid[2]-dx*l*.24*d];
       tri([X,h,Z],side,mid,color);tri(mid,side,tip,color.map(v=>v*1.18))
      }
      if(bloom)tri([X,h+.22,Z],[X+.1*dx,h+.12,Z+.1*dz],[X+.1*dz,h+.12,Z-.1*dx],[1,.74,.04])
     }
    }
   }
   const geo=new zt();geo.setAttribute('position',new et(verts,3));geo.setAttribute('color',new et(colors,3));geo.computeVertexNormals();
   const flowers=new le(geo,new ct({side:Vt,vertexColors:true,roughness:1}));
   flowers.receiveShadow=true;window.__rgL.c.g[map].add(flowers);lagoonV4.garden=flowers
  }
 };
}
if(new URLSearchParams(location.search).get("oasis")==="1"&&new URLSearchParams(location.search).get("v")!=="3")lagoonV4();
