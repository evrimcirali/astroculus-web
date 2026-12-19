/* Astroculus — tarayıcıda çalışan hafif gök hesapları.
   Güneş ve Ay: Meeus (kısaltılmış seriler). Gezegenler: JPL yaklaşık yörünge elemanları (1800–2050).
   Yükselen: yerel yıldız zamanı + eğiklik. Saat dilimi: tarayıcının Intl tz veritabanı. */
var Astro = (function(){
  var D = Math.PI/180;
  function n360(x){ x %= 360; return x < 0 ? x + 360 : x; }
  function sin(x){ return Math.sin(x*D); }
  function cos(x){ return Math.cos(x*D); }

  var SIGNS = ['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'];
  var GLYPH = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];

  function jdFromUTC(ms){ return ms/86400000 + 2440587.5; }

  // Yerel saat (belirli bir IANA saat diliminde) → UTC milisaniye
  function localToUTC(y, mo, d, h, mi, tz){
    var guess = Date.UTC(y, mo-1, d, h, mi);
    for (var i=0;i<3;i++){
      var off = tzOffset(guess, tz);
      var next = Date.UTC(y, mo-1, d, h, mi) - off;
      if (next === guess) break;
      guess = next;
    }
    return guess;
  }
  function tzOffset(utcMs, tz){
    var f = new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
    var p = {}; f.formatToParts(new Date(utcMs)).forEach(function(x){ p[x.type]=x.value; });
    var asUTC = Date.UTC(+p.year, +p.month-1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return asUTC - Math.floor(utcMs/1000)*1000;
  }

  function T(jd){ return (jd-2451545)/36525; }

  function sun(jd){
    var t=T(jd), L0=280.46646+36000.76983*t+0.0003032*t*t, M=357.52911+35999.05029*t-0.0001537*t*t;
    var C=(1.914602-0.004817*t-0.000014*t*t)*sin(M)+(0.019993-0.000101*t)*sin(2*M)+0.000289*sin(3*M);
    var om=125.04-1934.136*t;
    return n360(L0+C-0.00569-0.00478*sin(om));
  }

  var MOON_TERMS = [ // [D, M, M', F, katsayı(1e-6°)]
    [0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],
    [0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],
    [0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],
    [0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],
    [2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],
    [4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],
    [1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069]
  ];
  function moon(jd){
    var t=T(jd);
    var Lp=218.3164477+481267.88123421*t, Dd=297.8501921+445267.1114034*t, M=357.5291092+35999.0502909*t,
        Mp=134.9633964+477198.8675055*t, F=93.2720950+483202.0175233*t, E=1-0.002516*t;
    var s=0;
    for (var i=0;i<MOON_TERMS.length;i++){
      var k=MOON_TERMS[i], c=k[4];
      if (Math.abs(k[1])===1) c*=E; else if (Math.abs(k[1])===2) c*=E*E;
      s+=c*sin(k[0]*Dd+k[1]*M+k[2]*Mp+k[3]*F);
    }
    var A1=119.75+131.849*t, A2=53.09+479264.29*t;
    s+=3958*sin(A1)+1962*sin(Lp-F)+318*sin(A2);
    var om=125.04-1934.136*t;
    return n360(Lp+s/1e6-0.00478*sin(om));
  }

  // JPL yaklaşık elemanlar: a, e, I, L, ϖ, Ω ve yüzyıllık değişimleri
  var EL = {
    merkur:[0.38709927,0.20563593,7.00497902,252.25032350,77.45779628,48.33076593, 0.00000037,0.00001906,-0.00594749,149472.67411175,0.16047689,-0.12534081],
    venus:[0.72333566,0.00677672,3.39467605,181.97909950,131.60246718,76.67984255, 0.00000390,-0.00004107,-0.00078890,58517.81538729,0.00268329,-0.27769418],
    dunya:[1.00000261,0.01671123,-0.00001531,100.46457166,102.93768193,0, 0.00000562,-0.00004392,-0.01294668,35999.37244981,0.32327364,0],
    mars:[1.52371034,0.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891, 0.00001847,0.00007882,-0.00813131,19140.30268499,0.44441088,-0.29257343],
    jupiter:[5.20288700,0.04838624,1.30439695,34.39644051,14.72847983,100.47390909, -0.00011607,-0.00013253,-0.00183714,3034.74612775,0.21252668,0.20469106],
    saturn:[9.53667594,0.05386179,2.48599187,49.95424423,92.59887831,113.66242448, -0.00125060,-0.00050991,0.00193609,1222.49362201,-0.41897216,-0.28867794],
    uranus:[19.18916464,0.04725744,0.77263783,313.23810451,170.95427630,74.01692503, -0.00196176,-0.00004397,-0.00242939,428.48202785,0.40805281,0.04240589],
    neptun:[30.06992276,0.00859048,1.77004347,-55.12002969,44.96476227,131.78422574, 0.00026291,0.00005105,0.00035372,218.45945325,-0.32241464,-0.00508664],
    pluton:[39.48211675,0.24882730,17.14001206,238.92903833,224.06891629,110.30393684, -0.00031596,0.00005170,0.00004818,145.20780515,-0.04062942,-0.01183482]
  };
  function helio(id, t){
    var e0=EL[id], a=e0[0]+e0[6]*t, e=e0[1]+e0[7]*t, I=e0[2]+e0[8]*t, L=e0[3]+e0[9]*t, w=e0[4]+e0[10]*t, O=e0[5]+e0[11]*t;
    var M=n360(L-w); if (M>180) M-=360;
    var w2=w-O, Mr=M*D, E=Mr+e*Math.sin(Mr);
    for (var i=0;i<8;i++) E -= (E-e*Math.sin(E)-Mr)/(1-e*Math.cos(E));
    var xp=a*(Math.cos(E)-e), yp=a*Math.sqrt(1-e*e)*Math.sin(E);
    var cw=cos(w2), sw=sin(w2), cO=cos(O), sO=sin(O), cI=cos(I), sI=sin(I);
    return [ (cw*cO-sw*sO*cI)*xp+(-sw*cO-cw*sO*cI)*yp,
             (cw*sO+sw*cO*cI)*xp+(-sw*sO+cw*cO*cI)*yp,
             (sw*sI)*xp+(cw*sI)*yp ];
  }
  function planet(id, jd){
    var t=T(jd), p=helio(id,t), d=helio('dunya',t);
    var lon=Math.atan2(p[1]-d[1], p[0]-d[0])/D;
    return n360(lon + 1.3969713*t); // J2000 → tarihin ekinoksu (presesyon)
  }

  function ascendant(jd, lat, lon){
    var t=T(jd);
    var gmst=n360(280.46061837+360.98564736629*(jd-2451545)+0.000387933*t*t);
    var ramc=n360(gmst+lon), eps=23.4392911-0.0130042*t;
    var asc=Math.atan2(cos(ramc), -(sin(ramc)*cos(eps)+Math.tan(lat*D)*sin(eps)))/D;
    return n360(asc);
  }

  var PL_NAMES = {merkur:'Merkür',venus:'Venüs',mars:'Mars',jupiter:'Jüpiter',saturn:'Satürn',uranus:'Uranüs',neptun:'Neptün',pluton:'Plüton'};
  function retrogrades(jd){
    var out=[];
    for (var id in PL_NAMES){
      var a=planet(id,jd-0.5), b=planet(id,jd+0.5), d=((b-a+540)%360)-180;
      if (d<0) out.push({id:id, ad:PL_NAMES[id], lon:planet(id,jd)});
    }
    return out;
  }

  function moonPhase(jd){
    var el=n360(moon(jd)-sun(jd));
    var illum=(1-cos(el))/2;
    var names=['Yeni Ay','Büyüyen Hilal','İlk Dördün','Büyüyen Ay','Dolunay','Küçülen Ay','Son Dördün','Küçülen Hilal'];
    var idx=Math.floor(n360(el+22.5)/45)%8;
    return {elong:el, illum:illum, ad:names[idx], idx:idx};
  }

  function signOf(lon){ var i=Math.floor(n360(lon)/30); return {i:i, ad:SIGNS[i], glyph:GLYPH[i], deg:n360(lon)-i*30}; }
  function fmtDeg(x){ var d=Math.floor(x), m=Math.floor((x-d)*60); return d+'°'+(m<10?'0':'')+m+'′'; }

  // Ay bir sonraki burca ne zaman geçer (yaklaşık, ±10 dk)
  function nextMoonIngress(jd){
    var s0=Math.floor(moon(jd)/30), j=jd;
    for (var k=0;k<80;k++){ j+=1/24; if (Math.floor(moon(j)/30)!==s0) break; }
    var lo=j-1/24, hi=j;
    for (var i=0;i<12;i++){ var m=(lo+hi)/2; if (Math.floor(moon(m)/30)!==s0) hi=m; else lo=m; }
    return hi;
  }

  return {SIGNS:SIGNS, GLYPH:GLYPH, jdFromUTC:jdFromUTC, localToUTC:localToUTC, sun:sun, moon:moon, planet:planet,
          ascendant:ascendant, retrogrades:retrogrades, moonPhase:moonPhase, signOf:signOf, fmtDeg:fmtDeg, nextMoonIngress:nextMoonIngress};
})();
if (typeof module!=='undefined') module.exports=Astro;
