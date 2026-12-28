import { DataTexture, RepeatWrapping, LinearFilter, RedFormat } from 'three'

// Anchor the grime in model space so it follows the body as the camera moves.
export function weather(car){
 let seed=132
 const pixels=new Uint8Array(256*256)
 for(let i=0;i<pixels.length;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   pixels[i]=seed>>>24
 }
 const noise=new DataTexture(pixels,256,256,RedFormat)
 noise.wrapS=noise.wrapT=RepeatWrapping
 noise.magFilter=noise.minFilter=LinearFilter
 noise.needsUpdate=true
 const progress={value:0}
 const seen=new Set()
 car.traverse(o=>{
   const m=o.material
   if(!o.isMesh||!o.visible||o.material.isMeshBasicMaterial||seen.has(m)||/Interior|Lens|Dashboard|Brake|Disc|Mirror/.test(m.name))return
   seen.add(m)
   const amount=/Paint|PaletteMaterial006/.test(m.name)?1:m.transparent?.58:.64
   m.customProgramCacheKey=()=> 'veltor-finish-v1'
   m.onBeforeCompile=s=>{
     s.uniforms.uRoad={value:noise}
     s.uniforms.uWash=progress
     s.uniforms.uCoat={value:amount}
     s.vertexShader='varying vec3 vPanel;\n'+s.vertexShader.replace('#include <project_vertex>',
       '#include <project_vertex>\nvPanel=(modelMatrix*vec4(transformed,1.)).xyz;')
     s.fragmentShader=`
       varying vec3 vPanel;
       uniform sampler2D uRoad;
       uniform float uWash,uCoat;
       float grit(vec3 p){
         vec2 q=p.xz+p.y*vec2(.82,-.67);
         return .62*texture2D(uRoad,q/256.).r+.38*texture2D(uRoad,(p.zy+p.x*vec2(-.69,.88))/256.).r;
       }
     `+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
       #include <roughnessmap_fragment>
       vec3 pos=vPanel;
       float low=1.-smoothstep(-.55,.46,pos.y);
       float dust=grit(pos*6.)*.38+grit(pos*18.)*.34+grit(pos*64.)*.28;
       float sand=grit(pos*223.);
       float wash=smoothstep(.05,.93,uWash);
       float front=pos.z+.26*pos.y+5.8*(wash-.5)+.17*(dust-.5);
       float dirt=1.-smoothstep(-.22,.22,front);
       float flecks=smoothstep(.62,.73,sand+.18*low+.12*(dust-.5));
       float spots=smoothstep(.59,.65,grit(pos*44.)+.13*low);
       float coat=dirt*uCoat*clamp(.22+.64*dust+.28*low+.22*spots+.22*flecks,0.,.97);
       roughnessFactor=mix(roughnessFactor,.93,coat);
     `).replace('#include <opaque_fragment>',`
       vec3 worldN=inverseTransformDirection(normal,viewMatrix);
       float lit=.23+.46*max(0.,worldN.y)+.34*max(0.,dot(worldN,normalize(vec3(.5,.6,.6))));
       vec3 mud=mix(vec3(.074,.045,.025),vec3(.49,.345,.195),clamp(dust*.73+flecks*.37+spots*.15,0.,1.));
       outgoingLight=mix(outgoingLight,mud*lit,coat);
       outgoingLight+=vec3(.22,.23,.24)*(1.-smoothstep(0.,.083,abs(front)))*uCoat;
       #include <opaque_fragment>
     `)
   }
 })
 return progress
}
