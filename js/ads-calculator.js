/* Google Ads cost and ROI calculator. No dependencies. */
(function () {
  'use strict';

  var RATE_GBP_ZAR = 22.69; // indicative, 28 December 2026
  var presets = {
    uk: {
      trades: { spend: 1500, cpc: 3.5, conv: 8, close: 30, value: 450 },
      professional: { spend: 2000, cpc: 6, conv: 6, close: 25, value: 1500 },
      ecommerce: { spend: 1500, cpc: 0.9, conv: 2.5, close: 100, value: 70 }
    },
    za: {
      trades: { spend: 15000, cpc: 18, conv: 8, close: 30, value: 4500 },
      professional: { spend: 25000, cpc: 35, conv: 6, close: 25, value: 15000 },
      ecommerce: { spend: 15000, cpc: 6, conv: 2.5, close: 100, value: 800 }
    }
  };

  var market = 'uk';
  var preset = 'trades';
  var ids = ['spend', 'cpc', 'conv', 'close', 'value'];

  function el(id) { return document.getElementById(id); }
  function num(id) {
    var v = parseFloat(el(id).value);
    return isFinite(v) ? v : NaN;
  }
  function symbol() { return market === 'uk' ? '\u00a3' : 'R'; }
  function money(n, digits) {
    if (!isFinite(n)) return '\u2014';
    var d = digits == null ? (Math.abs(n) >= 100 ? 0 : 2) : digits;
    return symbol() + n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function gbp(n) {
    return '\u00a3' + n.toLocaleString('en-GB', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }
  function count(n) {
    if (!isFinite(n)) return '\u2014';
    return n.toLocaleString('en-GB', { maximumFractionDigits: n >= 10 ? 0 : 1 });
  }

  function applyPreset() {
    var p = presets[market][preset];
    ids.forEach(function (id) { el(id).value = p[id]; });
    document.querySelectorAll('[data-currency]').forEach(function (s) { s.textContent = symbol(); });
    document.querySelectorAll('.calc-market button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-market') === market ? 'true' : 'false');
    });
    document.querySelectorAll('.calc-presets button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === preset ? 'true' : 'false');
    });
    var valueLabel = el('value-label');
    valueLabel.textContent = preset === 'ecommerce' ? 'Average order value or gross profit per order' : 'Average customer value or gross profit per job';
    calculate();
  }

  function packFor(spendGbp) {
    if (spendGbp <= 1500) {
      return { name: 'Starter', setup: 950, monthly: 950, detail: 'for ad spend up to about \u00a31.5k a month' };
    }
    if (spendGbp <= 5000) {
      return { name: 'Growth', setup: 1250, monthly: 1250, detail: 'for ad spend of \u00a31.5k to \u00a35k a month' };
    }
    var pct = spendGbp * 0.12;
    var monthly = Math.max(2000, pct);
    return {
      name: 'Scale',
      setup: 2000,
      monthly: monthly,
      detail: 'for ad spend over \u00a35k a month. The monthly fee is \u00a32,000 or 12% of spend, whichever is higher' + (pct > 2000 ? ' (12% of this budget is ' + gbp(pct) + ')' : '')
    };
  }

  function setText(id, text) { el(id).textContent = text; }

  function calculate() {
    var spend = num('spend');
    var cpc = num('cpc');
    var conv = num('conv');
    var close = num('close');
    var value = num('value');
    var err = el('calc-error');

    if (!(spend > 0) || !(cpc > 0) || !(conv >= 0) || !(close >= 0) || !(value >= 0) || conv > 100 || close > 100) {
      err.hidden = false;
      err.textContent = 'Enter a budget and cost per click above zero, and rates between 0 and 100.';
      return;
    }
    err.hidden = true;

    var clicks = spend / cpc;
    var leads = clicks * (conv / 100);
    var customers = leads * (close / 100);
    var cpl = leads > 0 ? spend / leads : NaN;
    var cac = customers > 0 ? spend / customers : NaN;
    var revenue = customers * value;
    var roas = spend > 0 ? revenue / spend : NaN;

    var spendGbp = market === 'za' ? spend / RATE_GBP_ZAR : spend;
    var pack = packFor(spendGbp);
    var feeLocal = market === 'za' ? pack.monthly * RATE_GBP_ZAR : pack.monthly;
    var totalCost = spend + feeLocal;
    var roi = totalCost > 0 ? ((revenue - totalCost) / totalCost) * 100 : NaN;

    setText('out-clicks', count(clicks));
    setText('out-leads', count(leads));
    setText('out-cpl', leads > 0 ? money(cpl) : '\u2014');
    setText('out-customers', count(customers));
    setText('out-cac', customers > 0 ? money(cac) : '\u2014');
    setText('out-revenue', money(revenue));
    setText('out-roas', isFinite(roas) ? roas.toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'x' : '\u2014');
    setText('out-roi', isFinite(roi) ? roi.toLocaleString('en-GB', { maximumFractionDigits: 0 }) + '%' : '\u2014');

    var feeText = gbp(pack.monthly) + ' a month';
    if (market === 'za') feeText += ' (about ' + money(feeLocal, 0) + ' at the indicative rate)';
    setText('out-pack', pack.name + ': ' + gbp(pack.setup) + ' setup and ' + feeText);
    setText('out-pack-detail', 'Matched to about ' + gbp(spendGbp) + ' of monthly ad spend, ' + pack.detail + '.');
  }

  document.querySelectorAll('.calc-market button').forEach(function (b) {
    b.addEventListener('click', function () {
      market = b.getAttribute('data-market');
      applyPreset();
    });
  });
  document.querySelectorAll('.calc-presets button').forEach(function (b) {
    b.addEventListener('click', function () {
      preset = b.getAttribute('data-preset');
      applyPreset();
    });
  });
  ids.forEach(function (id) {
    el(id).addEventListener('input', calculate);
  });

  applyPreset();
})();
