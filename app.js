import './vendor/scrollcraft.js'
import {services,plans,cost,classes,money,branches,whatsapp} from './data.js'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const params=new URLSearchParams(location.search),motion=matchMedia('(prefers-reduced-motion: reduce)')
let runtime
function craft(){
 runtime?.destroy()
 runtime=motion.matches?null:window.ScrollCraft.mount($('main'))
}
craft();motion.addEventListener('change',craft)
const menu=$('#menu')
function toggle(show){menu.setAttribute('aria-expanded',String(show));$('#nav').classList.toggle('open',show)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
if($('.viewer'))import('./car.js').then(m=>m.start($('.viewer'))).catch(error=>{console.warn('Poster 3D',error.message);$('.stage').classList.add('static')})
const slider=$('#slider')
if(slider){
 const track=$('.comparison'),sticky=track.firstElementChild
 const wash=$('.wash')
 function show(){
   const n=Number(slider.value)
   $('.wipe').style.setProperty('--cut',100-n+'%')
   $('#phase').textContent=n<10?'01 / Sebelum':n<50?'02 / Pencucian':n<90?'03 / Pemolesan':'04 / Sesudah'
   slider.setAttribute('aria-valuetext',n+'% · '+$('#phase').textContent.split('/ ')[1])
 }
 function scrub(){
   const travel=track.offsetHeight-sticky.offsetHeight
   if(motion.matches||travel<1)return
   const f=(parseFloat(getComputedStyle(sticky).top)-track.getBoundingClientRect().top)/travel
   const n=100*Math.min(1,Math.max(0,f))
   if(+slider.dataset.precise!==n){
     slider.value=Math.round(n)
     slider.dataset.precise=n
     slider.dispatchEvent(new Event('input'))
   }
 }
 slider.addEventListener('input',e=>{
   if(e.isTrusted)delete slider.dataset.precise
   show()
 })
 let drag
 wash.onpointerdown=e=>{
   if(!e.isPrimary)return
   drag=[e.clientX,+slider.value]
   wash.setPointerCapture(e.pointerId)
 }
 wash.onpointermove=e=>{
   if(!drag||!e.isPrimary)return
   slider.value=drag[1]+100*(e.clientX-drag[0])/wash.clientWidth
   delete slider.dataset.precise
   slider.dispatchEvent(new Event('input'))
 }
 wash.onlostpointercapture=()=>drag=null
 addEventListener('scroll',scrub,{passive:true});addEventListener('resize',scrub)
 motion.addEventListener('change',scrub);show();scrub()
 const lazy=new IntersectionObserver(entries=>{
   if(!entries.some(e=>e.isIntersecting))return
   lazy.disconnect()
   import('./car.js').then(m=>m.start(wash,slider)).catch(error=>console.warn('Pembanding foto',error.message))
 },{rootMargin:'750px'})
 lazy.observe(track)
}
if($('#filter'))$('#filter').onchange=e=>{
 all('[data-type]').forEach(el=>el.hidden=!!+e.target.value&&classes[e.target.value-1]!==el.dataset.type)
 craft()
}
const book=$('#book'),pack=$('#paket'),other=$('#other'),cls=$('#kelas')
const get=el=>plans.find(p=>p.id===el.value)
function prefill(el,param){
 if(Array.from(el.options).some(o=>o.value===params.get(param)))el.value=params.get(param)
}
if(pack){
 pack.value='daily-gloss';prefill(pack,'paket');prefill(cls,'kelas')
 if(other)other.value=pack.value==='full-front'?'full-body':'full-front'
 function price(){
 const p=get(pack),c=+cls.value,val=cost(p,c)
 $('#price').textContent=money(val)
 $('#summary').textContent=services[p.i].name+' · '+p.area+' · ± '+p.hours+' jam kerja'
 $('#next').href='booking.html?paket='+p.id+'&kelas='+c
 if(other){
 const q=get(other),total=cost(q,c)
 $('#second').textContent=money(total)
 $('#diff').textContent=services[q.i].name+' · '+q.area+' · ± '+q.hours+' jam kerja. Selisih '+money(Math.abs(total-val))+'.'
 }
 }
 for(const el of [pack,cls,other])if(el)el.onchange=price
 price()
 if(other){
 $('#swap').onclick=()=>{const v=pack.value;pack.value=other.value;other.value=v;price()}
 const zone=$('#zone'),layer=$('.film')
 const ids=['bumper-guard','front-essential','full-body']
 const label=()=>{
   const p=plans.find(p=>p.id===ids[zone.value])
   $('#choice').textContent=p.label+' · '+money(cost(p,+cls.value))
 }
 function preview(){
   layer.style.setProperty('--area',['25%','53%','100%'][zone.value])
   layer.classList.remove('coat');void layer.offsetWidth;layer.classList.add('coat')
   label()
 }
 function sync(){
   const i=ids.indexOf(pack.value)
   if(i>=0&&i!==+zone.value){zone.value=i;zone.dispatchEvent(new Event('change'))}
 }
 zone.onchange=preview;sync();preview()
 cls.addEventListener('change',label)
 pack.addEventListener('change',sync)
 $('#swap').addEventListener('click',sync)
 $('#use').onclick=()=>{pack.value=ids[zone.value];price();pack.focus();scrollTo({top:0,behavior:motion.matches?'instant':'smooth'})}
 const observeFilm=new IntersectionObserver(entries=>{
   if(!entries.some(e=>e.isIntersecting))return
   observeFilm.disconnect()
   import('./car.js').then(m=>m.start(layer)).catch(error=>console.warn('Ilustrasi PPF',error.message))
 },{threshold:.25})
 observeFilm.observe(layer)
 }
}
if(book){
 const date=$('#date'),out=$('#draft'),wa=$('#wa'),save=$('#save'),place=$('#lokasi')
 prefill(place,'lokasi')
 const today=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10)
 date.min=new Date(Date.now()+31*3600000).toISOString().slice(0,10)
 book.oninput=()=>{date.setCustomValidity('');out.textContent='';wa.hidden=save.hidden=true;save.textContent='Salin draf'}
 book.onsubmit=e=>{
 e.preventDefault()
 if(date.value<=today()||date.valueAsDate.getUTCDay()===0){
 date.setCustomValidity('Pilih mulai besok, Senin sampai Sabtu.');date.reportValidity();return
 }
 out.textContent=['Draf demo VELTOR',branches[place.value],date.value+' · '+$('#time').selectedOptions[0].text+' WIB',classes[cls.value]+' · '+get(pack).label,$('#price').textContent].join('\n')
 save.hidden=false
 if(/^62\d{8,13}$/.test(whatsapp)){wa.href='https://wa.me/'+whatsapp+'?text='+encodeURIComponent(out.textContent);wa.hidden=false}
 out.scrollIntoView({block:'center'})
 }
 save.onclick=async()=>{try{await navigator.clipboard.writeText(out.textContent);save.textContent='Tersalin'}catch{getSelection().selectAllChildren(out);save.textContent='Salin teks yang dipilih'}}
}
if($('#warranty'))$('#warranty').onsubmit=e=>{
 e.preventDefault()
 $('#status').textContent=$('#code').value.trim().toUpperCase()==='VLT-001'?'Aktif · Full Body PPF · 12 bulan sejak pemasangan (contoh)':'Kode demo tidak ditemukan.'
}
