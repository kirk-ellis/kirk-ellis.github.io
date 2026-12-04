(function () {
  'use strict';

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Fill in your details everywhere ---------- */
  document.querySelectorAll('[data-fill]').forEach(function (el) {
    var key = el.getAttribute('data-fill');
    if (key === 'email') { el.textContent = SITE.email; if (el.tagName === 'A') el.href = 'mailto:' + SITE.email; }
    else if (key === 'mailto') { if (el.tagName === 'A') el.href = 'mailto:' + SITE.email; }
    else if (key === 'github' || key === 'linkedin') { if (el.tagName === 'A') el.href = SITE[key]; }
    else if (key === 'resumePdf') { if (el.tagName === 'A') el.href = SITE.resumePdf; }
    else if (SITE[key]) { el.textContent = SITE[key]; }
  });
  if (SITE.name) {
    var page = document.body.getAttribute('data-title');
    document.title = page ? page + ' | ' + SITE.name : SITE.name;
  }
  var year = $('year'); if (year) year.textContent = new Date().getFullYear();

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $('toast'); if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function copyEmail() {
    try { navigator.clipboard.writeText(SITE.email).then(function () { toast('Email address copied'); }, function () { toast(SITE.email); }); }
    catch (e) { toast(SITE.email); }
  }
  document.querySelectorAll('[data-copy-email]').forEach(function (b) { b.addEventListener('click', copyEmail); });
  document.querySelectorAll('[data-print]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });

  /* ---------- Project lists ---------- */
  function fileType(path) {
    var m = /\.([a-z0-9]+)$/i.exec(path || ''); return m ? m[1].toUpperCase() : 'File';
  }
  function projectItem(p) {
    var li = document.createElement('li');
    var box = document.createElement('div'); box.className = 'project';

    var left = document.createElement('div');
    var h = document.createElement('h3'); h.textContent = p.title;
    if (p.year) { var y = document.createElement('span'); y.className = 'meta'; y.textContent = p.year; h.appendChild(y); }
    var d = document.createElement('p'); d.textContent = p.desc;
    var tg = document.createElement('div'); tg.className = 'tags';
    (p.tags || []).forEach(function (t) { var s = document.createElement('span'); s.className = 'tag'; s.textContent = t; tg.appendChild(s); });
    left.appendChild(h); left.appendChild(d); left.appendChild(tg);

    var a = document.createElement('a');
    a.className = 'link get'; a.href = p.file; a.setAttribute('download', '');
    a.textContent = 'Download project file (' + fileType(p.file) + ')';
    a.setAttribute('aria-label', 'Download project file for ' + p.title);

    box.appendChild(left); box.appendChild(a); li.appendChild(box);
    return li;
  }

  document.querySelectorAll('[data-projects]').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit'), 10);
    var items = limit ? PROJECTS.slice(0, limit) : PROJECTS;
    items.forEach(function (p) { list.appendChild(projectItem(p)); });
  });

  /* Filter + search (projects page only) */
  var filters = $('filters'), plist = $('project-list'), count = $('count'), find = $('find');
  if (filters && plist) {
    var tags = ['All'];
    PROJECTS.forEach(function (p) { (p.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
    var activeTag = 'All', query = '';

    tags.forEach(function (t, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = t;
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () { activeTag = t; draw(); });
      filters.appendChild(b);
    });

    function matches(p) {
      var okTag = activeTag === 'All' || (p.tags || []).indexOf(activeTag) >= 0;
      var hay = (p.title + ' ' + p.desc + ' ' + (p.tags || []).join(' ')).toLowerCase();
      return okTag && (!query || hay.indexOf(query) >= 0);
    }
    function draw() {
      Array.prototype.forEach.call(filters.children, function (b) { b.setAttribute('aria-pressed', b.textContent === activeTag ? 'true' : 'false'); });
      plist.innerHTML = '';
      var shown = PROJECTS.filter(matches);
      shown.forEach(function (p) { plist.appendChild(projectItem(p)); });
      if (!shown.length) {
        var li = document.createElement('li'); li.className = 'empty';
        li.appendChild(document.createTextNode('No projects match. '));
        var clear = document.createElement('button'); clear.type = 'button'; clear.className = 'link'; clear.textContent = 'Clear filters';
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

  /* ---------- Quick search (Ctrl K / Cmd K) ---------- */
  var dlg = $('palette'), input = $('palette-input'), results = $('palette-list');
  if (dlg && input && results) {
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    var hint = $('kbd-hint'); if (hint) hint.textContent = isMac ? '⌘K' : 'Ctrl K';

    function open(url) { return function () { window.location.href = url; }; }
    var actions = [
      { label: 'Home', hint: 'Page', run: open('index.html') },
      { label: 'About', hint: 'Page', run: open('about.html') },
      { label: 'Resume', hint: 'Page', run: open('resume.html') },
      { label: 'Projects', hint: 'Page', run: open('projects.html') },
      { label: 'Download resume (PDF)', hint: 'Action', run: function () { window.location.href = SITE.resumePdf; } },
      { label: 'Copy email address', hint: 'Action', run: copyEmail }
    ].concat(PROJECTS.map(function (p) {
      return { label: p.title, hint: 'Download project', run: open(p.file) };
    }));

    var list = [], active = 0;
    function render() {
      var q = input.value.trim().toLowerCase();
      list = actions.filter(function (a) { return !q || (a.label + ' ' + a.hint).toLowerCase().indexOf(q) >= 0; });
      if (active >= list.length) active = 0;
      results.innerHTML = '';
      if (!list.length) {
        var n = document.createElement('li'); n.className = 'none'; n.setAttribute('role', 'presentation');
        n.textContent = 'No matches. Try a page name or a project title.'; results.appendChild(n);
        input.removeAttribute('aria-activedescendant'); return;
      }
      list.forEach(function (a, i) {
        var li = document.createElement('li'); li.id = 'opt-' + i; li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', i === active ? 'true' : 'false');
        var s = document.createElement('span'); s.textContent = a.label;
        var h = document.createElement('small'); h.textContent = a.hint;
        li.appendChild(s); li.appendChild(h);
        li.addEventListener('mousemove', function () { if (active !== i) { active = i; mark(); } });
        li.addEventListener('click', function () { choose(i); });
        results.appendChild(li);
      });
      input.setAttribute('aria-activedescendant', 'opt-' + active);
    }
    function mark() {
      Array.prototype.forEach.call(results.children, function (li, i) { li.setAttribute('aria-selected', i === active ? 'true' : 'false'); });
      input.setAttribute('aria-activedescendant', 'opt-' + active);
      var cur = results.children[active]; if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
    }
    function choose(i) { var a = list[i]; if (!a) return; dlg.close(); a.run(); }
    function openPalette() { if (dlg.open) return; input.value = ''; active = 0; render(); dlg.showModal(); input.focus(); }

    input.addEventListener('input', function () { active = 0; render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (list.length) { active = (active + 1) % list.length; mark(); } }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (list.length) { active = (active - 1 + list.length) % list.length; mark(); } }
      else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    var btn = $('open-palette'); if (btn) btn.addEventListener('click', openPalette);
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : openPalette(); }
    });
  }
})();
