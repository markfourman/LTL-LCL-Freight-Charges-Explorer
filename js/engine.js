/* LTL & LCL Freight Charges Explorer: calculation engine.
   Pure functions, no DOM. Works in the browser (window.FCX_ENGINE) and in Node (require). */
(function (root) {
  'use strict';

  // ---------- unit factors ----------
  var LEN = { in: 0.0254, ft: 0.3048, cm: 0.01, m: 1, mm: 0.001 };              // to metres
  var WT = {                                                                        // to kilograms
    lb: 0.45359237, kg: 1, g: 0.001, oz: 0.028349523125, st: 6.35029318,
    ston: 907.18474, t: 1000, lton: 1016.0469088
  };
  var VOL = {                                                                       // to cubic metres
    L: 0.001, m3: 1, ft3: 0.028316846592, in3: 0.000016387064, usgal: 0.003785411784,
    impgal: 0.00454609, bbl: 0.158987294928, usbu: 0.03523907016688, impbu: 0.03636872, hL: 0.1
  };
  var LB = WT.lb, FT3 = VOL.ft3, IN3 = VOL.in3;

  // ---------- rounding helpers ----------
  function clean(x) { return Math.round(x * 1e9) / 1e9; }
  // Round up to the next step, ignoring floating-point dust (474.9999999 -> 475, not 476).
  function ceilTo(x, step) {
    if (!isFinite(x) || x <= 0) return 0;
    return clean(Math.ceil(x / step - 1e-7) * step);
  }
  function money(x) { return Math.round((x + 1e-9) * 100) / 100; }
  function num(v) { var n = parseFloat(v); return isFinite(n) && n > 0 ? n : 0; }

  // ---------- density rules ----------
  // A rule is {type, v}: lbft3 (lb per ft3), kgm3 (kg per m3), cm3kg (divisor), in3lb (divisor), in3kg (divisor)
  function ruleKgPerM3(rule) {
    var v = num(rule.v);
    if (!v) return 0;
    switch (rule.type) {
      case 'lbft3': return v * LB / FT3;
      case 'kgm3': return v;
      case 'cm3kg': return 1e6 / v;
      case 'in3lb': return LB / (v * IN3);
      case 'in3kg': return 1 / (v * IN3);
    }
    return 0;
  }
  function ruleLbPerFt3(rule) { return ruleKgPerM3(rule) * FT3 / LB; }

  // ---------- measuring the freight ----------
  // items: [{qty, l, w, h, wt}] ; weightPer: 'each' | 'total'
  function measureItems(items, lenUnit, wtUnit, weightPer) {
    var f = LEN[lenUnit] || 1, wf = WT[wtUnit] || 1;
    var volU3 = 0, kg = 0, pieces = 0, floorU2 = 0, maxLenU = 0, rows = [];
    (items || []).forEach(function (it) {
      var q = Math.max(0, Math.round(num(it.qty)));
      var l = num(it.l), w = num(it.w), h = num(it.h), wt = num(it.wt);
      if (!q) return;
      var v = q * l * w * h;
      volU3 += v;
      pieces += q;
      floorU2 += q * l * w;
      maxLenU = Math.max(maxLenU, l, w, h);
      var rowKg = (weightPer === 'total' ? wt : wt * q) * wf;
      kg += rowKg;
      rows.push({ qty: q, l: l, w: w, h: h, volU3: v, kg: rowKg });
    });
    var m3 = volU3 * Math.pow(f, 3);
    // exact paths for the units the course uses, so 82,080 in3 / 1,728 is exactly 47.5 ft3
    var in3 = lenUnit === 'in' ? volU3 : m3 / IN3;
    var ft3 = lenUnit === 'in' ? volU3 / 1728 : (lenUnit === 'ft' ? volU3 : m3 / FT3);
    var cm3 = lenUnit === 'cm' ? volU3 : m3 * 1e6;
    return {
      kind: 'items', pieces: pieces, rows: rows, volU3: volU3, lenUnit: lenUnit,
      m3: m3, ft3: ft3, in3: in3, cm3: cm3,
      kg: kg, lb: kg / LB,
      floorM2: floorU2 * f * f, maxLenM: maxLenU * f, maxLenIn: maxLenU * f / LEN.in
    };
  }

  // Loose bulk or liquid: the volume is the space it takes (tank, hopper, bulk).
  function measureLoose(volume, volUnit, kg) {
    var m3 = num(volume) * (VOL[volUnit] || 0);
    return {
      kind: 'loose', pieces: 0, rows: [], volU3: 0, lenUnit: null,
      m3: m3, ft3: m3 / FT3, in3: m3 / IN3, cm3: m3 * 1e6,
      kg: kg, lb: kg / LB, floorM2: 0, maxLenM: 0, maxLenIn: 0
    };
  }

  // Liquids and bulk in packages: how many packages, the gross weight, and the line item to rate.
  // pkg: {cap, capUnit, l, w, h, dimUnit, tare, tareUnit, perPallet}
  function packLoad(volume, volUnit, productKg, pkg) {
    var volM3 = num(volume) * (VOL[volUnit] || 0);
    var capM3 = num(pkg.cap) * (VOL[pkg.capUnit] || 0);
    if (!volM3 || !capM3) return null;
    var count = Math.ceil(volM3 / capM3 - 1e-9);
    var tareKg = num(pkg.tare) * (WT[pkg.tareUnit] || 1);
    var grossKg = productKg + count * tareKg;
    return {
      count: count, fillPct: volM3 / (count * capM3) * 100, tareKg: tareKg, grossKg: grossKg,
      item: { qty: count, l: num(pkg.l), w: num(pkg.w), h: num(pkg.h), wt: grossKg / count / (WT[pkg.tareUnit] || 1) },
      dimUnit: pkg.dimUnit, wtUnit: pkg.tareUnit
    };
  }

  // ---------- chargeable weight ----------
  // mode: truck | air | ocean | rail.  Returns every figure the worked steps need.
  function chargeable(m, rule, mode) {
    var kgPerM3 = ruleKgPerM3(rule);
    var lbPerFt3 = kgPerM3 * FT3 / LB;
    // volume weight through the rule's own units when we can (keeps the class example exact)
    var volLb, volKg;
    if (rule.type === 'lbft3') { volLb = m.ft3 * num(rule.v); volKg = volLb * LB; }
    else if (rule.type === 'in3lb') { volLb = m.in3 / num(rule.v); volKg = volLb * LB; }
    else if (rule.type === 'cm3kg' && rule.inAlt && m.lenUnit === 'in') { volKg = m.in3 / num(rule.inAlt); volLb = volKg / LB; }
    else if (rule.type === 'cm3kg') { volKg = m.cm3 / num(rule.v); volLb = volKg / LB; }
    else if (rule.type === 'in3kg') { volKg = m.in3 / num(rule.v); volLb = volKg / LB; }
    else { volKg = m.m3 * kgPerM3; volLb = volKg / LB; }
    if (!kgPerM3) { volKg = 0; volLb = 0; }

    var densKgM3 = m.m3 > 0 ? m.kg / m.m3 : 0;
    var densLbFt3 = m.ft3 > 0 ? m.lb / m.ft3 : 0;
    var high = m.kg >= volKg; // high density: actual weight wins (ties go to actual)
    var out = {
      mode: mode, kgPerM3: kgPerM3, lbPerFt3: lbPerFt3,
      volKg: volKg, volLb: volLb, actKg: m.kg, actLb: m.lb,
      densKgM3: densKgM3, densLbFt3: densLbFt3, high: high,
      ratio: kgPerM3 > 0 && densKgM3 > 0 ? densKgM3 / kgPerM3 : 0
    };
    if (mode === 'truck') {
      out.unit = 'lb';
      out.actR = ceilTo(m.lb, 1); out.volR = ceilTo(volLb, 1);
    } else if (mode === 'air') {
      out.unit = 'kg';
      out.actR = ceilTo(m.kg, 0.5); out.volR = ceilTo(volKg, 0.5);
    } else { // ocean and rail: weight or measure, in revenue tons (W/M)
      out.unit = 'W/M';
      out.wmVol = m.m3; out.wmWt = kgPerM3 ? m.kg / kgPerM3 : 0;
      out.actR = ceilTo(out.wmWt, 0.01); out.volR = ceilTo(m.m3, 0.01);
      out.tonnes = m.kg / 1000;
    }
    out.charge = Math.max(out.actR, out.volR);
    out.chargeKg = Math.max(m.kg, volKg);
    out.chargeLb = out.chargeKg / LB;
    return out;
  }

  // Quantity to rate, in the rate table's own unit.
  function ratingQty(c, basis) {
    if (basis === 'cwt' || basis === 'lb') return ceilTo(Math.max(c.actLb, c.volLb), 1);
    if (basis === 'kg') return ceilTo(Math.max(c.actKg, c.volKg), 0.5);
    if (basis === 'wm') return ceilTo(Math.max(c.wmVol != null ? c.wmVol : 0, c.wmWt != null ? c.wmWt : 0), 0.01);
    return 0;
  }

  // ---------- rating against a weight-break table ----------
  // table: {basis: cwt|lb|kg|wm, min: money, minQty: qty, breaks: [{from, rate, label}]}
  function rate(q, table) {
    var div = table.basis === 'cwt' ? 100 : 1;
    var breaks = (table.breaks || []).filter(function (b) { return isFinite(parseFloat(b.from)) && num(b.rate); })
      .map(function (b) { return { from: Math.max(0, parseFloat(b.from)), rate: num(b.rate), label: b.label }; })
      .sort(function (a, b) { return a.from - b.from; });
    var minCharge = num(table.min), minQty = num(table.minQty);
    if (!breaks.length) return { ok: false, reason: 'no-rates' };
    var qRated = Math.max(q, minQty);
    var idx = 0;
    for (var i = 0; i < breaks.length; i++) if (breaks[i].from <= qRated + 1e-9) idx = i;
    function charge(w, r) { return money(w / div * r); }
    var atActual = charge(qRated, breaks[idx].rate);
    var options = [];
    for (var j = idx; j < breaks.length; j++) {
      var w = Math.max(qRated, breaks[j].from);
      options.push({ i: j, weight: w, rate: breaks[j].rate, charge: charge(w, breaks[j].rate) });
    }
    var best = options[0];
    options.forEach(function (o) { if (o.charge < best.charge - 1e-9) best = o; });
    var next = breaks[idx + 1] || null, nextInfo = null;
    if (next) {
      var nextCharge = charge(next.from, next.rate);
      nextInfo = {
        i: idx + 1, from: next.from, rate: next.rate, charge: nextCharge,
        cheaper: nextCharge < atActual - 1e-9, saving: money(atActual - nextCharge),
        breakEven: next.from * next.rate / breaks[idx].rate,  // above this weight the next break is cheaper
        freeCapacity: next.from - qRated
      };
    }
    var linehaul = best.charge;
    var minApplies = minCharge > 0 && linehaul < minCharge - 1e-9;
    return {
      ok: true, q: q, qRated: qRated, minQtyApplied: qRated > q + 1e-9, div: div, breaks: breaks, idx: idx,
      atActual: atActual, best: best, nwbUsed: best.i !== idx, options: options, next: nextInfo,
      minCharge: minCharge, minApplies: minApplies,
      base: minApplies ? money(minCharge) : linehaul
    };
  }

  // Charge curve for the chart: the plain charge at each weight, and the charge after the NWB and minimum rules.
  function curve(table, qMax, steps) {
    var pts = [];
    for (var k = 0; k <= steps; k++) {
      var q = qMax * k / steps;
      if (q <= 0) q = qMax / steps / 10;
      var r = rate(q, table);
      if (!r.ok) return [];
      var raw = Math.max(r.atActual, r.minCharge);
      pts.push({ q: q, raw: raw, eff: r.base, plain: r.atActual });
    }
    return pts;
  }

  // ---------- accessorials ----------
  // ctx: {actLb, chargeKg, chargeLb, wm, base, maxLenFt}
  function accAmount(a, ctx, userRate, opt, userMin) {
    var v = 0, r;
    var kg = ctx.billedKg != null ? ctx.billedKg : ctx.chargeKg, lb = ctx.billedLb != null ? ctx.billedLb : ctx.chargeLb;
    switch (a.type) {
      case 'flat': v = a.amt; break;
      case 'cwt': v = ctx.actLb / 100 * a.rate; break;
      case 'pct': v = ctx.base * a.pct / 100; break;
      case 'perkg': v = kg * a.rate; break;
      case 'perlb': v = lb * a.rate; break;
      case 'perwm': v = ctx.wm * a.rate; break;
      case 'tier':
        var t = (a.tiers || []).filter(function (x) { return ctx.maxLenFt >= x.minFt && (x.maxFt == null || ctx.maxLenFt < x.maxFt); })[0];
        v = t ? t.amt : (a.tiers && a.tiers[0] ? a.tiers[0].amt : 0);
        break;
      case 'select':
        r = (a.options || [])[opt || 0];
        v = r ? ctx.wm * r.rate : 0;
        break;
      case 'storage':
        var days = Math.max(1, Math.round(num(userRate) || 1));
        v = Math.max(a.minShip || 0, days * Math.max(a.minDay || 0, kg * a.rate));
        break;
      case 'input':
        r = num(userRate);
        if (a.basis === 'flat') v = r;
        else if (a.basis === 'cwt') v = ctx.actLb / 100 * r;
        else if (a.basis === 'perkg') v = kg * r;
        else if (a.basis === 'perlb') v = lb * r;
        else if (a.basis === 'perwm') v = ctx.wm * r;
        else if (a.basis === 'pct') v = ctx.base * r / 100;
        break;
    }
    if (a.min) v = Math.max(v, a.min);
    if (a.max) v = Math.min(v, a.max);
    if (a.type === 'input' && a.minIn && num(userMin) && v > 0) v = Math.max(v, num(userMin));
    return money(v);
  }

  // ---------- choosing the cheapest way to bill ----------
  // The W12 slides compare whole bills: when surcharges are charged per billed kg, the next weight break
  // can lower the base freight but raise the total. priceFn(option, base) returns {extras, total}.
  function billOptions(r, priceFn) {
    if (!r.ok) return null;
    var list = r.options.map(function (o) {
      var base = r.minCharge > 0 && o.charge < r.minCharge - 1e-9 ? money(r.minCharge) : o.charge;
      var p = priceFn(o, base);
      return { o: o, base: base, extras: p.extras, total: money(base + p.extras), lines: p.lines };
    });
    var best = list[0];
    list.forEach(function (e) { if (e.total < best.total - 1e-9) best = e; });
    return { list: list, best: best, actual: list[0], next: list[1] || null };
  }
  // Weight at which billing at the next break starts to cost less in total (searches between the two breaks).
  function breakEvenTotal(r, priceFn) {
    if (!r.ok || !r.next) return null;
    var rateNow = r.breaks[r.idx].rate, nb = r.next;
    function totalAt(w) {
      var ch = money(w / r.div * rateNow), base = r.minCharge && ch < r.minCharge ? r.minCharge : ch;
      return base + priceFn({ weight: w, charge: ch, i: r.idx, rate: rateNow }, base).extras;
    }
    var nbBase = Math.max(money(nb.from / r.div * nb.rate), r.minCharge || 0);
    var target = nbBase + priceFn({ weight: nb.from, charge: money(nb.from / r.div * nb.rate), i: nb.i, rate: nb.rate }, nbBase).extras;
    var lo = r.breaks[r.idx].from, hi = nb.from;
    if (totalAt(hi - 1e-6) < target) return null; // never pays off before the break
    for (var k = 0; k < 50; k++) { var mid = (lo + hi) / 2; if (totalAt(mid) >= target) hi = mid; else lo = mid; }
    return hi;
  }

  // ---------- pallet plan (W12) ----------
  // All sizes in one length unit, weights in one weight unit. Boxes stay upright; rotation turns them 90 degrees on the pallet.
  function palletPlan(p) {
    var bl = num(p.bl), bw = num(p.bw), bh = num(p.bh), n = Math.round(num(p.n)), pl = num(p.pl), pw = num(p.pw), ph = num(p.ph), maxH = num(p.maxH);
    if (!bl || !bw || !bh || !n || !pl || !pw || !maxH) return { ok: false, reason: 'Fill in every size.' };
    var aL = Math.floor(pl / bl + 1e-9), aW = Math.floor(pw / bw + 1e-9), bL = Math.floor(pl / bw + 1e-9), bW = Math.floor(pw / bl + 1e-9);
    var rot = p.rotate && bL * bW > aL * aW;
    var alongL = rot ? bL : aL, alongW = rot ? bW : aW, perLayer = alongL * alongW;
    var layersMax = Math.floor((maxH - ph) / bh + 1e-9);
    if (perLayer < 1) return { ok: false, reason: 'The box is bigger than the pallet.' };
    if (layersMax < 1) return { ok: false, reason: 'Not even one layer fits under the maximum height.' };
    var perPallet = perLayer * layersMax, pallets = Math.ceil(n / perPallet), lines = [], left = n, plans = [];
    for (var i = 0; i < pallets; i++) {
      var boxes = Math.min(perPallet, left); left -= boxes;
      var layers = Math.ceil(boxes / perLayer), h = ph + layers * bh, wt = num(p.pwt) + boxes * num(p.bwt);
      var layerList = []; for (var j = 0; j < layers; j++) layerList.push(Math.min(perLayer, boxes - j * perLayer));
      plans.push({ boxes: boxes, layers: layers, h: h, wt: wt, layerList: layerList });
      var last = lines[lines.length - 1];
      if (last && last.h === h && last.wt === wt) last.qty++; else lines.push({ qty: 1, l: pl, w: pw, h: h, wt: wt });
    }
    return {
      ok: true, rotated: rot, fitL: rot ? pl / bw : pl / bl, fitW: rot ? pw / bl : pw / bw, alongL: alongL, alongW: alongW,
      boxL: rot ? bw : bl, boxW: rot ? bl : bw, perLayer: perLayer, layersMax: layersMax, perPallet: perPallet,
      pallets: pallets, plans: plans, lines: lines
    };
  }

  // NMFC 13-subprovision density scale (classes by lb per ft3)
  var NMFC = [
    { min: 50, cls: '50' }, { min: 35, cls: '55' }, { min: 30, cls: '60' }, { min: 22.5, cls: '65' },
    { min: 15, cls: '70' }, { min: 12, cls: '85' }, { min: 10, cls: '92.5' }, { min: 8, cls: '100' },
    { min: 6, cls: '125' }, { min: 4, cls: '175' }, { min: 2, cls: '250' }, { min: 1, cls: '300' }, { min: 0, cls: '400' }
  ];
  function nmfcClass(pcf) {
    for (var i = 0; i < NMFC.length; i++) if (pcf >= NMFC[i].min) return NMFC[i].cls;
    return '400';
  }

  // Linear feet of trailer floor. Pieces go side by side across a 98-inch-wide trailer (two 48 x 40 pallets
  // fit across), with the long side along the trailer. Stackable freight goes two high.
  // Six 48 x 40 pallets -> 3 rows x 48 in = 12 ft, matching Purolator's worked example.
  var TRAILER_W_IN = 98;
  function linearFeet(m, stackable) {
    if (!m.rows || !m.rows.length || !m.lenUnit) return 0;
    var f = LEN[m.lenUnit] / LEN.in, inches = 0;
    m.rows.forEach(function (r) {
      var a = r.l * f, b = r.w * f, longS = Math.max(a, b), shortS = Math.min(a, b);
      if (!longS) return;
      var across = Math.max(1, Math.floor(TRAILER_W_IN / shortS + 1e-9));
      var units = stackable ? Math.ceil(r.qty / 2) : r.qty;
      inches += Math.ceil(units / across) * longS;
    });
    return inches / 12;
  }

  var api = {
    LEN: LEN, WT: WT, VOL: VOL, LB: LB, FT3: FT3, IN3: IN3,
    ceilTo: ceilTo, money: money, num: num,
    ruleKgPerM3: ruleKgPerM3, ruleLbPerFt3: ruleLbPerFt3,
    measureItems: measureItems, measureLoose: measureLoose, packLoad: packLoad,
    chargeable: chargeable, ratingQty: ratingQty, rate: rate, curve: curve,
    accAmount: accAmount, billOptions: billOptions, breakEvenTotal: breakEvenTotal, palletPlan: palletPlan,
    nmfcClass: nmfcClass, NMFC: NMFC, linearFeet: linearFeet
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FCX_ENGINE = api;
})(this);
