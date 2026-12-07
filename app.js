/* ==========================================================================
   KÖK & LÜLE — Bespoke interactions (Engine remains untouched)
   1. Mount scrollcraft engine
   2. Signature Move: Scroll-driven SVG Pipe Cleaning Cross-Section (--sc-p)
   3. Interactive Catalog Selector Plate
   ========================================================================== */

(function () {
  'use strict';

  if (window.ScrollCraft) {
    window.ScrollCraft.mount(document);
  }

  /* --- Signature Move: Pipe Cleaning Blueprint --------------------------- */
  var cleanAct = document.getElementById('temizlik');
  var bowlOuter = document.getElementById('bp-bowl-outer');
  var stemOuter = document.getElementById('bp-stem-outer');
  var chamber = document.getElementById('bp-chamber');
  var cake = document.getElementById('bp-cake');
  var ember = document.getElementById('bp-ember');
  var residue = document.getElementById('bp-residue');
  var cleaner = document.getElementById('bp-cleaner');
  var statusText = document.getElementById('bp-status-text');
  var stepLabel = document.getElementById('clean-step-label');
  var stepButtons = Array.prototype.slice.call(document.querySelectorAll('.clean-step'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var STEP_META = [
    { label: 'Soğutma', status: 'DURUM: HAZNE ODA SICAKLIĞINA İNİYOR', target: 0.08 },
    { label: 'Harbi Geçişi', status: 'DURUM: HARBİ HAVA KANALINDAKİ NEMİ TOPLUYOR', target: 0.42 },
    { label: 'Karbon Ayarı', status: 'DURUM: 1-1.5 MM KORUYUCU KARBON TABAKASI DENGELENİYOR', target: 0.68 },
    { label: 'Derin Bakım', status: 'DURUM: KANAL TEMİZ · 24 SAAT DİNLENMEYE HAZIR', target: 0.94 }
  ];

  var strokes = [bowlOuter, stemOuter, chamber].filter(Boolean).map(function (el) {
    var len = el.getTotalLength();
    if (!reduceMotion) {
      el.style.strokeDasharray = String(len);
      el.style.strokeDashoffset = String(len);
    }
    return { el: el, len: len };
  });

  var clamp01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var lastStep = -1;

  function renderCleaning(p) {
    // 1. Draw technical outline (0..0.28)
    var drawT = reduceMotion ? 1 : clamp01(p / 0.28);
    strokes.forEach(function (s) {
      s.el.style.strokeDashoffset = String((s.len * (1 - drawT)).toFixed(1));
    });

    // 2. Ember cools down (0..0.25)
    if (ember) {
      ember.style.opacity = (0.7 * (1 - clamp01(p / 0.26))).toFixed(3);
    }

    // 3. Pipe cleaner travels from stem (x=560) into bowl heel (x=245) during 0.24..0.58
    var cleanT = clamp01((p - 0.24) / 0.34);
    var cleanerX = 560 - cleanT * 315;
    if (cleaner) {
      cleaner.setAttribute('transform', 'translate(' + cleanerX.toFixed(1) + ', 0)');
      cleaner.style.opacity = p > 0.2 && p < 0.72 ? '1' : '0.18';
    }

    // 4. Moisture / tar residue clears as cleaner passes
    if (residue) {
      residue.style.opacity = (0.55 * (1 - cleanT)).toFixed(3);
    }

    // 5. Carbon cake ring highlights (0.54..0.82)
    if (cake) {
      var cakeT = clamp01((p - 0.54) / 0.16);
      cake.style.opacity = (cakeT * 0.85).toFixed(3);
    }

    // Active step index
    var idx = p < 0.25 ? 0 : p < 0.55 ? 1 : p < 0.80 ? 2 : 3;
    if (idx !== lastStep) {
      lastStep = idx;
      if (stepLabel) stepLabel.textContent = STEP_META[idx].label;
      if (statusText) statusText.textContent = STEP_META[idx].status;
      stepButtons.forEach(function (btn, i) {
        var active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }
  }

  // Sync blueprint from engine's --sc-p without polling when idle
  if (cleanAct) {
    var rafPending = false;
    var readCleaning = function () {
      rafPending = false;
      var raw = parseFloat(cleanAct.style.getPropertyValue('--sc-p')) || 0;
      renderCleaning(clamp01(raw));
    };
    var onScroll = function () {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(readCleaning);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    renderCleaning(0);

    // Clickable steps scrub smoothly to that stage
    stepButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (reduceMotion) {
          renderCleaning(STEP_META[idx].target);
          return;
        }
        var rect = cleanAct.getBoundingClientRect();
        var top = rect.top + window.scrollY;
        var travel = Math.max(cleanAct.offsetHeight - window.innerHeight, 1);
        window.scrollTo({
          top: top + travel * STEP_META[idx].target,
          behavior: 'smooth'
        });
      });
    });
  }

  /* --- Interactive Catalog Selector Plate -------------------------------- */
  var state = { level: 'beginner', duration: 'medium' };

  var MATRIX = {
    'beginner:short': {
      tier: 'TIER I', sub: 'Başlangıç Kademesi', name: 'Kısa Mısır Koçanı',
      note: 'Kısa molalar ve ilk dolum denemeleri için hafif, serin ve masrafsız başlangıç.',
      shape: 'Short Straight Cob', tobacco: 'Yumuşak Aromatik / Burley', care: 'Her içim sonrası harbi, 12 saat dinlenme'
    },
    'beginner:medium': {
      tier: 'TIER I', sub: 'Başlangıç Kademesi', name: 'Mısır Koçanı veya Düz Armut',
      note: 'Isı kontrolünü ve üç parmak dolumunu zorlanmadan öğrenmeniz için en dengeli başlangıç.',
      shape: 'Straight Billiard', tobacco: 'Hafif Virginia / Yumuşak Aromatik', care: 'Her içim sonrası harbi, 12 saat dinlenme'
    },
    'beginner:long': {
      tier: 'TIER II', sub: 'Klasik Briar Giriş', name: 'Klasik Düz Briar',
      note: 'Uzun içimlerde duvar kalınlığı ısınmayı dengeler; ilk briar piponuz olarak yıllarca eşlik eder.',
      shape: 'Classic Billiard / Pot', tobacco: 'Doğal Virginia Karışımı', care: 'Soğuyunca harbi, 24 saat dinlenme'
    },
    'regular:short': {
      tier: 'TIER II', sub: 'Klasik Briar', name: 'Kompakt Briar (Nosewarmer)',
      note: 'Kısa ve yoğun aromalı içimler için dar hazneli klasik İtalyan briar.',
      shape: 'Apple / Prince', tobacco: 'Virginia-Perique (VaPer)', care: 'Her içim sonrası harbi, 24 saat dinlenme'
    },
    'regular:medium': {
      tier: 'TIER III', sub: 'Zanaat Mirası', name: 'Eskişehir Blok Lületaşı',
      note: 'Farklı tütün ailelerini tat geçişi olmadan denemek isteyen düzenli içiciler için en saf yüzey.',
      shape: 'Klasik Eğri Lületaşı', tobacco: 'İngiliz / Latakia veya Virginia', care: 'Karbon bırakmadan silme, balmumu bakım'
    },
    'regular:long': {
      tier: 'TIER II', sub: 'Klasik Briar', name: 'Derin Hazneli Bent Billiard',
      note: 'Bir saati aşan sakin akşam içimleri için dengeli ağırlık merkezi ve kalın hazne duvarı.',
      shape: 'Bent Billiard / Bulldog', tobacco: 'İngiliz Karışımı / Balkan', care: '24 saat dinlenme, aylık hafif alkol bakımı'
    },
    'collector:short': {
      tier: 'TIER III', sub: 'Zanaat Mirası', name: 'El Oyması Blok Lületaşı',
      note: 'Zamanla kehribar patina kazanan, ince oyma işçilikli tek blok Eskişehir lületaşı.',
      shape: 'Kafes Oyma Klasik', tobacco: 'Saf Oryantal / Virginia Flake', care: 'Yalnızca kuru harbi, el değmeden tutuş'
    },
    'collector:medium': {
      tier: 'TIER IV', sub: 'Koleksiyon Kademesi', name: 'Artisan Freehand Briar',
      note: 'Ahşabın doğal birdseye damarına göre tekil oyulmuş, el kesimi ebonit ağızlıklı atölye eseri.',
      shape: 'Plateau Freehand / Blowfish', tobacco: 'Yıllandırılmış Virginia Flake', care: '48 saat rotasyon, karnauba cilası'
    },
    'collector:long': {
      tier: 'TIER IV', sub: 'Koleksiyon Kademesi', name: 'Usta İşi Churchwarden / Calabash',
      note: 'Uzun ve serin duman yoluyla tütünün tüm katmanlarını açan koleksiyon parçası.',
      shape: 'Artisan Freehand / Calabash', tobacco: 'Yıllandırılmış Balkan / Latakia', care: '48 saat rotasyon, uzun harbi temizliği'
    }
  };

  function updatePlate() {
    var rec = MATRIX[state.level + ':' + state.duration] || MATRIX['beginner:medium'];
    document.getElementById('rec-tier').textContent = rec.tier;
    document.getElementById('rec-subtitle').textContent = rec.sub;
    document.getElementById('rec-name').textContent = rec.name;
    document.getElementById('rec-note').textContent = rec.note;
    document.getElementById('rec-shape').textContent = rec.shape;
    document.getElementById('rec-tobacco').textContent = rec.tobacco;
    document.getElementById('rec-care').textContent = rec.care;
  }

  document.querySelectorAll('[data-choice-group]').forEach(function (group) {
    var key = group.getAttribute('data-choice-group');
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('.choice-btn');
      if (!btn) return;
      state[key] = btn.getAttribute('data-value');
      group.querySelectorAll('.choice-btn').forEach(function (b) {
        var selected = b === btn;
        b.classList.toggle('is-selected', selected);
        b.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      updatePlate();
    });
  });
})();
