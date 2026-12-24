/* Astroculus — sarmalı siteye kuran küçük dosya: örnek harita ve ziyaretçinin kendi haritası. */
{
const D=Math.PI/180,n360=x=>((x%360)+360)%360,sn=x=>Math.sin(x*D),cs=x=>Math.cos(x*D),bol=document.getElementById('sarmal'),yer=document.getElementById('srm-yer'),kalip=document.getElementById('srm-kalip'),kimin=document.getElementById('srm-kimin');
let kor=null,bekleyen=null,kuruldu=false;
const veri=()=>kor=kor||fetch('sarmal-veri.json').then(r=>{if(!r.ok)throw 0;return r.json();});

/* Placidus evleri, Yükselen ve Tepe Noktası */
function evler(jd,lat,lon){
  const t=(jd-2451545)/36525,eps=23.4392911-.0130042*t,ramc=n360(280.46061837+360.98564736629*(jd-2451545)+.000387933*t*t+lon);
  const mc=n360(Math.atan2(sn(ramc),cs(ramc)*cs(eps))/D),asc=Astro.ascendant(jd,lat,lon);
  const ara=(k,ust)=>{ // k: yarım yayın payı
    let ra=n360(ramc+(ust?k*90:180-k*90)),L=0;
    for(let i=0;i<40;i++){L=n360(Math.atan2(sn(ra),cs(ra)*cs(eps))/D);const dec=Math.asin(sn(eps)*sn(L))/D,ad=Math.asin(Math.max(-1,Math.min(1,Math.tan(lat*D)*Math.tan(dec*D))))/D;ra=n360(ust?ramc+k*(90+ad):ramc+180-k*(90-ad));}
    return L;};
  const e11=ara(1/3,true),e12=ara(2/3,true),e2=ara(2/3,false),e3=ara(1/3,false),z=x=>n360(x+180);
  return{asc,mc,evler:[asc,e2,e3,z(mc),z(e11),z(e12),z(asc),z(e2),z(e3),mc,e11,e12]};
}
function kur(ms,lat,lon,ad,ornek){
  bekleyen=[ms,lat,lon,ad,ornek];
  return veri().then(K=>{
    if(!bekleyen||bekleyen[0]!==ms)return;
    const jd=Astro.jdFromUTC(ms),d=jd-2451545,h=evler(jd,lat,lon);
    yer.replaceChildren(kalip.content.cloneNode(true));
    kimin.textContent=ornek?'Örnek harita: '+ad:ad;
    srmBaslat({dogum:d,natal:[0,1,2,3,4,5,6,7,8,9].map(p=>p===1?Astro.moon(jd):srmLon(p,d,K)),asc:h.asc,mc:h.mc,evler:h.evler,kor:K,pro:false,metin:null});
    kuruldu=true;
  }).catch(()=>{yer.textContent='Sarmal yüklenemedi. Sayfayı yenileyip tekrar deneyebilirsin.';});
}
window.sarmalKur=(ms,lat,lon,ad)=>kur(ms,lat,lon,ad,false);
window.sarmalEvler=evler;
const ornek=()=>{if(!kuruldu&&!bekleyen)kur(Date.UTC(1990,4,5,6,30),41.01,28.98,'5 Mayıs 1990, 09:30, İstanbul',true);};
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();ornek();}},{rootMargin:'600px 0px'}).observe(bol);
}
