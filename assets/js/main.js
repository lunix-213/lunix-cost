/**
 * LUNIX COST — Public Portal & Unit Cost Monograph Interactive Engine
 * Zero external dependencies. Verified mathematical models aligned with LUNIX Cost v1.1.1.
 */
(function () {
  'use strict';

  var LUNIX_APP_URL = 'https://script.google.com/macros/s/AKfycbykkz1PVtHNlHadrYf-ifNGJYHnC_OAqMXD625swU4avOIQ37sZK9NsEx2a6QORsk6w/exec';

  // Verified Golden Dataset #1 (Total Hospital Cost = Rp 800.000.000)
  // S1 Manajemen = 100 Jt, S2 IPS-RS = 60 Jt, P1 Rawat Jalan = 200 Jt, P2 Rawat Inap = 440 Jt
  var OVERHEAD_METHODS = {
    STEP_DOWN: {
      code: 'STEP-DOWN (ACUAN KMK 346/2025)',
      p1: 256250000,
      p2: 543750000,
      note: 'Unit penunjang diurutkan dari cakupan layanan terluas (Manajemen lebih dulu, lalu IPS-RS). Setelah membagikan seluruh saldonya, unit penunjang ditutup sehingga alur audit sangat jernih.'
    },
    DOUBLE_DIST: {
      code: 'DOUBLE DISTRIBUTION (2 TAHAP)',
      p1: 255750000,
      p2: 544250000,
      note: 'Tahap pertama menangkap aliran biaya timbal balik antar-unit penunjang (Manajemen ↔ IPS-RS); tahap kedua menghabiskan sisa saldo penunjang ke unit pelayanan klinis.'
    },
    RECIPROCAL: {
      code: 'RECIPROCAL (MATRIKS SIMULTAN)',
      p1: 255714286,
      p2: 544285714,
      note: 'Menyelesaikan sistem persamaan linear simultan (I − Mᵀ)·C* = C⁽⁰⁾ dengan eliminasi Gauss. Secara aljabar paling presisi untuk hubungan timbal balik penuh antar-instalasi penunjang.'
    },
    DIRECT: {
      code: 'DIRECT DISTRIBUTION (PEMBANDING DASAR)',
      p1: 255833333,
      p2: 544166667,
      note: 'Membagi biaya penunjang langsung ke unit pelayanan akhir dengan mengabaikan jasa antar-sesama unit penunjang. Umumnya dipakai sebagai pembanding sensitivitas.'
    }
  };

  function formatRupiah(num) {
    var rounded = Math.round(Number(num) || 0);
    return 'Rp ' + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function bindAppLinks() {
    var links = document.querySelectorAll('[data-app-link]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', LUNIX_APP_URL);
      links[i].setAttribute('target', '_blank');
      links[i].setAttribute('rel', 'noopener noreferrer');
    }
  }

  function initMobileNav() {
    var btn = document.getElementById('mobileMenuBtn');
    var drawer = document.getElementById('mobileNavDrawer');
    if (!btn || !drawer) return;

    btn.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    var drawerLinks = drawer.querySelectorAll('a');
    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener('click', function () {
        drawer.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  }

  function initReadingProgress() {
    var bar = document.getElementById('readingProgressBar');
    if (!bar) return;

    function updateProgress() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  function initOverheadSimulator() {
    var tabs = document.querySelectorAll('[data-method-key]');
    if (!tabs.length) return;

    var p1ValEl = document.getElementById('simP1Val');
    var p2ValEl = document.getElementById('simP2Val');
    var p1PctEl = document.getElementById('simP1Pct');
    var p2PctEl = document.getElementById('simP2Pct');
    var p1BarEl = document.getElementById('simP1Bar');
    var p2BarEl = document.getElementById('simP2Bar');
    var noteEl = document.getElementById('simMethodNote');
    var codeEl = document.getElementById('simMethodCode');

    function renderMethod(key) {
      var m = OVERHEAD_METHODS[key] || OVERHEAD_METHODS.STEP_DOWN;
      var total = m.p1 + m.p2;
      var pct1 = (m.p1 / total) * 100;
      var pct2 = (m.p2 / total) * 100;

      for (var i = 0; i < tabs.length; i++) {
        var isCurrent = tabs[i].getAttribute('data-method-key') === key;
        tabs[i].classList.toggle('active', isCurrent);
        tabs[i].setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      }

      if (p1ValEl) p1ValEl.textContent = formatRupiah(m.p1);
      if (p2ValEl) p2ValEl.textContent = formatRupiah(m.p2);
      if (p1PctEl) p1PctEl.textContent = pct1.toFixed(2).replace('.', ',') + '%';
      if (p2PctEl) p2PctEl.textContent = pct2.toFixed(2).replace('.', ',') + '%';
      if (p1BarEl) p1BarEl.style.width = pct1.toFixed(2) + '%';
      if (p2BarEl) p2BarEl.style.width = pct2.toFixed(2) + '%';
      if (codeEl) codeEl.textContent = m.code;
      if (noteEl) noteEl.textContent = m.note;
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        renderMethod(this.getAttribute('data-method-key'));
      });
    }

    renderMethod('STEP_DOWN');
  }

  function initBorNormativeSimulator() {
    var borInput = document.getElementById('borRangeInput');
    var jaspelSelect = document.getElementById('jaspelPropSelect');
    if (!borInput) return;

    // 40 Tempat Tidur x 365 hari = 14.600 hari kapasitas terpasang
    // BOR Ideal = 80% (11.680 hari rawat)
    // Total Fixed Cost Tahunan = Rp 3.504.000.000 | Variable Cost per hari rawat = Rp 175.000
    var CAPACITY_DAYS = 14600;
    var IDEAL_BOR = 0.80;
    var TFC = 3504000000;
    var VC_PER_DAY = 175000;

    var borLabelEl = document.getElementById('borRangeVal');
    var actualDaysEl = document.getElementById('simActualDays');
    var ucActualEl = document.getElementById('simUcActual');
    var ucNormEl = document.getElementById('simUcNorm');
    var idleCostEl = document.getElementById('simIdleCost');
    var tariffEl = document.getElementById('simSuggestedTariff');
    var insightEl = document.getElementById('simBorInsight');

    function recalc() {
      var borPct = Number(borInput.value) || 60;
      var pJaspel = jaspelSelect ? (Number(jaspelSelect.value) || 0.40) : 0.40;

      var qActual = Math.round(CAPACITY_DAYS * (borPct / 100));
      var qIdeal = Math.round(CAPACITY_DAYS * IDEAL_BOR);

      var ucActual = (TFC / qActual) + VC_PER_DAY;
      var ucNorm = (TFC / qIdeal) + VC_PER_DAY;
      var idleDiff = ucActual - ucNorm;
      var tariffNorm = ucNorm / (1 - pJaspel);

      if (borLabelEl) borLabelEl.textContent = borPct + '% (' + qActual.toLocaleString('id-ID') + ' hari rawat)';
      if (actualDaysEl) actualDaysEl.textContent = qActual.toLocaleString('id-ID') + ' hari';
      if (ucActualEl) ucActualEl.textContent = formatRupiah(ucActual);
      if (ucNormEl) ucNormEl.textContent = formatRupiah(ucNorm);
      if (idleCostEl) {
        idleCostEl.textContent = (idleDiff >= 0 ? '+ ' : '− ') + formatRupiah(Math.abs(idleDiff));
      }
      if (tariffEl) tariffEl.textContent = formatRupiah(tariffNorm);

      if (insightEl) {
        if (borPct < 75) {
          insightEl.textContent =
            'Pada BOR ' + borPct + '%, biaya tetap gedung dan alat terbebani ke jumlah pasien yang sedikit sehingga UC Aktual naik menjadi ' +
            formatRupiah(ucActual) + '/hari. Gunakan UC Normatif (' + formatRupiah(ucNorm) +
            ') sebagai dasar usulan tarif agar masyarakat tidak menanggung beban kapasitas ranjang kosong sebesar ' +
            formatRupiah(idleDiff) + '/hari.';
        } else if (borPct <= 85) {
          insightEl.textContent =
            'BOR ' + borPct + '% berada pada rentang efisiensi optimal rumah sakit (75%–85%). Selisih antara UC Aktual dan UC Normatif sangat tipis, menandakan kapasitas bangsal termanfaatkan dengan sehat.';
        } else {
          insightEl.textContent =
            'BOR ' + borPct + '% melampaui standar ideal 80%. Secara matematis UC Aktual turun di bawah UC Normatif, namun manajemen perlu mewaspadai kelelahan tenaga perawat dan risiko mutu keselamatan pasien.';
        }
      }
    }

    borInput.addEventListener('input', recalc);
    if (jaspelSelect) jaspelSelect.addEventListener('change', recalc);
    recalc();
  }

  function initScrollSpyToc() {
    var tocLinks = document.querySelectorAll('.toc-link[href^="#"]');
    if (!tocLinks.length) return;

    var sections = [];
    for (var i = 0; i < tocLinks.length; i++) {
      var id = tocLinks[i].getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) sections.push({ id: id, el: sec, link: tocLinks[i] });
    }

    function onScroll() {
      var scrollPos = (window.scrollY || document.documentElement.scrollTop) + 140;
      var current = sections[0];
      for (var j = 0; j < sections.length; j++) {
        if (sections[j].el.offsetTop <= scrollPos) {
          current = sections[j];
        }
      }
      for (var k = 0; k < sections.length; k++) {
        sections[k].link.classList.toggle('active', sections[k] === current);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initDataSourcingFilter() {
    var pills = document.querySelectorAll('[data-source-filter]');
    var rows = document.querySelectorAll('[data-source-cat]');
    if (!pills.length || !rows.length) return;

    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener('click', function () {
        var filter = this.getAttribute('data-source-filter');
        for (var p = 0; p < pills.length; p++) {
          pills[p].classList.toggle('active', pills[p] === this);
        }
        for (var r = 0; r < rows.length; r++) {
          var cat = rows[r].getAttribute('data-source-cat');
          var show = (filter === 'ALL') || (cat === filter);
          rows[r].style.display = show ? '' : 'none';
        }
      });
    }
  }

  function initPrintButtons() {
    var btns = document.querySelectorAll('[data-print-page]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        window.print();
      });
    }
  }

  function initScreenRailSpy() {
    var screens = document.querySelectorAll('[data-screen-id]');
    if (!screens.length) return;

    var railDots = document.querySelectorAll('[data-rail-target]');
    var navItems = document.querySelectorAll('[data-screen-nav]');

    function syncActiveScreen() {
      var mid = (window.scrollY || document.documentElement.scrollTop) + (window.innerHeight * 0.42);
      var activeId = screens[0].getAttribute('data-screen-id');

      for (var i = 0; i < screens.length; i++) {
        if (screens[i].offsetTop <= mid) {
          activeId = screens[i].getAttribute('data-screen-id');
        }
      }

      for (var d = 0; d < railDots.length; d++) {
        railDots[d].classList.toggle('active', railDots[d].getAttribute('data-rail-target') === activeId);
      }
      for (var n = 0; n < navItems.length; n++) {
        navItems[n].classList.toggle('active', navItems[n].getAttribute('data-screen-nav') === activeId);
      }
    }

    window.addEventListener('scroll', syncActiveScreen, { passive: true });
    window.addEventListener('resize', syncActiveScreen, { passive: true });
    syncActiveScreen();
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindAppLinks();
    initMobileNav();
    initReadingProgress();
    initOverheadSimulator();
    initBorNormativeSimulator();
    initScrollSpyToc();
    initScreenRailSpy();
    initDataSourcingFilter();
    initPrintButtons();
  });
})();
