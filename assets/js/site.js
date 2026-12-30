
(function () {
  var temDoc = typeof document !== 'undefined';
  var doc = temDoc ? document.documentElement : null, body = temDoc ? document.body : null;

  
  var IAS = ['chatgpt.com', 'chat.openai.com', 'perplexity.ai', 'gemini.google.com', 'copilot.microsoft.com', 'claude.ai'];
  var BUSCAS = ['google.', 'bing.com', 'duckduckgo.com', 'search.yahoo.', 'ecosia.org', 'yandex.'];
  var SOCIAIS = ['instagram.com', 'facebook.com', 'linkedin.com', 't.co', 'twitter.com', 'x.com', 'youtube.com', 'tiktok.com', 'whatsapp.com', 'wa.me', 'l.facebook.com', 'lm.facebook.com'];
  function hostDe(ref) { try { return new URL(ref).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function casa(h, lista) { for (var i = 0; i < lista.length; i++) { var d = lista[i]; if (h === d || h.slice(-(d.length + 1)) === '.' + d || (d.slice(-1) === '.' && h.indexOf(d) === 0) || (d.slice(-1) === '.' && h.indexOf('.' + d) > -1)) return true; } return false; }
  function origem(ref, busca, hostAtual) {
    var q = new URLSearchParams(busca || '');
    var src = (q.get('src') || '').toLowerCase();
    if (src === 'gbp') return 'perfil_google';
    if (q.get('gclid') || q.get('fbclid') && q.get('utm_medium') === 'cpc' || /^(cpc|ppc|paid|anuncio)/.test((q.get('utm_medium') || '').toLowerCase())) return 'anuncio';
    if (src === 'indicacao' || (q.get('utm_source') || '').toLowerCase() === 'indicacao') return 'indicacao';
    var h = hostDe(ref || '');
    if (!h || h === hostAtual) return 'direto';
    if (casa(h, IAS)) return 'ia';
    if (casa(h, BUSCAS)) return 'busca';
    if (casa(h, SOCIAIS)) return 'social';
    return 'outro';
  }
  function limpo(x) { return String(x || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40); }
  function porta(ref, busca, hostAtual, guardada) {
    var o = origem(ref, busca, hostAtual), q = new URLSearchParams(busca || '');
    if (o === 'anuncio' || o === 'perfil_google' || o === 'indicacao') return o;
    var g = guardada === 'direto' && /^ig-/.test(limpo(q.get('o'))) ? '' : guardada;
    return limpo(q.get('src') || q.get('utm_source')) || g || limpo(q.get('o')) || o;
  }
  function tipoDoToque(href, acao) {
    href = String(href || '');
    if (acao === 'whatsapp' || /wa\.me\/|whatsapp\.com\//.test(href)) return 'whatsapp';
    if (/^tel:/.test(href)) return 'ligar';
    if (/google\.[a-z.]+\/maps|maps\.app|goo\.gl\/maps|waze\.com/.test(href)) return 'rota';
    return acao === 'area_cliente' || /^https?:/.test(href) ? 'saida' : '';
  }
  if (typeof module !== 'undefined') { module.exports = { origem: origem, porta: porta, tipoDoToque: tipoDoToque }; }
  if (typeof window === 'undefined' || !body) return;
  var cab = document.getElementById('cab');
  var api = body.getAttribute('data-api') || '';

  
  var bt = cab && cab.querySelector('.cab-menu');
  var painel = document.getElementById('painel');
  if (bt && painel) {
    var fecha = function () {
      painel.classList.remove('aberto'); body.classList.remove('menu-aberto');
      bt.setAttribute('aria-expanded', 'false'); bt.textContent = bt.getAttribute('data-abrir');
    };
    bt.addEventListener('click', function (e) {
      e.preventDefault();
      var abre = !painel.classList.contains('aberto');
      if (!abre) return fecha();
      painel.classList.add('aberto'); body.classList.add('menu-aberto');
      bt.setAttribute('aria-expanded', 'true'); bt.textContent = bt.getAttribute('data-fechar');
      var p = painel.querySelector('a'); if (p) p.focus();
    });
    painel.addEventListener('click', function (e) { if (e.target.closest('a')) fecha(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && painel.classList.contains('aberto')) { fecha(); bt.focus(); } });
    window.matchMedia('(min-width:1100px)').addEventListener('change', fecha);
  }

  
  var sec = document.querySelector('.virada-sec');
  if (cab && sec) {
    var ligado = false, tick = false;
    var alvo = function () { return window.matchMedia('(min-width:900px)').matches ? sec : (sec.querySelector('.virada-faixa') || sec); };
    var atualiza = function () {
      tick = false;
      var base = alvo().getBoundingClientRect().bottom, h = cab.offsetHeight;
      if (!ligado && base <= h) ligado = true;
      else if (ligado && base > h + 48) ligado = false;
      cab.classList.toggle('com-logo', ligado);
      cab.classList.toggle('rolado', ligado);
    };
    var pede = function () { if (!tick) { tick = true; requestAnimationFrame(atualiza); } };
    window.addEventListener('scroll', pede, { passive: true });
    window.addEventListener('resize', pede);
    atualiza();
  }

  
  var pronto = /[?&]pronto=1/.test(location.search) || doc.classList.contains('parado');
  var menos = pronto || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (pronto) doc.classList.add('vira-fim');

  
  var blocos = document.querySelectorAll('[data-mov]');
  if (!menos && blocos.length && 'IntersectionObserver' in window) {
    blocos.forEach(function (b) {
      if (b.getAttribute('data-mov') === 'seq') [].forEach.call(b.children, function (li, i) { li.style.setProperty('--i', i); });
    });
    doc.classList.add('mov');
    var ob = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target;
          requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('ativo'); }); });
          ob.unobserve(el);
        }
      });
    }, { threshold: 0.35 });
    blocos.forEach(function (b) {
      var r = b.getBoundingClientRect();
      ob.observe(b);
    });
  }

  
  var svg = document.querySelector('.virada-svg');
  if (svg) {
    var reduz = menos;
    var ctm = svg.getScreenCTM && svg.getScreenCTM();
    if (!reduz && ctm && ctm.a > 0 && !doc.classList.contains('vira-fim')) {
      var faixa = svg.closest('.virada-faixa') || svg;
      var largura = Math.max(sec ? sec.getBoundingClientRect().right : 0, faixa.getBoundingClientRect().right, window.innerWidth);
      var xDivisa = ctm.e + 1021 * ctm.a;
      var d = Math.max(0, (largura - xDivisa) / ctm.a);
      svg.style.setProperty('--d', d.toFixed(1) + 'px');
    }
    doc.classList.add('vira');
    if (!reduz && !pronto) doc.classList.add('laco-anim');
  }

  
  if (body.getAttribute('data-medicao') === '1') {
    var contador = 'https://contador-sites.pages.dev/event';
    var teste = !/(^|\.)lortos\.com\.br$/.test(location.hostname) || !!navigator.webdriver, src = '';
    try { teste = teste || localStorage.getItem('lortos_equipe') === '1'; src = sessionStorage.getItem('lortos_porta') || ''; } catch (e) {}
    src = porta(document.referrer, location.search, location.hostname.replace(/^www\./, ''), src);
    try { sessionStorage.setItem('lortos_porta', src); } catch (e) {}
    var pagina = body.getAttribute('data-pagina') || location.pathname, vistas = [], fundo = 0, enviada = false, mandadas = 0, nivel = 0;
    var envia = function (tipo, mais) {
      var o = { site: 'lortos', tipo: tipo, pagina: pagina, src: src, teste: teste };
      for (var k in mais || {}) o[k] = mais[k];
      var corpo = JSON.stringify(o);
      try {
        if (!(navigator.sendBeacon && navigator.sendBeacon(contador, new Blob([corpo], { type: 'text/plain' }))))
          fetch(contador, { method: 'POST', body: corpo, keepalive: true, credentials: 'omit' }).catch(function () {});
      } catch (e) {}
    };
    var secaoDe = function (el) {
      var x = el.closest('main section[id], main article[id]');
      return x ? x.id : el.closest('header') ? 'cabecalho' : el.closest('footer') ? 'rodape' : 'fixo';
    };
    envia('visita');
    var toque = function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.getAttribute('data-sem-lead') !== null) return; // compartilhar não é contato
      var t = tipoDoToque(a.getAttribute('href'), a.getAttribute('data-acao'));
      if (t && !(t === 'saida' && a.hostname === location.hostname)) envia(t, { secao: secaoDe(a) });
    };
    document.addEventListener('click', toque, true);
    document.addEventListener('auxclick', function (e) { if (e.button === 1) toque(e); }, true); // botão do meio abre em outra aba
    var fecha = function () {
      var n = fundo >= 90 ? 90 : fundo >= 50 ? 50 : 0, novas = vistas.slice(mandadas);
      if (enviada && !novas.length && n <= nivel) return;
      var m = { blocos: novas.slice(0, 20), rolagem: n > nivel ? String(n) : '0' };
      if (nivel === 50 && n === 90) m.ja50 = true;
      enviada = true; mandadas = vistas.length; nivel = Math.max(nivel, n);
      envia('leitura', m);
    };
    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      fundo = Math.max(fundo, h > 0 ? window.scrollY / h * 100 : 100);
    }, { passive: true });
    window.addEventListener('pagehide', fecha);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') fecha(); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); vistas.push(en.target.id); } });
      }, { rootMargin: '0px 0px -40% 0px' });
      document.querySelectorAll('main section[id], main article[id]').forEach(function (x) { io.observe(x); });
    }
  }

  
  var form = document.getElementById('form-contato');
  if (form && api) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var estado = form.querySelector('.form-estado');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var dados = {}; new FormData(form).forEach(function (v, k) { dados[k] = v; });
      var b = form.querySelector('button[type=submit]'); var txt = b.textContent;
      b.disabled = true; b.textContent = 'Enviando';
      fetch(api + '/contato', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados), credentials: 'omit' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); estado.textContent = estado.getAttribute('data-ok'); form.reset(); })
        .catch(function () { estado.textContent = estado.getAttribute('data-erro'); })
        .then(function () { b.disabled = false; b.textContent = txt; });
    });
  }
})();
