(function () {
  'use strict';

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];
  var PHOTOS = window.PHOTOS || [];
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Fill in your details everywhere ---------- */
  document.querySelectorAll('[data-fill]').forEach(function (node) {
    var key = node.getAttribute('data-fill');
    if (key === 'email') { node.textContent = SITE.email; if (node.tagName === 'A') node.href = 'mailto:' + SITE.email; }
    else if (key === 'mailto') { if (node.tagName === 'A') node.href = 'mailto:' + SITE.email; }
    else if (key === 'linkedin' || key === 'resumePdf') { if (node.tagName === 'A') node.href = SITE[key]; }
    else if (SITE[key]) { node.textContent = SITE[key]; }
  });
  if (SITE.name) {
    var pageTitle = document.body.getAttribute('data-title');
    document.title = pageTitle ? pageTitle + ' | ' + SITE.name : SITE.name;
  }
  var yearEl = $('year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Toast, copy, print ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1900);
  }
  function copyEmail() {
    try { navigator.clipboard.writeText(SITE.email).then(function () { toast('Email address copied'); }, function () { toast(SITE.email); }); }
    catch (e) { toast(SITE.email); }
  }
  document.querySelectorAll('[data-copy-email]').forEach(function (b) { b.addEventListener('click', copyEmail); });
  document.querySelectorAll('[data-print]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });

  /* ---------- Projects ---------- */
  function fileType(path) { var m = /\.([a-z0-9]+)$/i.exec(path || ''); return m ? m[1].toUpperCase() : 'File'; }
  /* A project's files as a list (also accepts a single file: 'path' for older entries). */
  function projectFiles(p) {
    if (p.files && p.files.length) return p.files;
    return p.file ? [{ label: 'Project file', path: p.file }] : [];
  }

  /* opts.onTag: function(tag) makes tags filter buttons; otherwise tags link to the projects page. opts.showYear: show the year next to the title. */
  function projectItem(p, opts) {
    opts = opts || {};
    var li = el('li');
    var box = el('div', 'project');
    var left = el('div');
    var h = el('h3', null, p.title);
    if (opts.showYear !== false && p.year) h.appendChild(el('span', 'meta', String(p.year)));
    if (p.team) h.appendChild(el('span', 'meta', p.team));
    var tg = el('div', 'tags');
    (p.tags || []).forEach(function (t) {
      var tagEl;
      if (opts.onTag) { tagEl = el('button', 'tag', t); tagEl.type = 'button'; tagEl.setAttribute('aria-label', 'Show ' + t + ' projects'); tagEl.addEventListener('click', function () { opts.onTag(t); }); }
      else { tagEl = el('a', 'tag', t); tagEl.href = 'projects.html?tag=' + encodeURIComponent(t); tagEl.setAttribute('aria-label', 'Show ' + t + ' projects'); }
      tg.appendChild(tagEl);
    });
    left.appendChild(h); left.appendChild(el('p', null, p.desc)); left.appendChild(tg);

    var fileList = el('div', 'files');
    var pfiles = projectFiles(p);
    if (!pfiles.length) { fileList.appendChild(el('span', 'soon', 'Files coming soon')); }
    pfiles.forEach(function (f) {
      var a = el('a', 'link', f.label + ' (' + fileType(f.path) + ')');
      a.href = f.path;
      if (f.open) { a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'Open ' + f.label + ' for ' + p.title + ' in a new tab'); }
      else { a.setAttribute('download', ''); a.setAttribute('aria-label', 'Download ' + f.label + ' for ' + p.title); }
      fileList.appendChild(a);
    });

    if (p.image) {
      var im = el('img', 'thumb'); im.src = p.image; im.alt = p.imageAlt || ''; im.loading = 'lazy';
      im.addEventListener('error', function () { im.remove(); box.classList.remove('has-thumb'); });
      box.classList.add('has-thumb'); box.appendChild(im);
    }
    box.appendChild(left); box.appendChild(fileList); li.appendChild(box);
    return li;
  }

  document.querySelectorAll('[data-projects]').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit'), 10);
    (limit ? PROJECTS.slice(0, limit) : PROJECTS).forEach(function (p) { list.appendChild(projectItem(p)); });
  });

  var filters = $('filters'), plist = $('project-list'), count = $('count'), find = $('find');
  if (filters && plist) {
    var tags = ['All'];
    PROJECTS.forEach(function (p) { (p.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
    var activeTag = 'All', query = '', view = 'list';
    try { if (localStorage.getItem('projectView') === 'timeline') view = 'timeline'; } catch (e) {}
    var fromUrl = new URLSearchParams(window.location.search).get('tag');
    if (fromUrl && tags.indexOf(fromUrl) >= 0) activeTag = fromUrl;

    tags.forEach(function (t) {
      var b = el('button', 'chip', t); b.type = 'button';
      b.addEventListener('click', function () { activeTag = t; draw(); });
      filters.appendChild(b);
    });
    var viewBtns = document.querySelectorAll('[data-view]');
    viewBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        view = b.getAttribute('data-view');
        try { localStorage.setItem('projectView', view); } catch (e) {}
        draw();
      });
    });

    var matches = function (p) {
      var okTag = activeTag === 'All' || (p.tags || []).indexOf(activeTag) >= 0;
      var hay = (p.title + ' ' + p.desc + ' ' + (p.tags || []).join(' ')).toLowerCase();
      return okTag && (!query || hay.indexOf(query) >= 0);
    };
    var setTag = function (t) { activeTag = t; draw(); };

    function draw() {
      Array.prototype.forEach.call(filters.children, function (b) { b.setAttribute('aria-pressed', b.textContent === activeTag ? 'true' : 'false'); });
      viewBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === view ? 'true' : 'false'); });
      plist.innerHTML = '';
      plist.classList.toggle('timeline', view === 'timeline');
      var shown = PROJECTS.filter(matches);

      if (view === 'timeline') {
        var years = [];
        shown.forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
        years.sort(function (a, b) { return b - a; });
        years.forEach(function (y) {
          var g = el('li', 'tl-group'); g.appendChild(el('p', 'tl-year', String(y)));
          var body = el('ul', 'tl-body');
          shown.filter(function (p) { return p.year === y; }).forEach(function (p) { body.appendChild(projectItem(p, { onTag: setTag, showYear: false })); });
          g.appendChild(body); plist.appendChild(g);
        });
      } else {
        shown.forEach(function (p) { plist.appendChild(projectItem(p, { onTag: setTag })); });
      }

      if (!shown.length) {
        var li = el('li', 'empty'); li.appendChild(document.createTextNode('No projects match. '));
        var clear = el('button', 'link', 'Clear filters'); clear.type = 'button';
        clear.addEventListener('click', function () { activeTag = 'All'; query = ''; find.value = ''; draw(); });
        li.appendChild(clear); plist.appendChild(li);
      }
      count.textContent = (activeTag === 'All' && !query)
        ? PROJECTS.length + ' projects'
        : 'Showing ' + shown.length + ' of ' + PROJECTS.length + ' projects';
    }
    find.addEventListener('input', function () { query = find.value.trim().toLowerCase(); draw(); });
    draw();
  }

  /* ---------- Photos ---------- */
  function photoTile(p, i, asLink) {
    var t = asLink ? el('a', 'tile') : el('button', 'tile');
    if (asLink) { t.href = 'about.html#travel'; t.setAttribute('aria-label', 'Travel photo: ' + p.place); }
    else { t.type = 'button'; t.setAttribute('aria-label', 'Open photo: ' + p.place); if (p.size) t.classList.add(p.size); }
    var img = el('img'); img.alt = p.alt || ''; img.loading = 'lazy'; img.src = p.src; if (p.pos) img.style.objectPosition = p.pos;
    img.addEventListener('error', function () { img.remove(); t.classList.add('ph', 'ph-' + (i % 4)); t.dataset.missing = '1'; });
    var cap = el('span', 'cap'); cap.appendChild(el('strong', null, p.place)); if (p.year) cap.appendChild(el('small', null, String(p.year)));
    t.appendChild(img); t.appendChild(cap);
    return t;
  }

  document.querySelectorAll('[data-photo-strip]').forEach(function (strip) {
    var limit = parseInt(strip.getAttribute('data-limit'), 10) || 3;
    PHOTOS.slice(0, limit).forEach(function (p, i) { strip.appendChild(photoTile(p, i, true)); });
  });

  var portrait = $('portrait');
  if (portrait) {
    var showInitials = function () {
      portrait.innerHTML = '';
      var ph = el('div', 'portrait-ph'); ph.setAttribute('aria-hidden', 'true'); ph.appendChild(el('span', null, SITE.initials || ''));
      portrait.appendChild(ph);
    };
    if (SITE.photo) {
      var pim = el('img'); pim.src = SITE.photo; pim.alt = SITE.photoAlt || (SITE.name + ' portrait');
      pim.addEventListener('error', showInitials); portrait.appendChild(pim);
    } else { showInitials(); }
  }

  var gallery = $('gallery'), lb = $('lightbox');
  if (gallery && PHOTOS.length) {
    var tiles = PHOTOS.map(function (p, i) {
      var t = photoTile(p, i, false);
      t.addEventListener('click', function () { openViewer(i); });
      gallery.appendChild(t); return t;
    });

    var stat = $('gallery-stat');
    if (stat && PHOTOS.every(function (p) { return p.country; })) {
      var uniq = function (key) { var seen = {}; PHOTOS.forEach(function (p) { seen[p[key]] = 1; }); return Object.keys(seen).length; };
      var nPlaces = uniq('place'), nCountries = uniq('country');
      stat.textContent = nPlaces + (nPlaces === 1 ? ' place' : ' places') + ' across ' + nCountries + (nCountries === 1 ? ' country' : ' countries');
    }

    if (lb) {
      var cur = 0, vImg = $('lb-img'), vPh = $('lb-ph'), vCap = $('lb-cap');
      var show = function (i) {
        cur = (i + PHOTOS.length) % PHOTOS.length;
        var p = PHOTOS[cur];
        if (tiles[cur].dataset.missing === '1') {
          vImg.hidden = true; vPh.hidden = false; vPh.className = 'lb-ph ph-' + (cur % 4); vPh.textContent = p.place;
        } else {
          vPh.hidden = true; vImg.hidden = false; vImg.src = p.src; vImg.alt = p.alt || p.place;
        }
        vCap.innerHTML = '';
        vCap.appendChild(el('strong', null, p.place + (p.year ? ', ' + p.year : '')));
        if (p.caption) vCap.appendChild(el('span', null, p.caption));
      };
      var openViewer = function (i) { show(i); if (!lb.open) lb.showModal(); };
      $('lb-prev').addEventListener('click', function () { show(cur - 1); });
      $('lb-next').addEventListener('click', function () { show(cur + 1); });
      $('lb-close').addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
      lb.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
      });
      var sx0 = null;
      lb.addEventListener('touchstart', function (e) { sx0 = e.changedTouches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        if (sx0 === null) return;
        var dx = e.changedTouches[0].clientX - sx0; sx0 = null;
        if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
      }, { passive: true });
    } else {
      var openViewer = function () {};
    }
  }

  /* ---------- Quick search (Ctrl K / Cmd K) ---------- */
  var dlg = $('palette'), input = $('palette-input'), results = $('palette-list');
  if (dlg && input && results) {
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    var hint = $('kbd-hint'); if (hint) hint.textContent = isMac ? '⌘K' : 'Ctrl K';
    var go = function (url) { return function () { window.location.href = url; }; };
    var tagNames = [];
    PROJECTS.forEach(function (p) { (p.tags || []).forEach(function (t) { if (tagNames.indexOf(t) < 0) tagNames.push(t); }); });

    var actions = [
      { label: 'Home', hint: 'Page', run: go('index.html') },
      { label: 'About', hint: 'Page', run: go('about.html') },
      { label: 'Travel photos', hint: 'Page', run: go('about.html#travel') },
      { label: 'Resume', hint: 'Page', run: go('resume.html') },
      { label: 'Projects', hint: 'Page', run: go('projects.html') },
      { label: 'Download resume (PDF)', hint: 'Action', run: go(SITE.resumePdf) },
      { label: 'Copy email address', hint: 'Action', run: copyEmail },
      { label: 'Open LinkedIn', hint: 'Action', run: function () { window.open(SITE.linkedin, '_blank', 'noopener'); } }
    ].concat(tagNames.map(function (t) {
      return { label: t + ' projects', hint: 'Filter', run: go('projects.html?tag=' + encodeURIComponent(t)) };
    })).concat(PROJECTS.reduce(function (acc, p) {
      projectFiles(p).forEach(function (f) {
        acc.push({
          label: p.title + ': ' + f.label, hint: f.open ? 'Open file' : 'Download file',
          run: f.open ? function () { window.open(f.path, '_blank', 'noopener'); } : go(f.path)
        });
      });
      return acc;
    }, []));

    var list = [], active = 0;
    var render = function () {
      var q = input.value.trim().toLowerCase();
      list = actions.filter(function (a) { return !q || (a.label + ' ' + a.hint).toLowerCase().indexOf(q) >= 0; });
      if (active >= list.length) active = 0;
      results.innerHTML = '';
      if (!list.length) {
        var n = el('li', 'none', 'No matches. Try a page name, a tag or a project title.'); n.setAttribute('role', 'presentation');
        results.appendChild(n); input.removeAttribute('aria-activedescendant'); return;
      }
      list.forEach(function (a, i) {
        var li = el('li'); li.id = 'opt-' + i; li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', i === active ? 'true' : 'false');
        li.appendChild(el('span', null, a.label)); li.appendChild(el('small', null, a.hint));
        li.addEventListener('mousemove', function () { if (active !== i) { active = i; mark(); } });
        li.addEventListener('click', function () { choose(i); });
        results.appendChild(li);
      });
      input.setAttribute('aria-activedescendant', 'opt-' + active);
    };
    var mark = function () {
      Array.prototype.forEach.call(results.children, function (li, i) { li.setAttribute('aria-selected', i === active ? 'true' : 'false'); });
      input.setAttribute('aria-activedescendant', 'opt-' + active);
      var cur2 = results.children[active]; if (cur2 && cur2.scrollIntoView) cur2.scrollIntoView({ block: 'nearest' });
    };
    var choose = function (i) { var a = list[i]; if (!a) return; dlg.close(); a.run(); };
    var openPalette = function () { if (dlg.open) return; input.value = ''; active = 0; render(); dlg.showModal(); input.focus(); };
    input.addEventListener('input', function () { active = 0; render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (list.length) { active = (active + 1) % list.length; mark(); } }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (list.length) { active = (active - 1 + list.length) % list.length; mark(); } }
      else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    var openBtn = $('open-palette'); if (openBtn) openBtn.addEventListener('click', openPalette);
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : openPalette(); }
    });
  }

  /* ---------- Home hero: glow and a name that swells near the pointer ---------- */
  var hero = document.querySelector('.hero');
  var h1 = hero && hero.querySelector('h1');
  if (hero && h1 && !reduceMotion) {
    var fullName = h1.textContent;
    h1.setAttribute('aria-label', fullName);
    h1.textContent = '';
    var letters = [];
    var words = fullName.split(' ');
    words.forEach(function (word, wi) {
      var w = el('span', 'word'); w.setAttribute('aria-hidden', 'true');
      Array.from(word).forEach(function (c) { var s = el('span', 'ch', c); w.appendChild(s); letters.push(s); });
      h1.appendChild(w);
      if (wi < words.length - 1) h1.appendChild(document.createTextNode(' '));
    });

    var CREAM = [247, 242, 231], GOLD = [220, 197, 149];
    var level = letters.map(function () { return 0; });
    var pulse = letters.map(function () { return 0; });
    var px = null, py = null, running = false, RADIUS = 230, GROW = 0.24;

    var startLoop = function () { if (!running) { running = true; requestAnimationFrame(frame); } };
    var frame = function () {
      var busy = false;
      letters.forEach(function (s, i) {
        var target = pulse[i];
        if (px !== null) {
          var r = s.getBoundingClientRect();
          var dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2);
          var t = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / RADIUS);
          target = Math.max(target, t * t * (3 - 2 * t));
        }
        level[i] += (target - level[i]) * 0.16;
        if (Math.abs(target - level[i]) > 0.002) busy = true;
        var k = level[i];
        s.style.transform = k < 0.004 ? '' : 'scale(' + (1 + GROW * k).toFixed(3) + ') translateY(' + (-k * 4).toFixed(2) + 'px)';
        s.style.color = k < 0.004 ? '' : 'rgb(' + [0, 1, 2].map(function (n) { return Math.round(CREAM[n] + (GOLD[n] - CREAM[n]) * k); }).join(',') + ')';
      });
      if (busy || px !== null) requestAnimationFrame(frame); else running = false;
    };
    hero.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY;
      var hr = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - hr.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - hr.top) + 'px');
      startLoop();
    });
    hero.addEventListener('pointerleave', function () { px = null; py = null; startLoop(); });

    var wave = function () {
      letters.forEach(function (s, i) {
        setTimeout(function () { pulse[i] = 1; startLoop(); setTimeout(function () { pulse[i] = 0; startLoop(); }, 260); }, i * 75);
      });
    };
    setTimeout(wave, 900);
    h1.addEventListener('click', wave);
  }

  /* ---------- Home hero: simulated portfolios and the efficient frontier ---------- */
  var cv = $('frontier-canvas');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d'), box = $('frontier'), tip = $('frontier-tip'), again = $('frontier-again');
    var ASSETS = ['Treasuries', 'Credit', 'Large cap', 'International', 'Small cap', 'Emerging'];
    var MU = [0.035, 0.05, 0.085, 0.09, 0.105, 0.12];
    var SIG = [0.05, 0.08, 0.15, 0.17, 0.21, 0.25];
    var RHO = 0.3, RF = 0.02, N_POINTS = 2600;
    var PAD = { l: 46, r: 14, t: 12, b: 40 };
    var X0 = 0.04, X1 = 0.27, Y0 = 0.03, Y1 = 0.13;
    var BUCKETS = ['rgba(110,134,200,0.40)', 'rgba(140,155,200,0.48)', 'rgba(180,176,185,0.58)', 'rgba(212,192,150,0.75)', 'rgba(236,214,164,0.95)'];
    var W = 0, H = 0, dpr = 1, pts = [], env = [], best = null, hot = null, prog = 1, raf = 0, startT = 0, seedN = 20261203;
    var DUR = 3000;

    var rng = function (a) {
      return function () {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        var t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    };
    var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
    var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
    var sx = function (v) { return PAD.l + (v - X0) / (X1 - X0) * (W - PAD.l - PAD.r); };
    var sy = function (r) { return H - PAD.b - (r - Y0) / (Y1 - Y0) * (H - PAD.t - PAD.b); };

    var generate = function (seed) {
      var r = rng(seed), n = MU.length;
      pts = [];
      for (var k = 0; k < N_POINTS; k++) {
        var idx = [], w = [], sum = 0, i, j;
        for (i = 0; i < n; i++) { idx.push(i); w.push(0); }
        if (r() < 0.45) { idx.sort(function () { return r() - 0.5; }); idx = idx.slice(0, 2 + Math.floor(r() * 2)); }
        idx.forEach(function (q) { w[q] = Math.pow(-Math.log(1 - r()), 1.4); sum += w[q]; });
        var ret = 0, v = 0;
        for (i = 0; i < n; i++) {
          w[i] /= sum; ret += w[i] * MU[i];
          for (j = 0; j < n; j++) v += w[i] * w[j] * SIG[i] * SIG[j] * (i === j ? 1 : RHO);
        }
        var vol = Math.sqrt(v);
        pts.push({ w: w, ret: ret, vol: vol, sh: (ret - RF) / vol, b: 0 });
      }
      var shMin = Infinity, shMax = -Infinity, minV = Infinity;
      pts.forEach(function (p) { shMin = Math.min(shMin, p.sh); shMax = Math.max(shMax, p.sh); minV = Math.min(minV, p.vol); if (!best || p.sh > best.sh) best = p; });
      best = pts.reduce(function (a, b) { return b.sh > a.sh ? b : a; });
      pts.forEach(function (p) { p.b = Math.min(4, Math.floor((p.sh - shMin) / (shMax - shMin) * 5)); });

      var BIN = 0.005, bins = {};
      pts.forEach(function (p) { var b = Math.floor((p.vol - minV) / BIN); if (!bins[b] || p.ret > bins[b].ret) bins[b] = p; });
      var keys = Object.keys(bins).map(Number).sort(function (a, b) { return a - b; });
      var top = -1; env = [];
      keys.forEach(function (k2) { var p = bins[k2]; if (p.ret > top) { top = p.ret; env.push({ vol: p.vol, ret: p.ret }); } });
      env = env.map(function (e, i, a) {
        return (i === 0 || i === a.length - 1) ? e : { vol: (a[i - 1].vol + e.vol * 2 + a[i + 1].vol) / 4, ret: (a[i - 1].ret + e.ret * 2 + a[i + 1].ret) / 4 };
      });
      hot = null; hideTip();
    };

    var outlined = function (text, x, y, align) {
      ctx.textAlign = align; ctx.lineWidth = 3; ctx.strokeStyle = '#0A1F44'; ctx.strokeText(text, x, y);
      ctx.fillStyle = '#F7F2E7'; ctx.fillText(text, x, y);
    };

    var draw = function () {
      if (!W) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.font = '11px "Public Sans", system-ui, sans-serif'; ctx.textBaseline = 'middle'; ctx.lineWidth = 1;

      [0.04, 0.06, 0.08, 0.10, 0.12].forEach(function (rv) {
        var y = Math.round(sy(rv)) + 0.5;
        ctx.strokeStyle = 'rgba(247,242,231,0.08)'; ctx.beginPath(); ctx.moveTo(PAD.l, y); ctx.lineTo(W - PAD.r, y); ctx.stroke();
        ctx.fillStyle = 'rgba(247,242,231,0.55)'; ctx.textAlign = 'right'; ctx.fillText(Math.round(rv * 100) + '%', PAD.l - 8, y);
      });
      [0.05, 0.10, 0.15, 0.20, 0.25].forEach(function (v) {
        ctx.fillStyle = 'rgba(247,242,231,0.55)'; ctx.textAlign = 'center'; ctx.fillText(Math.round(v * 100) + '%', sx(v), H - PAD.b + 14);
      });
      ctx.strokeStyle = 'rgba(247,242,231,0.35)';
      ctx.beginPath(); ctx.moveTo(PAD.l + 0.5, PAD.t); ctx.lineTo(PAD.l + 0.5, H - PAD.b + 0.5); ctx.lineTo(W - PAD.r, H - PAD.b + 0.5); ctx.stroke();
      ctx.fillStyle = 'rgba(247,242,231,0.7)'; ctx.textAlign = 'center'; ctx.fillText('Risk (volatility)', PAD.l + (W - PAD.l - PAD.r) / 2, H - 8);
      ctx.save(); ctx.translate(12, PAD.t + (H - PAD.t - PAD.b) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('Expected return', 0, 0); ctx.restore();

      var shown = Math.floor(pts.length * ease(clamp(prog / 0.55)));
      BUCKETS.forEach(function (col, b) {
        ctx.fillStyle = col; ctx.beginPath();
        for (var i = 0; i < shown; i++) {
          var p = pts[i]; if (p.b !== b) continue;
          var x = sx(p.vol), y = sy(p.ret); ctx.moveTo(x + 1.9, y); ctx.arc(x, y, 1.9, 0, 6.2832);
        }
        ctx.fill();
      });

      var lp = clamp((prog - 0.5) / 0.35);
      if (lp > 0 && env.length > 1) {
        var f = lp * (env.length - 1), fi = Math.floor(f);
        ctx.strokeStyle = '#DCC595'; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
        for (var i2 = 0; i2 <= fi; i2++) { var e = env[i2]; if (i2 === 0) ctx.moveTo(sx(e.vol), sy(e.ret)); else ctx.lineTo(sx(e.vol), sy(e.ret)); }
        if (fi < env.length - 1) { var a = env[fi], b2 = env[fi + 1], u = f - fi; ctx.lineTo(sx(a.vol + (b2.vol - a.vol) * u), sy(a.ret + (b2.ret - a.ret) * u)); }
        ctx.stroke(); ctx.lineWidth = 1;
        if (lp >= 1) { var le = env[Math.floor(0.62 * (env.length - 1))]; ctx.font = '12px "Public Sans", system-ui, sans-serif'; outlined('Efficient frontier', sx(le.vol) - 12, sy(le.ret) - 12, 'right'); }
      }

      var mp = clamp((prog - 0.85) / 0.15);
      if (mp > 0 && best) {
        var bx = sx(best.vol), by = sy(best.ret);
        ctx.fillStyle = '#DCC595'; ctx.strokeStyle = '#F7F2E7'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 3 + 4 * ease(mp), 0, 6.2832); ctx.fill(); ctx.stroke();
        if (mp > 0.6) { ctx.font = '12px "Public Sans", system-ui, sans-serif'; outlined('Max Sharpe ratio', bx + 12, by + 16, 'left'); }
      }

      if (hot) {
        var hx = sx(hot.vol), hy = sy(hot.ret);
        ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(247,242,231,0.4)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx, H - PAD.b); ctx.moveTo(hx, hy); ctx.lineTo(PAD.l, hy); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = '#F7F2E7'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hy, 7, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = '#F7F2E7'; ctx.beginPath(); ctx.arc(hx, hy, 3, 0, 6.2832); ctx.fill();
      }
    };

    /* Tooltip */
    var tRisk, tRet, tSharpe, tRows = [];
    var buildTip = function () {
      var stats = el('div', 'ft-stats');
      var mk = function (label) { var s = el('span'); s.appendChild(el('small', null, label)); var b = el('b'); s.appendChild(b); stats.appendChild(s); return b; };
      tRisk = mk('Risk'); tRet = mk('Return'); tSharpe = mk('Sharpe');
      tip.appendChild(stats);
      var rows = el('div', 'ft-rows');
      ASSETS.forEach(function (name) {
        var row = el('div', 'ft-row'); var bar = el('span', 'ft-bar'); var fill = el('i'); bar.appendChild(fill);
        var pct = el('span', 'ft-pct');
        row.appendChild(el('span', 'ft-name', name)); row.appendChild(bar); row.appendChild(pct); rows.appendChild(row);
        tRows.push({ row: row, fill: fill, pct: pct });
      });
      tip.appendChild(rows);
    };
    var hideTip = function () { if (tip) tip.hidden = true; };
    var showTip = function (p) {
      tRisk.textContent = (p.vol * 100).toFixed(1) + '%'; tRet.textContent = (p.ret * 100).toFixed(1) + '%'; tSharpe.textContent = p.sh.toFixed(2);
      tRows.forEach(function (r, i) {
        r.fill.style.width = (p.w[i] * 100).toFixed(0) + '%'; r.pct.textContent = Math.round(p.w[i] * 100) + '%';
        r.row.style.opacity = p.w[i] < 0.005 ? '0.4' : '1';
      });
      tip.hidden = false;
      var x = sx(p.vol), y = sy(p.ret), tw = tip.offsetWidth, th = tip.offsetHeight;
      var left = x + 16; if (left + tw > W - 4) left = x - tw - 16; if (left < 4) left = 4;
      var top = Math.max(4, Math.min(H - th - 4, y - th / 2));
      tip.style.left = left + 'px'; tip.style.top = top + 'px';
    };

    var pick = function (e) {
      if (prog < 0.99) return;
      var rc = cv.getBoundingClientRect(), mx = e.clientX - rc.left, my = e.clientY - rc.top;
      var found = null, bd = 28 * 28;
      var db = Math.pow(sx(best.vol) - mx, 2) + Math.pow(sy(best.ret) - my, 2);
      if (db < 16 * 16) { found = best; }
      else {
        for (var i = 0; i < pts.length; i++) {
          var d = Math.pow(sx(pts[i].vol) - mx, 2) + Math.pow(sy(pts[i].ret) - my, 2);
          if (d < bd) { bd = d; found = pts[i]; }
        }
      }
      if (found !== hot) { hot = found; draw(); }
      if (hot) showTip(hot); else hideTip();
    };
    cv.addEventListener('pointermove', pick);
    cv.addEventListener('pointerdown', pick);
    cv.addEventListener('pointerleave', function (e) { if (e.pointerType === 'touch') return; hot = null; hideTip(); draw(); });

    var size = function () {
      W = Math.max(280, Math.floor(box.clientWidth));
      H = Math.round(Math.min(430, Math.max(260, W * 0.78)));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      draw();
    };
    var run = function () {
      cancelAnimationFrame(raf);
      if (reduceMotion) { prog = 1; draw(); return; }
      prog = 0; startT = performance.now();
      var tick = function (now) {
        prog = Math.min(1, (now - startT) / DUR); draw();
        if (prog < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    buildTip();
    generate(seedN);
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(box); else window.addEventListener('resize', size);
    size();
    prog = 0; draw();
    setTimeout(run, 350);
    if (again) again.addEventListener('click', function () { seedN += 104729; generate(seedN); run(); });
  }
})();
