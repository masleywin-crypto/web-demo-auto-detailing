import * as T from 'three'

// Coordinates are in metres after the studio's 4.7 m normalization.
// The bonnet has its own primitive. The bumper shares a mesh with the fenders.
export function installFilm(car,box,motion,queue){
 const zone=document.querySelector('#zone')
 const replay=document.querySelector('#replay')
 const area={value:0},progress={value:0}
 const material=new T.ShaderMaterial({
   uniforms:{area,progress},transparent:true,depthWrite:false,
   polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
   vertexShader:`
    uniform float area,progress;
    varying vec3 panel,N,eye;
    varying float edge;
    void main(){
      panel=(modelMatrix*vec4(position,1.)).xyz;
      float path=area<.5 ? .5+panel.x*.42 :
        (2.38-panel.z)/(area<1.5?1.59:4.76);
      edge=path-mix(-.21,1.18,progress);
      // Raise the advancing lip. Let the rest settle against the paint.
      float lift=smoothstep(-.01,.16,edge);
      N=normalize(normalMatrix*normal);
      vec4 view=modelViewMatrix*vec4(position,1.);
      view.xyz+=N*(.002+.105*lift);
      eye=-view.xyz;
      gl_Position=projectionMatrix*view;
    }`,
   fragmentShader:`
    uniform bool bonnet,carbon;
    uniform float area,progress;
    varying vec3 panel,N,eye;
    varying float edge;
    void main(){
      float x=abs(panel.x);
      if(carbon && (area<1.5 || panel.y<.55))discard;
      bool bumper=!bonnet && panel.z>1.88-.15*x && panel.y<.063-.085*x;

      if(area<1.5 && !bumper && !(area>.5 && bonnet))discard;
      if(edge>.16)discard;
      float rim=pow(1.-abs(dot(normalize(N),normalize(eye))),3.);
      float line=1.-smoothstep(.0,.014,abs(edge));
      float lip=smoothstep(.0,.155,edge);
      float gleam=exp(-pow(abs(edge+.09)*17.,2.));
      vec3 tint=mix(vec3(.008,.23,.54),vec3(.19,.68,1.),rim);
      tint+=vec3(.65,.9,1.)*(line+.68*gleam+.8*lip);
      float alpha=.53+.19*rim+.35*line+.28*gleam;
      gl_FragColor=vec4(tint,mix(alpha,.23+.64*lip,step(.001,edge)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 })
 material.uniforms.bonnet={value:false}
 material.uniforms.carbon={value:false}
 const hood=material.clone()
 hood.uniforms={area,progress,bonnet:{value:true},carbon:{value:false}}
 const roof=material.clone()
 roof.uniforms={area,progress,bonnet:{value:false},carbon:{value:true}}
 const panels=[]
 car.traverse(o=>{if(['Paint','Meshesbody151Mtl'].includes(o.material?.name))panels.push(o)})
 for(const panel of panels){
   const layer=panel.material.name==='Meshesbody151Mtl'?roof:panel.userData.hood?hood:material
   const film=new T.Mesh(panel.geometry,layer)
   film.renderOrder=2
   panel.add(film)
 }
 const shots=[
   [.42,.21,4.42,1.07],
   [.66,.48,4.83,.83],
   [.94,.24,5.75,0]
 ]
 let from=[.93,.17,5.72,0],pose=from,last,elapsed
 const ease=t=>t*t*(3-2*t)
 function restart(){
   area.value=Number(zone.value)
   from=pose
   last=null;elapsed=0
   box.dataset.zone=zone.value
   box.dataset.progress=0
   queue()
 }
 zone.addEventListener('change',restart)
 replay.addEventListener('click',restart)
 restart()
 return (camera,offset)=>{
   const now=performance.now()
   elapsed+=now-(last??now)
   last=now
   const t=motion.matches?1:Math.min(1,elapsed/2850)
   const sweep=Math.sin(t*Math.PI)**2
   const target=shots[area.value]
   pose=target.map((v,i)=>T.MathUtils.lerp(from[i],v,ease(Math.min(t*2.8,1))))
   const [angle,height,width,focus]=pose
   const theta=angle+offset+(area.value===2?.83:-.31)*sweep
   const radius=(width+(5.75-width)*Math.min(1,Math.abs(offset))-.36*sweep)/.72
   const center=focus*Math.max(0,1-Math.abs(offset))
   camera.position.set(Math.sin(theta)*radius,radius*(height+.075*sweep),center+Math.cos(theta)*radius)
   camera.lookAt(0,-.1,center)
   progress.value=ease(T.MathUtils.clamp((t-.09)/.87,0,1))
   box.dataset.progress=Math.round(progress.value*100)
   if(t<1)queue()
 }
}
