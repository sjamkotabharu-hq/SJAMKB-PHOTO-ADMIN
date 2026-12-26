// Masukkan URL deployment di antara tanda petik. Galeri awam ialah pilihan.
const ADMIN_URL='https://script.google.com/macros/s/AKfycbwalEIafvfEAPRwVqKphlIUrSIrsZ2Xom-kr8vN-URkP06pmpP2uKeaDImd-ArjSFI4/exec'
const PUBLIC_URL=''
const $=id=>document.getElementById(id)
const valid=u=>/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)
if('serviceWorker' in navigator && location.protocol==='https:')navigator.serviceWorker.register('./sw.js')
window.onbeforeinstallprompt=e=>{e.preventDefault();$('install').hidden=false;$('install').onclick=()=>{e.prompt();$('install').hidden=true}}
if(valid(PUBLIC_URL)){
 $('gallery').hidden=false
 const select=$('category')
 for(const [id,n] of Object.entries({komuniti:'Khidmat Komuniti',ambulans:'Perkhidmatan Ambulans',hospital:'Hospital Transfer',medical:'Medical Standby',latihan:'Latihan Pertolongan Cemas'}))select.add(new Option(n,id))
 let seq=0
 select.onchange=()=>{
 const n=++seq,cb='sjamPhotos'+n,s=document.createElement('script')
 $('status').textContent='Memuatkan gambar…';$('photos').replaceChildren()
 const fail=()=>{if(seq===n)$('status').textContent='Gagal memuatkan galeri. Semak deployment awam.';done()}
 const timer=setTimeout(fail,25000)
 function done(){clearTimeout(timer);delete window[cb];s.remove()}
 window[cb]=data=>{
 done();if(seq!==n)return
 $('status').textContent=data.images.length+' gambar'
 for(const x of data.images){
 const a=document.createElement('article'),im=new Image(),link=document.createElement('a')
 im.src=x.url;im.alt=x.alt;im.loading='lazy'
 link.href='https://drive.google.com/uc?export=download&id='+encodeURIComponent(x.id)
 link.textContent='Muat turun';a.append(im,document.createElement('br'),x.caption||x.alt,document.createElement('br'),link);$('photos').append(a)
 }}
 s.onerror=fail;s.src=PUBLIC_URL+'?action=public&category='+select.value+'&callback='+cb;document.head.append(s)
 }
 select.onchange()
}
