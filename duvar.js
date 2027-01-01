/* Duvar kâğıtları: seçilen telefonun ekran ölçüsünde keser ve indirir. Hepsi tarayıcıda olur. */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var model = $('model'), pen = $('pen'), pv = $('pv'), dur = $('dur');
  var KEY = 'astroculus_model', acik = null, ana = {}, mesgul = false;
  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var telefon = Math.min(screen.width, screen.height) <= 600 && navigator.maxTouchPoints > 0;

  function olcu() {
    if (model.value) return model.value.split('x').map(Number);
    if (!telefon) return [1440, 3200];
    var d = window.devicePixelRatio || 1;
    var a = Math.round(Math.min(screen.width, screen.height) * d), b = Math.round(Math.max(screen.width, screen.height) * d);
    return [a, b];
  }
  function adi() { return model.value ? model.options[model.selectedIndex].text : telefon ? 'Bu telefon' : 'Çoğu telefona uyan genel boyut'; }
  function yaz() {
    var o = olcu();
    $('olcu').textContent = adi() + ': ' + o[0] + ' × ' + o[1] + ' piksel' + (!model.value && !telefon ? '. Telefonunu listeden seçersen tam ölçüsünde iner.' : '');
    $('pol').textContent = $('olcu').textContent.split('. ')[0];
  }
  try {
    var eski = localStorage.getItem(KEY);
    if (eski) Array.prototype.some.call(model.options, function (o, i) { if (o.text === eski) { model.selectedIndex = i; return true; } });
  } catch (e) {}
  model.onchange = function () {
    try { model.value ? localStorage.setItem(KEY, model.options[model.selectedIndex].text) : localStorage.removeItem(KEY); } catch (e) {}
    yaz();
  };
  yaz();

  document.querySelectorAll('.suz button').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('.suz button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.querySelectorAll('.izg li').forEach(function (l) { l.hidden = !!b.dataset.s && l.dataset.tur !== b.dataset.s; });
    };
  });

  function yukle(id) {
    if (!ana[id]) {
      ana[id] = new Promise(function (ok, no) {
        var i = new Image();
        i.onload = function () { ok(i); };
        i.onerror = function () { delete ana[id]; no(new Error('yuklenemedi')); };
        i.src = 'duvar/' + id + '.jpg';
      });
    }
    return ana[id];
  }

  document.querySelectorAll('.kart').forEach(function (k) {
    k.onclick = function () {
      acik = { id: k.dataset.id, ad: k.dataset.ad };
      $('pad').textContent = acik.ad;
      dur.textContent = '';
      pv.poster = 'duvar/kucuk/' + acik.id + '.webp';
      pv.src = 'duvar/canli/' + acik.id + '.mp4';
      var s = new Date();
      $('saat').textContent = ('0' + s.getHours()).slice(-2) + ':' + ('0' + s.getMinutes()).slice(-2);
      pen.showModal();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) pv.play().catch(function () {});
      yukle(acik.id).catch(function () {}); // düğmeye basılınca beklenmesin
    };
  });
  function kapat() { pen.close(); }
  pen.querySelector('.kap').onclick = kapat;
  pen.onclick = function (e) { if (e.target === pen) kapat(); };
  pen.addEventListener('close', function () { pv.pause(); pv.removeAttribute('src'); pv.load(); });

  function indir(blob, ad) {
    // iPhone'da paylaş menüsü resmi doğrudan Fotoğraflar'a kaydeder.
    if (ios && navigator.canShare) {
      var f = new File([blob], ad, { type: blob.type });
      if (navigator.canShare({ files: [f] })) {
        return navigator.share({ files: [f] }).then(function () { return 'Kaydettiysen Fotoğraflar\'da bulabilirsin.'; }, function (e) {
          if (e.name === 'AbortError') return '';
          baglanti(blob, ad); return 'İndirildi. Dosyalar uygulamasında, İndirilenler klasöründe.';
        });
      }
    }
    baglanti(blob, ad);
    return Promise.resolve('İndirildi: ' + ad);
  }
  function baglanti(blob, ad) {
    var u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = ad; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
  }
  function calistir(tur, is) {
    if (mesgul || !acik) return;
    mesgul = true;
    dur.textContent = 'Hazırlanıyor…';
    if (window.gtag) gtag('event', 'duvar_indir', { duvar: acik.id, tur: tur });
    is(acik).then(function (m) { dur.textContent = m; }, function () { dur.textContent = 'İndirilemedi. Bağlantını kontrol edip tekrar dene.'; })
      .then(function () { mesgul = false; });
  }
  $('ins').onclick = function () {
    calistir('sabit', function (d) {
      var o = olcu();
      return yukle(d.id).then(function (i) {
        var c = document.createElement('canvas'), x = c.getContext('2d');
        c.width = o[0]; c.height = o[1];
        var s = Math.max(o[0] / i.naturalWidth, o[1] / i.naturalHeight), w = i.naturalWidth * s, h = i.naturalHeight * s;
        x.imageSmoothingQuality = 'high';
        x.drawImage(i, (o[0] - w) / 2, (o[1] - h) / 2, w, h);
        return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error('bos')); }, 'image/jpeg', .95); });
      }).then(function (b) { return indir(b, 'astroculus-' + d.id + '-' + o.join('x') + '.jpg'); });
    });
  };
  $('inc').onclick = function () {
    calistir('canli', function (d) {
      return fetch('duvar/canli/' + d.id + '.mp4').then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); })
        .then(function (b) { return indir(b, 'astroculus-' + d.id + '-canli.mp4'); });
    });
  };
})();
