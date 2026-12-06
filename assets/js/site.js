(function () {
  'use strict';
  var C = window.SITE_CONFIG || {};
  var LANGS = ['fr', 'en'];
  var CATS = ['business', 'finance', 'leadership', 'economy', 'digital', 'monday', 'other'];
  var lang = 'fr';

  var T = {
    fr: {
      cat: { business: 'Business', finance: 'Finance', leadership: 'Leadership', economy: 'Économie et finance', digital: 'Transformation digitale', monday: 'Monday Motivation', other: 'Autres' },
      all: 'Toutes', read: 'Lire l’article', min: ' min de lecture',
      empty: 'Aucune publication dans cette rubrique pour le moment.',
      loadErr: 'Impossible de charger les publications pour le moment. Réessayez dans quelques instants.',
      notFound: 'Cet article est introuvable.', back: '← Toutes les publications',
      fallback: 'Cet article n’est pas encore disponible dans cette langue ; la version française est affichée.',
      shareTitle: 'Partager cet article', shareLi: 'Partager sur LinkedIn', copyText: 'Copier le texte pour LinkedIn', copyLink: 'Copier le lien',
      copied: 'Copié dans le presse-papiers.', copyErr: 'Copie impossible : sélectionnez le texte manuellement.',
      by: 'Abdel Diaby Ousmane', byline: 'Services financiers · Master en transformation digitale, International University of Japan',
      sending: 'Envoi en cours…',
      ok: { suggestion: 'Merci, votre suggestion a bien été envoyée.', service: 'Merci, votre demande a bien été envoyée. Il s’agit d’une demande de contact, et non d’une réservation confirmée. Elle sera étudiée et une réponse vous sera adressée par e-mail.' },
      err: 'L’envoi a échoué. Vérifiez votre connexion et réessayez, ou écrivez directement à ',
      menu: 'Menu', menuClose: 'Fermer',
      galleryAlt: 'Photo d’Abdel Diaby Ousmane'
    },
    en: {
      cat: { business: 'Business', finance: 'Finance', leadership: 'Leadership', economy: 'Economics and finance', digital: 'Digital transformation', monday: 'Monday Motivation', other: 'Other' },
      all: 'All', read: 'Read the article', min: ' min read',
      empty: 'No publication in this category yet.',
      loadErr: 'Unable to load the publications right now. Please try again in a moment.',
      notFound: 'This article could not be found.', back: '← All publications',
      fallback: 'This article is not yet available in this language; the French version is shown.',
      shareTitle: 'Share this article', shareLi: 'Share on LinkedIn', copyText: 'Copy text for LinkedIn', copyLink: 'Copy link',
      copied: 'Copied to clipboard.', copyErr: 'Copy failed: please select the text manually.',
      by: 'Abdel Diaby Ousmane', byline: 'Financial services · Master’s in Digital Transformation, International University of Japan',
      sending: 'Sending…',
      ok: { suggestion: 'Thank you, your suggestion has been sent.', service: 'Thank you, your request has been sent. This is a contact request, not a confirmed booking. It will be reviewed and a reply will be sent to you by e-mail.' },
      err: 'Sending failed. Please check your connection and try again, or write directly to ',
      menu: 'Menu', menuClose: 'Close',
      galleryAlt: 'Photo of Abdel Diaby Ousmane'
    }
  };

  function qs(s, r) { return (r || document).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function tx(o) { return (o && (o[lang] || o.fr)) || ''; }
  function t() { return T[lang]; }

  /* ---------- Language ---------- */
  function getLang() {
    var p = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(p) > -1) return p;
    try { var s = localStorage.getItem('lang'); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    return 'fr';
  }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    qsa('[data-fr]').forEach(function (el) { var v = el.getAttribute('data-' + l); if (v !== null) el.textContent = v; });
    qsa('[data-ph-fr]').forEach(function (el) { el.setAttribute('placeholder', el.getAttribute('data-ph-' + l)); });
    qsa('[data-alt-fr]').forEach(function (el) { el.setAttribute('alt', el.getAttribute('data-alt-' + l)); });
    qsa('[data-aria-fr]').forEach(function (el) { el.setAttribute('aria-label', el.getAttribute('data-aria-' + l)); });
    qsa('[data-lang-field]').forEach(function (el) { el.value = l; });
    qsa('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false'); });
    var mb = qs('.menu-btn'); if (mb) mb.textContent = (qs('.nav.open') ? t().menuClose : t().menu);
    qsa('.js-loc').forEach(function (el) { el.textContent = tx(C.location); });
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  /* ---------- Header / footer ---------- */
  function span(fr, en) { return '<span data-fr="' + esc(fr) + '" data-en="' + esc(en) + '">' + esc(fr) + '</span>'; }

  function buildChrome() {
    var page = document.body.getAttribute('data-page') || '';
    var nav = [
      ['about', '/a-propos', 'À propos', 'About'],
      ['career', '/parcours', 'Parcours', 'Career'],
      ['publications', '/publications', 'Publications', 'Publications'],
      ['engagements', '/engagements', 'Engagements', 'Commitments'],
      ['services', '/services', 'Dirigeants', 'For executives'],
      ['contact', '/contact', 'Contact', 'Contact']
    ];
    var links = nav.map(function (n) {
      return '<a href="' + n[1] + '"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + span(n[2], n[3]) + '</a>';
    }).join('');
    var head =
      '<a class="skip" href="#contenu">' + span('Aller au contenu', 'Skip to content') + '</a>' +
      '<header class="site-header"><div class="container bar">' +
      '<a class="brand" href="/"><img class="brand-img" src="/assets/img/photo-abdel-diaby-rond.jpg" alt="" width="40" height="40" onerror="this.style.display=\'none\'"><span>Abdel Diaby Ousmane</span></a>' +
      '<nav id="nav" class="nav" aria-label="Navigation principale" data-aria-fr="Navigation principale" data-aria-en="Main navigation">' + links + '</nav>' +
      '<div class="lang" role="group" aria-label="Langue" data-aria-fr="Langue" data-aria-en="Language">' +
      '<button type="button" class="lang-btn" data-lang="fr" lang="fr" aria-label="Français">FR</button>' +
      '<button type="button" class="lang-btn" data-lang="en" lang="en" aria-label="English">EN</button></div>' +
      '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '</div></header>';
    document.body.insertAdjacentHTML('afterbegin', head);

    var foot =
      '<footer class="site-footer"><div class="container"><div class="foot-grid">' +
      '<div><div class="foot-name">Abdel Diaby Ousmane</div><p>' + span('Analyses, recherches et points de vue sur la finance, le leadership et la transformation digitale.', 'Analyses, research and viewpoints on finance, leadership and digital transformation.') + '</p></div>' +
      '<div><strong>' + span('Navigation', 'Navigation') + '</strong><ul>' +
      nav.map(function (n) { return '<li><a href="' + n[1] + '">' + span(n[2], n[3]) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><strong>Contact</strong><ul>' +
      '<li><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></li>' +
      '<li><a href="' + esc(C.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a></li>' +
      '<li class="js-loc"></li></ul></div></div>' +
      '<p class="legal">© 2026 Abdel Diaby Ousmane. ' + span('Les opinions exprimées ici sont personnelles et n’engagent aucun employeur.', 'The views expressed here are personal and do not represent any employer.') + '</p>' +
      '</div></footer>';
    document.body.insertAdjacentHTML('beforeend', foot);

    qsa('.lang-btn').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); }); });
    var mb = qs('.menu-btn'), nv = qs('#nav');
    mb.addEventListener('click', function () {
      var open = nv.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
      mb.textContent = open ? t().menuClose : t().menu;
    });
    qsa('#nav a').forEach(function (a) { a.addEventListener('click', function () { nv.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); mb.textContent = t().menu; }); });
  }

  /* ---------- Markdown léger ---------- */
  function inline(s) {
    return s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  }
  function md(src) {
    var blocks = esc(src.replace(/\r/g, '')).split(/\n{2,}/), out = [];
    blocks.forEach(function (b) {
      b = b.trim(); if (!b) return;
      var lines = b.split('\n');
      if (/^## /.test(b)) out.push('<h2>' + inline(b.slice(3)) + '</h2>');
      else if (/^### /.test(b)) out.push('<h3>' + inline(b.slice(4)) + '</h3>');
      else if (lines.every(function (l) { return /^- /.test(l); })) out.push('<ul>' + lines.map(function (l) { return '<li>' + inline(l.slice(2)) + '</li>'; }).join('') + '</ul>');
      else if (/^&gt; /.test(b)) out.push('<blockquote>' + inline(b.replace(/^&gt; /gm, '')) + '</blockquote>');
      else out.push('<p>' + inline(lines.join(' ')) + '</p>');
    });
    return out.join('\n');
  }

  /* ---------- Publications ---------- */
  var indexP;
  function getIndex() {
    if (!indexP) indexP = fetch('/content/articles/index.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('index'); return r.json(); });
    return indexP;
  }
  function fmtDate(d) {
    if (!d) return '';
    var loc = lang === 'fr' ? 'fr-FR' : 'en-GB';
    try {
      if (/^\d{4}-\d{2}$/.test(d)) return new Date(d + '-01T00:00:00').toLocaleDateString(loc, { year: 'numeric', month: 'long' });
      return new Date(d + 'T00:00:00').toLocaleDateString(loc, { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) { return d; }
  }
  function card(a) {
    var meta = fmtDate(a.date);
    return '<article class="card"><span class="tag">' + esc(t().cat[a.category] || a.category) + '</span>' +
      '<h3><a href="/publications/' + esc(a.slug) + '">' + esc(tx(a.title)) + '</a></h3>' +
      '<p>' + esc(tx(a.excerpt)) + '</p>' +
      (meta ? '<p class="meta">' + esc(meta) + '</p>' : '') +
      '<p class="meta"><a href="/publications/' + esc(a.slug) + '">' + esc(t().read) + ' →</a></p></article>';
  }

  function initRecent() {
    var box = qs('#recent'); if (!box) return;
    function draw(list) { box.innerHTML = list.slice(0, 3).map(card).join('') || '<p class="empty">' + esc(t().empty) + '</p>'; }
    getIndex().then(function (list) { draw(list); document.addEventListener('langchange', function () { draw(list); }); })
      .catch(function () { box.innerHTML = '<p class="empty">' + esc(t().loadErr) + '</p>'; });
  }

  function initList() {
    var box = qs('#list'), chips = qs('#chips'); if (!box) return;
    var current = (location.hash || '').replace('#', '');
    if (CATS.indexOf(current) < 0) current = 'all';
    getIndex().then(function (list) {
      function draw() {
        var counts = { all: list.length };
        CATS.forEach(function (c) { counts[c] = list.filter(function (a) { return a.category === c; }).length; });
        chips.innerHTML = ['all'].concat(CATS).map(function (c) {
          var label = c === 'all' ? t().all : t().cat[c];
          return '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (c === current) + '">' + esc(label) + ' (' + counts[c] + ')</button>';
        }).join('');
        qsa('.chip', chips).forEach(function (b) { b.addEventListener('click', function () { current = b.getAttribute('data-cat'); history.replaceState(null, '', current === 'all' ? location.pathname : '#' + current); draw(); }); });
        var shown = current === 'all' ? list : list.filter(function (a) { return a.category === current; });
        box.innerHTML = shown.length ? shown.map(card).join('') : '<p class="empty" style="grid-column:1/-1">' + esc(t().empty) + '</p>';
      }
      draw(); document.addEventListener('langchange', draw);
    }).catch(function () { box.innerHTML = '<p class="empty" style="grid-column:1/-1">' + esc(t().loadErr) + '</p>'; });
  }

  function copyText(text, statusEl) {
    function done(ok) { statusEl.textContent = ok ? t().copied : t().copyErr; }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); return; }
    var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(ok);
  }

  function initArticle() {
    var box = qs('#article'); if (!box) return;
    var slug = new URLSearchParams(location.search).get('slug');
    if (!slug) { var m = location.pathname.match(/\/publications\/([^\/]+)\/?$/); if (m) slug = decodeURIComponent(m[1]); }
    if (!slug || !/^[a-z0-9-]+$/.test(slug)) { box.innerHTML = '<p class="empty">' + esc(t().notFound) + '</p>'; return; }
    var meta, bodies = {};
    function fetchBody(l) {
      if (bodies[l] !== undefined) return Promise.resolve(bodies[l]);
      return fetch('/content/articles/' + slug + '.' + l + '.md', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : null; }).catch(function () { return null; }).then(function (txt) { bodies[l] = txt; return txt; });
    }
    function draw() {
      fetchBody(lang).then(function (body) {
        var fb = false;
        if (body === null) { fb = true; return fetchBody('fr').then(function (b) { return [b, fb]; }); }
        return [body, fb];
      }).then(function (res) {
        var body = res[0], fb = res[1];
        if (body === null) { box.innerHTML = '<p class="empty">' + esc(t().notFound) + '</p>'; return; }
        var words = body.split(/\s+/).length, mins = Math.max(1, Math.round(words / 200));
        var title = tx(meta.title), url = location.origin + '/publications/' + slug;
        document.title = title + ' — Abdel Diaby Ousmane';
        var shareText = title + '\n\n' + tx(meta.excerpt) + '\n\n' + url;
        var date = fmtDate(meta.date);
        box.innerHTML =
          '<p><a href="/publications">' + esc(t().back) + '</a></p>' +
          '<header class="article-head"><span class="tag">' + esc(t().cat[meta.category] || meta.category) + '</span><h1>' + esc(title) + '</h1>' +
          '<p class="meta">' + (date ? esc(date) + ' · ' : '') + mins + esc(t().min) + '</p>' +
          (fb ? '<p class="note">' + esc(t().fallback) + '</p>' : '') + '</header>' +
          '<div class="prose">' + md(body) + '</div>' +
          '<section class="share" aria-labelledby="sh"><h2 id="sh">' + esc(t().shareTitle) + '</h2><div class="actions">' +
          '<a class="btn btn-primary btn-small" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url) + '">' + esc(t().shareLi) + '</a>' +
          '<button type="button" class="btn btn-ghost btn-small" id="cp-text">' + esc(t().copyText) + '</button>' +
          '<button type="button" class="btn btn-ghost btn-small" id="cp-link">' + esc(t().copyLink) + '</button></div>' +
          '<p class="form-status" id="cp-status" role="status" aria-live="polite"></p></section>' +
          '<div class="author"><img src="/assets/img/photo-abdel-diaby-rond.jpg" alt="" width="64" height="64" onerror="this.style.display=\'none\'"><p><strong>' + esc(t().by) + '</strong><br>' + esc(t().byline) + '</p></div>';
        var st = qs('#cp-status');
        qs('#cp-text').addEventListener('click', function () { copyText(shareText, st); });
        qs('#cp-link').addEventListener('click', function () { copyText(url, st); });
      });
    }
    getIndex().then(function (list) {
      meta = list.filter(function (a) { return a.slug === slug; })[0];
      if (!meta) { box.innerHTML = '<p class="empty">' + esc(t().notFound) + '</p>'; return; }
      draw(); document.addEventListener('langchange', draw);
    }).catch(function () { box.innerHTML = '<p class="empty">' + esc(t().loadErr) + '</p>'; });
  }

  /* ---------- Formulaires (Netlify Forms) ---------- */
  function initForms() {
    qsa('form[data-form]').forEach(function (form) {
      var status = qs('.form-status', form), kind = form.getAttribute('data-form');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        var hp = form.elements['bot-field']; if (hp && hp.value) return;
        status.className = 'form-status'; status.textContent = t().sending;
        var body = new URLSearchParams(new FormData(form)).toString();
        fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
          .then(function (r) { if (!r.ok) throw new Error('http'); status.className = 'form-status ok'; status.textContent = t().ok[kind]; form.reset(); })
          .catch(function () {
            status.className = 'form-status err';
            status.innerHTML = esc(t().err) + '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>.';
          });
      });
    });
  }

  /* ---------- Recherche + galerie (optionnels) ---------- */
  function initOptional() {
    var r = qs('#research');
    if (r && C.research) {
      r.hidden = false;
      var drawR = function () { qs('#research-title', r).textContent = tx(C.research.title); qs('#research-body', r).textContent = tx(C.research.summary); };
      drawR(); document.addEventListener('langchange', drawR);
    }
    var g = qs('#gallery');
    if (g) {
      fetch('/content/gallery.json', { cache: 'no-cache' }).then(function (x) { return x.ok ? x.json() : []; }).catch(function () { return []; }).then(function (items) {
        if (!items.length) return;
        g.hidden = false;
        var grid = qs('.gallery', g);
        var drawG = function () {
          grid.innerHTML = items.map(function (it) {
            return '<figure><img src="' + esc(it.src) + '" alt="' + esc(tx(it.alt) || t().galleryAlt) + '" loading="lazy">' + (it.caption ? '<figcaption>' + esc(tx(it.caption)) + '</figcaption>' : '') + '</figure>';
          }).join('');
        };
        drawG(); document.addEventListener('langchange', drawG);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildChrome();
    qsa('img[data-optional]').forEach(function (im) { im.addEventListener('error', function () { im.style.display = 'none'; }); });
    initForms(); initRecent(); initList(); initArticle(); initOptional();
    applyLang(getLang());
  });
})();
