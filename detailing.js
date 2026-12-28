import * as T from 'three'

// Local +Z points through the outside face of each wheel. Dimensions in metres.
const axles=[
 [1.0526,1.3453,Math.PI/6,-.038],
 [-1.0532,1.3434,Math.PI/6,-.035],
 [1.0602,-1.6746,0,.0637],
 [-1.0602,-1.6746,0,-.0373]
]

function texture(size,draw){
 const c=document.createElement('canvas')
 c.width=c.height=size
 draw(c.getContext('2d'),size)
 const map=new T.CanvasTexture(c)
 map.anisotropy=4
 return map
}

function tire(){
 // Turn a cross section with a bead, sidewall ridges, rounded shoulders and drainage channels.
 const side=[[.301,-.129],[.324,-.145],[.331,-.15],[.334,-.152],[.336,-.15],
  [.351,-.152],[.377,-.15],[.379,-.151],[.381,-.149],[.391,-.146],
  [.401,-.14],[.408,-.132],[.412,-.121],[.413,-.11]]
 const section=[...side]
 for(const z of [-.09,-.031,.031,.09]){
   section.push([.414,z-.009],[.413,z-.006],[.405,z-.004],[.405,z+.004],[.413,z+.006],[.414,z+.009])
 }
 section.push(...side.slice().reverse().map(([r,z])=>[r,-z]))
 const geo=new T.LatheGeometry(section.map(p=>new T.Vector2(...p)),112)
 geo.rotateX(Math.PI/2)
 const uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,i%section.length/(section.length-1))
 const bump=texture(1024,(g,n)=>{
   g.fillStyle='#999';g.fillRect(0,0,n,n)
   for(let s=0;s<2;s++){
     g.save()
     if(s){g.translate(0,n);g.scale(1,-1)}
     g.strokeStyle='#151515';g.lineWidth=3
     for(let x=-32;x<=n;x+=16){
       g.beginPath();g.moveTo(x,199);g.lineTo(x+3,270);g.lineTo(x+10,321)
       g.moveTo(x+9,382);g.lineTo(x+14,433);g.stroke()
     }
     g.fillStyle='#fff';g.font='bold 34px sans-serif'
     for(let x=0;x<n;x+=512)g.fillText('VELTOR     •     305 / 30 R25',x+23,143)
     g.restore()
   }
 })
 const albedo=texture(1024,(g,n)=>{
   g.fillStyle='#313136';g.fillRect(0,0,n,n)
   g.globalAlpha=.26;g.drawImage(bump.image,0,0)
   g.globalAlpha=1;g.fillStyle='#27272b'
   for(const z of [15,20,25,30])g.fillRect(0,n*z/(section.length-1)-18,n,36)
 })
 albedo.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshStandardMaterial({name:'Rubber',map:albedo,roughness:.72,bumpMap:bump,bumpScale:.0024})
 return new T.Mesh(geo,mat)
}

function wheels(root,shadowMap){
 const rubber=tire()
 const alloy=new T.MeshStandardMaterial({name:'Alloy',color:0xb3b6bd,roughness:.25,metalness:.92})
 const edge=new T.Mesh(new T.TorusGeometry(.318,.003,8,96),alloy)
 const hub=new T.Mesh(new T.TorusGeometry(.038,.002,6,40),alloy)
 const holes=texture(512,(g,n)=>{
   g.translate(n/2,n/2)
   for(let i=0;i<36;i++){
     g.rotate(Math.PI/18)
     for(let j=0;j<3;j++){
       g.fillStyle='#101114';g.beginPath();g.arc(158+j*36,j*8,5,0,Math.PI*2);g.fill()
     }
   }
 })
 const drill=new T.Mesh(new T.RingGeometry(.102,.216,96),new T.MeshBasicMaterial({name:'Disc holes',map:holes,alphaTest:.45}))
 const contact=new T.Mesh(new T.PlaneGeometry(.56,.82),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}))
 for(const [x,z,steer,depth] of axles){
   const group=new T.Group()
   group.position.set(x,-.2053,z)
   group.rotation.y=Math.sign(x)*Math.PI/2-steer
   root.add(group)
   const lip=edge.clone(),cap=hub.clone(),disc=drill.clone(),shade=contact.clone()
   lip.position.z=.155;cap.position.z=.101;disc.position.z=depth+.001
   shade.rotation.x=-Math.PI/2;shade.rotation.z=Math.PI/2;shade.position.y=-.414
   group.add(rubber.clone(),lip,cap,disc,shade)
 }
}

function optics(mesh){
 const front=mesh.name==='BodyHeadlights'
 const m=mesh.material
 const cells=texture(256,(g,n)=>{
   g.fillStyle='#222';g.fillRect(0,0,n,n)
   g.fillStyle='white'
   const pitch=front?32:16
   for(let x=0;x<n;x+=pitch)g.fillRect(x,0,pitch-3,n)
 })
 const geo=mesh.geometry.clone(),pos=geo.attributes.position
 const uv=new T.BufferAttribute(new Float32Array(pos.count*2),2)
 const v=new T.Vector3()
 for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld)
   uv.setXY(i,(Math.abs(v.x)-(front?.503:.33))/(front?.366:.36),.5)
 }
 geo.setAttribute('uv',uv);mesh.geometry=geo
 m.map=m.metalnessMap=m.roughnessMap=null
 m.metalness=.45;m.roughness=.21;m.emissiveMap=cells;m.emissiveIntensity=front?2.3:1.6
 m.color.set(front?0x526070:0x870509)
 const lens=new T.Mesh(geo,new T.MeshPhysicalMaterial({name:'Lens',color:0x64768b,transparent:true,opacity:.16,depthWrite:false,roughness:.06,clearcoat:1}))
 lens.position.set(0,.001,front?.002:-.002).applyMatrix3(new T.Matrix3().setFromMatrix4(mesh.matrixWorld).invert())
 mesh.add(lens)
}

export function detail(car,shadowMap,film){
 car.updateMatrixWorld(true)
 const root=new T.Group()
 root.applyMatrix4(car.matrixWorld.clone().invert())
 car.add(root)
 const paint=[]
 for(const name of ['BodyHeadlights','BodyTaillights'])optics(car.getObjectByName(name))
 car.traverse(o=>{
   if(!o.isMesh)return
   const m=o.material
   switch(m.name){
   case 'PaletteMaterial007':
     m.name='Paint main';m.map=m.metalnessMap=m.roughnessMap=null
     m.color.set('#e3121c');m.metalness=.66;m.roughness=.29
     m.normalScale.setScalar(.035);m.clearcoat=1;m.clearcoatRoughness=.092
     paint.push(m);break
   case 'PaletteMaterial006':
     m.normalScale.setScalar(.08);m.clearcoat=.68;m.clearcoatRoughness=.14;break
   case 'PaletteMaterial001':
     m.transmission=0;m.transparent=true;m.depthWrite=false;m.opacity=.44
     m.map=m.roughnessMap=m.metalnessMap=null;m.color.set('#122433')
     m.roughness=.055;m.metalness=.15;m.clearcoat=.85;m.clearcoatRoughness=.055
     m.side=T.FrontSide;o.renderOrder=1;break
   case 'PaletteMaterial005':
     m.name='Interior leather';m.roughnessMap=null;m.roughness=.56
     m.color.set(0xffd5c7);m.metalness=0
     m.bumpMap=texture(128,(g,n)=>{
       for(let i=0;i<n*n;i++){
         g.fillStyle=(i*173%311)<150?'#888':'#aaa';g.fillRect(i%n,Math.floor(i/n),1,1)
       }
     })
     m.bumpMap.wrapS=m.bumpMap.wrapT=T.RepeatWrapping;m.bumpMap.repeat.setScalar(32);m.bumpScale=.0006
     break
   case 'Rim1':case 'Rim2':
     m.emissiveMap=null;m.emissive.set(0);m.metalness=.86
     m.color.set(m.name==='Rim1'?0x696c75:0xc5c8cc);m.roughness=m.name==='Rim1'?.31:.22;break
   case 'Disc':
     m.map=m.normalMap=m.metalnessMap=m.roughnessMap=null
     m.color.set(0x85878a);m.metalness=.76;m.roughness=.43;break
   case 'Brake':m.color.set(0xff3720);m.map=null;m.metalness=.36;m.roughness=.33;break
   case 'Tireside':case 'PaletteMaterial012':o.visible=false;break
   case 'Mechanical':m.roughness=.52;m.metalness=.38;break
   case 'License':m.map=null;m.color.set('#121214');break
   }
 })
 wheels(root,shadowMap)
 grille(root,car.getObjectByName('BodyRearPanelsColor1'),film)
 return paint
}

// Project the grille onto the actual curved bumper, including the outer returns.
function grille(root,body,film){
 const map=texture(256,(g,n)=>{
   g.fillStyle='#090a0c';g.fillRect(0,0,n,n)
   g.lineWidth=2
   for(let j=-1;j<=16;j++)for(let i=-1;i<=16;i++){
     const x=i*16+(j%2)*8,y=j*16
     g.beginPath()
     for(let k=0;k<=6;k++){
       const t=k*Math.PI/3
       g.lineTo(x+9.2*Math.sin(t),y+10.65*Math.cos(t))
     }
     g.strokeStyle='#34353a';g.stroke()
   }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
 const lattice=new T.MeshStandardMaterial({name:'Grille',map,roughness:.57,side:T.DoubleSide})
 const trim=new T.MeshStandardMaterial({name:'Surround',color:0x393c42,roughness:.34,metalness:.74})
 const ray=new T.Raycaster()
 ray.ray.direction.set(0,0,-1)
 for(const side of [0,-1,1]){
   const vertices=[],uv=[],indices=[],top=[],bottom=[]
   const steps=side?12:36
   for(let i=0;i<=steps;i++){
     const f=i/steps,t=2*f-1
     for(let j=0;j<=4;j++){
       const h=j/4
       const x=side?side*(.624+.238*f+.06*h):t*(.49-.103*h)
       const y=side?-.36+.03*f+h*(.117+.077*f):-.383+.021*t*t+h*(.144-.032*t*t)
       ray.ray.origin.set(x,y,2.6)
       const hit=ray.intersectObject(body,false)[0]
       if(!hit)return
       const point=hit.point;point.z+=.009
       if(j===0)bottom.push(point)
       if(j===4)top.unshift(point)
       vertices.push(...point);uv.push(x*2.7,y*2.7)
       const k=i*5+j
       if(i&&j)indices.push(k-6,k-1,k,k-6,k,k-5)
     }
   }
   const surface=new T.BufferGeometry()
   surface.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
   surface.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   surface.setIndex(indices);surface.computeVertexNormals()
   const loop=new T.CatmullRomCurve3([...bottom,...top],true)
   const insert=new T.Mesh(surface,lattice),rim=new T.Mesh(new T.TubeGeometry(loop,steps*4,.009,6,true),trim)
   // The transparent PPF overlay belongs on painted surfaces only.
   if(film){
     lattice.transparent=trim.transparent=true
     insert.renderOrder=rim.renderOrder=3
   }
   root.add(insert,rim)
 }
}
