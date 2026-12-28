import {writeFileSync} from 'node:fs'
import {services,plans,money,cost,classes,branches} from './data.js'
const input=[]
const links={index:'Beranda',layanan:'Layanan',portofolio:'Portofolio',estimasi:'Cek Harga',studio:'Lokasi',garansi:'Garansi'}
const logo='<a class="logo" href="index.html"><svg viewBox="0 0 54 36" width="48" aria-hidden="true"><path fill="#ff342f" d="M0 2h12l10 19L38 2h15L22 36ZM17 2h15L23 13Z"/></svg>VELTOR</a>'
const link=(url,text)=>`<a class="btn" href="${url}.html">${text} <span>→</span></a>`
const head=(sub,title,tag='h2')=>`<div class="tag">${sub}</div><${tag}>${title}<em>.</em></${tag}>`
const hero=(sub,title)=>`<section class="pad intro">${head(sub,title,'h1')}</section>`
function page(key,title,body,desc='Temukan layanan detailing, coating dan proteksi cat mobil di lima studio demo Veltor Jabodetabek.'){
 input.push(key+'.html')
 writeFileSync(key+'.html',`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} — Veltor Auto Studio</title><meta name="description" content="${desc}"><link rel="stylesheet" href="./style.css"><script type="module" src="./app.js"></script></head><body>
 <header>${logo}<nav id="nav">${Object.entries(links).map(([id,n])=>`<a ${key===id?'aria-current="page"':''} href="${id}.html">${n}</a>`).join('')}</nav>${link('booking','Booking')}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu">☰</button></header>
 <main>${body}</main>
 <footer class="pad"><div class="line">${logo}${link('booking','Buat booking')}</div><p>Auto Studio · Jabodetabek &nbsp; / &nbsp; Senin–Sabtu, 09.00–18.00 WIB</p><p>Website demo. Foto ilustrasi, lokasi, harga, ulasan dan garansi merupakan simulasi.</p><small>BMW M4 Competition M Package · SRT Performance · <a href="https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b">Sumber</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Geometri, tekstur, dan material diadaptasi. Demo independen tanpa afiliasi dengan BMW.</small></footer></body></html>`)
}
const pic=(file,alt)=>`<img loading="lazy" src="./${file}.webp" alt="${alt}">`
const grid=services.map(s=>`<a class="tile" data-sc-act="flow" href="layanan.html#s${s.i}">${pic('s'+s.i,'')}<div><small>0${s.i+1} / ${s.plans.length} PAKET</small><h3>${s.name} →</h3></div></a>`).join('')
const options=(a)=>a.map((v,i)=>`<option value="${i}">${v}</option>`).join('')
const select=(name,id,opts)=>`<label>${name}<select id="${id}">${opts}</select></label>`
const carclass=select('Kelas mobil','kelas',options(classes))
const planOptions=services.map(s=>`<optgroup label="${s.name}">${s.plans.map(p=>`<option value="${p.id}">${p.label}</option>`).join('')}</optgroup>`).join('')
const quote=`<div class="panel">${carclass}${select('Paket perawatan','paket',planOptions)}<output id="price"></output><p id="summary"></p><a id="next" class="btn" href="booking.html">Lanjut booking <span>→</span></a></div>`
const gallery=[['City car','Daily Gloss'],['MPV','Full Cabin'],['SUV','Full Body'],['Sedan / Sport','Multi Step'],['Sedan / Sport','Front Essential'],['Sedan / Sport','Full Color']].map(([type,label],i)=>`<a class="tile" data-sc-act="flow" data-type="${type}" href="${plans.find(p=>p.label===label).id}.html">${pic('p'+i,type)}<div><small>${type}</small><h3>${label} →</h3></div></a>`)
const places=`<section class="pad split"><div>${head('05 Studio demo','Jabodetabek')}<p>Senin–Sabtu, pukul 09.00–18.00 WIB</p></div><div>${branches.map((name,i)=>`<a class="row" href="booking.html?lokasi=${i}">${name} <em>→</em></a>`).join('')}</div></section>`
const faq=`<section class="pad split"><div>${head('Panduan','Sebelum ke studio')}</div><div>${[
 ['PPF atau ceramic coating?','PPF adalah film fisik untuk area rawan gesekan. Coating dipilih jika prioritasmu kilau dan kemudahan membersihkan cat. Kondisi cat diperiksa sebelum pengerjaan.'],
 ['Apakah baret dalam bisa dipoles?','Poles hanya cocok bila lapisan cat masih memadai. Goresan yang menembus lapisan bening perlu dinilai teknisi sebelum memilih paket.'],
 ['Kapan harga bisa berubah?','Estimasi mengikuti kelas mobil dan paket. Kondisi panel, aksesori dan kebutuhan pembongkaran perlu inspeksi lanjutan.'],
 ['Bagaimana merawat film setelah pemasangan?','Ikuti waktu tunggu dari pemasang sebelum mencuci. Hindari mengarahkan air bertekanan tinggi ke tepi film. Jika tepi mulai terangkat, jadwalkan pemeriksaan.'],
 ['Apakah jadwal langsung dikunci?','Di versi demo kamu hanya membuat draf permintaan. Belum ada reservasi atau pembayaran.']
 ].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`
const before=`<section id="hasil" class="track comparison"><div class="sticky">
 <div class="line"><div>${head('Before / After · Simulasi','Lihat bedanya')}</div><small id="phase">01 / Sebelum</small></div>
 <div class="wash"><div class="wipe">${pic('after','Bodi mengilap setelah detailing')}${pic('before','Bodi tertutup kotoran sebelum detailing')}<i>↔</i></div></div>
 <div class="scrubber"><div class="line"><b>Sebelum</b><small>Geser untuk melihat proses</small><b>Sesudah</b></div><input id="slider" aria-label="Progres detailing mobil" type="range" min="0" max="100" value="0"></div>
 </div></section>`
const top=`<div class="track stage"><section class="sticky showcase">
 <div class="copy"><div class="tag">Premium Auto Detailing</div><h1>Kilau yang<br><em>bertahan.</em></h1><p>Detailing, ceramic coating, dan proteksi PPF untuk mobil kesayanganmu di Jabodetabek.</p><div class="actions">${link('estimasi','Hitung harga')}<a href="#hasil">Lihat hasil ↓</a></div></div>
 <div class="machine"><div class="viewer" role="group" aria-label="BMW M4 3D. Geser atau gunakan panah untuk memutar, Home untuk kembali."><img src="./poster.webp" fetchpriority="high" alt="Mobil sport merah di bawah lampu studio"></div>
 <div class="controls"><span>↔ &nbsp; PUTAR 360°</span><div>${['#e3121c','#a7acb2','#24272f'].map((c,i)=>`<button style="--c:${c}" data-color="${c}" aria-label="Cat ${['merah','silver','grafit'][i]}" aria-pressed="${!i}"></button>`).join('')}</div></div></div>
 <div class="base"><a href="#layanan">↓ &nbsp; JELAJAHI</a><i></i><span>01 &nbsp; / &nbsp; VELTOR AUTO STUDIO</span></div>
 </section></div>`
const promo=`<section class="pad split promo" data-sc-act="flow">${pic('s1','Aplikasi coating')}<div>${head('Promo demo · Daily Gloss','Kilau harian')}<p>Paket coating satu lapis mulai Rp1.900.000 dengan bonus pembersihan pelek untuk kelas city car.</p>${link('daily-gloss','Detail promo')}</div></section>`
page('index','Premium Auto Detailing',top+`<section class="pad" id="layanan"><div class="line"><div>${head('08 layanan / 35 paket','Perawatan pilihan')}</div>${link('layanan','Semua paket')}</div><div class="grid">${grid}</div></section>`+before+promo+
`<section class="pad"><div class="line"><div>${head('Portofolio · Ilustrasi','Di balik kilau')}</div>${link('portofolio','Lihat galeri')}</div><div class="grid three">${gallery.slice(0,3).join('')}</div></section>
<section class="pad split"><div>${head('Simulasi biaya','Pilih perawatan')}<p>Pilih dari 35 paket. Bandingkan biaya dan waktu pengerjaan sebelum menentukan jadwal.</p>${link('estimasi','Bandingkan paket')}</div>${quote}</section>
<section class="pad"><div>${head('Proses studio','Dari inspeksi ke serah terima')}</div><div class="grid three">${['Inspeksi panel','Perawatan terukur','Kontrol akhir'].map((s,i)=>`<div class="tile" data-sc-act="flow">${pic('s'+[2,4,8][i],'')}<div><small>0${i+1}</small><h3>${s}</h3></div></div>`).join('')}</div></section>
<section class="pad reviews">${head('Cerita pelanggan · Simulasi','Dari balik kemudi')}<div class="grid three">${['Saya sering lewat tol. Akhirnya cukup ambil PPF di bagian depan sesuai rute harian saya.','Setelah perjalanan jauh bareng anak, noda di jok belakang jadi perhatian utama. Kabin terasa segar lagi.','Paling suka waktu lihat hasil poles di bawah lampu studio. Bekas pusaran di kap jauh berkurang.'].map((v,i)=>`<blockquote data-sc-act="flow">“${v}”<small>${['Dimas / SUV','Sari / MPV','Raka / Sedan'][i]}</small></blockquote>`).join('')}</div></section>`+places+faq)
page('portofolio','Portofolio',hero('Galeri simulasi','Portofolio')+`<section class="pad">${select('Filter kendaraan','filter',options(['Semua',...classes]))}<h2 class="sr">Kendaraan</h2><div class="grid three">${gallery.join('')}</div></section>`+before)
page('studio','Lokasi studio',hero('Veltor Auto Studio','Lokasi studio')+places+faq)
const calc=p=>`estimasi.html?paket=${p.id}`
page('layanan','Katalog layanan',hero('08 layanan / 35 paket','Pilih layanan')+`<div class="chips">${services.map(s=>`<a href="#s${s.i}">${s.name}</a>`).join('')}</div>`+services.map(s=>`<section id="s${s.i}" class="pad split" data-sc-act="flow"><div>${head('0'+(s.i+1),s.name)}<p>${s.desc}</p>${pic('s'+s.i,'')}</div><div>${s.plans.map(p=>`<a class="row" href="${p.id}.html"><div>${p.label}<small>${p.area}</small></div><span>${money(cost(p))} →</span></a>`).join('')}</div></section>`).join(''))
plans.forEach(p=>{
 const s=services[p.i]
 page(p.id,p.label,`<section class="pad split detail" data-sc-act="flow">${pic('s'+s.i,s.name)}<div><a href="layanan.html#s${s.i}">← ${s.name}</a>${head('Paket / '+s.name,p.label,'h1')}<p>${s.desc}</p><h2 class="scope">${p.area}</h2><p>Mulai ${money(cost(p))} · ± ${p.hours} jam kerja${p.id==='daily-gloss'?' · Bonus pembersihan pelek untuk city car (promo demo)':''}</p><ol>${s.steps.map(t=>`<li>${t}</li>`).join('')}</ol><a class="btn" href="${calc(p)}">Hitung harga →</a></div></section>`+faq,s.desc)
})
page('estimasi','Kalkulator harga',hero('Harga simulasi','Hitung harga')+`<section class="pad split"><div>${quote}</div><div class="panel">${select('Bandingkan dengan','other',planOptions)}<output id="second"></output><p id="diff"></p><button id="swap">Pilih paket pembanding ⇄</button></div></section>
<section class="pad split protection" id="ppf"><div>${head('Simulasi PPF','Cakupan film')}<p>Pilih area untuk melihat pemasangan lapisan pelindung. Warna biru menandai cakupan film transparan.</p>${select('Area PPF','zone',options(['Bumper depan','Bumper dan kap','Seluruh bodi']))}<output id="choice"></output><button id="use">Gunakan paket ini ↑</button></div><div class="studio"><div class="film" role="group" aria-label="Simulasi pemasangan PPF. Geser atau gunakan tombol panah untuk memutar mobil.">${pic('poster','Ilustrasi cakupan film')}<div></div></div><aside><small>Ilustrasi cakupan</small><button id="replay" type="button">↻ Putar ulang</button></aside></div></section>`)
page('booking','Booking studio',hero('Simulasi · Tanpa pembayaran','Booking studio')+`<form class="pad split" id="book"><div>${quote}${select('Lokasi demo','lokasi',options(branches))}<label>Tanggal kunjungan<input id="date" type="date" required></label>${select('Jam kedatangan (WIB)','time',options(['09.00','11.00','13.00','15.00']))}<button class="btn">Buat draf booking →</button></div><div><h2>Ringkasan</h2><p>Jadwal masih berupa permintaan. Belum ada slot yang dipesan atau pesan yang dikirim.</p><output id="draft" aria-live="polite"></output><button type="button" id="save" hidden>Salin draf</button><a hidden id="wa">Buka WhatsApp →</a></div></form>`)
page('garansi','Cek garansi',hero('Layanan purnajual','Cek garansi')+`<section class="pad split"><form id="warranty"><label>Kode garansi demo<input required id="code" placeholder="VLT-001"></label><button class="btn">Periksa kode →</button></form><div><h2>Simulasi</h2><p>Gunakan kode VLT-001 untuk mencoba pemeriksaan garansi.</p><output id="status" aria-live="polite"></output></div></section>`)
export default {base:'./',build:{rolldownOptions:{input}}}
