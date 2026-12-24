/* Astroculus — Zaman Sarmalı, web sitesi sürümü (yalnız tarihler; yorumlar uygulamada). */
{
// Yaklaşık yörünge hesabı + sunucudan gelen Swiss Ephemeris düzeltmesi (KOR). Ay kısa seriyle hesaplanır.
const R=Math.PI/180, mod=x=>((x%360)+360)%360, diff=(a,b)=>mod(a-b+180)-180;
const EL={
2:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,3.7e-7,1.906e-5,-.00594749,149472.67411175,.16047689,-.12534081],
3:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,3.9e-6,-4.107e-5,-.0007889,58517.81538729,.00268329,-.27769418],
E:[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0,5.62e-6,-4.392e-5,-.01294668,35999.37244981,.32327364,0],
4:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1.847e-5,7.882e-5,-.00813131,19140.30268499,.44441088,-.29257343],
5:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],
6:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794],
7:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-4.397e-5,-.00242939,428.48202785,.40805281,.04240589],
8:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,.00026291,5.105e-5,.00035372,218.45945325,-.32241464,-.00508664],
9:[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684,-.00031596,5.17e-5,4.818e-5,145.20780515,-.04062942,-.01183482]};
function helio(k,T){
  const q=EL[k],v=i=>q[i]+q[i+6]*T,a=v(0),e=v(1),I=v(2)*R,O=v(5)*R,w=v(4)*R-O,M=diff(v(3),v(4))*R;
  let E=M+e*Math.sin(M);for(let i=0;i<7;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
  const x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E),cw=Math.cos(w),sw=Math.sin(w),cO=Math.cos(O),sO=Math.sin(O),cI=Math.cos(I);
  return[(cw*cO-sw*sO*cI)*x+(-sw*cO-cw*sO*cI)*y,(cw*sO+sw*cO*cI)*x+(-sw*sO+cw*cO*cI)*y];
}
// d: J2000'den beri gün. p: 0 Güneş,1 Ay,2 Merkür … 9 Plüton → boylam (derece)
let KOR=null;
function lon(p,d){const L=ham(p,d);if(!KOR||!KOR.r[p])return L;
  const x=(d-KOR.bas)/KOR.adim,i=Math.floor(x),q=KOR.r[p];if(i<0||i+1>=q.length)return L;return mod(L+(q[i]+(q[i+1]-q[i])*(x-i))/1000);}
function ham(p,d){
  const T=d/36525;
  if(p===1){
    const s=x=>Math.sin(x*R),L=218.3164477+481267.88123421*T,D=297.8501921+445267.1114034*T,M=357.5291092+35999.0502909*T,m=134.9633964+477198.8675055*T,F=93.272095+483202.0175233*T;
    return mod(L+6.288774*s(m)+1.274027*s(2*D-m)+.658314*s(2*D)+.213618*s(2*m)-.185116*s(M)-.114332*s(2*F)+.058793*s(2*D-2*m)+.057066*s(2*D-M-m)+.053322*s(2*D+m)+.045758*s(2*D-M)-.040923*s(M-m)-.03472*s(D)-.030383*s(M+m)+.015327*s(2*D-2*F));
  }
  const e=helio('E',T),h=p?helio(p,T):[0,0];
  return mod(Math.atan2(h[1]-e[1],h[0]-e[0])/R+1.39697*T);
}
window.srmLon=(p,d,k)=>{KOR=k;return lon(p,d);};
window.srmBaslat=function(CFG,MINI){
const dayOf=ms=>ms/864e5-10957.5, msOf=d=>(d+10957.5)*864e5;


{
const YOK={},$=i=>document.getElementById('srm-'+i)||(YOK[i]=YOK[i]||document.createElement(i==='t'?'input':'div')),V='\uFE0E',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=[['Güneş','☉','#ffd36b'],['Ay','☽','#dfe6f5'],['Merkür','☿','#8ee3d0'],['Venüs','♀','#ff9ec4'],['Mars','♂','#ff6b57'],['Jüpiter','♃','#ffab4a'],['Satürn','♄','#c9b48a'],['Uranüs','♅','#58d0ff'],['Neptün','♆','#7f8dff'],['Plüton','♇','#d17bff']];
const SIGN=[...'♈♉♊♋♌♍♎♏♐♑♒♓'],EL4=['#ff8f70','#8fcf8a','#ffe08a','#7db8ff'];
const YR=365.25,RANGE=[['Yakın · 1 yıl',YR,20,[0,2,3,4,5,6,7,8,9]],['Orta · 10 yıl',10*YR,130,[4,5,6,7,8,9]],['Uzun · 50 yıl',50*YR,520,[5,6,7,8,9]]];
const VIEW=[['Sarmal',36*R,1],['Dikey',9*R,1],['Düz harita',90*R,0]];
const ASP=[[0,'kavuşum','#ffffff'],[60,'altmışlık','#6fdcae'],[90,'kare','#ff7d6b'],[120,'üçgen','#6fdcae'],[180,'karşıt','#ff7d6b']];
const EK=["Güneş'inle","Ay'ınla","Merkür'ünle","Venüs'ünle","Mars'ınla","Jüpiter'inle","Satürn'ünle"];
const KONU=Array(12).fill('');
const ETKI=Array(10).fill('');
const AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'],AYU=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const ESIK={};
const dt=d=>new Date(msOf(d)+3*36e5),kisa=(d,gun)=>{const x=dt(d);return(gun?x.getUTCDate()+' ':'')+AY[x.getUTCMonth()]+' '+x.getUTCFullYear();};
const bugun=dayOf(Date.now());
let N,birth,now=bugun,W=CFG.aralik??1,VW=CFG.gorunum||0,yaw=.45,pitch=VIEW[VW][1],tall=1,play=false,anim=null,life=[],near=[],nearAt=-1e9,cache=[],cacheStep=0,box=[0,1],dirty=true;
KOR=CFG.kor;const PRO=CFG.pro!==false,MT=CFG.metin,EV=CFG.evler,OZ=CFG.oz!==false,ETK=CFG.tur||'doğum',NOK=s=>OZ||ETK==='doğum'?s:s.replace(/^Doğum /,'Bu haritadaki ').replace(/^(Yükselen|Tepe Noktan)/,'Bu haritada $1');

// ---- olaylar ----
function scan(ps,a,b,step,targets){
  const out=[];
  for(const p of ps){let L0=lon(p,a);
    for(let d=a;d<b;d+=step){const L1=lon(p,d+step);
      for(const t of targets)for(let k=0;k<5;k++)for(const s of k===0||k===4?[1]:[1,-1]){
        const g=t.lon+s*ASP[k][0],u=diff(L0,g),v=diff(L1,g);
        if((u<=0)!==(v<=0)&&Math.abs(u-v)<30){let x=d,y=d+step;for(let i=0;i<18;i++){const m=(x+y)/2;(diff(lon(p,m),g)<=0)===(u<=0)?x=m:y=m;}
          out.push({p,t,k,d:(x+y)/2});}
      }L0=L1;}}
  out.sort((x,y)=>x.d-y.d);
  const res=[],son={};
  for(const e of out){const key=[e.p,e.t.i,e.k].join(),o=son[key];if(e.p>4&&o&&e.d-o.last<420){o.n++;o.last=e.d;o.all.push(e.d);}else{e.n=1;e.last=e.d;e.all=[e.d];son[key]=e;res.push(e);}}
  return res;
}
const mainT=()=>N.filter(t=>t.i<5||t.i>9);
function setBirth(){
  birth=CFG.dogum;const a={asc:CFG.asc,mc:CFG.mc};
  N=P.map((x,i)=>({i,ad:x[0],g:x[1]+V,lon:CFG.natal[i]}));N.push({i:10,ad:'Yükselen',g:'AC',lon:a.asc},{i:11,ad:'Tepe Noktası',g:'MC',lon:a.mc});N.asc=a.asc;
  life=scan([5,6,7,8,9],MINI?bugun-6*YR:birth,MINI?bugun+6*YR:birth+90*YR,8,mainT());if(MINI){nearAt=-1e9;dirty=true;return;}nearAt=-1e9;
  $('baslik3').hidden=$('mile').hidden=$('born').hidden=!OZ;if(!OZ){dirty=true;return;}
  const own=p=>scan([p],birth+1500,birth+88*YR,8,[N[p]]);
  const m=[],yas=e=>Math.floor((e.d-birth)/YR);
  own(6).filter(e=>e.k===0).slice(0,3).forEach((e,i)=>m.push([e,(i+1)+'. Satürn dönüşü','Olgunlaşma eşiği: neyi sürdüreceğine karar verirsin.']));
  own(7).filter(e=>e.k===4).slice(0,1).forEach(e=>m.push([e,'Uranüs karşıtlığı','Orta yaş uyanışı: özgürlük ihtiyacı yükselir.']));
  own(8).filter(e=>e.k===2).slice(0,1).forEach(e=>m.push([e,'Neptün karesi','Hayallerini ve inançlarını yeniden tartarsın.']));
  own(9).filter(e=>e.k===2).slice(0,1).forEach(e=>m.push([e,'Plüton karesi','Güç ve kontrol konularında derin dönüşüm.']));
  const nj=own(5).find(e=>e.k===0&&e.d>bugun);if(nj)m.push([nj,'Sıradaki Jüpiter dönüşü','12 yılda bir yeni büyüme döngüsü.']);
  m.sort((x,y)=>x[0].d-y[0].d);
  fill('mile',m.map(([e,b,s])=>[e.p,b,kisa(e.d,true),yas(e)+' yaş civarı. '+s,e.d,[...(PRO?[['Bu eşik ne anlatır?',ESIK[b.replace(/^\d\. /,'')]]]:[]),['Ne kadar sürer?',pencere(e,e.d)+(e.n>1?` Geri hareket yüzünden ${e.n} kez tam oluşur.`:'')]]]));
  dirty=true;
}
function el(t,s,k){const x=document.createElement(t);if(s!=null)x.textContent=s;if(k)x.className=k;return x;}
// satır: gezegen, başlık, sağ yazı, kısa metin, gün, geniş paragraflar
function fill(id,rows,empty){
  const ul=$(id),acik=new Set([...ul.querySelectorAll('details[open]')].map(d=>d.dataset.k));ul.replaceChildren();
  if(!rows.length){const l=el('li',empty||'');l.style.padding='12px 0';ul.append(l);}
  rows.forEach(([p,b,e,s,d,g],n)=>{const l=el('li'),x=el('details'),u=el('summary',null,'it');x.dataset.k=b;x.open=acik.has(b)||(id==='now'&&!n&&!acik.size);const i=el('i',P[p][1]+V);i.style.color=P[p][2];u.append(i,el('b',b),el('em',e),el('span',s));x.append(u);
    if(!PRO)u.children[3].textContent='';const q=el('div',null,'genis');for(const [h,m] of g||[]){q.append(el('h4',h),el('p',m));}if(!PRO){const z=el('p','Bu tarihin yorumu ','prog'),y=el('a','uygulamada');y.href='#indir';z.append(y);q.append(z);}
    if(d!=null){const k=el('button','Sarmalda bu tarihe git');k.type='button';k.onclick=()=>{go(d);$('date').scrollIntoView({behavior:calm?'auto':'smooth'});};q.append(k);}x.append(q);l.append(x);ul.append(l);});
}
const IYI=e=>e.k===0?e.p<4||e.p===5:e.k===1||e.k===3;
function pencere(e,d0){const ad=e.p>4?3:.5,orb=e.p>4?1.6:1.2,ic=d=>Math.abs(Math.abs(diff(lon(e.p,d),e.t.lon))-ASP[e.k][0])<=orb;let a=d0,b=d0;for(let i=0;i<150&&ic(a-ad);i++)a-=ad;for(let i=0;i<150&&ic(b+ad);i++)b+=ad;return`Yaklaşık ${kisa(a,true)} ile ${kisa(b,true)} arasında hissedilir.`;}
function genis(e,d0){if(!PRO)return[['Tarihler',pencere(e,d0)+(e.n>1?` Tam oluştuğu günler: ${e.all.map(x=>kisa(x,true)).join(', ')}.`:'')]];const s=IYI(e)?0:1,n=MT.nok[e.t.i];return[['Ne oluyor?',MT.gez[e.p][s]],['Nereye dokunuyor?',NOK(n[0])+' '+n[1]],['Nasıl çalışıyor?',MT.aci[e.k]],['Ne yapabilirsin?',MT.yap[e.t.i][s]],['Ne kadar sürer?',pencere(e,d0)+(e.n>1?` Geri hareket yüzünden ${e.n} kez tam oluşur: ${e.all.map(x=>kisa(x,true)).join(', ')}.`:'')+' '+MT.gez[e.p][2]]];}
const adi=e=>`${P[e.p][0]}, ${e.t.i>9&&!OZ?ETK+(e.t.i===10?" Yükselen'iyle":" Tepe Noktası'yla"):e.t.i>9?(e.t.i===10?"Yükselen'inle":"Tepe Noktan'la"):ETK+' '+EK[e.t.i]} ${ASP[e.k][1]}`;
function active(){
  const o=[];for(const p of RANGE[W][3]){const L=lon(p,now);for(const t of mainT())ASP.forEach((a,k)=>{const s=Math.abs(Math.abs(diff(L,t.lon))-a[0]);if(s<(p>4?1.6:1.2))o.push({p,t,k,s});});}
  return o.sort((a,b)=>a.s-b.s);
}
function panels(){
  if(MINI){const e=active()[0];$('tekb').textContent=e?adi(e):'Bugün gökyüzü sana sakin';$('tek').textContent=!PRO?(e?pencere(e,now)+' Yorumu PRO’da açılır.':'Şu an haritana tam değen bir gezegen yok.'):e?KONU[e.t.i]+' '+ETKI[e.p]+' '+MT.gez[e.p][IYI(e)?0:1]:'Doğum haritana tam değen bir gezegen yok; kendi temponu kurmak için iyi bir gün.';return;}
  const f=x=>x.toFixed(1).replace('.',',')+'°';
  fill('now',active().slice(0,5).map(e=>[e.p,adi(e),f(e.s),KONU[e.t.i]+' '+ETKI[e.p],null,genis(e,now)]),'Bu tarihte tam bir temas yok; sakin bir ara.');
  if(!W&&Math.abs(now-nearAt)>40){near=scan([0,2,3,4],now-190,now+230,1,mainT());nearAt=now;}
  const ev=(W?life:life.concat(near)).filter(e=>e.d>now+.5).sort((a,b)=>a.d-b.d).slice(0,6);
  fill('next',ev.map(e=>[e.p,adi(e),kisa(e.d,true),KONU[e.t.i]+' '+ETKI[e.p],e.d,genis(e,e.d)]),'Bu aralıkta sırada temas yok.');
}
// ---- zaman ----
const LIM=()=>[birth,birth+90*YR],clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function slider(){const [a,b]=LIM();box=W===2?[a,b]:W?[Math.max(a,Math.min(now,bugun)-10*YR),Math.min(b,Math.max(now+10*YR,dayOf(Date.UTC(2050,11,31))))]:[Math.max(a,now-YR),Math.min(b,now+YR)];const t=$('t');t.min=0;t.max=1000;t.step=1;$('e0').textContent=kisa(box[0]);$('e1').textContent=kisa(box[1]);sync();}
function sync(){const t=$('t');if(document.activeElement!==t||play||anim)t.value=1000*(now-box[0])/(box[1]-box[0]);
  const x=dt(now),y=(now-birth)/YR,s=`${x.getUTCDate()} ${AYU[x.getUTCMonth()]} ${x.getUTCFullYear()}`;$('date').textContent=s;t.setAttribute('aria-valuetext',s);
  $('age').textContent=!OZ&&CFG.baslik?CFG.baslik+' haritasına göre':y<.02?'Yolculuğunun ilk günü':`Yolculuğunun ${Math.floor(y)+1}. yılı`+(Math.abs(now-bugun)<1?' · şu an':'');}
function stop(){play=false;$('play').textContent='Oynat';slider();panels();dirty=true;}
function go(d,ms=1100){play=false;$('play').textContent='Oynat';d=clamp(d,...LIM());if(calm){now=d;anim=null;stop();return;}anim={a:now,b:d,s:null,ms};}
// ---- çizim: çerçeve = telefonun camı. Geçmiş camın arkasında, gelecek camın önünde. ----
const cv=$('cv'),c=cv.getContext('2d');let w=0,h=0,F={};
const ro=new ResizeObserver(()=>{const r=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*r;cv.height=h*r;c.setTransform(r,0,0,r,0,0);
  const mx=Math.max(16,(w-560)/2);F={x:mx,y:h*.13,w:w-2*mx,h:h*.77,r:26};dirty=true;});ro.observe(cv);
// eğim 58 dereceyi geçince sarmal yatmaya başlar, 90 derecede düz harita olur
const boy=p=>{const u=clamp((90*R-p)/(32*R),0,1);return u*u*(3-2*u);};
const D=3.5;let cy,sy,cp,sp,S,CY,tx=0,ty=0,hx=0,hy=0;
// kamera: X sağ, Y yukarı, Z uzak. Derinliğe göre ayrı kayma (tx,ty) parmak ve telefon eğimiyle değişir.
function cam(X,Y,Z){const d=Math.max(.75,D+Z*cp-Y*sp),f=D/d;return[w/2+X*S*f+(f-1)*tx*S*.42,CY-(Y*cp+Z*sp)*S*f+(f-1)*ty*S*.34,f];}
function pt(L,r,y){const a=(180+L-N.asc)*R,x=r*Math.cos(a),z=r*Math.sin(a);return cam(x*cy-z*sy,y,x*sy+z*cy);}
function pos(p,k){const m=cache[p]||(cache[p]=new Map());let v=m.get(k);if(v===undefined){if(m.size>9000)m.clear();v=lon(p,k*cacheStep);m.set(k,v);}return v;}
function halka(r,y){c.beginPath();for(let i=0;i<=72;i++){const q=pt(i*5,r,y);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}c.closePath();}
function kose(k){c.beginPath();const r=Math.min(F.r,F.w/2);c.moveTo(F.x+r+k,F.y+k);c.arcTo(F.x+F.w-k,F.y+k,F.x+F.w-k,F.y+F.h-k,r);c.arcTo(F.x+F.w-k,F.y+F.h-k,F.x+k,F.y+F.h-k,r);c.arcTo(F.x+k,F.y+F.h-k,F.x+k,F.y+k,r);c.arcTo(F.x+k,F.y+k,F.x+F.w-k,F.y+k,r);c.closePath();}
// gezegen resimleri bir kez çizilir
const BOY=[1.3,.78,.72,.95,.86,1.3,1.12,1,1,.8],RES=P.map((g,i)=>{const s=128,o=document.createElement('canvas');o.width=o.height=s;const x=o.getContext('2d'),r=34,m=64;
  let a=x.createRadialGradient(m,m,r*.8,m,m,62);a.addColorStop(0,g[2]+(i?'66':'cc'));a.addColorStop(1,g[2]+'00');x.fillStyle=a;x.fillRect(0,0,s,s);
  const yuz=k=>{x.save();x.translate(m,m);x.rotate(-.32);x.scale(1,.3);x.beginPath();x.arc(0,0,r*1.62,k?0:Math.PI,k?Math.PI:2*Math.PI);x.lineWidth=11;x.strokeStyle='#e9d6ab';x.stroke();x.lineWidth=2;x.strokeStyle='#8f7a4e';x.stroke();x.restore();};
  if(i===6)yuz(0);x.save();x.beginPath();x.arc(m,m,r,0,7);x.clip();x.fillStyle=g[2];x.fillRect(0,0,s,s);
  if(i===5||i===6){x.translate(m,m);x.rotate(-.32);['#fff3','#7a3a1255','#fff2','#7a3a1244','#fff3'].forEach((k,n)=>{x.fillStyle=k;x.fillRect(-r,-r+8+n*12,2*r,6);});x.setTransform(1,0,0,1,0,0);}
  if(i===1||i===2||i===4)for(const [u,v,q] of [[50,56,6],[74,70,8],[60,80,5],[76,48,4]]){x.fillStyle='#0002';x.beginPath();x.arc(u,v,q,0,7);x.fill();}
  a=x.createRadialGradient(m-13,m-15,3,m-4,m-4,r*1.25);a.addColorStop(0,'#ffffffee');a.addColorStop(.22,'#ffffff55');a.addColorStop(.55,'#00000000');a.addColorStop(1,i?'#020818e0':'#a8480099');x.fillStyle=a;x.fillRect(0,0,s,s);x.restore();if(i===6)yuz(1);return o;});
const YILDIZ=Array.from({length:110},(_,i)=>{const q=k=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);};return[q(1),q(2),.35+q(3)*.65,q(4)];});
function kutu(){ // camın arkasındaki derin oda
  c.save();kose(0);c.clip();const g=c.createRadialGradient(w/2,CY,10,w/2,CY,Math.max(F.w,F.h)*.72);g.addColorStop(0,'#17356b');g.addColorStop(.45,'#0a1a3a');g.addColorStop(1,'#02060f');c.fillStyle=g;c.fillRect(F.x,F.y,F.w,F.h);
  const k=.56,bx=w/2-F.w*k/2-tx*26,by=F.y+F.h/2-F.h*k/2-ty*22,bw=F.w*k,bh=F.h*k,A=[[F.x,F.y],[F.x+F.w,F.y],[F.x+F.w,F.y+F.h],[F.x,F.y+F.h]],B=[[bx,by],[bx+bw,by],[bx+bw,by+bh],[bx,by+bh]];
  ['rgba(120,165,255,.07)','rgba(0,0,0,.22)','rgba(0,0,0,.34)','rgba(120,165,255,.04)'].forEach((s,i)=>{const j=(i+1)%4;c.fillStyle=s;c.beginPath();c.moveTo(...A[i]);c.lineTo(...A[j]);c.lineTo(...B[j]);c.lineTo(...B[i]);c.fill();});
  c.strokeStyle='#8fb2ff';c.lineWidth=1;for(let n=1;n<=4;n++){const u=n/4.0,m=u*(1.5-.5*u);c.globalAlpha=.2*(1-u*.6);c.beginPath();A.forEach((a,i)=>{const X=a[0]+(B[i][0]-a[0])*m,Y=a[1]+(B[i][1]-a[1])*m;i?c.lineTo(X,Y):c.moveTo(X,Y);});c.closePath();c.stroke();}
  c.globalAlpha=.16;A.forEach((a,i)=>{c.beginPath();c.moveTo(...a);c.lineTo(...B[i]);c.stroke();});
  c.fillStyle='#fff';for(const y of YILDIZ){const z=y[2];c.globalAlpha=.25+.6*y[3]*(1-z*.4);const s=(1.3-z)*1.9;c.fillRect(F.x+y[0]*F.w-tx*30*z,F.y+y[1]*F.h-ty*26*z,s,s);}
  c.globalAlpha=1;
}
const ACIK=P.map(g=>{const n=parseInt(g[2].slice(1),16),k=v=>Math.round(v+(255-v)*.62);return`rgb(${k(n>>16)},${k(n>>8&255)},${k(n&255)})`;});
// yolun ortası gezegenin gerçek yeridir; iki şerit bu ortanın çevresinde DNA gibi dolanır
function ip(p,yon,H,span){
  const a=yon<0?Math.max(birth,now-span/2):now,b=yon<0?now:Math.min(birth+90*YR,now+span/2),col=P[p][2],y=d=>(d-now)/span*H;
  if(b<=a)return;const q=[],ek=(L,d)=>{const Y=y(d);q.push([...pt(L,.88,Y),Y,d]);};
  ek(lon(p,a),a);for(let k=Math.floor(a/cacheStep)+1;k*cacheStep<b;k++)ek(pos(p,k),k*cacheStep);ek(lon(p,b),b);
  if(W===2&&q.length>12){const o=q.map(e=>[e[0],e[1]]);for(let i=1;i<q.length-1;i++){const m=Math.min(4,i,q.length-1-i);let x=0,z=0;for(let j=-m;j<=m;j++){x+=o[i+j][0];z+=o[i+j][1];}q[i][0]=x/(2*m+1);q[i][1]=z/(2*m+1);}} // uzun görünümde yıllık küçük geri hareket yumuşatılır
  const bu=yon<0?q[q.length-1]:q[0],bos=S*.075*BOY[p]*bu[2]**1.7;
  const ic=p<5,hiz=[1,13.4,1.2,1.1,.53,.0843,.034,.0119,.006,.004][p]*span*R*.88,tur=Math.hypot(2.9,hiz)/(ic?.3:.36),G=S*(ic?.024:.05)*Math.max(.25,tall),n=[];
  let artik=0;for(let i=0;i<q.length-1;i++){const u=q[i],v=q[i+1],dx=v[0]-u[0],dy=v[1]-u[1],l=Math.hypot(dx,dy);if(!l)continue;let t=artik;
    for(;t<l;t+=3.2){const k=t/l,f=u[2]+(v[2]-u[2])*k,son=Math.abs(u[3]+(v[3]-u[3])*k)/(H/2+.001),al=Math.max(0,1-son**(yon<0?2:5))*clamp((f-.42)*1.6,.3,1),d=u[4]+(v[4]-u[4])*k,ux=Math.abs(d-now)<span*.04?clamp(Math.hypot(u[0]+dx*k-bu[0],u[1]+dy*k-bu[1])/bos-.85,0,1):1,F=2*Math.PI*((d/span*tur)%1),g=G*f**1.3;
      n.push([u[0]+dx*k,u[1]+dy*k,-dy/l,dx/l,f,al*ux,F,g*(.35+.65*ux)]);}artik=t-l;}
  for(let i=1;i<n.length;i++){const u=n[i-1],v=n[i];let x=u[2]*.88+v[2]*.12,z=u[3]*.88+v[3]*.12;const m=Math.hypot(x,z)||1;v[2]=x/m;v[3]=z/m;} // yön yumuşasın
  const M=n.length;if(M<2)return;c.lineCap='round';c.lineJoin='round';const X=(e,s)=>e[0]+e[2]*s*Math.sin(e[6])*e[7],Yy=(e,s)=>e[1]+e[3]*s*Math.sin(e[6])*e[7];
  const serit=on=>{for(const s of [1,-1])for(let i=0;i<M-1;){if((Math.cos(n[i][6])*s>=0)!==on){i++;continue;}let j=i;while(j<M-1&&j-i<26&&(Math.cos(n[j][6])*s>=0)===on)j++;
      const e=n[i+j>>1],L=S/150*e[4]**1.35*(ic?1.35:2.05)*(yon<0?.85:1)*(on?1.12:.8),al=e[5]*(yon<0?.75:1);
      if(al>.02){c.beginPath();c.moveTo(X(n[i],s),Yy(n[i],s));for(let k=i+1;k<=j;k++)c.lineTo(X(n[k],s),Yy(n[k],s));
        if(on){c.globalAlpha=al*.6;c.strokeStyle='#01040c';c.lineWidth=L+2.4;c.stroke();}
        c.globalAlpha=al*(on?1:.5);c.strokeStyle=s>0?col:ACIK[p];c.lineWidth=L;c.stroke();
        if(on&&L>2.2){c.globalAlpha=al*.55;c.strokeStyle='#fff';c.lineWidth=L*.28;c.stroke();}}
      i=Math.max(j,i+1);}};
  serit(false);
  // basamaklar: her turda altı tane
  let eski=null;for(const e of n){const no=Math.floor(e[6]/(Math.PI/3));if(no!==eski){if(eski!==null&&Math.abs(Math.sin(e[6]))>.3&&e[5]>.04){const x1=X(e,1),y1=Yy(e,1),x2=X(e,-1),y2=Yy(e,-1),mx=(x1+x2)/2,my=(y1+y2)/2;c.lineWidth=Math.max(.8,S/150*e[4]**1.3*(ic?.8:1.25));c.globalAlpha=e[5]*(yon<0?.45:.8);c.strokeStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(mx,my);c.stroke();c.strokeStyle=ACIK[p];c.beginPath();c.moveTo(mx,my);c.lineTo(x2,y2);c.stroke();}eski=no;}}
  serit(true);c.globalAlpha=1;
}
const yazi=(s,x,y,b,col,al=1,k)=>{c.globalAlpha=al;c.font=`${k?700:500} ${b}px Arial,"Segoe UI Symbol","Apple Symbols",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);c.globalAlpha=1;};
function yatik(s,L,r,b,col){ // çemberin üstüne yatırılmış burç işareti
  const a=(180+L-N.asc)*R,x=r*Math.cos(a),z=r*Math.sin(a),X=x*cy-z*sy,Z=x*sy+z*cy,o=cam(X,.01,Z),u=cam(X+.05,.01,Z),v=cam(X,.01,Z-.05),k=b/20/.05;
  c.save();c.transform((u[0]-o[0])*k,(u[1]-o[1])*k,(v[0]-o[0])*k,(v[1]-o[1])*k,o[0],o[1]);yazi(s+V,0,0,20,'#01040c',.7,true);c.translate(-.8,-1);yazi(s+V,0,0,20,col,1,true);c.restore();}
function draw(){
  c.clearRect(0,0,w,h);const span=RANGE[W][1],H=2.9*tall,up=(pitch/(90*R));
  S=Math.min(F.w*.43,F.h*(.5-.06*up));CY=F.y+F.h*(.56-.06*up);cy=Math.cos(yaw+tx*.1);sy=Math.sin(yaw+tx*.1);const pi=clamp(pitch+ty*.07*tall,.05,90*R);cp=Math.cos(pi);sp=Math.sin(pi);
  const act=active(),lit=new Set(act.map(e=>e.t.i)),yOf=d=>(d-now)/span*H,show=RANGE[W][3],evs=(W?life:life.concat(near)).filter(e=>e.k===0);
  const yari=yon=>{if(tall<.02)return;
    for(const t of N){if(t.i>4&&t.i<10)continue;const a=pt(t.lon,.88,0),b=pt(t.lon,.88,yon*H/2),g=c.createLinearGradient(a[0],a[1],b[0],b[1]+.01),on=lit.has(t.i);g.addColorStop(0,on?'rgba(232,189,99,.95)':'rgba(174,187,208,.4)');g.addColorStop(1,'rgba(174,187,208,0)');c.strokeStyle=g;c.lineWidth=(on?2.4:1)*(yon>0?1.3:.8);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();}
    for(const p of show)ip(p,yon,H,span);
    for(const e of evs)for(const d of e.all){const y=yOf(d);if(y*yon<=0||Math.abs(y)>H*.48)continue;const q=pt(e.t.lon,.88,y),al=1-(Math.abs(y)/(H/2))**5,r=S*.032*q[2]**1.6;c.globalAlpha=al*.32;c.fillStyle=P[e.p][2];c.beginPath();c.arc(q[0],q[1],r*2.1,0,7);c.fill();c.globalAlpha=al;c.fillStyle='#fff';c.beginPath();c.arc(q[0],q[1],r*.8,0,7);c.fill();c.globalAlpha=1;}};
  kutu();yari(-1);
  // çemberin odaya düşen gölgesi
  const o=cam(0,-.32*tall,0);c.save();c.translate(o[0]+4,o[1]+S*.1*tall);c.scale(1,Math.max(.25,sp));const g=c.createRadialGradient(0,0,S*.4,0,0,S*1.45);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-S*1.5,-S*1.5,S*3,S*3);c.restore();
  c.restore(); // cam kesmesi biter; buradan sonrası çerçevenin önüne taşabilir
  kose(0);c.strokeStyle='#01040c';c.lineWidth=7;c.stroke();const cg=c.createLinearGradient(F.x,F.y,F.x+F.w,F.y+F.h);cg.addColorStop(0,'#ffe9ae');cg.addColorStop(.5,'#a97a2c');cg.addColorStop(1,'#f3d48c');c.strokeStyle=cg;c.lineWidth=2.6;c.stroke();
  // kalın çember: yan yüz, sonra üst yüz
  const T=-.085*Math.max(.35,tall);for(let i=0;i<72;i++){const a=i*5,q=[pt(a,1.17,T),pt(a+5.4,1.17,T),pt(a+5.4,1.17,0),pt(a,1.17,0)];if(q[0][1]<=q[3][1]+.3)continue;const is=clamp(.5+(w/2-q[0][0])/(S*2.4),.1,1);c.fillStyle=`rgb(${60+120*is|0},${46+92*is|0},${22+42*is|0})`;c.beginPath();q.forEach((v,j)=>j?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.fill();}
  halka(1.17,0);c.fillStyle='rgba(8,20,44,.74)';c.fill();
  for(let s=0;s<12;s++){c.beginPath();for(let i=0;i<=8;i++){const q=pt(s*30+i*3.75,1.17,0);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}for(let i=8;i>=0;i--){const q=pt(s*30+i*3.75,1,0);c.lineTo(q[0],q[1]);}c.closePath();const m=pt(s*30+15,1.085,0);
    c.fillStyle='#0b1b3a';c.fill();c.globalAlpha=clamp(.3+(w/2-m[0])/(S*5),.14,.5);c.fillStyle=EL4[s%4];c.fill();c.globalAlpha=.6;c.strokeStyle=EL4[s%4];c.lineWidth=1;c.stroke();c.globalAlpha=1;yatik(SIGN[s],s*30+15,1.085,.125,EL4[s%4]);}
  halka(1.17,0);c.strokeStyle='#fff0c4';c.lineWidth=1.3;c.stroke();halka(1,0);c.strokeStyle='#e8bd63';c.lineWidth=2;c.stroke();
  for(const e of act){const a=pt(lon(e.p,now),.88,0),b=pt(e.t.lon,.66,0);c.strokeStyle=ASP[e.k][2];c.globalAlpha=.3*(1-e.s/2);c.lineWidth=6;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.globalAlpha=.95*(1-e.s/2);c.lineWidth=1.8;c.stroke();c.globalAlpha=1;}
  // düz haritada evler
  if(EV&&tall<.6){const al=1-tall/.6;for(let i=0;i<12;i++){const a=pt(EV[i],.3,0),b=pt(EV[i],1,0),ana=i%3===0,o=pt(EV[i]+mod(EV[(i+1)%12]-EV[i])/2,.365,0);c.globalAlpha=al*(ana?.85:.3);c.strokeStyle=ana?'#e8bd63':'#aebbd0';c.lineWidth=ana?1.8:1;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();yazi(i+1,o[0],o[1],13,'#8fa3c6',al);}
    halka(.3,0);c.globalAlpha=al*.4;c.strokeStyle='#aebbd0';c.lineWidth=1;c.stroke();c.globalAlpha=1;}
  const put=[];for(const t of N){let k=0;while(put.some(q=>q.k===k&&Math.abs(diff(q.L,t.lon))<13))k++;put.push({L:t.lon,k});if(MINI&&tall>.5&&!lit.has(t.i)&&t.i<10)continue;const q=pt(t.lon,.66-k*(tall<.5?.1:.15),0),on=lit.has(t.i);yazi(t.g,q[0],q[1],clamp(S*.1*q[2],11,20),on?'#ffd98a':'#aebbd0',on?1:.8,on);}
  const hiz=play||anim,list=P.map((x,i)=>i).filter(i=>show.includes(i)||!hiz||tall<.4).map(i=>({i,main:show.includes(i)||tall<.4,q:pt(lon(i,now),.88,0)})).sort((a,b)=>a.q[2]-b.q[2]);
  for(const e of list){e.sr=S*.075*BOY[e.i]*(e.main?1:.62)*e.q[2]**1.7;c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.ellipse(e.q[0]+e.sr*.35,e.q[1]+e.sr*.75,e.sr*1.05,e.sr*Math.max(.35,sp*.6),0,0,7);c.fill();const b=e.sr*64/34;c.drawImage(RES[e.i],e.q[0]-b,e.q[1]-b,2*b,2*b);}
  yari(1);
  if(tall>.5&&!MINI){const ad=[1/6,2,10][W]*YR;for(let k=Math.ceil((now-span*.46)/ad),n=0;n<9;k++,n++){const d=k*ad,y=yOf(d);if(y>H*.42)break;if(d<birth||Math.abs(y)<H*.06)continue;const q=cam(-1.02,y,-.55),s=W?String(dt(d).getUTCFullYear()):AY[dt(d).getUTCMonth()];if(q[1]<12||q[1]>h-10)continue;c.globalAlpha=.9;c.strokeStyle='#040b1a';c.lineWidth=4;c.font=`700 ${clamp(12.5*q[2],11,19)}px Arial`;c.textAlign='left';c.textBaseline='middle';const X=Math.max(5,q[0]);c.strokeText(s,X,q[1]);c.fillStyle=y>0?'#fff':'#9db0cf';c.fillText(s,X,q[1]);c.globalAlpha=1;}}
  const lab=[],isim=i=>P[i][0]+(tall<.4?' '+Math.floor(lon(i,now)%30)+'°':'');for(const e of list.filter(e=>e.main).sort((a,b)=>b.q[1]-a.q[1])){const b=clamp(13*e.q[2]**.8,12,18),hw=isim(e.i).length*b*.29+8,alt=tall<.5&&e.q[1]<CY;let y=e.q[1]+(alt?e.sr+b*.7:-e.sr-b*.7);const ic=tall<.4?Math.max(0,w/2-S*.97):0,x=clamp(e.q[0],hw+ic,w-hw-ic);while(lab.some(l=>Math.abs(l.x-x)<l.hw+hw&&Math.abs(l.y-y)<b+1))y+=alt?3:-3;lab.push({x,y,hw});
    c.strokeStyle='#040b1a';c.lineWidth=4.5;c.font=`700 ${b}px Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.globalAlpha=.9;c.strokeText(isim(e.i),x,y);yazi(isim(e.i),x,y,b,P[e.i][2],1,true);}
}
let drag=null,last=performance.now(),pan=0,gor=true,egim=null,son=0;
new IntersectionObserver(e=>{gor=e[0].isIntersecting;dirty=true;}).observe(cv);
function frame(t){
  if(!cv.isConnected){removeEventListener('deviceorientation',egimAl);return;}requestAnimationFrame(frame);if(!gor||document.hidden||!w){last=t;return;}
  const dtm=Math.min(60,t-last);last=t;
  if(play){now+=RANGE[W][2]*dtm/1000;if(now>=birth+90*YR){now=birth+90*YR;stop();}if(now>box[1])slider();dirty=true;}
  if(anim){anim.s??=t;const u=Math.min(1,(t-anim.s)/anim.ms),e=u<.5?4*u**3:1-(-2*u+2)**3/2;now=anim.a+(anim.b-anim.a)*e;dirty=true;if(u===1){now=anim.b;anim=null;stop();}}
  const vp=VW<0?pitch:VIEW[VW][1],vt=VW<0?boy(pitch):VIEW[VW][2],q=calm?1:1-Math.exp(-dtm/170);
  if(!drag&&(Math.abs(vp-pitch)>.001||Math.abs(vt-tall)>.002)){pitch+=(vp-pitch)*q;tall+=(vt-tall)*q;dirty=true;}
  if(VW===2&&Math.abs(yaw)>.001&&!drag){yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw))*(1-q);dirty=true;}
  // derinlik: telefon eğimi varsa o, yoksa hafif kendi kendine salınım
  if(egim){hx=egim[0];hy=egim[1];}else if(!calm&&!drag&&tall>.5){hx=Math.sin(t/2100)*.75;hy=Math.sin(t/2900+1)*.5;}else hx=hy=0;
  if(Math.abs(hx-tx)+Math.abs(hy-ty)>.004){const k=1-Math.exp(-dtm/120);tx+=(hx-tx)*k;ty+=(hy-ty)*k;dirty=true;}
  if(dirty&&(play||anim||drag||t-son>28)){son=t;dirty=false;draw();sync();if((play||anim)&&t-pan>350){pan=t;panels();}}
}
// ---- telefon eğimi ----
let sifir=null;const egimAl=e=>{if(e.gamma==null||calm)return;if(!sifir)sifir=[e.gamma,e.beta];sifir[0]+=(e.gamma-sifir[0])*.004;sifir[1]+=(e.beta-sifir[1])*.004;egim=[clamp((e.gamma-sifir[0])/13,-1.5,1.5),clamp((e.beta-sifir[1])/15,-1.5,1.5)];};
const DOE=window.DeviceOrientationEvent,izin=DOE&&typeof DOE.requestPermission==='function';
if(DOE&&!izin)addEventListener('deviceorientation',egimAl);
$('egim').hidden=!izin||calm;$('egim').onclick=()=>{DOE.requestPermission().then(s=>{if(s==='granted'){addEventListener('deviceorientation',egimAl);$('egim').hidden=true;}else $('egim').textContent='Telefon izin vermedi';}).catch(()=>{$('egim').textContent='Telefon izin vermedi';});};
// ---- etkileşim ----
const yer=$('stage');let yol=0;
// yana çek: döndür · aşağı çek: düz haritaya yatır · yukarı çek: sarmala kaldır
let sonY=0;
yer.onpointerdown=e=>{drag={x:e.clientX};sonY=e.clientY;yol=0;try{yer.setPointerCapture(e.pointerId);}catch(x){}};
yer.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.pointerType==='touch'?0:e.clientY-sonY;drag.x=e.clientX;sonY=e.clientY;yol+=Math.abs(dx)+Math.abs(dy);if(yol<5)return;
  yaw+=dx*.009;const y=pitch+dy*.0075,s=clamp(y,8*R,90*R);if(s!==pitch){pitch=s;tall=boy(s);if(VW>=0){VW=-1;seg();}}dirty=true;};
const birak=()=>{if(!drag)return;drag=null;if(VW<0&&pitch>70*R){VW=2;seg();}dirty=true;};
yer.onpointerup=()=>{const k=yol;birak();if(MINI&&k<6)location.href=MINI;};yer.onpointercancel=birak;
function setW(i){W=i;cacheStep=RANGE[i][1]/420;cache=[];nearAt=-1e9;seg();panels();slider();dirty=true;}
function seg(){$('cevir').textContent=VW===2?'Sarmala dön':'Düz haritaya çevir';[...$('range').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===W));[...$('view').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===VW));}
for(const [id,arr,fn] of [['range',RANGE,setW],['view',VIEW,i=>{VW=i;if(i<2&&Math.abs(yaw)<.05)yaw=.45;seg();dirty=true;}]])arr.forEach((r,i)=>{const b=document.createElement('button');b.textContent=r[0];b.onclick=()=>fn(i);$(id).append(b);});
$('t').oninput=e=>{if(play)stop();anim=null;now=box[0]+(box[1]-box[0])*e.target.value/1000;dirty=true;if(performance.now()-pan>200){pan=performance.now();panels();}};
$('t').onchange=()=>{slider();panels();};
$('play').onclick=()=>{if(play)return stop();anim=null;if(now>=birth+89.9*YR)now=birth;play=true;$('play').textContent='Durdur';};
$('cevir').onclick=()=>{VW=VW===2?0:2;if(!VW)yaw=.45;seg();dirty=true;};
$('today').onclick=()=>go(bugun);$('born').onclick=()=>go(birth);
if(!PRO)yer.closest('.srm').classList.add('ucretsiz');
setBirth();now=clamp(bugun,...LIM());setW(W);
if(!calm&&bugun-birth>3*YR){now=bugun-(MINI?1.5:2)*YR;go(bugun,2600);}
requestAnimationFrame(frame);
}

};
}
