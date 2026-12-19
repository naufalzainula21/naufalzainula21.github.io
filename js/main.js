(function () {
  'use strict';

  var GH_USER = 'naufalzainula21';
  var GH = 'https://github.com/' + GH_USER + '/';

  /* ---------- Projects (edit this list to update the Work section) ---------- */
  var PROJECTS = [
    {
      cat: 'data', label: 'Data pipeline', year: '2026',
      title: 'Bank Marketing Pipeline',
      desc: 'PySpark ETL that loads bank marketing and transaction data from Postgres and CSV into a Postgres warehouse, with modular extract/transform/load and timestamped logs.',
      tags: ['PySpark', 'JDBC', 'PostgreSQL'],
      repo: 'bank-marketing-data-pipeline'
    },
    {
      cat: 'data', label: 'Data pipeline', year: '2026',
      title: 'PacCafe ETL & Data Quality',
      desc: 'Consolidates a Postgres database and a Google Sheet into a star-schema warehouse (source → staging → warehouse), with a log database and failed rows stored in MinIO.',
      tags: ['Python', 'PostgreSQL', 'MinIO', 'Docker'],
      repo: 'paccafe_data_pipeline_week_4'
    },
    {
      cat: 'data', label: 'Data warehouse', year: '2026', wide: true,
      title: 'PacBook Data Warehouse',
      desc: 'Kimball dimensional model for a book retailer, separating OLTP from analytics with an automated ELT pipeline and documented test scenarios.',
      tags: ['Kimball', 'ELT', 'PostgreSQL'],
      repo: 'pacbook_optional_project'
    },
    {
      cat: 'data', label: 'Data warehouse design', year: '2026', wide: true,
      title: 'Olist E-Commerce Data Warehouse',
      desc: 'Kimball dimensional model for Brazil\'s largest online marketplace (about 100k orders, 2016–2018): three business processes, seven dimensions and four fact tables, tied together with a bus matrix.',
      tags: ['Kimball', 'Star schema', 'Bus matrix'],
      article: 'https://medium.com/@naufalzainula21/data-warehouse-design-for-olist-e-commerce-platform-732d8e72f904'
    },
    {
      cat: 'data', label: 'Database design', year: '2026', wide: true,
      title: 'Used Car Marketplace Database',
      desc: 'Normalised relational database for a used car marketplace, with complex SQL queries and Python-generated data. Final project, SQL course at Pacmann Academy.',
      tags: ['PostgreSQL', 'SQL', 'Python'],
      repo: 'used_car_marketplace',
      article: 'https://medium.com/@naufalzainula21/building-a-relational-database-for-a-used-car-marketplace-8c0aca06f409'
    },
    {
      cat: 'gis', label: 'Spatial analysis', year: '2026', wide: true,
      title: 'Housing Price & Volume — Indonesia',
      desc: 'Price gradients and listing concentration across 14 Indonesian cities, with a kecamatan-level deep dive into DKI Jakarta: choropleths, affordability index and MRT proximity premium.',
      tags: ['GeoPandas', 'Choropleth', 'EDA'],
      repo: 'housing_price_and_volume_indonesia'
    },
    {
      cat: 'gis', label: 'Mining dashboard', year: '2026', wide: true,
      title: 'Nickel Mining Operations Dashboard',
      desc: 'Self-contained dashboard modelled on my survey work in Morowali: production, ore flow, equipment and environmental monitoring in day / week / month views (generated sample data).',
      tags: ['Python', 'HTML/CSS/JS', 'Zero dependencies'],
      repo: 'mining-portfolio'
    },
    {
      cat: 'gis', label: 'Urban mobility', year: '2026', wide: true,
      title: 'NYC Citi Bike Analysis',
      desc: 'Urban mobility analysis of NYC Citi Bike trips: when and where people ride, mapped at station level.',
      tags: ['Python', 'GeoPandas', 'Folium'],
      repo: 'nyc-citibike-analysis',
      article: 'https://medium.com/@naufalzainula21/uncovering-nycs-bike-share-patterns-a-data-science-approach-to-urban-mobility-451d4e57be48'
    },
    {
      cat: 'gis', label: 'Bachelor thesis', year: '2024', wide: true,
      title: 'Land Value & the Al-Jabbar Mosque',
      desc: 'Identified land-price changes after the Al-Jabbar Mosque was built in Gedebage, Bandung, using the Hedonic Pricing Method. Institut Teknologi Bandung.',
      tags: ['Hedonic pricing', 'GIS', 'Urban planning']
    }
  ];

  var ICON_GH = '<svg viewBox="0 0 24 24" class="fill"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>';
  var ICON_MEDIUM = '<svg viewBox="0 0 24 24" class="fill"><circle cx="6.6" cy="12" r="5.6"/><ellipse cx="16" cy="12" rx="2.7" ry="5.3"/><ellipse cx="21.4" cy="12" rx="1.05" ry="4.7"/></svg>';
  var ICON_EXT = '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderProjects() {
    var root = document.getElementById('projects');
    root.innerHTML = PROJECTS.map(function (p) {
      var links = '';
      if (p.repo) links += '<a href="' + GH + p.repo + '" target="_blank" rel="noopener">' + ICON_GH + 'Code</a>';
      if (p.demo) links += '<a href="' + p.demo + '" target="_blank" rel="noopener">' + ICON_EXT + 'Live demo</a>';
      if (p.article) links += '<a href="' + p.article + '" target="_blank" rel="noopener">' + ICON_MEDIUM + 'Read on Medium</a>';
      return '<article class="card project' + (p.wide ? ' project--wide' : '') + '" data-cat="' + p.cat + '">' +
        '<div class="project__top"><span class="project__cat" data-c="' + p.cat + '">' + esc(p.label) + '</span>' +
        (p.badge ? '<span class="project__badge">' + esc(p.badge) + '</span>' : '<span class="project__year">' + p.year + '</span>') +
        '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.desc) + '</p>' +
        '<div class="chips">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        (links ? '<div class="project__links">' + links + '</div>' : '') +
        '</article>';
    }).join('');
  }

  function setFilter(cat) {
    document.querySelectorAll('.filter').forEach(function (b) {
      var on = b.dataset.filter === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on);
    });
    document.querySelectorAll('.project, .feature').forEach(function (el) {
      var show = cat === 'all' || el.dataset.cat === cat;
      el.classList.toggle('is-hidden', !show);
      if (show) { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }
    });
    resetRails();
  }

  /* ---------- Chart tooltips (any element with data-tip inside a featured card) ---------- */
  function initTips() {
    var tip = document.createElement('div');
    tip.className = 'viz-tip'; tip.setAttribute('role', 'status');
    document.body.appendChild(tip);
    document.querySelectorAll('[data-tip]').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        tip.textContent = el.dataset.tip; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.classList.add('is-on');
      });
      el.addEventListener('mouseleave', function () { tip.classList.remove('is-on'); });
    });
    // size the flow 'data packet' path to the diagram height
    document.querySelectorAll('.flow').forEach(function (f) { f.style.setProperty('--flow-h', f.offsetHeight + 'px'); });
  }

  /* ---------- Sliders ---------- */
  // Each .rail has a scroll-snapping track, prev/next buttons and a page counter.
  var rails = [];
  function initRails() {
    document.querySelectorAll('.rail').forEach(function (rail) {
      var track = rail.querySelector('.rail__track');
      var nav = rail.querySelector('.rail__nav');
      var prev = rail.querySelector('[data-dir="-1"]');
      var next = rail.querySelector('[data-dir="1"]');
      var count = rail.querySelector('.rail__count');
      track.tabIndex = 0;

      function items() { return [].filter.call(track.children, function (el) { return !el.classList.contains('is-hidden'); }); }
      function metrics() {
        var list = items();
        if (!list.length) return { n: 0, per: 1, pages: 0, step: 1 };
        var w = list[0].getBoundingClientRect().width;
        var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        var per = Math.max(1, Math.round((track.clientWidth + gap) / (w + gap)));
        return { n: list.length, per: per, pages: Math.ceil(list.length / per), step: per * (w + gap) };
      }
      function update() {
        rail.classList.toggle('is-empty', items().length === 0);
        var m = metrics();
        nav.hidden = m.pages <= 1;
        var max = track.scrollWidth - track.clientWidth;
        var page = track.scrollLeft >= max - 2 ? m.pages : Math.min(m.pages, Math.round(track.scrollLeft / m.step) + 1);
        count.textContent = page + ' / ' + m.pages;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max - 2;
      }
      function go(dir) { track.scrollBy({ left: dir * metrics().step, behavior: 'smooth' }); }

      prev.addEventListener('click', function () { go(-1); });
      next.addEventListener('click', function () { go(1); });
      track.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      });
      var raf = 0;
      track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
      addEventListener('resize', update);
      rails.push({ reset: function () { track.scrollTo({ left: 0, behavior: 'auto' }); update(); }, update: update });
      update();
    });
  }
  function resetRails() { rails.forEach(function (r) { r.reset(); }); }

  /* ---------- Featured project screen showcases ---------- */
  // Each .showcase holds tab buttons and screenshots (img[data-caption]); they rotate while on screen.
  function initShowcases() {
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var MS = 6000;
    document.querySelectorAll('.showcase').forEach(function (root) {
      var tabs = root.querySelectorAll('.browser__tab');
      var shots = root.querySelectorAll('.browser__screen > img, .browser__screen > .shot');
      var bar = root.querySelector('.browser__progress');
      var cap = root.closest('.feature__visual').querySelector('.feature__caption');
      var i = 0, timer = null;
      root.style.setProperty('--shot-ms', MS + 'ms');

      function show(n) {
        i = (n + shots.length) % shots.length;
        shots.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
        tabs.forEach(function (t, k) { t.classList.toggle('is-active', k === i); t.setAttribute('aria-selected', k === i); });
        if (cap) cap.textContent = shots[i].dataset.caption || '';
      }
      function stop() { clearTimeout(timer); timer = null; bar.classList.remove('is-running'); }
      function play() {
        if (still) return;
        stop();
        void bar.offsetWidth; bar.classList.add('is-running');
        timer = setTimeout(function () { show(i + 1); play(); }, MS);
      }

      tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); play(); }); });
      root.addEventListener('mouseenter', stop);
      root.addEventListener('mouseleave', play);
      root.addEventListener('focusin', stop);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { e[0].isIntersecting ? play() : stop(); }, { threshold: .35 }).observe(root);
      } else { play(); }
    });
  }

  /* ---------- Live GitHub activity ---------- */
  var LANG = {
    TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26',
    'Jupyter Notebook': '#DA5B0B', CSS: '#563d7c', SQL: '#e38c00'
  };

  function ago(iso) {
    var d = (Date.now() - new Date(iso)) / 864e5;
    if (d < 1) return 'today';
    if (d < 2) return 'yesterday';
    if (d < 30) return Math.floor(d) + ' days ago';
    if (d < 365) return Math.floor(d / 30) + ' mo ago';
    return Math.floor(d / 365) + ' yr ago';
  }

  function loadGitHub() {
    var list = document.getElementById('latest');
    fetch('https://api.github.com/users/' + GH_USER + '/repos?sort=pushed&per_page=100')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (repos) {
        repos = repos.filter(function (r) { return !r.fork && r.name !== GH_USER + '.github.io'; });
        document.getElementById('statRepos').textContent = repos.length + 1;
        if (repos[0]) document.getElementById('statUpdated').textContent = ago(repos[0].pushed_at);
        list.innerHTML = repos.slice(0, 6).map(function (r) {
          var c = LANG[r.language] || 'var(--muted)';
          return '<li><a href="' + r.html_url + '" target="_blank" rel="noopener">' +
            '<span class="latest__name">' + esc(r.name) + '</span>' +
            '<span class="latest__lang mono"><i style="background:' + c + '"></i>' + esc(r.language || '—') + '</span>' +
            '<span class="latest__date mono">' + ago(r.pushed_at) + '</span></a></li>';
        }).join('');
      })
      .catch(function () {
        list.innerHTML = '<li class="latest__empty mono">Couldn\'t reach GitHub right now — <a class="link" href="' + GH.slice(0, -1) + '" target="_blank" rel="noopener">see my profile</a>.</li>';
      });
  }

  /* ---------- Topographic contour background ---------- */
  function drawContours() {
    var g = document.getElementById('contours');
    if (!g) return;
    var paths = '';
    var centers = [[900, 260, 15], [250, 600, 9]];
    centers.forEach(function (c, ci) {
      for (var i = 1; i <= c[2]; i++) {
        var base = i * 34, pts = [], N = 90;
        for (var k = 0; k <= N; k++) {
          var a = k / N * Math.PI * 2;
          var r = base * (1 + .16 * Math.sin(3 * a + i * .35 + ci) + .09 * Math.cos(5 * a - i * .22) + .05 * Math.sin(7 * a + i));
          pts.push((c[0] + Math.cos(a) * r * 1.35).toFixed(1) + ',' + (c[1] + Math.sin(a) * r).toFixed(1));
        }
        paths += '<path d="M' + pts.join('L') + 'Z"' + (i % 5 === 0 ? ' style="stroke-width:2"' : '') + '/>';
      }
    });
    g.innerHTML = paths;
  }

  /* ---------- Theme, nav, reveal ---------- */
  function initTheme() {
    document.getElementById('themeBtn').addEventListener('click', function () {
      var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('theme', t); } catch (e) {}
    });
  }

  function initNav() {
    var nav = document.getElementById('nav');
    var links = document.querySelectorAll('.nav__links a');
    var onScroll = function () { nav.classList.toggle('is-scrolled', scrollY > 20); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
    }
  }

  function initReveal() {
    var els = document.querySelectorAll('.section__head, .now-grid > *, .timeline li, .bento > *, .latest');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    els.forEach(function (el, i) { el.classList.add('reveal'); el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
  }

  /* ---------- Boot ---------- */
  renderProjects();
  document.querySelectorAll('.filter').forEach(function (b) {
    b.addEventListener('click', function () { setFilter(b.dataset.filter); });
  });
  document.querySelectorAll('[data-filter-jump]').forEach(function (a) {
    a.addEventListener('click', function () { setFilter(a.dataset.filterJump); });
  });
  drawContours();
  initShowcases();
  initRails();
  initTips();
  document.getElementById('statProjects').textContent = PROJECTS.length + document.querySelectorAll('.feature').length;
  initTheme();
  initNav();
  initReveal();
  loadGitHub();
  document.getElementById('year').textContent = new Date().getFullYear();
})();
