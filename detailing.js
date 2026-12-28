import * as T from 'three'

// Surface finishes for the M4's original material slots.
export function detail(car,shadowMap){
 const paint=[]
 car.traverse(o=>{
   if(!o.isMesh)return
   const m=o.material
   const name=m.name.replace(/^Meshes/,'').replace(/Mtl$/,'')
   const surface=(color,metalness,roughness)=>{
     m.color.set(color);m.metalness=metalness;m.roughness=roughness
   }
   switch(name){
     case 'Hood':case 'zx1':case 'livery1':
       o.material=new T.MeshPhysicalMaterial({
         name:'Paint',color:0xe3121c,metalness:.62,roughness:.26,
         clearcoat:1,clearcoatRoughness:.085,side:m.side
       })
       o.userData.hood=name==='Hood'
       paint.push(o.material)
       break
     case 'windows1':case 'headlight51':
       surface(0x132332,.18,.065)
       m.transparent=true;m.depthWrite=false;m.side=T.FrontSide
       m.opacity=name==='windows1'?.48:.15;o.renderOrder=1;break
     case 'm8rim1':surface(0xffffff,.56,.28);m.color.multiplyScalar(2.7);break
     case 'm8rim0011':surface(0xffffff,.02,.68);m.color.multiplyScalar(1.45);m.bumpMap=m.map;m.bumpScale=.0015;break
     case 'Caliper1':surface(0xeb1812,.39,.32);break
     case 'white41':surface(0x752023,.05,.57);break
     case 'piggrill1':surface(0x86878b,.61,.32);break
     case 'light51':surface(0xffffff,.65,.19);m.emissiveMap=m.map;m.emissive.set(0xaccfff);m.emissiveIntensity=.75;break
     case 'led111':surface(0xdeeeff,.3,.16);m.emissive.set(0xbddfff);m.emissiveIntensity=2;break
     case 'redlight1':surface(0xbe0305,.25,.18);m.emissive.set(0x990006);break
     case 'pillars1':surface(0x17181b,.33,.27);break
     case 'black161':surface(0x292a30,.4,.3);break
     case 'body151':surface(0x68696c,.5,.25);break
     case 'raidiator1':surface(0x111316,.33,.5);break
     case 'interior71':surface(0xffffff,.04,.62);break
     default:m.roughness=Math.max(.25,m.roughness)
   }
 })
 // Contact shadows line up with the two different axle widths and tire radii.
 car.updateMatrixWorld(true)
 const ground=new T.Group()
 ground.applyMatrix4(car.matrixWorld.clone().invert())
 car.add(ground)
 const patch=new T.Mesh(new T.PlaneGeometry(.56,.76),new T.MeshBasicMaterial({
   name:'Contact',map:shadowMap,transparent:true,depthWrite:false
 }))
 patch.rotation.x=-Math.PI/2
 for(const side of [-1,1])for(const [x,y,z] of [[.775,-.685,1.507],[.802,-.697,-1.295]]){
   const shade=patch.clone()
   shade.position.set(side*x,y,z);ground.add(shade)
 }
 // Two light guides follow the lower edge of each projector behind the lens.
 const led=new T.MeshStandardMaterial({name:'DRL',color:0xdfefff,emissive:0xb4dcff,emissiveIntensity:3.6})
 const guides=[
   [[.469,-.065,2.196],[.505,-.089,2.18],[.578,-.084,2.144],[.62,-.034,2.117]],
   [[.645,-.057,2.108],[.683,-.077,2.084],[.749,-.066,2.043],[.795,-.01,1.976]]
 ]
 for(const side of [-1,1])for(const path of guides){
   const curve=new T.CatmullRomCurve3(path.map(([x,y,z])=>new T.Vector3(side*x,y,z)))
   ground.add(new T.Mesh(new T.TubeGeometry(curve,16,.006,6,false),led))
 }
 return paint
}
