export const services=[
 ['Paint Protection Film','Film transparan untuk area yang sering terkena kerikil atau gesekan.','Bersihkan panel|Potong pola film|Pasang dan rapikan tepi','Handle Guard,250,1,Cekungan empat gagang pintu|Mirror Shield,550,2,Dua rumah spion|Bumper Guard,2800,5,Bumper depan|Front Essential,4800,8,Bumper dan kap depan|Full Front,7900,12,Kap bumper spion dan fender depan|Full Body,18500,36,Seluruh panel cat luar'],
 ['Ceramic Coating','Lapisan pelindung untuk memudahkan pencucian dan menjaga kilau.','Dekontaminasi|Persiapan permukaan|Aplikasi dan curing','Glass Clear,450,2,Kaca depan|Wheel Coat,650,3,Empat pelek|Daily Gloss,1900,8,Satu lapis pada bodi|Double Shield,3300,16,Dua lapis pada bodi|Signature Coat,5100,24,Bodi kaca dan pelek'],
 ['Exterior Detailing','Angkat kotoran dari sela emblem hingga permukaan cat.','Bilas awal|Cuci dengan sarung mikrofiber|Keringkan dan inspeksi','Foam Wash,150,1,Cuci dan keringkan bodi|Deep Clean,350,2,Bodi dan sela panel|Clay Treatment,650,4,Bodi dan dekontaminasi clay|Exterior Reset,1150,6,Clay pelek dan wax'],
 ['Interior Detailing','Bersihkan bagian kabin yang paling sering disentuh penumpang.','Identifikasi material|Vakum dan bersihkan|Keringkan kabin','Cabin Fresh,250,1,Vakum kabin dan karpet|Seat Care,480,3,Jok dua baris|Leather Care,750,4,Pembersihan dan kondisioner kulit|Cabin Reset,1450,8,Jok plafon karpet dan dasbor'],
 ['Paint Correction','Kurangi bekas pusaran dan cat kusam dengan pemolesan terukur.','Ukur ketebalan cat|Uji satu bidang|Poles dan cek pantulan','Spot Polish,350,2,Satu panel|One Step,1400,6,Poles ringan seluruh bodi|Multi Step,2750,14,Koreksi bertahap dan finishing'],
 ['Window Film','Pilih cakupan kaca sesuai kenyamanan dan kebutuhan visibilitas.','Ukur panel kaca|Bentuk dan aplikasikan film|Periksa tepi','Windshield,950,2,Kaca depan|Side Comfort,1250,3,Kaca samping|Rear Privacy,800,2,Kaca belakang|Full Cabin,2950,6,Kaca depan samping dan belakang'],
 ['Car Wrapping','Ubah warna panel pilihan dengan lapisan vinil.','Tentukan warna|Siapkan permukaan|Pasang dan bentuk tepi','Mirror Wrap,450,2,Sepasang spion|Roof Black,1450,4,Panel atap|Chrome Delete,1800,5,Lis jendela|Hood Accent,1600,4,Kap depan|Full Color,12500,32,Seluruh panel luar'],
 ['Maintenance','Rawat lapisan yang sudah terpasang dengan kunjungan berkala.','Cek catatan perawatan|Cuci area|Evaluasi ulang','Wheel Detail,220,1,Empat roda|Coating Check,350,2,Cuci dan inspeksi coating|PPF Care,500,3,Cuci film dan cek tepi|Gloss Booster,850,4,Cuci dan top coat']
].map(([name,desc,steps,data],i)=>({name,desc,steps:steps.split('|'),i,plans:data.split('|').map(row=>{
 const [label,price,hours,area]=row.split(',')
 return {label,price:+price,hours,area,i,id:label.toLowerCase().replaceAll(' ','-')}
})}))
export const plans=services.flatMap(s=>s.plans)
export const classes=['City car','Sedan / Sport','MPV','SUV']
export const branches=['Jakarta Selatan · Cilandak','Bogor · Pajajaran','Depok · Margonda','Tangerang · Serpong','Bekasi · Summarecon']
export const money=n=>'Rp'+n.toLocaleString('id-ID')
export const cost=(p,c=0)=>Math.round(p.price*[1,1.1,1.2,1.3][c])*1000
export const whatsapp='' // nomor bisnis format internasional tanpa +
