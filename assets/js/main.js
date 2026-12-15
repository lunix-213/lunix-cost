/**
 * LUNIX Hospital Suite — Public Portal, Monograph & 6-Lab Interactive Engine
 * Zero external dependencies. Verified mathematical models aligned with
 * LUNIX Cost v1.1.1 & LUNIX Clinical Pathway v1.0.0 (RSUD Pemerintah BLUD).
 */
(function () {
  'use strict';

  var LUNIX_APP_URL = 'https://script.google.com/macros/s/AKfycbykkz1PVtHNlHadrYf-ifNGJYHnC_OAqMXD625swU4avOIQ37sZK9NsEx2a6QORsk6w/exec';
  var LUNIX_CP_URL = 'https://script.google.com/macros/s/AKfycbyalqwQ2T_TiJzVb2580nSiqaobZoy9eVL9NxR4b8aa2RdayYzZEz7V33Io-cea0Vjt3w/exec';

  var CP_SIM_MODELS = {
    SC_ELEKTIF: {
      code: 'CP-OBG-2026-01 • MODE HARI RAWAT (3 HARI)',
      title: 'Sectio Caesarea Elektif Tanpa Penyulit',
      icd: 'ICD-10: O82.0 • ICD-9: 74.1 • INA-CBG: O-6-10-I',
      targetLos: 3,
      baseExpectedUc: 4863000,
      baseWorstUc: 4899000,
      extraDayCost: 475000,
      inacbgKris: 5450000,
      idrgSim: 5680000,
      fornasPct: 100,
      note: 'Antibiotik profilaksis Cefazolin 2 g dosis tunggal (PPRA), mobilisasi dini H2, dan pelepasan kateter <24 jam menjaga LOS tepat 3 hari dengan margin positif terhadap plafon INA-CBG KRIS.'
    },
    APPENDECTOMY: {
      code: 'CP-BDH-2026-01 • MODE HARI RAWAT (3 HARI)',
      title: 'Appendicitis Akut Tanpa Perforasi',
      icd: 'ICD-10: K35.8 • ICD-9: 47.09 • INA-CBG: K-1-13-I',
      targetLos: 3,
      baseExpectedUc: 4679500,
      baseWorstUc: 4745500,
      extraDayCost: 475000,
      inacbgKris: 4970000,
      idrgSim: 5190000,
      fornasPct: 100,
      note: 'Margin terhadap plafon KRIS cukup tipis (+Rp 290.500). Tambahan 1 hari rawat akibat antrean Kamar Operasi (+Rp 475.000) langsung mengubah episode dari surplus menjadi defisit.'
    },
    CODE_STROKE: {
      code: 'CP-SRF-2026-01 • MODE GOLDEN-HOUR (JAM + 5 HARI)',
      title: 'Code Stroke Iskemik Akut (Trombolisis)',
      icd: 'ICD-10: I63.9 • ICD-9: 99.10 • INA-CBG: G-4-14-II',
      targetLos: 5,
      baseExpectedUc: 7242000,
      baseWorstUc: 10344000,
      extraDayCost: 558000,
      inacbgKris: 8850000,
      idrgSim: 9400000,
      fornasPct: 100,
      note: 'Alteplase (r-tPA) bersifat kondisional (estimasi 40% kandidat onset <4,5 jam). Protokol Door-to-CT <=25 menit & Door-to-Needle <=60 menit menentukan keselamatan pasien dan kendali LOS Unit Stroke.'
    }
  };

  // Interactive Mini-Studio Presets (Lab CP 5 in simulasi.html)
  var CP_STUDIO_PRESETS = {
    SC_ELEKTIF: {
      meta: 'O-6-10-I • SECTIO CAESAREA ELEKTIF (TARGET LOS 3 HARI)',
      targetLos: 3,
      extraDayCost: 475000,
      inacbgKris: 5450000,
      idrgSim: 5680000,
      items: [
        { id: 'sc_room', label: 'Akomodasi Rawat Inap KRIS (3 Hari)', cat: 'KAMAR', unitCost: 1425000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: true },
        { id: 'sc_op', label: 'Tindakan Sectio Caesarea + Anestesi Spinal (IBS)', cat: 'TINDAKAN', unitCost: 2650000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: true },
        { id: 'sc_lab', label: 'Lab Pra-Op Wajib (DL, Gol. Darah, HBsAg/HIV)', cat: 'LAB', unitCost: 215000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: false },
        { id: 'sc_drug1', label: 'Cefazolin 2 g IV + Oksitosin + Analgesik (Fornas)', cat: 'OBAT', unitCost: 561000, req: 'MANDATORY', prob: 100, isDrug: true, isFornas: true, enabled: true, locked: false },
        { id: 'sc_hb', label: 'Cek Hb Ulang H2 (bila perdarahan >500 mL)', cat: 'LAB', unitCost: 48000, req: 'CONDITIONAL', prob: 25, isDrug: false, isFornas: true, enabled: true, locked: false },
        { id: 'sc_nonfornas', label: 'Uji Tambahan: Antibiotik Paten Non-Fornas 3 Hari', cat: 'OBAT', unitCost: 680000, req: 'MANDATORY', prob: 100, isDrug: true, isFornas: false, enabled: false, locked: false }
      ]
    },
    APPENDECTOMY: {
      meta: 'K-1-13-I • APPENDICITIS AKUT TANPA PERFORASI (TARGET LOS 3 HARI)',
      targetLos: 3,
      extraDayCost: 475000,
      inacbgKris: 4970000,
      idrgSim: 5190000,
      items: [
        { id: 'ap_room', label: 'Akomodasi Rawat Inap KRIS (3 Hari)', cat: 'KAMAR', unitCost: 1425000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: true },
        { id: 'ap_op', label: 'Tindakan Appendectomy + Anestesi Umum (IBS)', cat: 'TINDAKAN', unitCost: 2450000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: true },
        { id: 'ap_lab', label: 'Lab Darah Lengkap, Urinalisis & Faal Hemostasis', cat: 'LAB', unitCost: 195000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: false },
        { id: 'ap_drug', label: 'Cefazolin + Metronidazole + Analgesik (Fornas)', cat: 'OBAT', unitCost: 510500, req: 'MANDATORY', prob: 100, isDrug: true, isFornas: true, enabled: true, locked: false },
        { id: 'ap_usg', label: 'USG Abdomen (bila skor Alvarado meragukan)', cat: 'RAD', unitCost: 165000, req: 'CONDITIONAL', prob: 60, isDrug: false, isFornas: true, enabled: true, locked: false },
        { id: 'ap_nonfornas', label: 'Uji Tambahan: Analgesik Infus Paten Non-Fornas', cat: 'OBAT', unitCost: 420000, req: 'MANDATORY', prob: 100, isDrug: true, isFornas: false, enabled: false, locked: false }
      ]
    },
    CODE_STROKE: {
      meta: 'G-4-14-II • CODE STROKE ISKEMIK AKUT (GOLDEN-HOUR + 5 HARI)',
      targetLos: 5,
      extraDayCost: 558000,
      inacbgKris: 8850000,
      idrgSim: 9400000,
      items: [
        { id: 'st_room', label: 'Unit Stroke & Rawat Inap KRIS (5 Hari)', cat: 'KAMAR', unitCost: 2790000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: true },
        { id: 'st_ct', label: 'CT-Scan Kepala Non-Kontras CITO (Door-to-CT <=25 mnt)', cat: 'RAD', unitCost: 1150000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: true },
        { id: 'st_lab', label: 'Lab Darah, Gula Darah, Elektrolit, EKG & PT/APTT', cat: 'LAB', unitCost: 440000, req: 'MANDATORY', prob: 100, isDrug: false, isFornas: true, enabled: true, locked: false },
        { id: 'st_drug', label: 'Antiplatelet, Statin, Neuroproteksi & Rehab Dini (Fornas)', cat: 'OBAT', unitCost: 794000, req: 'MANDATORY', prob: 100, isDrug: true, isFornas: true, enabled: true, locked: false },
        { id: 'st_rtpa', label: 'Alteplase / r-tPA Trombolisis (onset <4,5 jam)', cat: 'OBAT', unitCost: 5170000, req: 'CONDITIONAL', prob: 40, isDrug: true, isFornas: true, enabled: true, locked: false },
        { id: 'st_nonfornas', label: 'Uji Tambahan: Neuroprotektor Injeksi Non-Fornas', cat: 'OBAT', unitCost: 890000, req: 'MANDATORY', prob: 100, isDrug: true, isFornas: false, enabled: false, locked: false }
      ]
    }
  };

  // Verified Golden Dataset #1 (Total Hospital Cost = Rp 800.000.000)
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
    var sign = rounded < 0 ? '− ' : '';
    return sign + 'Rp ' + Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function formatSignedRupiah(num) {
    var rounded = Math.round(Number(num) || 0);
    return (rounded >= 0 ? '+ ' : '− ') + 'Rp ' + Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function bindAppLinks() {
    var links = document.querySelectorAll('[data-app-link]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', LUNIX_APP_URL);
      links[i].setAttribute('target', '_blank');
      links[i].setAttribute('rel', 'noopener noreferrer');
    }
    var cpLinks = document.querySelectorAll('[data-cp-link]');
    for (var j = 0; j < cpLinks.length; j++) {
      cpLinks[j].setAttribute('href', LUNIX_CP_URL);
      cpLinks[j].setAttribute('target', '_blank');
      cpLinks[j].setAttribute('rel', 'noopener noreferrer');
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
    var wrongTariffEl = document.getElementById('simWrongTariff');
    var shortfallEl = document.getElementById('simShortfallVal');
    var bepDaysEl = document.getElementById('simBepDays');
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
      var wrongTariff = ucNorm * (1 + pJaspel);
      // Bila RS menetapkan tarif keliru UC*(1+p) namun tetap membagikan Jaspel p% dari tarif akhir:
      // Sisa Jasa Sarana = (1-p)*UC*(1+p) = (1-p^2)*UC -> tekor tepat p^2 * UC per hari rawat!
      var shortfallPerDay = ucNorm - (wrongTariff * (1 - pJaspel));
      var saranaNetContrib = (tariffNorm * (1 - pJaspel)) - VC_PER_DAY;
      var bepDays = saranaNetContrib > 0 ? Math.round(TFC / saranaNetContrib) : 0;
      var bepBorPct = Math.round((bepDays / CAPACITY_DAYS) * 100);

      if (borLabelEl) borLabelEl.textContent = borPct + '% (' + qActual.toLocaleString('id-ID') + ' hari rawat)';
      if (actualDaysEl) actualDaysEl.textContent = qActual.toLocaleString('id-ID') + ' hari';
      if (ucActualEl) ucActualEl.textContent = formatRupiah(ucActual);
      if (ucNormEl) ucNormEl.textContent = formatRupiah(ucNorm);
      if (idleCostEl) idleCostEl.textContent = formatSignedRupiah(idleDiff);
      if (tariffEl) tariffEl.textContent = formatRupiah(tariffNorm);
      if (wrongTariffEl) wrongTariffEl.textContent = formatRupiah(wrongTariff);
      if (shortfallEl) shortfallEl.textContent = '− ' + formatRupiah(shortfallPerDay) + ' / hari';
      if (bepDaysEl) bepDaysEl.textContent = bepDays.toLocaleString('id-ID') + ' hari (BOR ' + bepBorPct + '%)';

      if (insightEl) {
        if (borPct < 75) {
          insightEl.textContent =
            'Pada BOR ' + borPct + '%, biaya tetap gedung terbebani ke pasien yang sedikit sehingga UC Aktual naik menjadi ' +
            formatRupiah(ucActual) + '/hari. Pakai UC Normatif (' + formatRupiah(ucNorm) +
            ') + rumus tepat UC ÷ (1−p) = ' + formatRupiah(tariffNorm) +
            ' agar pasien tidak menanggung ranjang kosong (' + formatRupiah(idleDiff) + '/hari) dan kas Jasa Sarana tidak bocor ' +
            formatRupiah(shortfallPerDay) + '/hari.';
        } else if (borPct <= 85) {
          insightEl.textContent =
            'BOR ' + borPct + '% berada pada rentang efisiensi optimal RSUD (75%–85%). Selisih UC Aktual dan UC Normatif sangat tipis, menandakan pemanfaatan bangsal sehat dan BEP sarana tercapai pada BOR ' + bepBorPct + '%.';
        } else {
          insightEl.textContent =
            'BOR ' + borPct + '% melampaui standar ideal 80%. Secara matematis UC Aktual turun di bawah UC Normatif, namun manajemen RSUD perlu mewaspadai beban kerja perawat dan risiko keselamatan pasien.';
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

  function initCpPackageSimulator() {
    var tabs = document.querySelectorAll('[data-cp-sim-key]');
    var extraSlider = document.getElementById('cpExtraLosInput');
    if (!tabs.length) return;

    var curKey = 'SC_ELEKTIF';
    var codeEl = document.getElementById('cpSimCode');
    var icdEl = document.getElementById('cpSimIcd');
    var expEl = document.getElementById('cpSimExpected');
    var worstEl = document.getElementById('cpSimWorst');
    var claimEl = document.getElementById('cpSimClaim');
    var marginEl = document.getElementById('cpSimMargin');
    var extraValEl = document.getElementById('cpExtraLosVal');
    var barEl = document.getElementById('cpSimRatioBar');
    var ratioTxtEl = document.getElementById('cpSimRatioTxt');
    var noteEl = document.getElementById('cpSimNote');

    function render() {
      var m = CP_SIM_MODELS[curKey] || CP_SIM_MODELS.SC_ELEKTIF;
      var extraDays = extraSlider ? (Number(extraSlider.value) || 0) : 0;
      var actualLos = m.targetLos + extraDays;
      var totalExp = m.baseExpectedUc + (extraDays * m.extraDayCost);
      var totalWorst = m.baseWorstUc + (extraDays * m.extraDayCost);
      var margin = m.inacbgKris - totalExp;
      var ratioPct = m.inacbgKris > 0 ? Math.round((totalExp / m.inacbgKris) * 1000) / 10 : 0;

      for (var i = 0; i < tabs.length; i++) {
        var active = tabs[i].getAttribute('data-cp-sim-key') === curKey;
        tabs[i].classList.toggle('active', active);
        tabs[i].setAttribute('aria-pressed', active ? 'true' : 'false');
      }

      if (codeEl) codeEl.textContent = m.code;
      if (icdEl) icdEl.textContent = m.icd;
      if (extraValEl) {
        extraValEl.textContent = extraDays === 0
          ? ('Tepat Target (' + actualLos + ' hari)')
          : ('+' + extraDays + ' hari varians (Total ' + actualLos + ' hari)');
      }
      if (expEl) expEl.textContent = formatRupiah(totalExp);
      if (worstEl) worstEl.textContent = formatRupiah(totalWorst);
      if (claimEl) claimEl.textContent = formatRupiah(m.inacbgKris);
      if (marginEl) {
        marginEl.textContent = formatSignedRupiah(margin);
        marginEl.style.color = margin >= 0 ? '#059669' : '#BE123C';
      }
      if (ratioTxtEl) ratioTxtEl.textContent = ratioPct.toFixed(1).replace('.', ',') + '% dari plafon INA-CBG';
      if (barEl) {
        barEl.style.width = Math.min(100, ratioPct).toFixed(1) + '%';
        barEl.style.background = ratioPct > 100 ? '#BE123C' : (ratioPct > 88 ? '#D97706' : '#0F766E');
      }
      if (noteEl) {
        noteEl.textContent = extraDays === 0
          ? m.note
          : ('Tambahan ' + extraDays + ' hari rawat menambah beban akomodasi sebesar ' + formatRupiah(extraDays * m.extraDayCost) + '. ' + (margin < 0 ? 'Episode berubah menjadi DEFISIT sebesar ' + formatRupiah(Math.abs(margin)) + ' terhadap plafon INA-CBG KRIS.' : 'Margin klaim menyusut menjadi ' + formatRupiah(margin) + '.'));
      }
    }

    for (var t = 0; t < tabs.length; t++) {
      tabs[t].addEventListener('click', function () {
        curKey = this.getAttribute('data-cp-sim-key');
        render();
      });
    }
    if (extraSlider) extraSlider.addEventListener('input', render);
    render();
  }

  /* ==================== NEW: INTERACTIVE READINESS CHECKLISTS ==================== */
  function initReadinessChecklists() {
    var boxes = document.querySelectorAll('[data-checklist-id]');
    if (!boxes.length) return;

    function setupBox(box) {
      var storageKey = box.getAttribute('data-checklist-id');
      var inputs = box.querySelectorAll('input[type="checkbox"][data-cl-item]');
      var counterEl = box.querySelector('[data-cl-counter]');
      var barEl = box.querySelector('[data-cl-bar]');
      var resetBtn = box.querySelector('[data-cl-reset]');
      var saved = {};

      try {
        saved = JSON.parse(window.localStorage.getItem(storageKey) || '{}') || {};
      } catch (e) {
        saved = {};
      }

      function sync() {
        var checkedCount = 0;
        var state = {};
        for (var i = 0; i < inputs.length; i++) {
          var key = inputs[i].getAttribute('data-cl-item');
          var isOn = !!inputs[i].checked;
          state[key] = isOn;
          if (isOn) checkedCount++;
          var row = inputs[i].closest('.checklist-item');
          if (row) row.classList.toggle('is-checked', isOn);
        }
        var pct = inputs.length ? Math.round((checkedCount / inputs.length) * 100) : 0;
        if (counterEl) {
          counterEl.textContent = checkedCount === inputs.length
            ? ('✓ ' + checkedCount + ' / ' + inputs.length + ' Lengkap')
            : (checkedCount + ' / ' + inputs.length + ' Siap');
        }
        if (barEl) barEl.style.width = pct + '%';
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(state));
        } catch (ignore) {}
      }

      for (var i = 0; i < inputs.length; i++) {
        var k = inputs[i].getAttribute('data-cl-item');
        if (saved[k]) inputs[i].checked = true;
        inputs[i].addEventListener('change', sync);
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          for (var j = 0; j < inputs.length; j++) inputs[j].checked = false;
          sync();
        });
      }
      sync();
    }

    for (var b = 0; b < boxes.length; b++) setupBox(boxes[b]);
  }

  /* ==================== NEW: LAB FILTER PILLS (simulasi.html) ==================== */
  function initLabFilterPills() {
    var pills = document.querySelectorAll('[data-lab-filter]');
    var targets = document.querySelectorAll('[data-lab-cat]');
    if (!pills.length || !targets.length) return;

    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener('click', function () {
        var filter = this.getAttribute('data-lab-filter');
        for (var p = 0; p < pills.length; p++) {
          pills[p].classList.toggle('active', pills[p] === this);
        }
        for (var t = 0; t < targets.length; t++) {
          var cat = targets[t].getAttribute('data-lab-cat');
          targets[t].style.display = (filter === 'ALL' || cat === filter) ? '' : 'none';
        }
      });
    }
  }

  /* ==================== NEW LAB UC 1: SPLIT FTE SIMULATOR ==================== */
  function initLabSplitFte() {
    var salEl = document.getElementById('fteSalaryInput');
    var rPoli = document.getElementById('ftePoliRange');
    var rIbs = document.getElementById('fteIbsRange');
    var rRanap = document.getElementById('fteRanapRange');
    var rIgd = document.getElementById('fteIgdRange');
    if (!salEl || !rPoli) return;

    var oPoli = document.getElementById('ftePoliOut');
    var oIbs = document.getElementById('fteIbsOut');
    var oRanap = document.getElementById('fteRanapOut');
    var oIgd = document.getElementById('fteIgdOut');
    var pill = document.getElementById('fteTotalPill');
    var balBtn = document.getElementById('fteAutoBalanceBtn');

    function render() {
      var salary = Math.max(0, Number(salEl.value) || 0);
      var p1 = Number(rPoli.value) || 0;
      var p2 = Number(rIbs.value) || 0;
      var p3 = Number(rRanap.value) || 0;
      var p4 = Number(rIgd.value) || 0;
      var total = p1 + p2 + p3 + p4;

      if (oPoli) oPoli.textContent = p1 + '% • ' + formatRupiah(salary * p1 / 100);
      if (oIbs) oIbs.textContent = p2 + '% • ' + formatRupiah(salary * p2 / 100);
      if (oRanap) oRanap.textContent = p3 + '% • ' + formatRupiah(salary * p3 / 100);
      if (oIgd) oIgd.textContent = p4 + '% • ' + formatRupiah(salary * p4 / 100);

      if (pill) {
        pill.className = 'lab-status-pill ' + (total === 100 ? 'ok' : 'err');
        pill.textContent = total === 100
          ? '✓ Total FTE = 100% (Valid Siap Input)'
          : ('✕ Total FTE = ' + total + '% (Harus tepat 100%!)');
      }
    }

    [salEl, rPoli, rIbs, rRanap, rIgd].forEach(function (el) {
      el.addEventListener('input', render);
    });

    if (balBtn) {
      balBtn.addEventListener('click', function () {
        var vals = [Number(rPoli.value) || 0, Number(rIbs.value) || 0, Number(rRanap.value) || 0, Number(rIgd.value) || 0];
        var sum = vals[0] + vals[1] + vals[2] + vals[3];
        if (sum <= 0) {
          rPoli.value = 55; rIbs.value = 30; rRanap.value = 15; rIgd.value = 0;
        } else {
          var scaled = vals.map(function (v) { return Math.round((v / sum) * 20) * 5; });
          var diff = 100 - (scaled[0] + scaled[1] + scaled[2] + scaled[3]);
          scaled[0] = Math.max(0, Math.min(100, scaled[0] + diff));
          rPoli.value = scaled[0];
          rIbs.value = scaled[1];
          rRanap.value = scaled[2];
          rIgd.value = scaled[3];
        }
        render();
      });
    }
    render();
  }

  /* ==================== NEW LAB UC 2: AIC CAP-L & KSO EVALUATOR ==================== */
  function initLabAssetAndKso() {
    var iicEl = document.getElementById('aicIicInput');
    var lifeEl = document.getElementById('aicLifeInput');
    var ageEl = document.getElementById('aicAgeRange');
    var inflEl = document.getElementById('aicInflInput');

    if (iicEl && lifeEl && ageEl && inflEl) {
      var ageVal = document.getElementById('aicAgeVal');
      var outSl = document.getElementById('aicOutSl');
      var outCapL = document.getElementById('aicOutCapL');
      var outRaw = document.getElementById('aicOutRaw');
      var outTeff = document.getElementById('aicOutTeff');
      var insight = document.getElementById('aicInsight');

      function renderAic() {
        var iicRp = Math.max(0, Number(iicEl.value) || 0) * 1000000;
        var L = Math.max(1, Number(lifeEl.value) || 8);
        var t = Math.max(1, Number(ageEl.value) || 1);
        var infl = Math.max(0, Number(inflEl.value) || 0) / 100;

        var slAnnual = t <= L ? (iicRp / L) : 0;
        var tEff = Math.min(t, L);
        var aicCapL = (iicRp * Math.pow(1 + infl, tEff)) / L;
        var aicRaw = (iicRp * Math.pow(1 + infl, t)) / L;

        if (ageVal) {
          ageVal.textContent = t > L
            ? (t + ' Tahun (Melewati L = ' + L + ' thn)')
            : (t + ' Tahun (Dalam masa manfaat L = ' + L + ' thn)');
        }
        if (outSl) outSl.textContent = formatRupiah(slAnnual);
        if (outCapL) outCapL.textContent = formatRupiah(aicCapL);
        if (outRaw) outRaw.textContent = formatRupiah(aicRaw);
        if (outTeff) outTeff.textContent = tEff + ' tahun' + (t > L ? ' (Dibatasi Cap L)' : ' (Sama dgn t)');

        if (insight) {
          if (t > L) {
            insight.textContent =
              'Karena usia aset (' + t + ' thn) melewati masa manfaat buku (' + L + ' thn), penyusutan garis lurus SAP bernilai Rp 0 (risiko tarif terlalu murah tanpa cadangan penggantian). Sebaliknya AIC tanpa batas melambung ke ' +
              formatRupiah(aicRaw) + '/thn. Metode AIC Cap-L menjaga cadangan realistis di ' + formatRupiah(aicCapL) + '/thn.';
          } else {
            insight.textContent =
              'Aset masih dalam masa manfaat ekonomis (' + t + ' ≤ ' + L + ' thn). Nilai AIC Cap-L (' + formatRupiah(aicCapL) +
              '/thn) sedikit di atas penyusutan historis SAP (' + formatRupiah(slAnnual) + '/thn) karena menyesuaikan inflasi penggantian alat.';
          }
        }
      }

      [iicEl, lifeEl, ageEl, inflEl].forEach(function (el) { el.addEventListener('input', renderAic); });
      renderAic();
    }

    var schemaEl = document.getElementById('ksoSchemaSelect');
    var volEl = document.getElementById('ksoVolRange');
    var tariffEl = document.getElementById('ksoTariffInput');
    var intEl = document.getElementById('ksoInternalInput');

    if (schemaEl && volEl && tariffEl && intEl) {
      var volVal = document.getElementById('ksoVolVal');
      var outVendor = document.getElementById('ksoOutVendorPerTest');
      var outUc = document.getElementById('ksoOutTotalUc');
      var outMargin = document.getElementById('ksoOutMarginPerTest');
      var outMonthly = document.getElementById('ksoOutMonthlyNet');
      var ksoInsight = document.getElementById('ksoInsight');

      function renderKso() {
        var schema = schemaEl.value;
        var vol = Math.max(1, Number(volEl.value) || 1000);
        var tariff = Math.max(0, Number(tariffEl.value) || 0);
        var internal = Math.max(0, Number(intEl.value) || 0);

        var vendorPerTest = 0;
        var penaltyMonthly = 0;
        if (schema === 'FEE_PER_TEST') {
          var fee = 35000;
          var minQuota = 1000;
          var billableVol = Math.max(vol, minQuota);
          vendorPerTest = (billableVol * fee) / vol;
          penaltyMonthly = Math.max(0, minQuota - vol) * fee;
        } else if (schema === 'FIXED_RENT') {
          vendorPerTest = 38000000 / vol;
        } else {
          vendorPerTest = tariff * 0.55;
        }

        var totalUc = vendorPerTest + internal;
        var marginPerTest = tariff - totalUc;
        var monthlyNet = marginPerTest * vol;

        if (volVal) volVal.textContent = vol.toLocaleString('id-ID') + ' tes / bulan';
        if (outVendor) outVendor.textContent = formatRupiah(vendorPerTest);
        if (outUc) outUc.textContent = formatRupiah(totalUc);
        if (outMargin) {
          outMargin.textContent = formatSignedRupiah(marginPerTest);
          outMargin.style.color = marginPerTest >= 0 ? '#059669' : '#BE123C';
        }
        if (outMonthly) {
          outMonthly.textContent = formatSignedRupiah(monthlyNet);
          outMonthly.style.color = monthlyNet >= 0 ? '#059669' : '#BE123C';
        }

        if (ksoInsight) {
          if (schema === 'FEE_PER_TEST' && penaltyMonthly > 0) {
            ksoInsight.textContent =
              'PERINGATAN PENALTI KUOTA: Volume ' + vol.toLocaleString('id-ID') + ' tes berada di bawah komitmen minimum 1.000 tes/bln, memicu beban tak terpakai ' +
              formatRupiah(penaltyMonthly) + '/bln sehingga biaya KSO efektif melonjak ke ' + formatRupiah(vendorPerTest) + '/tes (' +
              (monthlyNet < 0 ? 'RSUD DEFISIT ' + formatRupiah(Math.abs(monthlyNet)) + '/bln).' : 'margin menipis).');
          } else if (monthlyNet < 0) {
            ksoInsight.textContent =
              'Kontrak KSO DEFISIT ' + formatRupiah(Math.abs(monthlyNet)) + '/bln pada volume ' + vol.toLocaleString('id-ID') +
              ' tes karena Total Unit Cost (' + formatRupiah(totalUc) + ') melampaui Tarif RS (' + formatRupiah(tariff) + '). Direksi perlu menegosiasi ulang PKS atau menaikkan utilisasi.';
          } else {
            ksoInsight.textContent =
              'Kontrak KSO SEHAT pada volume ' + vol.toLocaleString('id-ID') + ' tes/bln: beban KSO efektif ' + formatRupiah(vendorPerTest) +
              '/tes + biaya internal RSUD ' + formatRupiah(internal) + '/tes menghasilkan surplus bersih ' + formatRupiah(monthlyNet) + '/bln (depresiasi alat KSO terkunci Rp 0).';
          }
        }
      }

      [schemaEl, volEl, tariffEl, intEl].forEach(function (el) {
        el.addEventListener('input', renderKso);
        el.addEventListener('change', renderKso);
      });
      renderKso();
    }
  }

  /* ==================== NEW LAB UC 3: TDABC 80% CALCULATOR ==================== */
  function initLabTdabc() {
    var poolEl = document.getElementById('tdPoolInput');
    var theoEl = document.getElementById('tdTheoMinInput');
    var durEl = document.getElementById('tdDurRange');
    var bmhpEl = document.getElementById('tdBmhpInput');
    var jaspelEl = document.getElementById('tdJaspelInput');
    if (!poolEl || !durEl) return;

    var durVal = document.getElementById('tdDurVal');
    var outPrac = document.getElementById('tdOutPracMin');
    var outCcr = document.getElementById('tdOutCcr');
    var outAlloc = document.getElementById('tdOutAlloc');
    var outTotal = document.getElementById('tdOutTotalUc');
    var insight = document.getElementById('tdInsight');

    function render() {
      var poolRp = Math.max(0, Number(poolEl.value) || 0) * 1000000;
      var theoMin = Math.max(1000, Number(theoEl.value) || 120000);
      var dur = Math.max(1, Number(durEl.value) || 12);
      var bmhp = Math.max(0, Number(bmhpEl.value) || 0);
      var jaspel = Math.max(0, Number(jaspelEl.value) || 0);

      var pracMin = theoMin * 0.80;
      var ccr = poolRp / pracMin;
      var alloc = dur * ccr;
      var total = alloc + bmhp + jaspel;

      if (durVal) {
        var hint = dur <= 15 ? 'Foto Thorax / Lab Cepat' : (dur <= 30 ? 'USG / CT-Scan Non-Kontras' : 'CT-Scan Kontras / Prosedur Kompleks');
        durVal.textContent = dur + ' menit (' + hint + ')';
      }
      if (outPrac) outPrac.textContent = Math.round(pracMin).toLocaleString('id-ID') + ' menit';
      if (outCcr) outCcr.textContent = formatRupiah(ccr) + ' / mnt';
      if (outAlloc) outAlloc.textContent = formatRupiah(alloc);
      if (outTotal) outTotal.textContent = formatRupiah(total);
      if (insight) {
        insight.textContent =
          'Dengan rasio kapasitas praktis 80% (KMK 346/2025), setiap 1 menit ruang & alat bernilai ' + formatRupiah(ccr) +
          '. Tindakan ' + dur + ' menit menyerap overhead ' + formatRupiah(alloc) + ' + BMHP ' + formatRupiah(bmhp) +
          ' + Jaspel ' + formatRupiah(jaspel) + ' = ' + formatRupiah(total) + '.';
      }
    }

    [poolEl, theoEl, durEl, bmhpEl, jaspelEl].forEach(function (el) { el.addEventListener('input', render); });
    render();
  }

  /* ==================== NEW LAB CP 4: STARKES 5 PRIORITY SCORING ==================== */
  function initLabCpPriority() {
    var tbody = document.getElementById('prioTableBody');
    var rankHost = document.getElementById('prioRankingList');
    if (!tbody || !rankHost) return;

    var customNameEl = document.getElementById('prioCustomName');
    var baseNames = [
      'Sectio Caesarea Elektif (KSM Obgyn)',
      'Code Stroke Iskemik Akut (KSM Saraf)',
      'Appendicitis Akut (KSM Bedah)',
      'Pneumonia Komunitas (KSM Penyakit Dalam)',
      'Demam Tifoid Anak (KSM Anak)',
      'Katarak Senilis'
    ];

    function clampScore(v) {
      var n = Number(v);
      if (!isFinite(n) || n < 1) return 1;
      if (n > 5) return 5;
      return n;
    }

    function render() {
      var rows = tbody.querySelectorAll('tr[data-prio-row]');
      var list = [];
      for (var i = 0; i < rows.length; i++) {
        var idx = Number(rows[i].getAttribute('data-prio-row'));
        var v = clampScore(rows[i].querySelector('[data-prio-field="v"]').value);
        var r = clampScore(rows[i].querySelector('[data-prio-field="r"]').value);
        var c = clampScore(rows[i].querySelector('[data-prio-field="c"]').value);
        var p = clampScore(rows[i].querySelector('[data-prio-field="p"]').value);
        var score = (v * 0.30) + (r * 0.25) + (c * 0.25) + (p * 0.20);
        var title = (idx === 5 && customNameEl) ? (customNameEl.value.trim() || 'Kasus Kustom RSUD') : baseNames[idx];
        list.push({ title: title, score: score, v: v, r: r, c: c, p: p });
      }

      list.sort(function (a, b) { return b.score - a.score; });

      var html = '';
      for (var k = 0; k < list.length; k++) {
        var item = list[k];
        var isTop5 = k < 5;
        html += '<div class="studio-item-row" style="' + (isTop5 ? 'border-color:var(--accent-border); background:var(--bg-surface);' : 'opacity:0.74;') + '">'
          + '<div class="studio-item-left">'
          + '<span class="mono" style="font-weight:800; color:' + (isTop5 ? 'var(--accent-deep)' : 'var(--ink-3)') + '; min-width:26px;">#' + (k + 1) + '</span>'
          + '<div><strong style="font-size:13.5px; color:var(--ink-1); display:block;">' + item.title.replace(/</g, '&lt;') + '</strong>'
          + '<span class="studio-item-meta">V:' + item.v + ' • R:' + item.r + ' • C:' + item.c + ' • Var:' + item.p + '</span></div>'
          + '</div>'
          + '<div class="studio-item-right">'
          + '<span class="mono" style="font-weight:800; font-size:14px; color:var(--ink-1);">' + item.score.toFixed(2).replace('.', ',') + '</span>'
          + '<span class="law-tag ' + (isTop5 ? '' : 'slate') + '">' + (isTop5 ? 'Masuk 5 Prioritas' : 'Cadangan') + '</span>'
          + '</div></div>';
      }
      rankHost.innerHTML = html;
    }

    tbody.addEventListener('input', render);
    render();
  }

  /* ==================== NEW LAB CP 5: MINI-STUDIO MATRIX & FORNAS ==================== */
  function initLabCpMiniStudio() {
    var presetBtns = document.querySelectorAll('[data-studio-preset]');
    var host = document.getElementById('studioItemsHost');
    if (!presetBtns.length || !host) return;

    var losRange = document.getElementById('studioLosRange');
    var losValEl = document.getElementById('studioLosVal');
    var claimModeEl = document.getElementById('studioClaimMode');
    var metaEl = document.getElementById('studioCaseMeta');
    var expEl = document.getElementById('studioExpUc');
    var worstEl = document.getElementById('studioWorstUc');
    var claimEl = document.getElementById('studioClaimVal');
    var marginEl = document.getElementById('studioMarginVal');
    var ratioBar = document.getElementById('studioRatioBar');
    var ratioTxt = document.getElementById('studioRatioTxt');
    var fornasBadge = document.getElementById('studioFornasBadge');
    var insightEl = document.getElementById('studioInsight');

    var activeKey = 'SC_ELEKTIF';
    var curItems = [];

    function cloneItems(key) {
      var src = CP_STUDIO_PRESETS[key].items;
      return src.map(function (it) {
        return {
          id: it.id, label: it.label, cat: it.cat, unitCost: it.unitCost,
          req: it.req, prob: it.prob, isDrug: it.isDrug, isFornas: it.isFornas,
          enabled: it.enabled, locked: it.locked
        };
      });
    }

    function computeAndRenderMetrics() {
      var preset = CP_STUDIO_PRESETS[activeKey];
      var extraDays = losRange ? (Number(losRange.value) || 0) : 0;
      var claimVal = (claimModeEl && claimModeEl.value === 'IDRG') ? preset.idrgSim : preset.inacbgKris;
      var claimLabel = (claimModeEl && claimModeEl.value === 'IDRG') ? 'Simulasi iDRG' : 'INA-CBG KRIS';

      var expUc = extraDays * preset.extraDayCost;
      var worstUc = extraDays * preset.extraDayCost;
      var drugTotal = 0;
      var drugFornas = 0;

      for (var i = 0; i < curItems.length; i++) {
        var it = curItems[i];
        if (!it.enabled) continue;
        var p = it.req === 'MANDATORY' ? 1 : (it.prob / 100);
        expUc += it.unitCost * p;
        worstUc += it.unitCost;
        if (it.isDrug) {
          drugTotal++;
          if (it.isFornas) drugFornas++;
        }
      }

      var margin = claimVal - expUc;
      var ratioPct = claimVal > 0 ? Math.round((expUc / claimVal) * 1000) / 10 : 0;
      var fornasPct = drugTotal > 0 ? Math.round((drugFornas / drugTotal) * 100) : 100;

      if (metaEl) metaEl.textContent = preset.meta;
      if (losValEl) {
        losValEl.textContent = extraDays === 0
          ? ('Tepat Target (' + preset.targetLos + ' hari)')
          : ('+' + extraDays + ' hari varians (Total ' + (preset.targetLos + extraDays) + ' hari)');
      }
      if (expEl) expEl.textContent = formatRupiah(expUc);
      if (worstEl) worstEl.textContent = formatRupiah(worstUc);
      if (claimEl) claimEl.textContent = formatRupiah(claimVal);
      if (marginEl) {
        marginEl.textContent = formatSignedRupiah(margin);
        marginEl.style.color = margin >= 0 ? '#059669' : '#BE123C';
      }
      if (ratioTxt) ratioTxt.textContent = ratioPct.toFixed(1).replace('.', ',') + '% dari ' + claimLabel;
      if (ratioBar) {
        ratioBar.style.width = Math.min(100, ratioPct).toFixed(1) + '%';
        ratioBar.style.background = ratioPct > 100 ? '#BE123C' : (ratioPct > 88 ? '#D97706' : '#0F766E');
      }
      if (fornasBadge) {
        var okFornas = fornasPct >= 85;
        fornasBadge.className = 'lab-status-pill ' + (okFornas ? 'ok' : 'err');
        fornasBadge.textContent = okFornas
          ? ('✓ Kepatuhan Obat Fornas: ' + fornasPct + '% (Target STARKES ≥85%)')
          : ('✕ PERINGATAN PKPO: Kepatuhan Fornas turun ke ' + fornasPct + '% (<85%)!');
      }
      if (insightEl) {
        var msg = margin < 0
          ? ('DEFISIT ' + formatRupiah(Math.abs(margin)) + ' terhadap ' + claimLabel + '. ')
          : ('SURPLUS ' + formatRupiah(margin) + ' terhadap ' + claimLabel + '. ');
        if (fornasPct < 85) {
          msg += 'Aktifnya obat Non-Fornas langsung menurunkan skor kepatuhan PKPO dan membebani biaya paket. ';
        }
        if (extraDays > 0) {
          msg += 'Keterlambatan pulang +' + extraDays + ' hari menambah biaya kamar ' + formatRupiah(extraDays * preset.extraDayCost) + '.';
        } else {
          msg += 'Coba centang obat Non-Fornas atau geser varians LOS untuk melihat perubahan margin secara instan.';
        }
        insightEl.textContent = msg;
      }
    }

    function renderItems() {
      var html = '';
      for (var i = 0; i < curItems.length; i++) {
        var it = curItems[i];
        var badge = it.req === 'MANDATORY'
          ? '<span class="cp-badge-mand">WAJIB 100%</span>'
          : '<span class="cp-badge-cond">KONDISIONAL ' + it.prob + '%</span>';
        var nonFornasTag = (it.isDrug && !it.isFornas)
          ? ' <span class="law-tag amber" style="font-size:10px; padding:1px 6px;">Non-Fornas</span>'
          : '';

        html += '<div class="studio-item-row" data-studio-idx="' + i + '">'
          + '<div class="studio-item-left">'
          + '<input type="checkbox" data-studio-toggle="' + i + '" ' + (it.enabled ? 'checked' : '') + (it.locked ? ' disabled' : '') + ' aria-label="' + it.label + '">'
          + '<div><strong style="font-size:13px; color:var(--ink-1); display:block;">' + it.label + nonFornasTag + '</strong>'
          + '<span class="studio-item-meta">' + badge + ' ' + formatRupiah(it.unitCost) + '</span></div>'
          + '</div>';

        if (!it.locked && it.req === 'CONDITIONAL') {
          html += '<div class="studio-item-right">'
            + '<select class="lab-select" data-studio-prob="' + i + '" style="width:auto; padding:4px 8px; font-size:12px;">'
            + [20, 25, 40, 60, 80, 100].map(function (p) {
                return '<option value="' + p + '"' + (it.prob === p ? ' selected' : '') + '>Prob ' + p + '%</option>';
              }).join('')
            + '</select></div>';
        }
        html += '</div>';
      }
      host.innerHTML = html;
      computeAndRenderMetrics();
    }

    host.addEventListener('change', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-studio-toggle')) {
        var idx = Number(t.getAttribute('data-studio-toggle'));
        curItems[idx].enabled = !!t.checked;
        computeAndRenderMetrics();
      } else if (t.hasAttribute('data-studio-prob')) {
        var pidx = Number(t.getAttribute('data-studio-prob'));
        curItems[pidx].prob = Number(t.value) || 25;
        renderItems();
      }
    });

    for (var b = 0; b < presetBtns.length; b++) {
      presetBtns[b].addEventListener('click', function () {
        activeKey = this.getAttribute('data-studio-preset');
        for (var k = 0; k < presetBtns.length; k++) {
          presetBtns[k].classList.toggle('active', presetBtns[k] === this);
        }
        if (losRange) losRange.value = 0;
        curItems = cloneItems(activeKey);
        renderItems();
      });
    }

    if (losRange) losRange.addEventListener('input', computeAndRenderMetrics);
    if (claimModeEl) claimModeEl.addEventListener('change', computeAndRenderMetrics);

    curItems = cloneItems(activeKey);
    renderItems();
  }

  /* ==================== NEW LAB CP 6: AUDIT PMKP 7 & UU PDP HASH ==================== */
  function fallbackHashHex(str) {
    // Deterministic 64-bit hex digest fallback when SubtleCrypto is unavailable (e.g. file://)
    var h1 = 0xdeadbeef ^ str.length;
    var h2 = 0x41c6ce57 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    var hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
    var hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
    return (hex1 + hex2).toUpperCase().slice(0, 10);
  }

  function initLabCpAuditAndUupdp() {
    var rmInput = document.getElementById('auditRmInput');
    var rmOut = document.getElementById('auditRmHashOut');
    var elemInputs = document.querySelectorAll('[data-audit-elem]');
    var losInput = document.getElementById('auditActualLos');
    var varSelect = document.getElementById('auditVarCat');
    if (!rmInput || !elemInputs.length) return;

    var compPctEl = document.getElementById('auditCompPct');
    var losTxtEl = document.getElementById('auditLosTxt');
    var compBadge = document.getElementById('auditCompBadge');
    var losBadge = document.getElementById('auditLosBadge');
    var pdcaBox = document.getElementById('auditPdcaBox');

    var PDCA_TEXT = {
      NONE: '<strong>Tindak Lanjut PDCA (Standar Terpenuhi):</strong> Dokumentasikan capaian pada laporan indikator mutu PMKP 7 bulanan sebagai bukti konsistensi kepatuhan PPA.',
      SYSTEM: '<strong>Tindak Lanjut PDCA — Varians Sistem RS (SYSTEM):</strong> Koordinasikan rapat lintas instalasi (IBS, Lab, atau Farmasi) bersama Kabid Pelayanan untuk memangkas antrean kamar operasi / SLA penunjang penyebab keterlambatan pulang.',
      CLINICIAN: '<strong>Tindak Lanjut PDCA — Varians Klinisi/PPA (CLINICIAN):</strong> Sampaikan umpan balik sejawat (<em>peer review</em>) melalui Subkomite Mutu Profesi Komite Medik dan sosialisasi ulang standar PPRA/Fornas tanpa menyalahkan individu.',
      PATIENT: '<strong>Tindak Lanjut PDCA — Varians Pasien (PATIENT):</strong> Verifikasi kelengkapan catatan klinis komplikasi/komorbid di RME. Deviasi demi keselamatan pasien adalah sah secara medis; evaluasi apakah kasus perlu masuk kriteria eksklusi CP.',
      COMMUNITY: '<strong>Tindak Lanjut PDCA — Varians Keluarga/Komunitas (COMMUNITY):</strong> Perkuat edukasi <em>discharge planning</em> dan estimasi hari pulang sejak Hari ke-1 oleh PPJA dan Case Manager.'
    };

    function updateRmHash() {
      var raw = (rmInput.value || '').trim().toUpperCase();
      if (!raw) {
        if (rmOut) rmOut.textContent = 'RM#— (Ketik Nomor RM uji coba)';
        return;
      }
      var salted = 'LUNIX_CP_SALT_DEMO::' + raw;
      if (window.crypto && window.crypto.subtle && window.TextEncoder) {
        window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted)).then(function (buf) {
          var arr = Array.from(new Uint8Array(buf));
          var hex = arr.map(function (b) { return b.toString(16).padStart(2, '0'); }).join('').toUpperCase().slice(0, 10);
          if (rmOut) rmOut.textContent = 'RM#' + hex + '  (1-Way SHA-256 • Privasi UU PDP Aman)';
        }).catch(function () {
          if (rmOut) rmOut.textContent = 'RM#' + fallbackHashHex(salted) + '  (1-Way Hash • Privasi UU PDP Aman)';
        });
      } else {
        if (rmOut) rmOut.textContent = 'RM#' + fallbackHashHex(salted) + '  (1-Way Hash • Privasi UU PDP Aman)';
      }
    }

    function updateAudit() {
      var done = 0;
      for (var i = 0; i < elemInputs.length; i++) {
        if (elemInputs[i].checked) done++;
      }
      var total = elemInputs.length;
      var pct = Math.round((done / total) * 1000) / 10;
      var isCompliant = pct >= 80;
      var targetLos = 3;
      var actualLos = Math.max(1, Number(losInput.value) || 3);
      var losDelay = actualLos - targetLos;
      var varCat = varSelect ? varSelect.value : 'NONE';

      if (compPctEl) compPctEl.textContent = pct.toFixed(1).replace('.', ',') + '% (' + done + ' / ' + total + ')';
      if (losTxtEl) {
        losTxtEl.textContent = actualLos + ' vs ' + targetLos + ' Hari' + (losDelay > 0 ? ' (+' + losDelay + ' Hr)' : ' (Sesuai)');
      }
      if (compBadge) {
        compBadge.className = 'lab-status-pill ' + (isCompliant ? 'ok' : 'err');
        compBadge.textContent = isCompliant ? '✓ PATUH STANDAR CP (≥ 80%)' : '✕ TIDAK PATUH CP (< 80%)';
      }
      if (losBadge) {
        losBadge.className = 'lab-status-pill ' + (losDelay <= 0 ? 'ok' : 'warn');
        losBadge.textContent = losDelay <= 0 ? '✓ LOS SESUAI TARGET' : ('⚠ LOS DELAY (+' + losDelay + ' Hari)');
      }
      if (pdcaBox) {
        pdcaBox.innerHTML = PDCA_TEXT[varCat] || PDCA_TEXT.NONE;
      }
    }

    rmInput.addEventListener('input', updateRmHash);
    for (var j = 0; j < elemInputs.length; j++) elemInputs[j].addEventListener('change', updateAudit);
    if (losInput) losInput.addEventListener('input', updateAudit);
    if (varSelect) varSelect.addEventListener('change', updateAudit);

    updateRmHash();
    updateAudit();
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindAppLinks();
    initMobileNav();
    initReadingProgress();
    initOverheadSimulator();
    initBorNormativeSimulator();
    initCpPackageSimulator();
    initScrollSpyToc();
    initScreenRailSpy();
    initDataSourcingFilter();
    initPrintButtons();
    initReadinessChecklists();
    initLabFilterPills();
    initLabSplitFte();
    initLabAssetAndKso();
    initLabTdabc();
    initLabCpPriority();
    initLabCpMiniStudio();
    initLabCpAuditAndUupdp();
  });
})();
