import {detail} from './detailing.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'

import {weather} from './finish.js'

import {installFilm} from './ppf.js'
let source
export async function start(box,slider=null){
 const mobile=matchMedia('(max-width: 760px), (pointer: coarse)').matches
 const canvas=document.createElement('canvas')
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!context)throw Error('WebGL2')
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 source??=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('./auto.glb?v=m4-1')
 const car=(await source).scene.clone()
 const materials=new Map()
 car.traverse(o=>{
   if(!o.isMesh)return
   if(!materials.has(o.material))materials.set(o.material,o.material.clone())
   o.material=materials.get(o.material)
 })
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.05,80)
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.01
 const room=new T.Scene()
 room.background=new T.Color(.048,.053,.067)
 for(let [x,y,z,w,h,p] of [[-4,4,0,1.5,11,3.4],[3,5,1,1.2,13,4],[0,7,0,12,3,3],[-5,2,0,10,.18,5],[5,.35,0,12,.16,2],[0,2,-7,11,.45,7],[-7,1.2,0,10,.32,4],[6,2,0,11,1,4],[0,3,7,9,1.2,1.7],[0,-4,0,12,12,.16],[5,1.5,5,1.2,5,1.6],[-6,.4,3,1.5,4,1.3]]){
 const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(p*(x<0?.84:1),p*.96,p*(x<0?1:.91)),side:T.DoubleSide}))
 plane.position.set(x,y,z);plane.lookAt(0,0,0);room.add(plane)
 }
 const pm=new T.PMREMGenerator(renderer)
 scene.environment=pm.fromScene(room,.015,.1,40,{size:mobile?128:256}).texture
 pm.dispose()
 for(const panel of room.children){panel.geometry.dispose();panel.material.dispose()}
 const bounds=new T.Box3().setFromObject(car,true),size=bounds.getSize(new T.Vector3())
 const scale=4.7/Math.max(size.x,size.z)
 car.scale.multiplyScalar(scale);car.position.sub(bounds.getCenter(new T.Vector3()).multiplyScalar(scale))
 scene.add(car)
 const key=new T.DirectionalLight(0xfff8f7,1.05);key.position.set(-4,5,4);scene.add(key)
 const tex=document.createElement('canvas');tex.width=tex.height=256
 const g=tex.getContext('2d'),gradient=g.createRadialGradient(128,128,0,128,128,128)
 for(const [n,c] of [[0,1],[.58,.98],[.8,.45],[1,0]])gradient.addColorStop(n,'rgba(0,0,0,'+c+')')
 g.fillStyle=gradient;g.fillRect(0,0,256,256)
 const shadow=new T.Mesh(new T.PlaneGeometry(3.4,6.1),new T.MeshBasicMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-size.y*scale/2;scene.add(shadow)
 const paint=detail(car,shadow.material.map)
 const finish=slider?weather(car):null
 let last=0;let offset=0,cur=0,goal=0,frame,drag,base=.80
 const track=box.closest('.track'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 const film=box.classList.contains('film')?installFilm(car,box,motion,queue):null
 function render(){
 frame=0
 cur+=motion.matches?goal-cur:(goal-cur)*(Math.min(1,Math.max(.14,(performance.now()-last)/110)))
 last=performance.now();if(Math.abs(goal-cur)<.001)cur=goal
 const phase=slider?T.MathUtils.clamp(cur/(Math.PI*2),0,1):0
 if(finish)finish.value=phase
 const theta=base+cur
 const radius=(slider?5.72-.18*Math.sin(phase*Math.PI)**2:5.72)/Math.tan(camera.fov*Math.PI/360)/camera.aspect*.5
 camera.position.set(Math.sin(theta)*radius,(.17+.125*(1-Math.cos(cur)))*radius,Math.cos(theta)*radius)
 camera.lookAt(0,slider?-.085:-.025,0)
 if(film)film(camera,cur)
 renderer.render(scene,camera)
 if(!box.dataset.triangles)box.dataset.triangles=renderer.info.render.triangles
 if(slider)box.dataset.clean=Math.round(phase*100)
 box.dataset.angle=Math.round(cur*180/Math.PI)
 if(cur!==goal)queue()
 }
 function queue(){if(!frame)frame=requestAnimationFrame(render)}
 function update(){
 if(film){goal=offset;queue();return}
 const travel=track.offsetHeight-track.firstElementChild.offsetHeight
 const previous=goal
 if(slider)goal=Number(slider.dataset.precise??slider.value)*Math.PI/50
 else goal=offset+(!motion.matches&&travel>1?T.MathUtils.clamp((parseFloat(getComputedStyle(track.firstElementChild).top)-track.getBoundingClientRect().top)/travel,0,1)*Math.PI*2:0)
 if(previous!==goal||!box.classList.contains("live"))queue()
 }
 function resize(){
 const w=box.clientWidth,h=box.clientHeight
 renderer.setPixelRatio(mobile?Math.min(1.5,devicePixelRatio,820/w):Math.min(2,Math.max(1.35,devicePixelRatio),1600/w));renderer.setSize(w,h,false)
 camera.aspect=w/h;camera.fov=2*Math.atan(.36/camera.aspect)*180/Math.PI;camera.updateProjectionMatrix();update();queue()
 }
 if(film){
   const reset=()=>{offset=cur=goal=0}
   document.querySelector('#zone').addEventListener('change',reset)
   document.querySelector('#replay').addEventListener('click',reset)
 }
 if(slider){
   slider.addEventListener('input',update)
 }else{
 canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,offset];canvas.setPointerCapture(e.pointerId)})
 canvas.onpointermove=e=>{if(drag){offset=drag[1]-(e.clientX-drag[0])*6/box.clientWidth;update()}}
 canvas.onlostpointercapture=()=>drag=null
 box.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){e.preventDefault();offset=e.key==='Home'?0:offset+(e.key==='ArrowLeft'?-1:1)*Math.PI/6;update()}}
 if(!film)document.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{
 paint.forEach(m=>m.color.set(b.dataset.color))
 document.querySelectorAll('[data-color]').forEach(t=>t.setAttribute('aria-pressed',t===b))
 queue()
 })
 }
 resize();cancelAnimationFrame(frame);render()
 box.append(canvas);box.classList.add('live');if(!slider)box.tabIndex=0
 canvas.onwebglcontextlost=()=>{box.classList.remove('live');box.tabIndex=-1;if(track&&!slider)track.classList.add("static")}
 new ResizeObserver(entries=>{const {width,height}=entries[0].contentRect;if(Math.abs(renderer.getSize(new T.Vector2()).x-width)>1||Math.abs(renderer.getSize(new T.Vector2()).y-height)>1)resize()}).observe(box);if(track&&!slider)addEventListener('scroll',update,{passive:true});motion.addEventListener('change',update)
}
