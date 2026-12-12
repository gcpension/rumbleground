// Sunforge preview. Missiles still use the game's existing movement, pooling and collision code.
function sunforgeFire(){
 const plane=new jt(1,1);
 const clock={value:0};
 const comet=new Qt({transparent:true,side:Vt,depthWrite:false,uniforms:{clock},
 vertexShader:`
 varying vec2 vUv;
 void main(){
   vUv=uv;
   vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
   vec3 aim=modelViewMatrix[2].xyz;
   vec2 dir=normalize(aim.xy+vec2(.0001,0.));
   vec2 lateral=vec2(-dir.y,dir.x);
   float stretch=clamp(length(aim.xy)*1.17,.84,1.36);
   center.xy+=dir*(uv.x-.80)*10.1*stretch+lateral*(uv.y-.5)*3.15*length(aim);
   gl_Position=projectionMatrix*center;
 }`,
 fragmentShader:`
 varying vec2 vUv;
 uniform float clock;
 void main(){
   vec2 p=(vUv-vec2(.8,.5))*vec2(8.3,3.15);
   float tail=clamp(-p.x/6.5,0.,1.);
   float t=clock*13.;
   float w=sin(4.2*p.x+t)+.44*sin(p.x*8.2+1.64*t);
   float dy=p.y-.38*sin(tail*3.14)-(.05+.115*tail)*w;
   float dist=length(p);
   float hot=1.-smoothstep(.31,.57,dist+.025*w);
   float shell=1.-smoothstep(.58,.68,dist+.04*w);
   float taper=pow(1.-tail,1.65);
   float width=taper*taper*(.41+.08*w);
   float stream=(1.-smoothstep(width*.45,width+.045,abs(dy)))*smoothstep(-6.4,-4.,p.x)*(1.-smoothstep(-.4,.24,p.x));
   float twist=sin(t*.55+p.x*2.9);
   float thread=abs(abs(dy+.14*twist)-(.48+.23*twist)*(1.-tail*.6));
   float ribbon=(1.-smoothstep(.018,.075,thread))*smoothstep(-5.6,-1.2,p.x)*(1.-smoothstep(-.2,.24,p.x));
   float aura=exp(-dist*1.78)*1.3+exp(-abs(dy)*2.7)*taper*.39*(1.-smoothstep(-.3,.55,p.x));
   float spark=0.;
   for(int j=0;j<23;j++){
     float i=float(j),age=fract(.31*i+clock*(1.35+.037*i));
     vec2 delta=p-vec2(-age*5.8,sin(76.1*i)*(.29+age*1.05)+age*.14);
     spark+=max(0.,1.-length(delta*vec2(5.,19.)))*(1.-age);
   }
   float edge=max(shell,stream);
   vec3 color=mix(vec3(1.,.084,.002),vec3(1.,.083,.001),edge);
   color=mix(color,vec3(1.,.54,.009),max(hot,max(ribbon,stream*stream*(1.-tail))));
   color=mix(color,vec3(1.,1.,.87),max(1.-smoothstep(.19,.39,dist),clamp(spark*2.,0.,1.)));
   float alpha=clamp(max(edge,max(ribbon,spark*2.))+aura*.42,0.,1.);
   alpha*=1.-smoothstep(1.32,1.57,abs(p.y));
   alpha*=1.-smoothstep(1.15,1.65,p.x);
   gl_FragColor=vec4(color*1.17,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`});
 const acquire=HM.fire;
 HM.fire=function(){
  const obj=acquire();
  if(!obj.userData.comet){
   const sprite=new le(plane,comet);sprite.frustumCulled=false;sprite.renderOrder=8;
   obj.children.forEach((child,i)=>{if(i!==2)child.visible=false});
   obj.add(sprite);obj.userData.comet=sprite;
  }
  return obj
 };
 const step=Le;
 Le=function(dt){const result=step.apply(this,arguments);clock.value=x.t;for(const shot of sa)if(shot.k==="fire"&&shot.o.userData.comet){shot.o.userData.hl.visible=false;shot.o.userData.tg.material.color.set(0xff751b)}return result};
 window.__step=Le;
 const blast=rf;
 rf=function(shot,...args){
  const p=shot.o.position;
  if(We({pos:p},38)){
   tn(p.x,p.z,0xffb22b,.32,2.65,.24,1.5);
   for(let i=0;i<10;i++){
    const a=i*2.4+x.t,s=3.5+i*.48;
    It.emit(p.x,1,p.z,Math.cos(a)*s,1.6+i*.55,Math.sin(a)*s,.34,.23,.015,2.6,1.15,.065,1,9);
   }
  }
  return blast.call(this,shot,...args)
 };
}

// Procedural low-poly meshes. Flat, beveled faces share a single draw per scenery batch.
function sfBuilder(){
 const pos=[],rgb=[],tau=2*Math.PI;
 const mul=(c,f)=>c.map(v=>v*f);
 function tri(a,b,c,tint,shade=1){
  pos.push(...a,...b,...c);const q=mul(tint,shade);rgb.push(...q,...q,...q);
 }
 function turn(x,y,z,profile,count=12,rotate=0){
  const p=(j,[h,r])=>[x+Math.cos(j*tau/count+rotate)*r,y+h,z+Math.sin(j*tau/count+rotate)*r];
  for(let i=1;i<profile.length;i++)for(let j=0;j<count;j++){
   const u=profile[i-1],v=profile[i],a=p(j,u),b=p(j+1,u),c=p(j,v),d=p(j+1,v);
   const col=mul(v[2],.91+.03*((j*7)%5));
   if(u[1])tri(a,c,b,col);if(v[1])tri(b,c,d,col)
  }
 }
 function mesh(){
  const g=new zt();g.setAttribute("position",new et(pos,3));g.setAttribute("color",new et(rgb,3));g.computeVertexNormals();g.computeBoundingSphere();
  const obj=new le(g,new ct({vertexColors:true,roughness:.81,metalness:.025,side:Vt,envMapIntensity:.28}));
  obj.receiveShadow=true;return obj
 }
 return {tri,turn,mesh,mul}
}
function sfPalace(parent){
 const {turn,tri,mesh}=sfBuilder();
 const milk=[1,.75,.42],tile=[.025,.18,.62],gold=[1,.49,.036],cool=[.054,.095,.21],base=[.64,.34,.16];
 // Keep the skyline beyond the collision boundary on the far bank.
 for(const [cx,cz,w,h] of [[13,-60,6,15],[5,-57,3.4,12],[21,-57,3.4,12],[0,-61,2.4,16],[26,-61,2.4,16],[13,-68,4.5,20]]){
  turn(cx,0,cz,[[0,w],[h*.56,w,milk],[h*.56+.18,w*1.06,gold],[h*.56+.45,w,milk],[h-1,w,milk],[h-.65,w*1.12,base],[h-.38,w*1.12,gold],[h,w*1.18,milk],[h+.35,w*1.18,gold],[h+.55,w*1.1,tile],[h+2,w*.83,tile],[h+2.18,w*.85,gold],[h+w*1.34+1,.36,tile],[h+w*1.34+1.36,.47,gold],[h+w*1.34+3,0,gold]],16);
  for(let j=0;j<16;j++){
   const a=(j+.5)*Math.PI/8,F=(u,v)=>[cx+Math.cos(a)*w-Math.sin(a)*u,h+v,cz+Math.sin(a)*w+Math.cos(a)*u],d=w*.078;
   tri(F(-d,-3.2),F(d,-3.2),F(d,-1.7),cool);tri(F(-d,-3.2),F(d,-1.7),F(-d,-1.7),cool);tri(F(-d,-1.7),F(d,-1.7),F(0,-1.28),cool)
  }
 }
 // Layered sandstone gate, recessed lancets and blue cloth with a gold sun emblem.
 const panel=(x,y,z,w,h,c)=>{
  const a=[x-w/2,y,z],b=[x+w/2,y,z],d=[x-w/2,y+h,z],e=[x+w/2,y+h,z];
  tri(a,b,d,c);tri(d,b,e,c)
 };
 const arch=(x,y,z,r,h,tint)=>{
  panel(x,y,z,r*2,h,tint);
  const point=a=>[x+Math.cos(a)*r,y+h+Math.sin(a)*r,z];
  for(let j=0;j<18;j++)tri([x,y+h,z],point(j*Math.PI/18),point((j+1)*Math.PI/18),tint)
 };
 for(const side of [-1,1]){
  const x=13+side*6.9;
  turn(x,0,-52,[[0,2.35],[3,2.35,base],[3.2,2.55,gold],[3.55,2.22,milk],[9,2.22,milk],[9.15,2.46,base],[9.4,2.46,gold],[9.9,2.52,milk],[10.1,2.73,gold],[11,2.11,tile],[11.21,2.17,gold],[14,.19,tile],[15.2,0,gold]],16);
  panel(x,3.2,-49.66,2.2,5.9,gold);panel(x,3.28,-49.62,1.91,5.8,tile);
  tri([x-1.1,3.25,-49.66],[x,2.1,-49.66],[x+1.1,3.25,-49.66],gold);
  tri([x-.95,3.3,-49.59],[x,2.3,-49.59],[x+.95,3.3,-49.59],tile);
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4,v=(u,r)=>[x+Math.cos(u)*r,6.45+Math.sin(u)*r,-49.51];
   tri(v(a,.9),v(a-.39,.32),v(a+.39,.32),gold);
   tri(v(a,0),v(a-.39,.32),v(a+.4,.32),gold)
  }
  for(let j=0;j<5;j++){
   const X=13+side*(9.1+j*1.75);
   panel(X,0,-51.4,1.76,5.8,milk);
   panel(X,5.7,-51.37,1.76,.3,gold);panel(X,6,-51.33,1.1,.82,milk);
   arch(X,2.6,-51.32,.37,1.6,cool)
  }
 }
 panel(13,0,-52,10,9.7,milk);
 panel(13,9.45,-51.93,10,.32,gold);
 for(let i=-3;i<=3;i++)panel(13+i*1.42,9.7,-52,.82,1.05,milk);
 arch(13,0,-51.92,4.45,4.48,base);
 arch(13,0,-51.86,4.15,4.48,gold);
 arch(13,0,-51.77,3.84,4.48,[.057,.028,.05]);
 arch(13,0,-51.71,3.17,4.35,[.30,.076,.023]);
 for(let i=-4;i<=4;i++)panel(13+i*.67,0,-51.62,.072,4.35+Math.sqrt(9.9-(i*.67)**2),[.103,.031,.009]);
 for(const y of [2.8,4.2,5.6])panel(13,y,-51.6,5.8,.18,gold);
 for(let j=0;j<15;j++){
  const A=j*Math.PI/15,B=A+.179;
  const point=(t,r)=>[13+Math.cos(t)*r,4.48+Math.sin(t)*r,-51.5];
  tri(point(A,4.23),point(B,4.23),point(A,4.7),milk);tri(point(B,4.23),point(B,4.7),point(A,4.7),milk)
 }
 const palace=mesh();sfFinish(palace.material,1);palace.scale.set(.71,.75,.74);palace.position.set(3.77,0,-12.6);parent.add(palace)
}
function sfGroves(parent,layout){
 const {turn,tri,mesh,mul}=sfBuilder(),rand=FR(82231),tau=Math.PI*2;
 const ochre=[.54,.29,.093],pebble=[.68,.425,.23];
 for(const [px,pz] of layout.trees){
  for(const sign of [1,-1]){
   const X=px*sign,Z=pz*sign;
   if(Math.abs(X)>22||Math.abs(Z)>25)continue;
   for(let i=0;i<8;i++){
    const a=i*2.39,r=1+rand(),cx=X+Math.cos(a)*r,cz=Z+Math.sin(a)*r;
    if(i%4===0){const k=.32+rand()*.39;turn(cx,0,cz,[[-.06,k],[.31*k,k,ochre],[.7*k,.74*k,pebble],[.8*k,.52*k,[.89,.63,.35]],[.8*k,0,pebble]],6,a)}
    for(let j=0;j<9;j++){
     const u=j*2.39+i,c=Math.cos(u),s=Math.sin(u),l=.45+.58*rand(),y=.2+rand()*.69;
     const pt=(along,side,h)=>[cx+l*along*c-side*s,h,cz+l*along*s+side*c];
     const start=pt(0,0,.03),tip=pt(1,0,y*.81),mid=pt(.54,0,y*1.18),tint=[.026+rand()*.145,.265+.36*rand(),.047];
     for(const side of [-1,1]){
      const b=pt(.49,.21*side,y*.89),d=pt(.82,.145*side,y*.94);
      tri(start,b,mid,tint,side>0?.54:.72);tri(mid,b,d,tint,side>0?.92:1.17);tri(mid,d,tip,mul(tint,1.27))
     }
    }
   }
  }
 }
 const plants=mesh();parent.add(plants)
}
function sfCasks(){
 const {turn,tri,mesh}=sfBuilder(),box=Vr.barrel_large;
 const h=(box.max.y-box.min.y)/2,r=Math.max(box.max.z-box.min.z,box.max.x-box.min.x)*.5;
 const red=[.63,.034,.017],iron=[.039,.055,.094],edge=[.18,.22,.28],gold=[.92,.52,.14];
 const profile=[[-1,.82],[-.93,.88],[-.58,.954],[0,1],[.58,.954],[.93,.88],[1,.82]];
 for(let j=0;j<18;j++){
  const a=j*Math.PI/9;
  const point=(q,y,w)=>[Math.cos(a+q)*w*r,y*h,Math.sin(a+q)*w*r];
  for(let k=1;k<profile.length;k++){
   const lo=profile[k-1],hi=profile[k];
   const P=(off,scale=1)=>[point(off,lo[0],lo[1]*scale),point(off,hi[0],hi[1]*scale)];
   for(const [u,v,w,shade] of [[0,.016,.97,.34],[.016,.304,1,.88],[.304,Math.PI/9,1,1.19]]){
    const [A,B]=P(u,w),[C,D]=P(v,v===Math.PI/9?.97:1);
    tri(A,B,C,red,shade*(.86+.09*(j%4)));tri(B,D,C,red,shade*(.86+.09*(j%4)))
   }
  }
  tri([0,h,0],point(Math.PI/9,1,.82),point(0,1,.82),red,.9+.04*(j%3))
 }
 for(const sign of [-1,1]){
  turn(0,h*sign*.65,0,[[-.105*h,r*.895],[-.09*h,r*.995,iron],[-.066*h,r*1.004,edge],[.067*h,r*1.004,iron],[.086*h,r*.998,edge],[.099*h,r*.89,iron]],24);
  for(let j=0;j<10;j++){
   const a=j*Math.PI*.2;
   turn(r*Math.cos(a),h*sign*.65,r*Math.sin(a),[[-.047,0],[0,.058,gold],[.047,0,gold]],5)
  }
 }
 const barrel=mesh();sfFinish(barrel.material,2);
 for(const item of Ga){const m=item.g.children[0];m.geometry=barrel.geometry;m.material=barrel.material}
}

function sfStart(){
 const params=new URLSearchParams(location.search);
 if(params.get("oasis")!=="1"||params.get("v")==="6")return;
 const map=ki.findIndex(m=>m.n==="Sunken Canyon"),layout=window.__newMaps.IDX[map];
 layout.trees=layout.trees.map(([x,z])=>x===8&&z===8?[7,8]:x===18&&z===6?[19,6]:[x,z]);
 layout.barrels[0]=[17.4,9];layout.barrels[1]=[7,8];
 layout.crates[0]=[10,14];
 const prior=rt;
 const style=document.createElement("style");
 style.textContent=`
 @media (orientation:portrait){
 #hud #ordB{left:auto!important;right:var(--sr,10px)!important;top:calc(var(--st,10px) + 178px)!important}
 #hud #viewB{right:var(--sr,10px)!important;left:auto!important;top:calc(var(--st,10px) + 136px)!important}
 #hud #pauseB{top:calc(var(--st,10px) + 94px)!important}
 #hud #mini{top:calc(var(--st,10px) + 88px)!important}
 #hud #feed{top:calc(var(--st,10px) + 219px)}
 }`;
 document.head.appendChild(style);
 sunforgeFire();sfCasks();
 rt=function(){
  const result=prior.apply(this,arguments);
  if(x.map!==map||z.on||x.gm!==1)return result;
  const parent=window.__rgL.c.g[map];
  if(!parent.userData.sf){
   for(const node of parent.children)if(node.isInstancedMesh&&node.geometry===ya.grass.geometry)node.count=0;
   const crown=sfCanopy();
   for(const node of parent.children)if(node.isInstancedMesh&&node.material===ph){
    node.geometry=crown.geometry;node.material=crown.material;node.computeBoundingSphere()
   }
   sfGarden(parent);
   sfGroves(parent,layout);sfPalace(parent);parent.userData.sf=true;
  }
  // Keep the near bank open and give opponents clear approaches.
  let count=0;
  for(const c of x.chars)if(c!==x.player){
   const [px,pz]=c.team===0?[6,22]:count++===0?[9,2.5]:[16,-8];
   if(!Ya(px,pz,ai)){c.pos.set(px,0,pz);c.g.position.copy(c.pos)}
  }
  Object.assign(f4[3],{h:[15.7,10],b:[22,14],a:[5.6,5]});
  Object.assign(Pr,{h:15.7,b:22,a:5.6});
  St.set(x.player.pos.x,1.25,x.player.pos.z-5.6*Qc);ut.fov=55;ut.updateProjectionMatrix();
  On.intensity=3.55;Il.intensity=1.38;On.color.set(0xffebd5);
  Ie.fog.color.set(0xbceaff);Ie.fog.near=69;Ie.fog.far=161;
  if(aa){aa.uniforms.uSharp.value=.65;aa.uniforms.uSat.value=1.23;aa.uniforms.uVig.value=.14}
  if(x.player.g.children[2]?.material?.color)x.player.g.children[2].material.color.set(0xffbe31);
  window.sunforge=()=>({shots:sa.filter(s=>s.k==="fire"&&s.owner===x.player&&s.o.userData.comet).map(s=>[s.o.position.x,s.o.position.z]),ammo:x.player.ammo,dpr:Se.dpr});
  return result
 };
}
sfStart();

// Painted date palms. Fold each pinna around the central vein and shade from root to tip.
function sfCanopy(){
 const {turn,tri,mesh}=sfBuilder(),rand=FR(813);
 for(let j=0;j<14;j++){
  const y=j*.31,r=.32-.007*j+.125*Math.exp(-j);
  turn(.14*Math.sin(y),y,0,[[0,r],[.08,r+.041,[.22,.069,.022]],[.26,r-.011,[.54,.24,.064]],[.325,r+.015,[.76,.39,.105]]],9,j*.14)
 }
 for(let j=0;j<16;j++){
  const angle=j*2.4,dx=Math.cos(angle),dz=Math.sin(angle),len=3.2-j*.061,up=1.3+j*.193;
  const pt=(t,d=0,h=0)=>[dx*t*len-d*dz-.12,4.22+up*t-3.34*t*t-.71*Math.abs(d)+h,dz*t*len+d*dx];
  for(let k=0;k<13;k++){
   const t=k/13,v=t+1/13,b=.61*Math.pow(Math.sin(.09+t*3.02),.62);
   const lum=(.35+.65*Math.sin(t*2.75))*(.63+j*.039);
   for(let s of [-1,1]){
    const leaf=[.12+j*.016,.48+j*.023,.013],a=pt(t),c=pt(v),m=pt(t+.13,s*b*.52),n=pt(v+.13,s*b*.51),e=pt(t+.2,s*b),f=pt(v+.2-(rand()<.28?.052:0),s*b*.92,-.055);
    const l=lum*(s<0?.84:1.14)*(.89+rand()*.19);
    tri(a,c,m,leaf,l*1.23);tri(m,c,n,leaf,l);tri(m,n,e,leaf,l*.84);tri(e,n,f,leaf,l*.64);
    tri(a,c,pt(t,.042*s,.004),[.84,.88,.13],lum)
   }
  }
 }
 return mesh()
}
// Object-space textures keep the grain stable as the camera follows a player.
function sfFinish(material,kind){
 material.customProgramCacheKey=()=> 'sfPaint'+kind;
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 sfPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsfPos=position;');
  s.fragmentShader='varying vec3 sfPos;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(kind===1?`
    vec2 wall=vec2(sfPos.x+sfPos.z*.63,sfPos.y)*vec2(.83,1.58);
    wall.x+=.5*mod(floor(wall.y),2.);
    vec2 brick=fract(wall);
    float tint=fract(sin(dot(floor(wall),vec2(13.57,37.41)))*347.2);
    vec2 gap=min(brick,1.-brick);
    float mortar=smoothstep(.0,.065,min(gap.x,gap.y));
    diffuseColor.rgb*=.54+.23*tint+.34*mortar+.21*smoothstep(.82,.97,brick.y);
    diffuseColor.rgb*=.62+.38*smoothstep(0.,3.,sfPos.y);
  `:`
    float u=atan(sfPos.z,sfPos.x+.00001)*45.;
    float y=sfPos.y;
    float wave=sin(u+sin(y*4.+u*.06)*.71)+.61*sin(3.3*u+sin(y*8.));
    diffuseColor.rgb*=.96+.16*wave;
    diffuseColor.rgb+=vec3(.084,.032,.015)*smoothstep(.48,1.18,y);
  `));
 };
 material.needsUpdate=true
}
function sfGarden(parent){
 const {turn,tri,mesh}=sfBuilder(),rnd=FR(253);
 for(const [x,z] of [[6,13],[19,13],[8,4],[18,4],[7,-4],[19,-4],[17,18],[8,19],[21,7],[5,7],[4,-12],[22,-13]]){
  for(let j=0;j<19;j++){
   const a=j*2.4,d=Math.sqrt(j)*.46,X=x+d*Math.cos(a),Z=z+d*Math.sin(a),r=.39+.43*rnd(),h=r*(1.65-.045*j);
   turn(X,0,Z,[[0,r*.78],[h*.45,r,[.021,.19,.035]],[h*.81,r*.82,[.075,.41,.027]],[h,r*.37,[.29,.63,.036]],[h,0,[.57,.79,.084]]],7,a);
   if(j%3)continue;
   for(let i=0;i<4;i++){
    const bx=X+r*(rnd()-.5),bz=Z+r*(rnd()-.5),by=h+.045;
    for(let k=0;k<6;k++){
     const p=t=>[bx+.175*Math.cos(t),by+.12,bz+.175*Math.sin(t)];
     tri([bx,by,bz],p(k*1.047),p(k*1.047+.96),i%2?[1,.053,.32]:[1,.66,.04])
    }
    turn(bx,by,bz,[[0,.065],[.114,0,[1,.89,.25]]],5)
   }
  }
 }
 const hedge=mesh();hedge.castShadow=true;parent.add(hedge)
}
