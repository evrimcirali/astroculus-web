/* Astroculus — Google Analytics 4 + çerez onayı (Consent Mode v2)
   Onay verilmeden analitik çerez yazılmaz; yalnızca çerezsiz, kimliksiz sayım sinyali gider. */
(function () {
  var GA_ID = 'G-QG0R5BV9KQ';
  var KEY = 'astroculus_cerez';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  var secim = null;
  try { secim = localStorage.getItem(KEY); } catch (e) {}

  gtag('consent', 'default', {
    analytics_storage: secim === 'evet' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    wait_for_update: 500
  });
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function kaydet(deger) {
    try { localStorage.setItem(KEY, deger); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: deger === 'evet' ? 'granted' : 'denied' });
    var b = document.getElementById('cerez-bandi');
    if (b) b.remove();
  }

  function bantGoster() {
    if (document.getElementById('cerez-bandi')) return;
    var css = document.createElement('style');
    css.textContent =
      '#cerez-bandi{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin-inline:auto;' +
      'background:#111a3d;color:#eef2ff;border:1px solid rgba(240,210,140,.35);border-radius:16px;padding:16px 18px;' +
      'box-shadow:0 12px 40px rgba(0,0,0,.45);font:15px/1.5 Figtree,system-ui,sans-serif;display:grid;gap:12px}' +
      '#cerez-bandi a{color:#f0d28c}' +
      '#cerez-bandi .b{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}' +
      '#cerez-bandi button{font:inherit;font-weight:600;border-radius:10px;padding:9px 16px;cursor:pointer;min-height:42px}' +
      '#cerez-bandi .evet{background:#e7bf5c;color:#24110b;border:0}' +
      '#cerez-bandi .hayir{background:transparent;color:#eef2ff;border:1px solid rgba(255,255,255,.3)}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'cerez-bandi';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Çerez tercihi');
    d.innerHTML =
      '<div>Sitemizi nasıl kullandığını anonim olarak ölçmek için Google Analytics çerezleri kullanmak istiyoruz. ' +
      'Reklam çerezi kullanmıyoruz. Ayrıntılar <a href="gizlilik.html#cerezler">Gizlilik Politikası</a>\'nda.</div>' +
      '<div class="b"><button class="hayir" type="button">Reddet</button><button class="evet" type="button">Kabul et</button></div>';
    d.querySelector('.evet').onclick = function () { kaydet('evet'); };
    d.querySelector('.hayir').onclick = function () { kaydet('hayir'); };
    document.body.appendChild(d);
  }

  window.cerezTercihleri = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    bantGoster();
    return false;
  };

  if (secim !== 'evet' && secim !== 'hayir') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bantGoster);
    else bantGoster();
  }
})();
