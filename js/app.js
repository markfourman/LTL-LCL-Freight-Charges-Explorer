/* LTL & LCL Freight Charges Explorer: user interface */
(function () {
  'use strict';
  var D = window.FCX_DATA, E = window.FCX_ENGINE;
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nf(n, d) { d = d == null ? 2 : d; return isFinite(n) ? Number(n).toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–'; }
  function na(n, max) { return isFinite(n) ? Number(n).toLocaleString('en-CA', { maximumFractionDigits: max == null ? 2 : max }) : '–'; }
  function money(x) { return (x < 0 ? '−' : '') + '$' + nf(Math.abs(x), 2); }
  function round(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  var num = E.num;

  // ---------- state ----------
  function freshLoose() {
    return {
      liquid: { qty: 2000, volUnit: 'L', product: 'water', dens: 1, densUnit: 'kgL', knownWt: 2000, knownWtUnit: 'kg', pack: 'ibc275', pk: pkFrom(D.PACKAGES.liquid[0]), stackable: false },
      bulk: { qty: 100, volUnit: 'impbu', product: 'wheat', dens: 0.75, densUnit: 'kgL', knownWt: 2000, knownWtUnit: 'kg', pack: 'bag', pk: pkFrom(D.PACKAGES.bulk[0]), stackable: false }
    };
  }
  function pkFrom(p) { return { cap: p.cap, capUnit: p.capUnit, l: p.l, w: p.w, h: p.h, dimUnit: p.dimUnit, tare: p.tare, tareUnit: p.tareUnit }; }
  var S = {
    cargo: 'solid', lenUnit: 'in', wtUnit: 'lb', weightPer: 'each',
    items: [{ qty: 2, l: 38, w: 36, h: 30, wt: 150 }], stackable: false,
    loose: freshLoose(),
    mode: 'truck',
    rule: { truck: 'ca10', air: 'iata6000', ocean: 'wm1000', rail: 'rail3' },
    custom: { truck: { type: 'lbft3', v: 10 }, air: { type: 'cm3kg', v: 6000 }, ocean: { type: 'kgm3', v: 1000 }, rail: { type: 'kgm3', v: 333.33 } },
    applyLinear: true,
    carrierId: { truck: 'class', air: 'ups', ocean: 'bench', rail: 'goodhope' },
    laneId: {}, table: null, fuel: 0, acc: {}, accIn: {}, accOpt: {}, accMin: {},
    extras: [],
    pb: { lenUnit: 'cm', wtUnit: 'kg', bl: 40, bw: 30, bh: 30, bwt: 25, n: 20, pl: 122, pw: 102, ph: 20, pwt: 20, maxH: 150, rotate: true },
    pbOpen: false, gFilter: 'all'
  };
  var R = {}; // latest results

  var BADGE = { published: '✓ Published rates', acc: 'Published accessorials', benchmark: 'Market benchmark', illustrative: 'Illustrative numbers', class: 'SCM930 class example', custom: 'Your own numbers' };
  var PALETTE = ['#f26b1d', '#0b84c6', '#7c3aed', '#16a34a', '#c8102e', '#0d9488', '#d97706', '#db2777', '#4f46e5', '#65a30d', '#0891b2', '#9333ea'];

  // ---------- helpers ----------
  function cite(key) { var s = D.SOURCES[key]; return s ? '<span class="cite">(' + esc(s.cite) + ')</span>' : ''; }
  function cites(keys) { return (keys || []).length ? '<span class="cite">(' + keys.map(function (k) { return esc(D.SOURCES[k].cite); }).join('; ') + ')</span>' : ''; }
  function sel(k, label, opts, val, struct) {
    return '<label class="field"><span>' + label + '</span><select data-k="' + k + '"' + (struct ? ' data-struct="1"' : '') + '>' +
      opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>';
  }
  function numIn(k, val, extra) { return '<input type="number" step="any" min="0" inputmode="decimal" data-k="' + k + '" value="' + esc(val) + '"' + (extra || '') + '>'; }
  function getPath(path) { return path.split('.').reduce(function (o, p) { return o == null ? o : o[p]; }, S); }
  function setPath(path, v) { var ps = path.split('.'), o = S; for (var i = 0; i < ps.length - 1; i++) { if (o[ps[i]] == null) o[ps[i]] = {}; o = o[ps[i]]; } o[ps[ps.length - 1]] = v; }
  function curCarrier() { var l = D.CARRIERS[S.mode]; return l.filter(function (c) { return c.id === S.carrierId[S.mode]; })[0] || l[0]; }
  function accList(car) { var lane = curLane(car); return (lane && lane.acc) || car.acc || []; }
  function gKey(a) { return a.g || D.ACC_GLOSS[a.id] || null; }
  function tipI(key, label) { var g = D.GLOSSARY[key]; return g ? '<button type="button" class="tipi" data-g="' + key + '" aria-label="What is ' + esc(label || g.full) + '?">i</button>' : ''; }
  function curLane(car) { if (!car.lanes) return null; var id = S.laneId[car.id] || car.defLane; return car.lanes.filter(function (l) { return l.id === id; })[0] || car.lanes[0]; }
  function curRule() {
    var id = S.rule[S.mode];
    if (id === 'custom') return { id: 'custom', name: 'Your own rule', rule: { type: S.custom[S.mode].type, v: num(S.custom[S.mode].v) } };
    return D.RULES[S.mode].filter(function (r) { return r.id === id; })[0] || D.RULES[S.mode][0];
  }
  function ruleEq(rule) {
    var k = E.ruleKgPerM3(rule); if (!k) return 'Type a value';
    var lb = k * E.FT3 / E.LB;
    return na(lb, 2) + ' lb/ft³ · ' + na(k, 1) + ' kg/m³ · ' + na(1e6 / k, 0) + ' cm³/kg · ' + na(1728 / lb, 0) + ' in³/lb';
  }
  var toastTimer;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3800); }
  function densKgL(L) {
    var v = num(L.dens);
    return { kgL: v, kgm3: v / 1000, lbusgal: v * E.LB / 3.785411784, lbft3: v * E.LB / 28.316846592, lbbu: v * E.LB / 36.36872 }[L.densUnit] || v;
  }

  // ---------- measuring ----------
  function getMeasure() {
    if (S.cargo === 'solid') return { m: E.measureItems(S.items, S.lenUnit, S.wtUnit, S.weightPer), wtUnit: S.wtUnit, lenUnit: S.lenUnit };
    var L = S.loose[S.cargo];
    var prod = D.PRODUCTS[S.cargo].filter(function (p) { return p.id === L.product; })[0] || D.PRODUCTS[S.cargo][0];
    var pack = D.PACKAGES[S.cargo].filter(function (p) { return p.id === L.pack; })[0] || D.PACKAGES[S.cargo][0];
    var volM3 = num(L.qty) * (E.VOL[L.volUnit] || 0);
    var kgL = prod.id === 'custom' ? densKgL(L) : prod.kgL;
    var productKg = prod.id === 'weight' ? num(L.knownWt) * (E.WT[L.knownWtUnit] || 1) : volM3 * 1000 * kgL;
    if (pack.loose) return { m: E.measureLoose(L.qty, L.volUnit, productKg), productKg: productKg, prod: prod, pack: pack, kgL: kgL };
    var p = E.packLoad(L.qty, L.volUnit, productKg, L.pk);
    if (!p) return { m: E.measureLoose(0, 'm3', 0), productKg: 0, prod: prod, pack: pack, kgL: kgL };
    var m = E.measureItems([{ qty: p.count, l: L.pk.l, w: L.pk.w, h: L.pk.h, wt: p.grossKg / p.count }], L.pk.dimUnit, 'kg', 'each');
    return { m: m, productKg: productKg, prod: prod, pack: pack, packed: p, kgL: kgL, lenUnit: L.pk.dimUnit, wtUnit: 'kg' };
  }

  // =====================================================================
  // STEP 1: cargo
  // =====================================================================
  function renderCargo() {
    var segs = [['solid', '📦', 'Packaged or palletized', 'Boxes, crates, pallets'], ['bulk', '🌾', 'Bulk', 'Grain, seeds, powders'], ['liquid', '🛢️', 'Liquid', 'Totes, drums, tanks']];
    var h = '<div class="seg" role="group" aria-label="Cargo type">' + segs.map(function (s) {
      return '<button type="button" class="' + (S.cargo === s[0] ? 'on' : '') + '" data-act="cargo" data-v="' + s[0] + '" aria-pressed="' + (S.cargo === s[0]) + '"><span class="ic" aria-hidden="true">' + s[1] + '</span><span>' + s[2] + '<small>' + s[3] + '</small></span></button>';
    }).join('') + '</div>';
    h += S.cargo === 'solid' ? solidUI() : looseUI();
    h += '<div class="stats" id="cargoStats"></div>';
    $('#cargoUI').innerHTML = h;
  }

  function solidUI() {
    var lu = D.SHORT[S.lenUnit], wu = D.SHORT[S.wtUnit];
    var rows = S.items.map(function (it, i) {
      return '<tr>' +
        '<td>' + numIn('items.' + i + '.qty', it.qty, ' step="1" inputmode="numeric" aria-label="Pieces, line ' + (i + 1) + '"') + '</td>' +
        '<td>' + numIn('items.' + i + '.l', it.l, ' aria-label="Length, line ' + (i + 1) + '"') + '</td>' +
        '<td>' + numIn('items.' + i + '.w', it.w, ' aria-label="Width, line ' + (i + 1) + '"') + '</td>' +
        '<td>' + numIn('items.' + i + '.h', it.h, ' aria-label="Height, line ' + (i + 1) + '"') + '</td>' +
        '<td>' + numIn('items.' + i + '.wt', it.wt, ' aria-label="Weight, line ' + (i + 1) + '"') + '</td>' +
        '<td class="x">' + (S.items.length > 1 ? '<button type="button" class="iconbtn" data-act="delrow" data-i="' + i + '" aria-label="Remove line ' + (i + 1) + '">✕</button>' : '') + '</td></tr>';
    }).join('');
    return '<div class="units">' +
      sel('lenUnit', 'Dimension units', D.LEN_UNITS, S.lenUnit, true) +
      sel('wtUnit', 'Weight units', D.WT_UNITS, S.wtUnit, true) +
      sel('weightPer', 'Weight is entered', [['each', 'per piece'], ['total', 'as a total for the line']], S.weightPer, true) +
      '</div><div class="cargo-row"><div><div class="scroll"><table class="items"><thead><tr><th>Pieces</th><th>Length (' + lu + ')</th><th>Width (' + lu + ')</th><th>Height (' + lu + ')</th><th>Weight ' + (S.weightPer === 'each' ? 'each' : 'for line') + ' (' + wu + ')</th><th class="x"><span class="sr">Remove</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="toolbar"><button type="button" class="btn small" data-act="addrow">＋ Add a line</button></div>' +
      '<label class="check" style="margin-top:12px"><input type="checkbox" data-k="stackable"' + (S.stackable ? ' checked' : '') + '><span>Stackable: pieces can go two high in a trailer <span class="small">(used for the truck linear-foot check)</span></span></label>' +
      '</div><div class="iso" id="iso"></div></div>' + palletUI();
  }

  function palletUI() {
    var p = S.pb, b = 'pb.';
    function f(k, label) { return '<label class="field"><span>' + label + '</span>' + numIn(b + k, p[k]) + '</label>'; }
    return '<details class="more pallet" id="pbBox"' + (S.pbOpen ? ' open' : '') + '><summary>🧱 Pallet plan: stack boxes on a pallet (W12)</summary><div class="in">' +
      '<p class="small">Type your boxes and pallet. This works out boxes per layer, layers, the pallet height and the weight, the same way as the W12 slides, then you can use the pallet as your freight.</p>' +
      '<div class="units">' + sel('pb.lenUnit', 'Size unit', D.LEN_UNITS, p.lenUnit) + sel('pb.wtUnit', 'Weight unit', D.WT_UNITS, p.wtUnit) + '</div>' +
      '<div class="pbgrid"><fieldset><legend>📦 Boxes</legend><div class="units">' + f('bl', 'Length') + f('bw', 'Width') + f('bh', 'Height') + f('bwt', 'Weight each') + f('n', 'How many boxes') + '</div></fieldset>' +
      '<fieldset><legend>🪵 Empty pallet</legend><div class="units">' + f('pl', 'Length') + f('pw', 'Width') + f('ph', 'Height') + f('pwt', 'Weight') + f('maxH', 'Max loading height (with pallet)') + '</div></fieldset></div>' +
      '<label class="check"><input type="checkbox" data-k="pb.rotate"' + (p.rotate ? ' checked' : '') + '><span>Boxes may be turned 90° on the pallet (they stay upright)</span></label>' +
      '<div id="pbOut"></div></div></details>';
  }

  function updatePallet() {
    var out = $('#pbOut'); if (!out) return;
    var p = S.pb, plan = E.palletPlan(p), lu = D.SHORT[p.lenUnit], wu = D.SHORT[p.wtUnit];
    if (!plan.ok) { out.innerHTML = '<div class="note warn">' + esc(plan.reason) + '</div>'; return; }
    var first = plan.plans[0], last = plan.plans[plan.plans.length - 1];
    var t = '<div class="pbsteps">' +
      '<p><b>Length:</b> ' + na(num(p.pl)) + ' ÷ ' + na(plan.boxL) + ' = ' + nf(plan.fitL, 2) + ' → ' + plan.alongL + ' boxes &nbsp; <b>Width:</b> ' + na(num(p.pw)) + ' ÷ ' + na(plan.boxW) + ' = ' + nf(plan.fitW, 2) + ' → ' + plan.alongW + ' boxes' + (plan.rotated ? ' <span class="small">(boxes turned 90°)</span>' : '') + '</p>' +
      '<p>So <b>' + plan.perLayer + ' boxes per layer</b>. Up to ' + plan.layersMax + ' layers fit under ' + na(num(p.maxH)) + ' ' + lu + ' (' + plan.perPallet + ' boxes per pallet).</p>' +
      '<p>' + na(num(p.n), 0) + ' boxes ÷ ' + plan.perLayer + ' = ' + nf(num(p.n) / plan.perLayer, 2) + ' → <b>' + (plan.pallets > 1 ? plan.pallets + ' pallets' : first.layers + ' layers (' + first.layerList.join(', ') + ')') + '</b></p>' +
      plan.plans.slice(0, 3).map(function (pl, i) {
        return '<p>' + (plan.pallets > 1 ? 'Pallet ' + (i + 1) + ': ' : '') + '<b>Height</b> ' + na(num(p.ph)) + ' + (' + pl.layers + ' × ' + na(num(p.bh)) + ') = ' + na(pl.h) + ' ' + lu + ' ≤ ' + na(num(p.maxH)) + ' ' + lu + ' · <b>Weight</b> ' + na(num(p.pwt)) + ' + (' + na(num(p.bwt)) + ' × ' + pl.boxes + ') = ' + na(pl.wt) + ' ' + wu + '</p>';
      }).join('') + (plan.pallets > 3 ? '<p class="small">…and ' + (plan.pallets - 3) + ' more.</p>' : '') +
      '<p class="pbres">Your cargo: ' + plan.lines.map(function (l) { return (l.qty > 1 ? l.qty + ' × ' : '') + na(l.l) + ' × ' + na(l.w) + ' × ' + na(l.h) + ' ' + lu + ' / ' + na(l.wt) + ' ' + wu; }).join(' + ') + '</p></div>';
    out.innerHTML = '<div class="pbwrap">' + palletSVG(p, plan, first) + t + '</div><div class="toolbar"><button type="button" class="btn primary small" data-act="pbuse">Use this as my freight ↑</button></div>';
  }

  function palletSVG(p, plan, pl) {
    var W = 200, k = W / Math.max(num(p.pl), num(p.pw)), pw = num(p.pl) * k, ph = num(p.pw) * k, boxes = '';
    for (var i = 0; i < plan.alongL; i++) for (var j = 0; j < plan.alongW; j++) boxes += '<rect x="' + (10 + i * plan.boxL * k).toFixed(1) + '" y="' + (24 + j * plan.boxW * k).toFixed(1) + '" width="' + (plan.boxL * k - 1.5).toFixed(1) + '" height="' + (plan.boxW * k - 1.5).toFixed(1) + '" rx="2" fill="#e6c08a" stroke="#7a5a32"/>';
    var top = '<svg viewBox="0 0 ' + (pw + 20) + ' ' + (ph + 40) + '" role="img" aria-label="Top view: ' + plan.perLayer + ' boxes per layer"><text x="10" y="15" font-size="11" font-weight="800" fill="#0b1f3a">Top view: ' + plan.perLayer + ' per layer</text><rect x="10" y="24" width="' + pw.toFixed(1) + '" height="' + ph.toFixed(1) + '" fill="#b98a55" opacity=".35" stroke="#7a5a32"/>' + boxes + '</svg>';
    var maxH = num(p.maxH), sk = 150 / maxH, side = '', y0 = 170;
    side += '<rect x="20" y="' + (y0 - num(p.ph) * sk).toFixed(1) + '" width="120" height="' + (num(p.ph) * sk).toFixed(1) + '" fill="#b98a55" stroke="#7a5a32"/>';
    for (var L = 0; L < pl.layers; L++) {
      var yy = y0 - (num(p.ph) + (L + 1) * num(p.bh)) * sk, wfrac = pl.layerList[L] / plan.perLayer;
      side += '<rect x="20" y="' + yy.toFixed(1) + '" width="' + (120 * wfrac).toFixed(1) + '" height="' + (num(p.bh) * sk - 1).toFixed(1) + '" fill="#e6c08a" stroke="#7a5a32"/><text x="148" y="' + (yy + num(p.bh) * sk / 2 + 4).toFixed(1) + '" font-size="10.5" font-weight="800" fill="#1c2b41">' + pl.layerList[L] + ' boxes</text>';
    }
    var my = y0 - maxH * sk;
    side += '<line x1="12" x2="210" y1="' + my.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#c8102e" stroke-dasharray="4 3"/><text x="210" y="' + (my - 4).toFixed(1) + '" font-size="10" font-weight="800" fill="#c8102e" text-anchor="end">max ' + na(maxH) + '</text>';
    var sv = '<svg viewBox="0 0 220 180" role="img" aria-label="Side view of the stacked pallet"><text x="20" y="12" font-size="11" font-weight="800" fill="#0b1f3a">Side view: ' + na(pl.h) + ' ' + D.SHORT[p.lenUnit] + ' tall</text>' + side + '</svg>';
    return '<div class="pbsvg">' + top + sv + '</div>';
  }

  function looseUI() {
    var c = S.cargo, L = S.loose[c], prods = D.PRODUCTS[c], packs = D.PACKAGES[c];
    var prod = prods.filter(function (p) { return p.id === L.product; })[0] || prods[0];
    var pack = packs.filter(function (p) { return p.id === L.pack; })[0] || packs[0];
    var h = '<div class="units">' +
      '<label class="field"><span>Quantity</span>' + numIn('loose.' + c + '.qty', L.qty) + '</label>' +
      sel('loose.' + c + '.volUnit', 'Volume unit', D.VOL_UNITS, L.volUnit, true) +
      sel('loose.' + c + '.product', c === 'bulk' ? 'Product (sets the weight)' : 'Liquid (sets the weight)', prods.map(function (p) { return [p.id, p.name]; }), L.product, true) +
      '</div>';
    if (prod.id === 'custom') {
      h += '<div class="units"><label class="field"><span>Density</span>' + numIn('loose.' + c + '.dens', L.dens) + '</label>' +
        sel('loose.' + c + '.densUnit', 'Density unit', [['kgL', 'kg per litre'], ['kgm3', 'kg per m³'], ['lbusgal', 'lb per US gallon'], ['lbft3', 'lb per ft³'], ['lbbu', 'lb per bushel (imperial)']], L.densUnit) + '</div>';
    } else if (prod.id === 'weight') {
      h += '<div class="units"><label class="field"><span>Total product weight</span>' + numIn('loose.' + c + '.knownWt', L.knownWt) + '</label>' +
        sel('loose.' + c + '.knownWtUnit', 'Weight unit', D.WT_UNITS, L.knownWtUnit) + '</div>';
    } else {
      h += '<p class="small">' + esc(prod.note || (c === 'bulk' ? 'Canadian standard bushel weight. A Canadian bushel is the imperial bushel, 36.37 L.' : '')) + ' ' + (prod.src ? cite(prod.src) : '') + (c === 'bulk' ? ' ' + cite('cgc') : '') + ' → <b>' + nf(prod.kgL, 3) + ' kg per litre</b></p>';
    }
    h += '<div class="packbox"><div class="units">' + sel('loose.' + c + '.pack', 'How is it packed?', packs.map(function (p) { return [p.id, p.name]; }), L.pack, true) + '</div>';
    if (!pack.loose) {
      var b = 'loose.' + c + '.pk.';
      h += '<div class="units">' +
        '<label class="field"><span>Capacity of one</span>' + numIn(b + 'cap', L.pk.cap) + '</label>' +
        sel(b + 'capUnit', 'Capacity unit', D.VOL_UNITS, L.pk.capUnit) +
        '<label class="field"><span>Length</span>' + numIn(b + 'l', L.pk.l) + '</label>' +
        '<label class="field"><span>Width</span>' + numIn(b + 'w', L.pk.w) + '</label>' +
        '<label class="field"><span>Height</span>' + numIn(b + 'h', L.pk.h) + '</label>' +
        sel(b + 'dimUnit', 'Size unit', D.LEN_UNITS, L.pk.dimUnit) +
        '<label class="field"><span>Empty weight of one</span>' + numIn(b + 'tare', L.pk.tare) + '</label>' +
        sel(b + 'tareUnit', 'Empty weight unit', D.WT_UNITS, L.pk.tareUnit) +
        '</div><label class="check"><input type="checkbox" data-k="loose.' + c + '.stackable"' + (L.stackable ? ' checked' : '') + '><span>Stackable two high <span class="small">(truck linear-foot check)</span></span></label>';
    }
    h += '<p class="small" style="margin-top:8px">' + esc(pack.note) + ' ' + (pack.src ? cite(pack.src) : '') + (pack.typical ? ' <span class="badge b-benchmark">typical</span>' : '') + '</p>';
    h += '<div class="packout" id="packOut"></div></div>';
    return h;
  }

  function updateCargoOut(G) {
    var m = G.m;
    var st = [
      ['Pieces', m.pieces ? na(m.pieces, 0) : (m.kind === 'loose' ? 'Loose' : '0'), m.kind === 'loose' ? 'no packages' : 'packages or pallets'],
      ['Volume', nf(m.ft3, 2) + ' ft³', nf(m.m3, 3) + ' m³'],
      ['Actual weight', na(m.lb, 1) + ' lb', na(m.kg, 1) + ' kg'],
      ['Density', nf(m.ft3 ? m.lb / m.ft3 : 0, 2) + ' lb/ft³', na(m.m3 ? m.kg / m.m3 : 0, 1) + ' kg/m³']
    ];
    $('#cargoStats').innerHTML = st.map(function (s) { return '<div class="stat"><span>' + s[0] + '</span><b>' + s[1] + '</b><em>' + s[2] + '</em></div>'; }).join('');
    var po = $('#packOut');
    if (po) {
      var L = S.loose[S.cargo];
      if (G.packed) po.innerHTML = '📦 Packed as <b>' + G.packed.count + ' × ' + esc(G.pack.name) + '</b> (' + na(L.pk.l) + ' × ' + na(L.pk.w) + ' × ' + na(L.pk.h) + ' ' + D.SHORT[L.pk.dimUnit] + '), ' + nf(G.packed.fillPct, 0) + '% full. Product ' + na(G.productKg, 1) + ' kg + packaging ' + na(G.packed.count * G.packed.tareKg, 1) + ' kg = <b>' + na(G.packed.grossKg, 1) + ' kg gross</b>.';
      else if (G.pack && G.pack.loose) po.innerHTML = '🚛 Loose cargo: the carrier fills ' + nf(m.m3, 3) + ' m³ with ' + na(G.productKg, 1) + ' kg of product. Tank and hopper freight is usually sold by the load, so treat this as a what-if.';
      else po.innerHTML = 'Type a quantity and a container size.';
    }
    var iso = $('#iso');
    if (iso) iso.innerHTML = isoSVG();
    updatePallet();
  }

  var DRAW_MAX = 12; // up to this many pieces are drawn one by one; beyond that, one box and a multiplier
  function dimTxt(v) { var u = S.lenUnit; return na(v) + (u === 'in' ? '″' : u === 'ft' ? '′' : ' ' + D.SHORT[u]); }
  function isoSVG() {
    var lines = S.items.map(function (it) { return { L: num(it.l), W: num(it.w), H: num(it.h), q: Math.max(1, Math.round(num(it.qty) || 1)) }; }).filter(function (x) { return x.L && x.W && x.H; });
    if (!lines.length) return '<p>Type a size to see your freight.</p>';
    var total = lines.reduce(function (t, x) { return t + x.q; }, 0), drawAll = total <= DRAW_MAX;
    var big = lines.slice().sort(function (a, b) { return b.L * b.W * b.H - a.L * a.W * a.H; })[0];
    var pieces = [];
    if (drawAll) lines.forEach(function (x) { for (var i = 0; i < x.q; i++) pieces.push(x); }); else pieces.push(big);
    var mx = 0; pieces.forEach(function (x) { mx = Math.max(mx, x.L, x.W, x.H); });
    var k = 100 / mx, c = Math.cos(Math.PI / 6), sn = 0.5, gap = 8;
    var cols = Math.ceil(Math.sqrt(pieces.length)), cellX = 0, cellY = 0;
    pieces.forEach(function (x) { cellX = Math.max(cellX, x.L * k); cellY = Math.max(cellY, x.W * k); });
    function P(x, y, z) { return [(x - y) * c, (x + y) * sn - z]; }
    var boxes = pieces.map(function (x, i) {
      var ox = (i % cols) * (cellX + gap), oy = Math.floor(i / cols) * (cellY + gap), l = x.L * k, w = x.W * k, h = x.H * k;
      var pts = [P(ox, oy, 0), P(ox + l, oy, 0), P(ox + l, oy + w, 0), P(ox, oy + w, 0), P(ox, oy, h), P(ox + l, oy, h), P(ox + l, oy + w, h), P(ox, oy + w, h)];
      return { x: x, pts: pts, depth: ox + l + oy + w };
    }).sort(function (a, b) { return a.depth - b.depth; });
    var all = []; boxes.forEach(function (bx) { all = all.concat(bx.pts); });
    var xs = all.map(function (p) { return p[0]; }), ys = all.map(function (p) { return p[1]; });
    var minX = Math.min.apply(0, xs), maxX = Math.max.apply(0, xs), minY = Math.min.apply(0, ys), maxY = Math.max.apply(0, ys);
    var vw = Math.max(maxX - minX, 150), fs = Math.max(10, vw / 340 * 13); // keeps labels about 13px on screen
    minX -= fs * 4.2; maxX += fs * 4.2; minY -= fs * 1.2; maxY += fs * 2.4;
    var svg = '<svg viewBox="' + minX.toFixed(1) + ' ' + minY.toFixed(1) + ' ' + (maxX - minX).toFixed(1) + ' ' + (maxY - minY).toFixed(1) + '" role="img" aria-label="Drawing of ' + (drawAll ? total + ' pieces' : 'one piece') + ', ' + dimTxt(big.L) + ' by ' + dimTxt(big.W) + ' by ' + dimTxt(big.H) + '">';
    boxes.forEach(function (bx) {
      var pts = bx.pts;
      function poly(a, fill) { return '<polygon points="' + a.map(function (i) { return pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1); }).join(' ') + '" fill="' + fill + '" stroke="#7a5a32" stroke-width="' + (fs / 9).toFixed(2) + '" stroke-linejoin="round"/>'; }
      function mid(a, b) { return [(pts[a][0] + pts[b][0]) / 2, (pts[a][1] + pts[b][1]) / 2]; }
      svg += poly([4, 5, 6, 7], '#f2d3a2') + poly([1, 2, 6, 5], '#d9ae73') + poly([3, 2, 6, 7], '#e6c08a') +
        '<line x1="' + mid(4, 5)[0].toFixed(1) + '" y1="' + mid(4, 5)[1].toFixed(1) + '" x2="' + mid(6, 7)[0].toFixed(1) + '" y2="' + mid(6, 7)[1].toFixed(1) + '" stroke="#c8a36a" stroke-width="' + (fs / 3).toFixed(1) + '" opacity=".7"/>';
    });
    // label the front box (always fully visible)
    var f = boxes[boxes.length - 1], pts = f.pts, X = f.x;
    function mid2(a, b) { return [(pts[a][0] + pts[b][0]) / 2, (pts[a][1] + pts[b][1]) / 2]; }
    var mL = mid2(1, 2), mW = mid2(2, 3), mH = mid2(2, 6);
    function lab(x, y, t, anchor) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + fs.toFixed(1) + '" font-weight="800" fill="#1c2b41" text-anchor="' + anchor + '" paint-order="stroke" stroke="#fff" stroke-width="' + (fs / 4).toFixed(1) + '">' + t + '</text>'; }
    svg += lab(mL[0] + fs * .5, mL[1] + fs * 1.3, 'W ' + dimTxt(X.W), 'start') + lab(mW[0] - fs * .5, mW[1] + fs * 1.3, 'L ' + dimTxt(X.L), 'end') + lab(mH[0] + fs * .4, mH[1], 'H ' + dimTxt(X.H), 'start') + '</svg>';
    var cap = drawAll ? (total === 1 ? '1 piece' : total + ' pieces, all drawn') : '× ' + na(total, 0) + ' pieces (drawing shows 1; more than ' + DRAW_MAX + ' get a multiplier)';
    return svg + '<p>' + cap + (lines.length > 1 ? ' · labels show the front piece' : '') + '</p>';
  }

  // =====================================================================
  // STEP 2: mode
  // =====================================================================
  // ---- vehicle pictures: drawn by default; a picture listed in img/images.js replaces the drawing
  var ART = window.FCX_ART || {}, PHOTO = {};
  function probe(key) {
    if (key in PHOTO) return; PHOTO[key] = null;
    var file = (window.FCX_IMAGES || []).filter(function (f) { return f === key || f.indexOf(key + '.') === 0; })[0];
    if (!file) return;
    var im = new Image();
    im.onload = function () { PHOTO[key] = im.src; $$('[data-art="' + key + '"],[data-mode="' + key + '"]').forEach(function (el) { el.innerHTML = artInner(el.dataset.art, el.dataset.mode); }); };
    im.src = 'img/' + (file.indexOf('.') > 0 ? file : file + '.webp');
  }
  function artInner(key, mode) { return PHOTO[key] ? '<img src="' + PHOTO[key] + '" alt="" loading="lazy">' : (PHOTO[mode] ? '<img src="' + PHOTO[mode] + '" alt="" loading="lazy">' : (ART[mode] || '')); }
  function artBox(key, mode, cls) { probe(mode); if (key !== mode) probe(key); return '<span class="art ' + (cls || '') + ' a-' + mode + '" data-art="' + key + '" data-mode="' + mode + '" aria-hidden="true">' + artInner(key, mode) + '</span>'; }

  function renderModes() {
    $('#modeUI').innerHTML = '<div class="modes" role="radiogroup" aria-label="Transport mode">' + Object.keys(D.MODES).map(function (k) {
      var md = D.MODES[k];
      return '<button type="button" role="radio" aria-checked="' + (S.mode === k) + '" class="mode ' + k + (S.mode === k ? ' on' : '') + '" data-act="mode" data-v="' + k + '"><span class="tick" aria-hidden="true">✓</span>' + artBox(k, k) + '<h3><span aria-hidden="true">' + md.icon + '</span> ' + md.name + '</h3><p>' + md.long + '</p><span class="u">' + md.unit + '</span></button>';
    }).join('') + '</div><div id="compare" class="compare"></div>';
  }

  function updateCompare(m) {
    var rows = Object.keys(D.MODES).map(function (k) {
      var rule = D.RULES[k].filter(function (r) { return r.def; })[0];
      var c = E.chargeable(m, rule.rule, k);
      var unit = c.unit, act = c.actR, vol = c.volR;
      var mx = Math.max(act, vol) || 1;
      return '<tr class="' + (S.mode === k ? 'on' : '') + '"><td>' + D.MODES[k].icon + ' ' + D.MODES[k].name + '</td><td class="small hide-sm">' + esc(rule.name) + '</td>' +
        '<td class="num-t">' + fmtUnit(act, unit) + '</td><td class="num-t">' + fmtUnit(vol, unit) + '</td>' +
        '<td class="hide-sm"><div class="mini-bar" title="Actual vs volume"><i style="width:' + (Math.min(act, vol) / mx * 100).toFixed(0) + '%;background:var(--' + k + ')"></i></div></td>' +
        '<td><b>' + (c.high ? '🧱 actual' : '☁️ volume') + '</b></td></tr>';
    }).join('');
    $('#compare').innerHTML = '<h3 class="sub">🔍 Same freight, four modes <span class="small">(each mode\'s most common rule)</span></h3><div class="scroll"><table><thead><tr><th>Mode</th><th class="hide-sm">Rule</th><th>Actual</th><th>Volume weight</th><th class="hide-sm">Smaller ÷ larger</th><th>Billed on</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="small">Air uses a gentler space allowance than ocean, so the same pallet can be "heavy" by sea and "light" by air.</p>';
  }
  function fmtUnit(v, unit) { return unit === 'W/M' ? nf(v, 2) + ' W/M' : (unit === 'kg' ? na(v, 1) + ' kg' : na(v, 0) + ' lb'); }

  // =====================================================================
  // STEP 3: density rule
  // =====================================================================
  function renderRules() {
    var rules = D.RULES[S.mode], cur = S.rule[S.mode], cu = S.custom[S.mode];
    var rows = rules.map(function (r) {
      return '<tr class="' + (cur === r.id ? 'on' : '') + '" data-act="rule" data-v="' + r.id + '" tabindex="0" role="radio" aria-checked="' + (cur === r.id) + '"><td><span class="radio"></span></td>' +
        '<td><span class="nm">' + esc(r.name) + '</span>' + (r.def ? '<span class="star">★ Most common</span>' : '') + '<div class="eq">' + ruleEq(r.rule) + '</div></td>' +
        '<td class="small">' + esc(r.where) + ' ' + cites(r.src) + '</td></tr>';
    }).join('');
    rows += '<tr class="' + (cur === 'custom' ? 'on' : '') + '" data-act="rule" data-v="custom" tabindex="0" role="radio" aria-checked="' + (cur === 'custom') + '"><td><span class="radio"></span></td>' +
      '<td><span class="nm">Other: my carrier\'s own rule</span><div class="custom-rule">' + numIn('custom.' + S.mode + '.v', cu.v, ' aria-label="Custom density value"') +
      '<select data-k="custom.' + S.mode + '.type" aria-label="Custom density unit">' + D.CUSTOM_RULE_UNITS.map(function (u) { return '<option value="' + u[0] + '"' + (u[0] === cu.type ? ' selected' : '') + '>' + u[1] + '</option>'; }).join('') + '</select></div><div class="eq" id="customEq">' + ruleEq({ type: cu.type, v: num(cu.v) }) + '</div></td>' +
      '<td class="small">Some carriers use their own factor, like 15 lb per ft³ or 1 m³ = 167 kg. Type it here.</td></tr>';
    var h = '<div class="scroll"><table class="rules" role="radiogroup" aria-label="Density rule"><thead><tr><th></th><th>Rule</th><th>Where it\'s used</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    if (S.mode === 'truck') h += '<label class="check" style="margin-top:12px"><input type="checkbox" data-k="applyLinear"' + (S.applyLinear ? ' checked' : '') + '><span><b>Also apply the linear-foot rule.</b> Freight that fills 10 ft or more of trailer floor is billed at 1,000 lb per linear foot, if that is higher ' + cite('puroRates') + '.</span></label>';
    $('#ruleUI').innerHTML = h;
  }
  function markRuleRows() {
    $$('#ruleUI tr[data-act="rule"]').forEach(function (tr) { var on = tr.dataset.v === S.rule[S.mode]; tr.classList.toggle('on', on); tr.setAttribute('aria-checked', on); });
  }

  function updateCharge() {
    var m = R.m, c = R.c, u = c.unit, mode = S.mode;
    if (!m.m3 && !m.kg) { $('#chargeUI').innerHTML = '<div class="note warn">Type the size and weight of your freight in Step 1.</div>'; return; }
    var actTxt = fmtUnit(c.actR, u), volTxt = fmtUnit(c.volR, u);
    var mx = Math.max(c.actR, c.volR) || 1;
    var actWin = c.actR >= c.volR;
    var lblA = u === 'W/M' ? 'Weight (tonnes' + (R.ruleKg !== 1000 ? ' at this ratio' : '') + ')' : 'Actual weight';
    var lblV = u === 'W/M' ? 'Measure (cubic metres)' : 'Volume weight' + (c.linApplied ? ' (linear-foot rule)' : '');
    function bar(cls, label, val, txt, win) {
      return '<div class="wbar ' + cls + (win ? ' win' : '') + '"><div class="top"><span>' + label + (win ? '<span class="tag">CHARGEABLE</span>' : '') + '</span><span class="num-t">' + txt + '</span></div><div class="track"><div class="fill" style="width:' + Math.max(3, val / mx * 100).toFixed(1) + '%"></div></div></div>';
    }
    var alt = u === 'lb' ? na(c.charge * E.LB, 1) + ' kg' : (u === 'kg' ? na(c.charge / E.LB, 1) + ' lb' : (c.high ? na(R.m.kg, 1) + ' kg' : nf(R.m.m3, 3) + ' m³'));
    var verdict = c.high
      ? '<div class="verdict high"><span class="big" aria-hidden="true">🧱</span><span><b>High-density freight.</b> It uses up the carrier\'s weight allowance before its space, so you pay on the actual weight. Think concrete or steel sheet.</span></div>'
      : '<div class="verdict low"><span class="big" aria-hidden="true">☁️</span><span><b>Low-density freight.</b> It takes more of the carrier\'s space than its weight would pay for, so you pay on the volume weight. Think pillows or ping pong balls.</span></div>';
    var left = '<div class="card"><h3>Actual weight vs volume weight</h3><div class="wbars">' +
      bar('act', lblA, c.actR, actTxt, actWin) + bar('vol', lblV, c.volR, volTxt, !actWin) + '</div>' + verdict +
      '<div class="chargebox"><span>Chargeable ' + (u === 'W/M' ? 'quantity' : 'weight') + '</span><b>' + fmtUnit(c.charge, u) + '</b><span>' + alt + (u === 'W/M' ? ' · revenue tons' : '') + '</span></div></div>';

    // density gauge
    var perLb = mode === 'truck';
    var dens = perLb ? c.densLbFt3 : c.densKgM3, be = perLb ? c.lbPerFt3 : c.kgPerM3, du = perLb ? 'lb/ft³' : 'kg/m³';
    var right = '<div class="card tint"><h3>How dense is it?</h3>' + gaugeSVG(dens, be, du) +
      '<p class="small">Your freight: <b>' + nf(c.densLbFt3, 2) + ' lb/ft³</b> (' + na(c.densKgM3, 1) + ' kg/m³). The rule\'s break-even is ' + (perLb ? nf(be, 2) + ' lb/ft³' : na(be, 1) + ' kg/m³') + '. ' +
      (c.ratio ? 'You are at <b>' + nf(c.ratio * 100, 0) + '%</b> of it.' : '') + '</p>';
    if (mode === 'truck') {
      var cls = E.nmfcClass(c.densLbFt3);
      right += '<details class="more"><summary>🏷️ U.S. freight class at this density: class ' + cls + '</summary><div class="in"><p class="small">Since July 19, 2025, about 2,000 NMFC items are classed by density alone on a 13-step scale ' + cites(['odflNmfc', 'nmfta']) + '. Lower density means a higher class and a higher rate per cwt.</p><div class="scroll"><table class="nmfc"><thead><tr><th>Density (lb/ft³)</th><th>Class</th></tr></thead><tbody>' +
        E.NMFC.map(function (n, i) { var hi = i ? E.NMFC[i - 1].min : null; return '<tr class="' + (n.cls === cls ? 'on' : '') + '"><td>' + (hi == null ? 'over ' + n.min : (n.min ? n.min + ' to under ' + hi : 'under ' + hi)) + '</td><td>' + n.cls + '</td></tr>'; }).join('') + '</tbody></table></div></div></details>';
      if (R.lin) {
        right += '<div class="note ' + (R.lin.applies ? 'warn' : 'info') + '">📏 <b>Linear feet:</b> about ' + nf(R.lin.ft, 1) + ' ft of trailer, with pieces side by side across a 98-inch trailer' + (R.lin.stack ? ' and stacked two high' : '') + '. ' +
          (R.lin.applies ? 'That is 10 ft or more, so the linear-foot rule sets a dimensional weight of ' + na(R.lin.lb, 0) + ' lb.' : 'Under 10 ft, so the linear-foot rule does not apply.') + '</div>';
      }
      if (m.ft3 >= 350 && c.densLbFt3 < (m.ft3 >= 750 ? 6 : 3)) {
        right += '<div class="note warn">⚠️ <b>Cubic-capacity rule (U.S.).</b> With ' + na(m.ft3, 0) + ' ft³ under ' + (m.ft3 >= 750 ? 6 : 3) + ' lb/ft³, XPO would bill at least ' + na(m.ft3 * 6, 0) + ' lb (6 lb per ft³) at class 125 ' + cite('xpo') + '.</div>';
      }
      if (c.actR > 10000) right += '<div class="note info">🚛 Over 10,000 lb is usually truckload territory. Purolator applies its TL fuel surcharge above 10,000 lb ' + cite('puroFuel') + '.</div>';
    } else if (u === 'W/M') {
      right += '<div class="note info">⚖️ <b>Weight or measure:</b> ' + nf(m.m3, 3) + ' m³ vs ' + na(m.kg, 1) + ' kg ÷ ' + na(c.kgPerM3, 1) + ' = ' + nf(c.wmWt, 3) + '. The bigger number is billed, rounded up to 0.01 here. Most rate cards charge at least 1 W/M.</div>';
    } else if (mode === 'air') {
      right += '<div class="note info">✈️ Air weights round up to the next half kilogram (0.5 kg) ' + cites(['asean', 'cta']) + '.</div>';
    }
    right += '</div>';
    $('#chargeUI').innerHTML = '<div class="result">' + left + right + '</div>';
  }

  function gaugeSVG(d, be, du) {
    if (!be) return '';
    var W = 360, H = 96, x0 = 16, x1 = W - 16, max = Math.max(be * 2, d * 1.15, be * 0.5);
    function X(v) { return x0 + Math.min(1, v / max) * (x1 - x0); }
    var xb = X(be), xd = X(d);
    return '<div class="gauge"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Density gauge: ' + na(d, 2) + ' ' + du + ' against a break-even of ' + na(be, 2) + '">' +
      '<rect x="' + x0 + '" y="34" width="' + (xb - x0).toFixed(1) + '" height="18" rx="9" fill="#dbe7fb"/><rect x="' + xb.toFixed(1) + '" y="34" width="' + (x1 - xb).toFixed(1) + '" height="18" rx="9" fill="#ece3d6"/>' +
      '<text x="' + (x0 + 4) + '" y="24" font-size="11" font-weight="800" fill="#23407a">☁️ volume weight wins</text>' +
      '<text x="' + (x1 - 4) + '" y="24" font-size="11" font-weight="800" fill="#4a3b26" text-anchor="end">actual weight wins 🧱</text>' +
      '<line x1="' + xb.toFixed(1) + '" y1="28" x2="' + xb.toFixed(1) + '" y2="58" stroke="#0b1f3a" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<text x="' + xb.toFixed(1) + '" y="74" font-size="10.5" font-weight="800" fill="#0b1f3a" text-anchor="middle">break-even ' + na(be, 2) + '</text>' +
      '<polygon points="' + xd.toFixed(1) + ',56 ' + (xd - 7).toFixed(1) + ',68 ' + (xd + 7).toFixed(1) + ',68" fill="#c8102e"/>' +
      '<circle cx="' + xd.toFixed(1) + '" cy="43" r="7" fill="#c8102e" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + Math.min(Math.max(xd, 40), W - 40).toFixed(1) + '" y="90" font-size="11" font-weight="900" fill="#c8102e" text-anchor="middle">you: ' + na(d, 2) + ' ' + du + '</text></svg></div>';
  }

  // =====================================================================
  // STEP 4: rates
  // =====================================================================
  function setCarrier(id, announce) {
    var list = D.CARRIERS[S.mode], car = list.filter(function (c) { return c.id === id; })[0] || list[0];
    S.carrierId[S.mode] = car.id;
    var lane = curLane(car);
    if (lane) S.laneId[car.id] = lane.id;
    S.table = clone(lane ? lane.table : car.table);
    S.fuel = car.fuel ? car.fuel.pct : 0;
    initAcc(car);
    if (car.rule && S.rule[S.mode] !== car.rule) {
      S.rule[S.mode] = car.rule; renderRules();
      if (announce) { var r = D.RULES[S.mode].filter(function (x) { return x.id === car.rule; })[0]; toast('Step 3 now uses "' + r.name + '" to match this rate card.'); }
    }
  }

  function initAcc(car) {
    S.acc = {}; S.accIn = {}; S.accOpt = {}; S.accMin = {};
    accList(car).forEach(function (a) {
      if (a.type === 'input') S.accIn[a.id] = a.def || 0;
      if (a.type === 'storage') S.accIn[a.id] = 1;
      if (a.type === 'select') S.accOpt[a.id] = 0;
      if (a.on) S.acc[a.id] = true;
    });
  }

  function autoLabel(i, b, basis) {
    var u = D.BASIS_UNIT[basis], next = S.table.breaks[i + 1], step = basis === 'wm' ? 0.01 : (basis === 'kg' ? 0.5 : 1);
    var from = num(b.from), to = next ? num(next.from) - step : null;
    function f(v) { return basis === 'wm' ? nf(v, 2) : na(v, 1); }
    if (!from && !next) return 'Any ' + (basis === 'wm' ? 'quantity' : 'weight');
    if (next && (basis === 'kg' || basis === 'wm')) return f(from) + ' to under ' + f(num(next.from)) + ' ' + u;
    return to != null && to >= from ? f(from) + '–' + f(to) + ' ' + u : f(from) + ' ' + u + ' and up';
  }

  function renderRates() {
    var list = D.CARRIERS[S.mode], car = curCarrier(), lane = curLane(car), t = S.table;
    var h = '<div class="grid2">' + sel('carrier', 'Carrier or rate source', list.map(function (c) { return [c.id, c.name]; }), car.id, true);
    if (car.lanes) {
      var groups = {}; car.lanes.forEach(function (l) { (groups[l.group] = groups[l.group] || []).push(l); });
      h += '<label class="field"><span>' + (car.laneLabel || (S.mode === 'air' ? 'Service and zone' : 'Lane')) + '</span><select data-k="lane" data-struct="1">' + Object.keys(groups).map(function (g) {
        return '<optgroup label="' + esc(g) + '">' + groups[g].map(function (l) { return '<option value="' + esc(l.id) + '"' + (lane && l.id === lane.id ? ' selected' : '') + '>' + esc(l.name) + '</option>'; }).join('') + '</optgroup>';
      }).join('') + '</select></label>';
    }
    var V = D.VEHICLES[S.mode];
    h += '</div><div class="carrier-row">' + artBox('carrier-' + car.id, S.mode, 'carrier-art') + '<div><p class="carrier-blurb"><span class="badge b-' + car.badge + '">' + BADGE[car.badge] + '</span> ' + esc(car.blurb) + ' ' + cites(car.src) + '</p>' +
      (V ? '<details class="vehicles"><summary><span class="plus" aria-hidden="true">+</span> Common vehicles for ' + D.MODES[S.mode].name.toLowerCase() + ' freight</summary><p class="small">' + esc(V.cap) + '</p><ul>' + V.list.map(function (r) { return '<li><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + ' ' + cites(r[2]) + '</li>'; }).join('') + '</ul>' + (V.note ? '<p class="small">' + esc(V.note) + '</p>' : '') + '</details>' : '') + '</div></div>';
    if (car.id === 'w12') h += '<p class="small" id="classHint"></p>';
    if (car.placeholder) h += '<div class="note warn"><b>Placeholder base rates.</b> ' + esc(car.name.split(' ·')[0]) + ' doesn\'t publish one base rate table for everyone. The table starts with ' + (S.mode === 'truck' ? 'the class example\'s numbers' : (S.mode === 'ocean' ? 'the USD 190 market benchmark' : 'illustrative IATA-style numbers')) + ' so the math works. Replace them with your quote. The accessorials below are the real published ones.</div>';

    var bl = D.BASIS_LABEL[t.basis], u = D.BASIS_UNIT[t.basis];
    h += '<div class="ratebox"><h3 class="sub">📋 Rate table <span class="small">(' + bl + (car.cur ? ', ' + car.cur : '') + ')</span></h3><div class="scroll"><table class="rtable"><thead><tr><th>Weight break</th><th>From (' + u + ')</th><th>Rate (' + bl + ')</th><th>Charge if billed here</th><th></th></tr></thead><tbody>';
    if (t.minQty != null) h += '<tr class="minrow"><td><b>Minimum quantity</b></td><td>' + numIn('table.minQty', t.minQty, ' class="edit" aria-label="Minimum quantity"') + '</td><td class="small">W/M billed at least</td><td id="rt-minq"></td><td></td></tr>';
    if (t.min != null) h += '<tr class="minrow" id="rt-min"><td><b>Minimum charge</b></td><td class="small">any weight</td><td>' + numIn('table.min', t.min, ' class="edit" aria-label="Minimum charge"') + '</td><td id="rt-min-c"></td><td></td></tr>';
    t.breaks.forEach(function (b, i) {
      h += '<tr id="rt-' + i + '"><td><b id="rt-l-' + i + '">' + autoLabel(i, b, t.basis) + '</b>' + (b.label && b.label !== autoLabel(i, b, t.basis) ? '<div class="small">' + esc(b.label) + '</div>' : '') + '</td>' +
        '<td>' + numIn('table.breaks.' + i + '.from', b.from, ' class="edit" aria-label="Break ' + (i + 1) + ' starts at"') + '</td>' +
        '<td>' + numIn('table.breaks.' + i + '.rate', b.rate, ' class="edit" aria-label="Break ' + (i + 1) + ' rate"') + '</td>' +
        '<td id="rt-c-' + i + '" class="num-t"></td><td>' + (t.breaks.length > 1 ? '<button type="button" class="iconbtn" data-act="delbreak" data-i="' + i + '" aria-label="Remove break ' + (i + 1) + '">✕</button>' : '') + '</td></tr>';
    });
    h += '</tbody></table></div><div class="toolbar"><button type="button" class="btn small" data-act="addbreak">＋ Add a weight break</button>' +
      (car.id !== 'other' ? '<button type="button" class="btn small" data-act="resettable">↺ Reset to the ' + (car.placeholder ? 'starting' : 'published') + ' table</button>' : '') + '</div>' +
      '<p class="small"><span class="pill y">billed rate</span> the break your weight falls in · <span class="pill g">cheaper</span> a heavier break that costs less · <span class="pill r">minimum</span> the minimum charge applies</p></div>';

    var fuelKey = { truck: 'FUELTRUCK', ocean: 'BAF', air: 'FUELAIR', rail: 'FUELTRUCK' }[S.mode];
    h += '<h3 class="sub">⛽ Fuel surcharge ' + tipI(fuelKey, 'a fuel surcharge') + '</h3><div class="fuelrow"><label class="field"><span>Fuel % of base freight</span>' + numIn('fuel', S.fuel, ' step="0.1"') + '</label><p class="small">' + esc(car.fuel ? car.fuel.note : '') + '</p></div>';

    var accs = accList(car);
    if (accs.length) {
      h += '<h3 class="sub">🧾 Accessorial charges' + (car.cur ? ' <span class="small">(' + car.cur + ')</span>' : '') + '</h3><p class="small">Tick what applies. ' + (S.mode === 'truck' ? 'Per-cwt charges use the actual weight, within the carrier\'s published minimum and maximum. ' : '') + 'Amounts show even when unticked, so you can compare. Tap ⓘ to see what a charge is for and whether it can be negotiated.</p><div class="acc-list">' + accs.map(accRow).join('') + '</div>';
    }
    if (car.footnote) h += '<div class="note info">' + esc(car.footnote) + '</div>';
    h += '<h3 class="sub">➕ Other charges</h3><p class="small">Anything not listed: border services, special handling, a line from your quote.</p><div id="extras">' + S.extras.map(extraRow).join('') + '</div><div class="toolbar"><button type="button" class="btn small" data-act="addextra">＋ Add a charge</button></div>';
    $('#rateUI').innerHTML = h;
  }

  function accRuleTxt(a) {
    switch (a.type) {
      case 'flat': return money(a.amt) + ' per shipment';
      case 'cwt': return money(a.rate) + ' per cwt' + (a.min ? ', min ' + money(a.min) : '') + (a.max ? ', max ' + money(a.max) : '');
      case 'pct': return a.pct + '% of base freight' + (a.min ? ', min ' + money(a.min) : '');
      case 'perkg': return money(a.rate) + ' per billed kg' + (a.min ? ', min ' + money(a.min) : ', no minimum');
      case 'perwm': return money(a.rate) + ' per W/M' + (a.min ? ', min ' + money(a.min) : '');
      case 'tier': return a.tiers.map(function (t) { return t.minFt + (t.maxFt ? ' to under ' + t.maxFt : '+') + ' ft: ' + money(t.amt); }).join(' · ');
      case 'select': return 'Pick your trade lane';
      case 'storage': return a.page || '';
      case 'input': return a.basis === 'flat' ? 'Type the amount from your quote' : 'Type the rate from your quote (' + ({ perwm: 'per W/M', perkg: 'per chargeable kg', cwt: 'per cwt', pct: '% of base freight', perlb: 'per lb' }[a.basis] || a.basis) + ')';
    }
    return '';
  }
  function accRow(a) {
    var on = !!S.acc[a.id], extra = '';
    if (a.type === 'input') extra = '<div class="extra"><span class="small">' + (a.basis === 'pct' ? '%' : '$') + '</span>' + numIn('accIn.' + a.id, S.accIn[a.id], ' aria-label="' + esc(a.name) + ' amount"') + '<span class="small">' + esc(a.help || '') + '</span>' +
      (a.minIn ? '<span class="small">min $</span>' + numIn('accMin.' + a.id, S.accMin[a.id] || '', ' placeholder="none" aria-label="' + esc(a.name) + ' minimum"') : '') + '</div>';
    if (a.type === 'storage') extra = '<div class="extra"><span class="small">Days in storage</span>' + numIn('accIn.' + a.id, S.accIn[a.id], ' step="1" aria-label="Days in storage"') + '</div>';
    if (a.type === 'select') extra = '<div class="extra"><select data-k="accOpt.' + a.id + '" aria-label="' + esc(a.name) + ' trade">' + a.options.map(function (o, i) { return '<option value="' + i + '"' + (String(S.accOpt[a.id]) === String(i) ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('') + '</select></div>';
    return '<div class="acc' + (on ? ' on' : '') + '" id="acc-' + a.id + '"><input type="checkbox" id="cb-' + a.id + '" data-k="acc.' + a.id + '"' + (on ? ' checked' : '') + '>' +
      '<label for="cb-' + a.id + '"><span class="nm">' + esc(a.name) + '</span> ' + (gKey(a) ? tipI(gKey(a), a.name) : '') + ' <span class="hint" id="hint-' + a.id + '" hidden></span><div class="rule">' + accRuleTxt(a) + (a.src ? ' ' + cite(a.src) : '') + (a.page && a.type !== 'storage' ? ' · ' + esc(a.page) : '') + '</div></label>' +
      '<span class="amt" id="amt-' + a.id + '"></span>' + extra + '</div>';
  }
  function extraRow(x, i) {
    return '<div class="extras-row"><input type="text" data-k="extras.' + i + '.name" value="' + esc(x.name) + '" placeholder="Name, e.g. border services" aria-label="Charge name">' +
      '<select data-k="extras.' + i + '.basis" aria-label="Charge basis">' + [['flat', 'flat amount'], ['cwt', 'per cwt (actual)'], ['perkg', 'per chargeable kg'], ['perwm', 'per W/M'], ['pct', '% of base freight']].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === x.basis ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
      numIn('extras.' + i + '.amt', x.amt, ' aria-label="Charge amount"') +
      '<button type="button" class="iconbtn" data-act="delextra" data-i="' + i + '" aria-label="Remove charge">✕</button></div>';
  }

  function updateRates() {
    var t = S.table, r = R.r, car = curCarrier();
    if (r.ok) {
      r.breaks.forEach(function () { });
      // map sorted breaks back to table rows by value
      S.table.breaks.forEach(function (b, i) {
        var row = $('#rt-' + i); if (!row) return;
        var lbl = $('#rt-l-' + i); if (lbl) lbl.textContent = autoLabel(i, b, t.basis);
        var from = Math.max(0, parseFloat(b.from)), rt = num(b.rate);
        var cell = $('#rt-c-' + i);
        row.classList.remove('applies', 'nwb');
        if (!rt || !isFinite(from)) { cell.textContent = '–'; return; }
        var w = Math.max(r.qRated, from), ch = E.money(w / r.div * rt);
        var isIdx = r.breaks[r.idx] && r.breaks[r.idx].from === from && r.breaks[r.idx].rate === rt;
        var cheaper = from > r.qRated && ch < r.atActual - 1e-9;
        if (from > r.qRated + 1e-9 || isIdx) {
          cell.innerHTML = fmtQ(w, t.basis) + ' → <b>' + money(ch) + '</b> ' + (isIdx ? '<span class="pill y">billed rate</span>' : (cheaper ? '<span class="pill g">cheaper</span>' : ''));
        } else cell.innerHTML = '<span class="small">below your weight</span>';
        if (isIdx) row.classList.add('applies');
        if (cheaper && r.best.i === r.breaks.map(function (x) { return x.from; }).indexOf(from)) row.classList.add('nwb');
      });
      var mc = $('#rt-min-c');
      if (mc) mc.innerHTML = r.minCharge ? (r.minApplies ? '<b>' + money(r.minCharge) + '</b> <span class="pill r">minimum</span>' : '<span class="small">not reached</span>') : '<span class="small">none</span>';
      var mq = $('#rt-minq');
      if (mq) mq.innerHTML = r.minQtyApplied ? '<span class="pill r">minimum</span> billed as ' + nf(r.qRated, 2) + ' W/M' : '<span class="small">not reached</span>';
    }
    accList(car).forEach(function (a) {
      var el = $('#amt-' + a.id); if (!el) return;
      var amt = E.accAmount(a, R.ctx, S.accIn[a.id], S.accOpt[a.id], S.accMin[a.id]);
      el.innerHTML = S.acc[a.id] ? money(amt) : '<span class="small">' + money(amt) + '</span>';
      $('#acc-' + a.id).classList.toggle('on', !!S.acc[a.id]);
      var hint = $('#hint-' + a.id);
      if (hint) { var show = a.autoLenIn && R.m.maxLenIn >= a.autoLenIn; hint.hidden = !show; if (show) hint.textContent = 'Longest piece is ' + nf(R.m.maxLenIn / 12, 1) + ' ft'; }
    });
  }
  function fmtQ(q, basis) { return basis === 'wm' ? nf(q, 2) + ' W/M' : (basis === 'kg' ? na(q, 1) + ' kg' : na(q, 0) + ' lb'); }
  function rateTxt(rate, basis) { return basis === 'cwt' ? money(rate) + '/cwt' : (basis === 'wm' ? money(rate) + ' per W/M' : money(rate) + '/' + basis); }

  // Show the arithmetic for one surcharge, like the W13 air handout: 45 kg × $0.15 = $6.75 < min $7.50 → $7.50
  function accFormula(a, ctx, amt, userRate) {
    var raw, f = '', ur = userRate != null ? userRate : S.accIn[a.id];
    var plain = Object.assign({}, a, { min: 0, max: 0, minIn: false });
    raw = E.accAmount(plain, ctx, ur, S.accOpt[a.id]);
    var kg = ctx.billedKg != null ? ctx.billedKg : ctx.chargeKg, basis = a.type === 'input' ? a.basis : a.type, rate = a.type === 'input' ? num(ur) : (a.rate != null ? a.rate : a.pct);
    if (a.type === 'flat' || basis === 'flat') return money(amt) + ' flat';
    if (basis === 'cwt') f = na(ctx.actLb, 0) + ' lb × ' + money(rate) + ' ÷ 100';
    else if (basis === 'pct') f = money(ctx.base) + ' × ' + na(rate, 2) + '%';
    else if (basis === 'perkg') f = na(kg, 1) + ' kg × ' + money(rate);
    else if (basis === 'perlb') f = na(kg / E.LB, 0) + ' lb × ' + money(rate);
    else if (basis === 'perwm') f = nf(ctx.wm, 2) + ' W/M × ' + money(rate);
    else if (a.type === 'select') { var o = a.options[S.accOpt[a.id] || 0]; f = nf(ctx.wm, 2) + ' W/M × ' + money(o ? o.rate : 0); }
    else if (a.type === 'tier') return 'longest piece ' + nf(ctx.maxLenFt, 1) + ' ft → ' + money(amt);
    else if (a.type === 'storage') return Math.max(1, Math.round(num(ur) || 1)) + ' day(s), ' + na(kg, 1) + ' kg × ' + money(a.rate) + ' a day, with minimums → ' + money(amt);
    f += ' = ' + money(raw);
    if (amt > raw + 0.004) f += ' < min ' + money(amt) + ', so the minimum applies';
    else if (amt < raw - 0.004) f += ' > max, so ' + money(amt) + ' applies';
    return f;
  }

  // =====================================================================
  // RECALC
  // =====================================================================
  function recalc() {
    var G = getMeasure(), m = G.m, ruleObj = curRule(), spec = ruleObj.rule;
    var c = E.chargeable(m, spec, S.mode), lin = null;
    if (S.mode === 'truck' && m.kind === 'items' && m.floorM2 > 0) {
      var stack = S.cargo === 'solid' ? S.stackable : S.loose[S.cargo].stackable;
      var ft = E.linearFeet(m, stack);
      lin = { ft: ft, stack: stack, applies: S.applyLinear && ft >= 10 - 1e-9, lb: Math.ceil(ft - 1e-9) * 1000 };
      if (lin.applies && lin.lb > c.volLb) {
        c = Object.assign({}, c, { volLb: lin.lb, volKg: lin.lb * E.LB, volR: lin.lb, linApplied: true });
        c.charge = Math.max(c.actR, c.volR); c.chargeKg = Math.max(m.kg, c.volKg); c.chargeLb = c.chargeKg / E.LB; c.high = m.kg >= c.volKg;
      } else lin.applies = false;
    }
    var car = curCarrier(), q = E.ratingQty(c, S.table.basis), r = E.rate(q, S.table), basis = S.table.basis;
    var accs = accList(car), fuelPct = num(S.fuel);
    // Price everything that rides on top of the base freight, for one way of billing (option o).
    function priceOption(o, base) {
      var billedKg = basis === 'kg' ? o.weight : (basis === 'wm' ? c.chargeKg : o.weight * E.LB);
      var ctx = { actLb: m.lb, chargeKg: c.chargeKg, chargeLb: c.chargeLb, billedKg: billedKg, billedLb: billedKg / E.LB,
        wm: basis === 'wm' ? o.weight : c.charge, base: base, maxLenFt: m.maxLenIn / 12 };
      var lines = [], pi = 0;
      if (fuelPct) lines.push({ key: 'fuel', name: 'Fuel surcharge (' + na(fuelPct, 2) + '%)', amt: E.money(base * fuelPct / 100), color: '#e39a0b', f: money(base) + ' × ' + na(fuelPct, 2) + '%' });
      accs.forEach(function (a) {
        if (!S.acc[a.id]) return;
        var amt = E.accAmount(a, ctx, S.accIn[a.id], S.accOpt[a.id], S.accMin[a.id]);
        lines.push({ key: a.id, g: gKey(a), name: a.name, amt: amt, color: PALETTE[pi++ % PALETTE.length], f: accFormula(a, ctx, amt) });
      });
      S.extras.forEach(function (x, i) {
        var xa = { type: 'input', basis: x.basis }, amt = E.accAmount(xa, ctx, x.amt);
        if (amt) lines.push({ key: 'x' + i, name: x.name || 'Other charge', amt: amt, color: '#8a97a8', f: accFormula(xa, ctx, amt, x.amt) });
      });
      return { extras: E.money(lines.reduce(function (t, l) { return t + l.amt; }, 0)), lines: lines, ctx: ctx };
    }
    var B = null, ctx = priceOption({ weight: q, charge: 0 }, 0).ctx, lines = [], total = 0;
    if (r.ok) {
      B = E.billOptions(r, priceOption);
      var best = B.best;
      r.best = best.o; r.base = best.base; r.nwbUsed = best.o.i !== r.idx; r.minApplies = best.base > best.o.charge + 1e-9;
      ctx = priceOption(best.o, best.base).ctx;
      lines = [{ key: 'base', name: 'Base freight', amt: best.base, color: '#0b1f3a' }].concat(best.lines);
      total = best.total;
      B.breakEven = E.breakEvenTotal(r, priceOption);
      var diffX = B.next ? (B.next.extras - B.actual.extras) - (B.next.base - B.actual.base) * fuelPct / 100 : 0;
      B.weightExtras = Math.abs(diffX) > 0.004; // surcharges that grow with the billed weight
    }
    R = { G: G, m: m, ruleObj: ruleObj, spec: spec, ruleKg: E.ruleKgPerM3(spec), c: c, lin: lin, car: car, q: q, r: r, B: B, ctx: ctx, lines: lines, total: E.money(total), cur: car.cur };
    updateCargoOut(G); updateCompare(m); updateCharge(); updateRates(); updateBill();
    var ch = $('#classHint'); if (ch) ch.innerHTML = 'Not sure? By density alone, the U.S. NMFC 13-step scale would put your freight in <b>class ' + E.nmfcClass(c.densLbFt3) + '</b> (' + nf(c.densLbFt3, 2) + ' lb/ft³). The course chart classes by product, so use the class your product is listed under.';
    var ce = $('#customEq'); if (ce) ce.textContent = ruleEq({ type: S.custom[S.mode].type, v: num(S.custom[S.mode].v) });
    tipify($('#main'));
    if (tipTarget && !document.body.contains(tipTarget)) hideTip();
  }

  // =====================================================================
  // STEP 5: bill
  // =====================================================================
  function updateBill() {
    var r = R.r, m = R.m, c = R.c, t = S.table, cur = R.cur;
    if (!r.ok) { $('#billUI').innerHTML = '<div class="note warn">The rate table needs at least one weight break with a rate. Add one in Step 4.</div>'; return; }
    if (!m.m3 && !m.kg) { $('#billUI').innerHTML = '<div class="note warn">Type your freight in Step 1 to see the bill.</div>'; return; }
    var curTag = cur ? '<span class="cur">' + cur + '</span>' : '';
    var per = [];
    if (m.lb) per.push(money(R.total / m.lb) + ' per lb actual');
    if (m.kg) per.push(money(R.total / m.kg) + ' per kg');
    if (m.pieces) per.push(money(R.total / m.pieces) + ' per piece');
    if (m.m3) per.push(money(R.total / m.m3) + ' per m³');
    var top = '<div class="total"><div class="lbl2">' + D.MODES[S.mode].icon + ' Estimated total · ' + esc(R.car.short || R.car.name.split(' ·')[0]) + (R.car.id === 'w12' && curLane(R.car) ? ', ' + esc(curLane(R.car).name.split(':')[0]) : '') + '</div><b>' + money(R.total) + curTag + '</b><div class="per">' + per.map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div>' +
      (R.car.placeholder ? '<p class="small" style="color:#ffd7a8;margin:10px 0 0">⚠️ Uses placeholder base rates. Type your quote in Step 4.</p>' : '') + '</div>';

    var rows = R.lines.map(function (l) { return '<tr><td><span class="dot" style="background:' + l.color + '"></span>' + esc(l.name) + (l.g ? ' ' + tipI(l.g, l.name) : '') + '<div class="small">' + (l.key === 'base' ? baseDesc() : esc(l.f || '')) + '</div></td><td>' + money(l.amt) + '</td></tr>'; }).join('');
    var stack = '<div class="stack" role="img" aria-label="Share of each charge">' + R.lines.map(function (l) { return R.total ? '<i style="width:' + (l.amt / R.total * 100).toFixed(2) + '%;background:' + l.color + '" title="' + esc(l.name) + ': ' + money(l.amt) + '"></i>' : ''; }).join('') + '</div>';
    var bd = '<div class="card">' + stack + '<table class="breakdown">' + rows + '<tr class="sum"><td><b>Total</b></td><td>' + money(R.total) + (cur ? ' ' + cur : '') + '</td></tr></table></div>';

    var h = '<div class="bill-top">' + top + bd + '</div>';
    h += nwbCard();
    h += '<div class="chartwrap card"><h3>📈 Charge by weight: where the breaks pay off</h3>' + chartSVG() +
      (R.B && R.B.weightExtras && baseOnlyBest().i !== R.r.best.i ? '<div class="note info">The red line is base freight only. Here the next break lowers the base freight, but surcharges charged per billed kg make the whole bill higher, so the bill stays at your weight.</div>' : '') +
      '<div class="legend"><span><i style="background:#c8102e"></i>Base freight you pay (minimum and next-break rule)</span><span><i style="background:#8a97a8"></i>Rate of the bracket alone</span><span><i style="background:#9fe0c0;height:10px"></i>Zone where the next break is cheaper</span></div></div>';
    h += '<h3 class="sub">🧮 Worked steps</h3><ol class="steps">' + buildSteps().map(function (s) {
      return '<li class="' + (s.key ? 'key' : '') + '"><span class="sn">' + (s.n ? 'Step<b>' + s.n + '</b>' : '<b>' + s.icon + '</b>') + '</span><div><h4>' + s.title + '</h4><div class="math">' + s.math + '</div>' + (s.why ? '<p class="why">' + s.why + '</p>' : '') + '</div></li>';
    }).join('') + '</ol>';
    h += '<div class="toolbar"><button type="button" class="btn small" data-act="copy">📋 Copy the steps</button><button type="button" class="btn small" data-act="print">🖨️ Print or save as PDF</button></div>';
    $('#billUI').innerHTML = h;
  }

  function baseDesc() {
    var r = R.r, t = S.table;
    if (r.minApplies) return 'Minimum charge (the weight-based charge, ' + money(r.best.charge) + ', is below it)';
    var b = r.best;
    return (r.nwbUsed ? 'Rated at the next weight break: ' : '') + fmtQ(b.weight, t.basis) + ' × ' + rateTxt(b.rate, t.basis);
  }

  function baseOnlyBest() { var r = R.r, b = r.options[0]; r.options.forEach(function (o) { if (o.charge < b.charge - 1e-9) b = o; }); return b; }
  function nwbCard() {
    var r = R.r, t = S.table, n = r.next, B = R.B;
    if (!n || !B || !B.next) return '<div class="nwbcard no" style="margin-top:16px"><h3>📉 Next weight break</h3><p>Your ' + fmtQ(r.qRated, t.basis) + ' is already in the heaviest bracket of this table, so there is no higher break to check.</p></div>';
    var act = B.actual, nx = B.next, moved = B.best.o.i !== r.idx, be = B.breakEven;
    var verdictTxt;
    if (moved) verdictTxt = '<b>Yes: billing at ' + fmtQ(B.best.o.weight, t.basis) + ' saves ' + money(act.total - B.best.total) + ' on the whole bill.</b> The extra ' + fmtQ(B.best.o.weight - r.qRated, t.basis) + ' is space you have already paid for.';
    else if (nx.base < act.base - 1e-9) verdictTxt = '<b>Not this time.</b> The base freight is ' + money(act.base - nx.base) + ' cheaper at ' + fmtQ(n.from, t.basis) + ', but the surcharges charged on the extra weight add ' + money(nx.extras - act.extras) + ', so the whole bill is ' + money(nx.total - act.total) + ' more. Stay at ' + fmtQ(r.qRated, t.basis) + '.';
    else verdictTxt = '<b>No: it costs ' + money(nx.total - act.total) + ' more.</b>' + (be ? ' Billing at the next break only pays off from about ' + fmtQ(be, t.basis) + '.' : '');
    var showTot = B.weightExtras || act.extras > 0;
    var h = '<div class="nwbcard' + (moved ? '' : ' no') + '" style="margin-top:16px"><h3>📉 Is the next weight break cheaper?</h3><p>' + verdictTxt + '</p><div class="row">' +
      kv('At your weight', fmtQ(r.qRated, t.basis) + ' × ' + rateTxt(r.breaks[r.idx].rate, t.basis) + (showTot ? ' · whole bill ' + money(act.total) : ''), money(act.base)) +
      kv('At the next break', fmtQ(n.from, t.basis) + ' × ' + rateTxt(n.rate, t.basis) + (showTot ? ' · whole bill ' + money(nx.total) : ''), money(nx.base)) +
      kv('Break-even weight', be ? 'above this, the next break is cheaper' + (B.weightExtras ? ' (whole bill)' : '') : 'the next break never pays off here', be ? fmtQ(be, t.basis) : '–') +
      '</div>';
    h += '<details class="more"><summary>🤔 Can I declare a higher weight to get the cheaper rate?</summary><div class="in"><p>Yes, the chargeable weight. The W12 slides call this <b>declaring a higher chargeable weight</b>: you are billed at the next break\'s weight and rate because the tariff allows it. The gap is called <b>deficit weight</b>. ' +
      (moved ? 'Here, anything from about ' + fmtQ(be || r.qRated, t.basis) + ' up to ' + fmtQ(B.best.o.weight, t.basis) + ' costs the same, so you could even <b>add product</b> for free.' : '') +
      '</p><p>What you must not change is the <b>actual weight</b> on the bill of lading. Carriers re-weigh freight, and a wrong weight brings reweigh fees and safety problems.</p>' +
      (B.weightExtras ? '<p class="small">Watch per-kg surcharges: they are charged on the declared weight too, so compare whole bills, as on W12 slide 15.</p>' : '') + '</div></details></div>';
    return h;
  }
  function niceStep(x) { if (!(x > 0)) return 1; var p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
  function kv(lbl, sub, val) { return '<div class="kv"><span>' + lbl + '</span><b>' + val + '</b><span>' + sub + '</span></div>'; }

  function chartSVG() {
    var t = S.table, r = R.r, br = r.breaks, q = r.qRated;
    var nextFrom = r.next ? r.next.from : 0, second = br[1] ? br[1].from : 0;
    var xMax = Math.max(q * 1.5, nextFrom * 1.3, second * 1.4, t.basis === 'wm' ? 3 : 10);
    if (!q) xMax = (second || 1000) * 1.5;
    var xs0 = niceStep(xMax / 5); xMax = Math.ceil(xMax / xs0) * xs0;
    var pts = E.curve(t, xMax, 320); if (!pts.length) return '';
    var cw = ($('#billUI') && $('#billUI').clientWidth) || 720;
    var W = Math.round(Math.max(330, Math.min(720, cw - 36))), H = W < 520 ? 270 : 300, L = W < 520 ? 52 : 70, Rr = 14, T = 18, B = 46, pw = W - L - Rr, ph = H - T - B;
    var yTop = Math.max.apply(0, pts.map(function (p) { return p.raw; })) * 1.08 || 1;
    var yStep = niceStep(yTop / 4), yMax = Math.ceil(yTop / yStep) * yStep;
    var xStep = xs0;
    function X(v) { return L + v / xMax * pw; } function Y(v) { return T + ph - v / yMax * ph; }
    function path(key) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p.q).toFixed(1) + ',' + Y(p[key]).toFixed(1); }).join(''); }
    var zone = '';
    for (var i = 0; i < pts.length; i++) {
      if (pts[i].eff < pts[i].raw - 0.005) {
        var j = i; while (j + 1 < pts.length && pts[j + 1].eff < pts[j + 1].raw - 0.005) j++;
        var top = '', bot = '';
        for (var k = i; k <= j; k++) top += (k === i ? 'M' : 'L') + X(pts[k].q).toFixed(1) + ',' + Y(pts[k].raw).toFixed(1);
        for (k = j; k >= i; k--) bot += 'L' + X(pts[k].q).toFixed(1) + ',' + Y(pts[k].eff).toFixed(1);
        zone += '<path d="' + top + bot + 'Z" fill="#9fe0c0" opacity=".7"/>';
        i = j;
      }
    }
    var grid = '';
    for (var g = 0; g * yStep <= yMax + 1e-9; g++) { var yv = yStep * g; grid += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + Y(yv).toFixed(1) + '" y2="' + Y(yv).toFixed(1) + '" stroke="#ece7df"/><text x="' + (L - 8) + '" y="' + (Y(yv) + 4).toFixed(1) + '" font-size="11" fill="#5a6b82" text-anchor="end">$' + na(yv, yv < 10 ? 1 : 0) + '</text>'; }
    for (g = 0; g * xStep <= xMax + 1e-9; g++) { var xv = xStep * g; grid += '<text x="' + X(xv).toFixed(1) + '" y="' + (H - B + 18) + '" font-size="11" fill="#5a6b82" text-anchor="middle">' + (t.basis === 'wm' ? nf(xv, 1) : na(xv, 0)) + '</text>'; }
    grid += '<text x="' + (L + pw / 2) + '" y="' + (H - 8) + '" font-size="12" font-weight="800" fill="#0b1f3a" text-anchor="middle">Chargeable ' + (t.basis === 'wm' ? 'quantity (W/M)' : 'weight (' + D.BASIS_UNIT[t.basis] + ')') + '</text>';
    var brk = '';
    var lastLX = -1e9, lvl = 0;
    br.forEach(function (b) {
      if (!(b.from > 0 && b.from < xMax)) return;
      var bx = X(b.from); lvl = bx - lastLX < 74 ? (lvl + 1) % 3 : 0; lastLX = bx;
      brk += '<line x1="' + bx.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y1="' + T + '" y2="' + (T + ph) + '" stroke="#0b1f3a" stroke-dasharray="3 4" opacity=".35"/><text x="' + (bx + 4).toFixed(1) + '" y="' + (T + 12 + lvl * 14) + '" font-size="10.5" font-weight="800" fill="#0b1f3a" opacity=".7">' + (t.basis === 'wm' ? nf(b.from, 1) : na(b.from, 0)) + (lvl ? '' : ' break') + '</text>';
    });
    if (r.minCharge) brk += '<text x="' + (W - Rr - 4) + '" y="' + (Y(r.minCharge) - 5).toFixed(1) + '" font-size="10.5" font-weight="800" fill="#9b0c24" text-anchor="end">minimum ' + money(r.minCharge) + '</text>';
    var mx = X(q), my = Y(r.base);
    var lab = 'you: ' + fmtQ(q, t.basis) + ' → ' + money(r.base);
    var lx = Math.min(Math.max(mx, L + 70), W - Rr - 70);
    var marker = '<line x1="' + mx.toFixed(1) + '" x2="' + mx.toFixed(1) + '" y1="' + my.toFixed(1) + '" y2="' + (T + ph) + '" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="2 3"/>' +
      '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="7" fill="#c8102e" stroke="#fff" stroke-width="2.5"/>' +
      '<rect x="' + (lx - 72).toFixed(1) + '" y="' + (my - 34).toFixed(1) + '" width="144" height="20" rx="10" fill="#c8102e"/>' +
      '<text x="' + lx.toFixed(1) + '" y="' + (my - 20).toFixed(1) + '" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">' + esc(lab) + '</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Chart of freight charge against chargeable weight, showing weight breaks and your shipment">' + grid + zone + brk +
      '<path d="' + path('raw') + '" fill="none" stroke="#8a97a8" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<path d="' + path('eff') + '" fill="none" stroke="#c8102e" stroke-width="3" stroke-linejoin="round"/>' + marker + '</svg>';
  }

  // ---------- worked steps (mirrors the W13 slides) ----------
  function buildSteps() {
    var G = R.G, m = R.m, c = R.c, spec = R.spec, r = R.r, t = S.table, mode = S.mode, out = [];
    var lu = G.lenUnit ? D.SHORT[G.lenUnit] : '', u = c.unit;
    var ruleName = esc(R.ruleObj.name);
    // Step 1
    var s1;
    if (m.kind === 'items') {
      var dsx = lu === 'in' ? '″' : ' ' + lu;
      s1 = m.rows.map(function (rw) { return na(rw.l) + dsx + ' × ' + na(rw.w) + dsx + ' × ' + na(rw.h) + dsx + ' × ' + rw.qty + (rw.qty > 1 ? ' pieces' : ' piece'); }).join(' + ') + ' = ' + na(m.volU3, 2) + ' ' + lu + '³';
    } else {
      var L = S.loose[S.cargo];
      s1 = na(num(L.qty), 3) + ' ' + D.SHORT[L.volUnit] + ' = ' + nf(m.m3, 3) + ' m³ of loose ' + (S.cargo === 'liquid' ? 'liquid' : 'bulk cargo');
    }
    out.push({ n: 1, title: 'Calculate the cubic measurement', math: s1, why: G.packed ? 'Liquids and bulk are rated on the space their packages take: ' + G.packed.count + ' × ' + esc(G.pack.name) + '.' : '' });
    // Step 2: convert to the rule's volume unit (CIFFA conversion factors)
    var s2, why2 = 'Conversion factors from the CIFFA chart in the W12 slides.', isItems = m.kind === 'items', v3 = isItems ? na(m.volU3, 3) + ' ' + lu + '³' : nf(m.m3, 3) + ' m³';
    var inAltUsed = spec.type === 'cm3kg' && spec.inAlt && lu === 'in';
    if (spec.type === 'lbft3') {
      if (lu === 'in') { s2 = na(m.in3, 0) + ' in³ ÷ 1,728 = ' + nf(m.ft3, 2) + ' ft³'; why2 = '1 ft³ = 1,728 in³ (12 × 12 × 12).'; }
      else if (lu === 'ft') s2 = nf(m.ft3, 2) + ' ft³ (already in feet)';
      else if (lu === 'cm') s2 = na(m.cm3, 0) + ' cm³ ÷ 28,316.847 = ' + nf(m.ft3, 3) + ' ft³';
      else if (lu === 'mm') s2 = v3 + ' ÷ 1,000 = ' + na(m.cm3, 0) + ' cm³ ÷ 28,316.847 = ' + nf(m.ft3, 3) + ' ft³';
      else s2 = nf(m.m3, 4) + ' m³ × 35.3147 = ' + nf(m.ft3, 3) + ' ft³';
    } else if (spec.type === 'cm3kg') {
      if (inAltUsed) { s2 = na(m.in3, 0) + ' in³ (the class divides inches by 366 instead of converting to cm³)'; why2 = '1 kg per 6,000 cm³ is the same as 1 kg per 366 in³.'; }
      else if (lu === 'cm') s2 = na(m.cm3, 0) + ' cm³ (already in cm)';
      else if (lu === 'in') s2 = na(m.in3, 0) + ' in³ × 16.3871 = ' + na(m.cm3, 0) + ' cm³';
      else if (lu === 'ft') s2 = nf(m.ft3, 3) + ' ft³ × 28,316.847 = ' + na(m.cm3, 0) + ' cm³';
      else if (lu === 'mm') s2 = v3 + ' ÷ 1,000 = ' + na(m.cm3, 0) + ' cm³';
      else s2 = nf(m.m3, 4) + ' m³ × 1,000,000 = ' + na(m.cm3, 0) + ' cm³';
    } else if (spec.type === 'in3lb' || spec.type === 'in3kg') {
      if (lu === 'in') s2 = na(m.in3, 0) + ' in³ (already in inches)';
      else if (lu === 'cm') s2 = na(m.cm3, 0) + ' cm³ ÷ 16.3871 = ' + na(m.in3, 0) + ' in³';
      else if (lu === 'ft') s2 = nf(m.ft3, 3) + ' ft³ × 1,728 = ' + na(m.in3, 0) + ' in³';
      else s2 = nf(m.m3, 4) + ' m³ × 61,023.744 = ' + na(m.in3, 0) + ' in³';
    } else {
      if (lu === 'm' || !isItems) s2 = nf(m.m3, 3) + ' m³';
      else if (lu === 'cm') s2 = na(m.cm3, 0) + ' cm³ ÷ 1,000,000 = ' + nf(m.m3, 3) + ' m³';
      else if (lu === 'in') s2 = na(m.in3, 0) + ' in³ ÷ 61,023.744 = ' + nf(m.m3, 3) + ' m³';
      else if (lu === 'ft') s2 = nf(m.ft3, 3) + ' ft³ ÷ 35.3147 = ' + nf(m.m3, 3) + ' m³';
      else s2 = v3 + ' = ' + nf(m.m3, 3) + ' m³';
    }
    out.push({ n: 2, title: 'Convert to ' + (inAltUsed ? 'cubic inches' : { lbft3: 'cubic feet', cm3kg: 'cubic centimetres', in3lb: 'cubic inches', in3kg: 'cubic inches', kgm3: 'cubic metres' }[spec.type]), math: s2, why: why2 });
    // Step 3: apply density factor
    var s3, why3 = '';
    var vRaw = u === 'lb' ? c.volLb : c.volKg;
    if (spec.type === 'lbft3') s3 = nf(m.ft3, 2) + ' ft³ × ' + na(spec.v, 3) + ' lb/ft³ = ' + na(m.ft3 * spec.v, 2) + ' lb';
    else if (inAltUsed) s3 = na(m.in3, 0) + ' in³ ÷ ' + na(spec.inAlt, 0) + ' = ' + na(m.in3 / spec.inAlt, 2) + ' kg';
    else if (spec.type === 'cm3kg') s3 = na(m.cm3, 0) + ' cm³ ÷ ' + na(spec.v, 0) + ' = ' + na(m.cm3 / spec.v, 3) + ' kg';
    else if (spec.type === 'in3lb') s3 = na(m.in3, 0) + ' in³ ÷ ' + na(spec.v, 0) + ' = ' + na(m.in3 / spec.v, 2) + ' lb';
    else if (spec.type === 'in3kg') s3 = na(m.in3, 0) + ' in³ ÷ ' + na(spec.v, 0) + ' = ' + na(m.in3 / spec.v, 3) + ' kg';
    else s3 = nf(m.m3, 3) + ' m³ × ' + na(R.ruleKg, 2) + ' kg/m³ = ' + na(m.m3 * R.ruleKg, 2) + ' kg';
    if (u === 'lb') { s3 += (spec.type === 'lbft3' || spec.type === 'in3lb' ? '' : ' = ' + na(c.volLb, 2) + ' lb') + ' → <b>' + na(c.volR, 0) + ' lb</b>'; why3 = 'Any part of a pound rounds up to the next full pound.'; }
    else if (u === 'kg') { s3 += (spec.type === 'lbft3' || spec.type === 'in3lb' ? ' = ' + na(c.volKg, 3) + ' kg' : '') + ' → <b>' + na(c.volR, 1) + ' kg</b>'; why3 = 'Air weights round up to the next half kilogram.'; }
    else { s3 += ' → ' + nf(c.volR, 2) + ' W/M on measure'; why3 = 'In W/M terms the volume itself is the measure: 1 m³ = 1 W/M.'; }
    if (c.linApplied) { s3 += '<br>Linear-foot rule: ' + na(Math.ceil(R.lin.ft - 1e-9), 0) + ' ft × 1,000 lb = <b>' + na(R.lin.lb, 0) + ' lb</b> (higher, so it replaces the cube weight)'; }
    out.push({ n: 3, title: 'Apply the density factor (' + ruleName + ')', math: s3, why: why3 });
    // Step 4: compare
    var s4;
    var wu = G.wtUnit ? D.SHORT[G.wtUnit] : 'kg';
    var actExpr = '';
    if (m.kind === 'items' && S.cargo === 'solid') {
      var its = S.items.filter(function (it) { return num(it.qty); });
      actExpr = its.map(function (it) { return S.weightPer === 'each' && num(it.qty) > 1 ? na(num(it.wt)) + ' ' + wu + ' × ' + na(num(it.qty), 0) : na(num(it.wt)) + ' ' + wu; }).join(' + ');
      var tot = its.length > 1 || (S.weightPer === 'each' && its.some(function (it) { return num(it.qty) > 1; }));
      if (u === 'lb' && wu !== 'lb') actExpr += (tot && wu === 'kg' ? ' = ' + na(m.kg, 2) + ' kg' : '') + (wu === 'kg' ? ' × 2.20462' : ' = ' + na(m.kg, 2) + ' kg × 2.20462') + ' = ' + na(m.lb, 2) + ' lb';
      else if (u === 'kg' && wu !== 'kg') actExpr += (tot && wu === 'lb' ? ' = ' + na(m.lb, 2) + ' lb' : '') + ' ÷ 2.20462 = ' + na(m.kg, 2) + ' kg';
      else if (u === 'W/M' && wu !== 'kg') actExpr += ' = ' + na(m.kg, 2) + ' kg';
      else if (u === 'W/M' && tot) actExpr += ' = ' + na(m.kg, 2) + ' kg';
    } else actExpr = na(m.kg, 2) + ' kg gross' + (u === 'lb' ? ' × 2.20462 = ' + na(m.lb, 2) + ' lb' : '');
    if (u === 'lb') s4 = 'Actual: ' + actExpr + ' → ' + na(c.actR, 0) + ' lb. &nbsp; ' + na(c.volR, 0) + ' lb ' + (c.volR > c.actR ? '>' : (c.volR < c.actR ? '<' : '=')) + ' ' + na(c.actR, 0) + ' lb';
    else if (u === 'kg') s4 = 'Actual: ' + actExpr + ' → ' + na(c.actR, 1) + ' kg. &nbsp; Volume ' + na(c.volR, 1) + ' kg ' + (c.volR > c.actR ? '>' : (c.volR < c.actR ? '<' : '=')) + ' actual ' + na(c.actR, 1) + ' kg';
    else s4 = 'Weight: ' + actExpr + ' ÷ ' + na(R.ruleKg, 2) + ' = ' + nf(c.wmWt, 3) + ' → ' + nf(c.actR, 2) + ' W/M. &nbsp; Measure ' + nf(c.volR, 2) + ' W/M ' + (c.volR > c.actR ? '>' : (c.volR < c.actR ? '<' : '=')) + ' weight ' + nf(c.actR, 2) + ' W/M';
    out.push({ n: 4, title: 'Compare volume weight to actual weight', math: s4 });
    // Assessment
    out.push({ icon: '✔', key: true, title: 'Assessment', math: 'Chargeable ' + (u === 'W/M' ? 'quantity' : 'weight') + ': <b>' + fmtUnit(c.charge, u) + '</b> (' + (c.high ? 'actual weight' : 'volume weight') + ')',
      why: 'It is always the higher of the two. ' + (c.high ? 'From the carrier\'s side, this freight uses more of its allowable weight than its space: high-density cargo.' : 'From the carrier\'s side, this freight takes more of its available space than its allowable weight: low-density cargo.') });
    // Step 5: rate
    var rb = r.breaks[r.idx], conv = '';
    if (t.basis === 'cwt' || t.basis === 'lb') { if (u !== 'lb') conv = 'This table is ' + D.BASIS_LABEL[t.basis] + ', so the chargeable weight is ' + na(r.q, 0) + ' lb. '; }
    else if (t.basis === 'kg' && u !== 'kg') conv = 'This table is per kg, so the chargeable weight is ' + na(r.q, 1) + ' kg. ';
    var s5 = fmtQ(r.qRated, t.basis) + ' × ' + money(rb.rate) + (t.basis === 'cwt' ? ' ÷ 100' : '') + ' = <b>' + money(r.atActual) + '</b>';
    if (r.minQtyApplied) s5 = 'Below the ' + nf(t.minQty, 2) + ' W/M minimum, so ' + fmtQ(r.qRated, t.basis) + ' is billed. ' + s5;
    out.push({ n: 5, title: 'Apply the freight rate', math: s5, why: conv + (t.basis === 'cwt' ? 'Remember the rate is per cwt (100 lb), not per lb!' : 'Rate for the ' + autoLabel(S.table.breaks.map(function (b) { return Math.max(0, parseFloat(b.from)); }).indexOf(rb.from), { from: rb.from }, t.basis) + ' bracket.') });
    // Step 6: minimum
    var s6 = r.minCharge ? (r.atActual < r.minCharge - 1e-9 ? 'No: ' + money(r.atActual) + ' < ' + money(r.minCharge) + ' minimum → <b>the minimum applies</b>' : 'Yes: ' + money(r.atActual) + ' > ' + money(r.minCharge) + ' minimum') : (t.minQty ? 'This table sets a minimum quantity (' + nf(t.minQty, 2) + ' W/M) instead of a minimum charge.' : 'This table has no minimum charge.');
    out.push({ n: 6, title: 'Check the minimum', math: s6 });
    // Step 7: next weight break (compares whole bills when surcharges grow with the billed weight)
    var s7, why7 = '', B = R.B;
    if (r.next && B && B.next) {
      var baseCheaper = B.next.base < B.actual.base - 1e-9, moved = r.nwbUsed;
      s7 = fmtQ(r.next.from, t.basis) + ' × ' + money(r.next.rate) + (t.basis === 'cwt' ? ' ÷ 100' : '') + ' = ' + money(r.next.charge);
      if (B.weightExtras && baseCheaper) {
        s7 += ' base (' + money(B.actual.base - B.next.base) + ' cheaper). Whole bill: ' + money(B.next.total) + ' at ' + fmtQ(r.next.from, t.basis) + ' vs ' + money(B.actual.total) + ' at ' + fmtQ(r.qRated, t.basis) + ' → ' +
          (moved ? '<b>declare ' + fmtQ(r.best.weight, t.basis) + '</b>' : '<b>stay at ' + fmtQ(r.qRated, t.basis) + '</b>');
        why7 = 'The surcharges are charged per kg on the declared weight, so the whole bill decides, as on W12 slide 15.';
      } else {
        s7 += ' → ' + (baseCheaper ? '<b>cheaper by ' + money(r.next.saving) + ', so rate it at the NWB (' + fmtQ(r.next.from, t.basis) + ')</b>' : 'not cheaper, keep ' + money(r.atActual));
        if (moved && r.minApplies) why7 = 'Cheaper, but still under the ' + money(r.minCharge) + ' minimum, so the minimum is billed.';
        else if (moved && r.best.i !== r.next.i) why7 = 'An even heavier break is cheaper still: ' + fmtQ(r.best.weight, t.basis) + ' at ' + money(r.best.charge) + '.';
        else why7 = 'Break-even: ' + fmtQ(r.next.breakEven, t.basis) + ' (' + fmtQ(r.next.from, t.basis) + ' × ' + money(r.next.rate) + ' ÷ ' + money(rb.rate) + ').';
      }
    } else s7 = 'There is no higher weight break in this table.';
    out.push({ n: 7, title: 'Check the next higher weight break', math: s7, why: why7 });
    // Step 8: extras
    var extras = R.lines.filter(function (l) { return l.key !== 'base'; });
    out.push({ n: 8, title: 'Add the surcharges and accessorials', math: extras.length ? extras.map(function (l) { return esc(l.name) + ': ' + esc(l.f || money(l.amt)) + (l.f && l.f.indexOf(money(l.amt)) < 0 ? ' → ' + money(l.amt) : ''); }).join('<br>') + '<br>Subtotal: <b>' + money(extras.reduce(function (s, l) { return s + l.amt; }, 0)) + '</b>' : 'None selected. Fuel and accessorials are usually extra, so ask for an all-in rate.', why: 'Freight rates + accessory charges = total freight charges payable, which feeds your landed cost. Per-kg air surcharges use the billed (declared) weight.' });
    out.push({ icon: '＝', key: true, title: 'Total', math: money(R.r.base) + ' base' + (extras.length ? ' + ' + money(R.total - R.r.base) + ' extras' : '') + ' = <b>' + money(R.total) + (R.cur ? ' ' + R.cur : '') + '</b>' });
    return out;
  }

  function stepsText() {
    var tmp = document.createElement('div');
    var lines = ['LTL & LCL Freight Charges Explorer: ' + D.MODES[S.mode].name + ', ' + R.car.name.split(' ·')[0] + (curLane(R.car) ? ' (' + curLane(R.car).name + ')' : ''), ''];
    buildSteps().forEach(function (s) {
      tmp.innerHTML = s.math.replace(/<br>/g, ' / '); var math = tmp.textContent;
      tmp.innerHTML = s.why || ''; var why = tmp.textContent;
      lines.push((s.n ? 'Step ' + s.n + ': ' : '') + s.title.replace(/&amp;/g, '&')); lines.push('   ' + math); if (why) lines.push('   ' + why);
    });
    lines.push('', 'Made with https://markfourman.github.io/LTL-LCL-Freight-Charges-Explorer/');
    return lines.join('\n');
  }

  // =====================================================================
  // TOOLTIPS for acronyms and charges
  // =====================================================================
  var NEG = { often: ['Often negotiable', 'n-often'], sometimes: ['Sometimes negotiable', 'n-some'], rarely: ['Rarely negotiable', 'n-rare'], no: ['Not negotiable', 'n-no'] };
  function glossBody(key, withHead) {
    var g = D.GLOSSARY[key]; if (!g) return '';
    var h = withHead === false ? '' : '<div class="tt-head"><b>' + esc(g.t) + '</b>' + (g.full !== g.t ? '<span>' + esc(g.full) + '</span>' : '') + '</div>';
    h += '<p>' + esc(g.what) + '</p>';
    if (g.why) h += '<p><b>Why carriers charge it:</b> ' + esc(g.why) + '</p>';
    if (g.neg) h += '<p class="tt-neg"><span class="neg ' + NEG[g.neg][1] + '">' + NEG[g.neg][0] + '</span> ' + esc(g.negTxt) + '</p>';
    if (g.src.length) h += '<p class="tt-src">' + cites(g.src) + '</p>';
    return h;
  }
  var tipBox = document.createElement('div'); tipBox.id = 'tipbox'; tipBox.className = 'tipbox'; tipBox.setAttribute('role', 'tooltip'); tipBox.hidden = true;
  document.body.appendChild(tipBox);
  var tipTarget = null, tipPinned = false;
  function showTip(el, pinned) {
    var key = el.getAttribute('data-g'); if (!D.GLOSSARY[key]) return;
    if (tipTarget && tipTarget !== el) tipTarget.removeAttribute('aria-describedby');
    tipBox.innerHTML = glossBody(key); tipBox.hidden = false; tipTarget = el; tipPinned = !!pinned;
    el.setAttribute('aria-describedby', 'tipbox');
    placeTip();
  }
  function placeTip() {
    if (!tipTarget || tipBox.hidden) return;
    var r = tipTarget.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var w = Math.min(320, vw - 16); tipBox.style.width = w + 'px';
    var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8), bh = tipBox.offsetHeight;
    var top = r.bottom + 8; if (top + bh > vh - 8 && r.top - bh - 8 > 8) top = r.top - bh - 8;
    tipBox.style.left = left + 'px'; tipBox.style.top = Math.max(8, top) + 'px';
  }
  function hideTip() { tipBox.hidden = true; if (tipTarget) tipTarget.removeAttribute('aria-describedby'); tipTarget = null; tipPinned = false; }
  document.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('.tip,.tipi'); if (t && !tipPinned) showTip(t, false); });
  document.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('.tip,.tipi'); if (t && !tipPinned && !(e.relatedTarget && t.contains(e.relatedTarget))) hideTip(); });
  document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches('.tip,.tipi')) showTip(e.target, false); });
  document.addEventListener('focusout', function (e) { if (e.target.matches && e.target.matches('.tip,.tipi') && !tipPinned) hideTip(); });
  window.addEventListener('scroll', function () { if (tipPinned) placeTip(); else if (!tipBox.hidden) hideTip(); }, { passive: true });
  window.addEventListener('resize', function () { if (!tipBox.hidden) placeTip(); });

  var TIP_RE = (function () {
    var keys = Object.keys(D.TIP_TERMS).sort(function (a, b) { return b.length - a.length; }).map(function (k) { return k.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); });
    return new RegExp('(^|[^A-Za-z0-9])(' + keys.join('|') + ')(?=$|[^A-Za-z0-9])', 'g');
  })();
  var NO_TIP = 'script,style,option,select,textarea,button,a,.tip,.tipi,svg,h1,[data-notip],.tipbox,.cite,.exmenu';
  function tipify(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var pEl = n.parentNode; if (!pEl || !pEl.closest || !/[A-Z]|cwt/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      return pEl.closest(NO_TIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    } });
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var txt = n.nodeValue; TIP_RE.lastIndex = 0; if (!TIP_RE.test(txt)) return; TIP_RE.lastIndex = 0;
      var frag = document.createDocumentFragment(), last = 0, mm;
      while ((mm = TIP_RE.exec(txt))) {
        var start = mm.index + mm[1].length, key = D.TIP_TERMS[mm[2]], g = D.GLOSSARY[key];
        if (start > last) frag.appendChild(document.createTextNode(txt.slice(last, start)));
        var sp = document.createElement('span'); sp.className = 'tip'; sp.tabIndex = 0; sp.setAttribute('role', 'button');
        sp.setAttribute('data-g', key); sp.setAttribute('aria-label', mm[2] + ': ' + g.full + '. Show details.'); sp.textContent = mm[2];
        frag.appendChild(sp); last = start + mm[2].length;
      }
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }

  // =====================================================================
  // GLOSSARY PANEL
  // =====================================================================
  function renderGlossary() {
    var el = $('#glossUI'); if (!el) return;
    var chips = [['all', 'All'], ['truck', '🚚 Truck'], ['ocean', '🚢 Ocean'], ['air', '✈️ Air'], ['rail', '🚆 Rail'], ['term', '📘 Terms']];
    var keys = Object.keys(D.GLOSSARY).filter(function (k) {
      var g = D.GLOSSARY[k]; if (g.hide) return false; if (S.gFilter === 'all') return true;
      if (S.gFilter === 'term') return !g.neg; return g.modes.indexOf(S.gFilter) >= 0 && (g.neg || S.gFilter === 'term');
    }).sort(function (a, b) { var A = D.GLOSSARY[a], Bq = D.GLOSSARY[b]; return (A.neg ? 0 : 1) - (Bq.neg ? 0 : 1) || A.t.localeCompare(Bq.t); });
    el.innerHTML = '<div class="gchips" role="group" aria-label="Filter">' + chips.map(function (c) { return '<button type="button" class="gchip' + (S.gFilter === c[0] ? ' on' : '') + '" data-act="gfilter" data-v="' + c[0] + '" aria-pressed="' + (S.gFilter === c[0]) + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      '<div class="gloss">' + keys.map(function (k) { var g = D.GLOSSARY[k], md = g.modes.filter(function (x) { return x !== 'term'; })[0] || 'term';
        return '<article class="gcard m-' + md + '"><div class="gtop"><span class="gt">' + esc(g.t) + '</span><span class="gm">' + g.modes.filter(function (x) { return x !== 'term'; }).map(function (x) { return D.MODES[x] ? D.MODES[x].icon : ''; }).join(' ') + '</span></div>' +
          (g.full !== g.t ? '<div class="gf">' + esc(g.full) + '</div>' : '') + glossBody(k, false) + '</article>'; }).join('') + '</div>';
  }

  // =====================================================================
  // CLASS EXAMPLES (W12, W13)
  // =====================================================================
  var EXAMPLES = {
    w13ltl: { g: 'truck', t: '2 boxes, 38″ × 36″ × 30″, 150 lb each', src: 'W13 LTL slides', ans: '$150.00', len: 'in', wt: 'lb', items: [[2, 38, 36, 30, 150]], mode: 'truck', carrier: 'class' },
    w12truck: { g: 'truck', t: 'Pallet of auto parts, 520 kg, class 70', src: 'W12 slides 5–9', ans: '$405.43', len: 'cm', wt: 'kg', items: [[1, 122, 102, 110, 520]], mode: 'truck', carrier: 'w12', lane: 'c70', pallet: true },
    w12truck1950: { g: 'truck', t: '1,950 lb of auto parts, next break pays', src: 'W12 slides 10–11', ans: '$671.78', len: 'in', wt: 'lb', items: [[1, 48, 40, 48, 1950]], mode: 'truck', carrier: 'w12', lane: 'c70' },
    coffee: { g: 'truck', t: '3 boxes of coffeemakers, class 125', src: 'Class table handout', ans: '$562.49', len: 'in', wt: 'lb', items: [[3, 38, 36, 45, 160]], mode: 'truck', carrier: 'w12', lane: 'c125' },
    hats: { g: 'truck', t: '2 pallets of hats, 1.2 × 1.2 × 1.6 m, class 175', src: 'Class table handout', ans: '$944.32', len: 'm', wt: 'kg', items: [[2, 1.2, 1.2, 1.6, 120]], mode: 'truck', carrier: 'w12', lane: 'c175' },
    hwTruck: { g: 'truck', t: 'Pallet homework: 32 boxes of coffeemakers, 130 × 130 pallets', src: 'Pallet homework', ans: 'Check yours', len: 'cm', wt: 'kg', items: [[1, 130, 130, 150, 285], [1, 130, 130, 150, 225]], mode: 'truck', carrier: 'w12', lane: 'c125', pb: { bl: 55, bw: 40, bh: 45, bwt: 15, n: 32, pl: 130, pw: 130, ph: 15, pwt: 15, maxH: 160 } },
    w12air: { g: 'air', t: 'YYZ → NRT, 520 kg', src: 'W12 slide 14', ans: '$1,570.40', len: 'cm', wt: 'kg', items: [[1, 122, 102, 110, 520]], mode: 'air', carrier: 'classair', lane: 'w12' },
    w12air900: { g: 'air', t: '900 kg: stay at your weight', src: 'W12 slide 15', ans: '$2,718.00', len: 'cm', wt: 'kg', items: [[1, 100, 100, 100, 900]], mode: 'air', carrier: 'classair', lane: 'w12' },
    w12air950: { g: 'air', t: '950 kg: declare 1,000 kg', src: 'W12 slide 15', ans: '$2,770.00', len: 'cm', wt: 'kg', items: [[1, 100, 100, 100, 950]], mode: 'air', carrier: 'classair', lane: 'w12' },
    w13air1: { g: 'air', t: '1 box, 43 kg, 50 cm cube', src: 'W13 air handout, ex. 1', ans: '$307.25', len: 'cm', wt: 'kg', items: [[1, 50, 50, 50, 43]], mode: 'air', carrier: 'classair', lane: 'p1' },
    w13air2: { g: 'air', t: '2 boxes, 52 lb each, 30″ cubes', src: 'W13 air handout, ex. 2', ans: '$393.68', len: 'in', wt: 'lb', items: [[2, 30, 30, 30, 52]], mode: 'air', carrier: 'classair', lane: 'p2' },
    hwAir: { g: 'air', t: 'Pallet homework by air, YYZ → NRT', src: 'Pallet homework', ans: 'Check yours', len: 'cm', wt: 'kg', items: [[1, 130, 130, 150, 285], [1, 130, 130, 150, 225]], mode: 'air', carrier: 'classair', lane: 'w12', pb: { bl: 55, bw: 40, bh: 45, bwt: 15, n: 32, pl: 130, pw: 130, ph: 15, pwt: 15, maxH: 160 } },
    w12ocean: { g: 'ocean', t: '1.37 W/M with BAF, CAF, OTHC, B/L, VGM', src: 'W12 slide 19', ans: '$268.30', len: 'cm', wt: 'kg', items: [[1, 122, 102, 110, 520]], mode: 'ocean', carrier: 'w12ocean' },
    hwOcean: { g: 'ocean', t: 'Pallet homework by ocean (LCL)', src: 'Pallet homework', ans: 'Check yours', len: 'cm', wt: 'kg', items: [[1, 130, 130, 150, 285], [1, 130, 130, 150, 225]], mode: 'ocean', carrier: 'w12ocean', pb: { bl: 55, bw: 40, bh: 45, bwt: 15, n: 32, pl: 130, pw: 130, ph: 15, pwt: 15, maxH: 160 } }
  };
  function renderExMenu() {
    var el = $('#exList'); if (!el) return;
    var groups = [['truck', '🚚 Truck (LTL)'], ['air', '✈️ Air'], ['ocean', '🚢 Ocean (LCL)']];
    el.innerHTML = groups.map(function (g) {
      return '<div class="exg exg-' + g[0] + '"><div class="exgh">' + g[1] + '</div>' + Object.keys(EXAMPLES).filter(function (k) { return EXAMPLES[k].g === g[0]; }).map(function (k) {
        var x = EXAMPLES[k];
        return '<button type="button" class="exitem" role="menuitem" data-act="loadex" data-v="' + k + '"><span class="ext">' + esc(x.t) + '</span><span class="exs">' + esc(x.src) + '</span><span class="exa">' + x.ans + '</span></button>';
      }).join('') + '</div>';
    }).join('');
  }
  function loadEx(id) {
    var x = EXAMPLES[id]; if (!x) return;
    S.cargo = 'solid'; S.lenUnit = x.len; S.wtUnit = x.wt; S.weightPer = 'each'; S.stackable = false; S.extras = [];
    S.items = x.items.map(function (a) { return { qty: a[0], l: a[1], w: a[2], h: a[3], wt: a[4] }; });
    S.mode = x.mode; S.rule[x.mode] = D.RULES[x.mode].filter(function (r) { return r.def; })[0].id; S.applyLinear = true;
    var menu = $('#exMenu'); if (menu) menu.open = false;
    if (x.lane) S.laneId[x.carrier] = x.lane;
    if (x.pallet) { S.pb = { lenUnit: 'cm', wtUnit: 'kg', bl: 40, bw: 30, bh: 30, bwt: 25, n: 20, pl: 122, pw: 102, ph: 20, pwt: 20, maxH: 150, rotate: true }; S.pbOpen = true; }
    if (x.pb) { S.pb = Object.assign({ lenUnit: 'cm', wtUnit: 'kg', rotate: true }, x.pb); S.pbOpen = true; }
    renderCargo(); renderModes(); renderRules(); setCarrier(x.carrier, false); renderRates(); recalc();
    toast('Loaded: ' + x.t + ' (' + x.src + '). ' + (x.ans.charAt(0) === '$' ? 'The class answer is ' + x.ans + '.' : 'No answer key: compare the steps with your own work.'));
  }

  // =====================================================================
  // EVENTS
  // =====================================================================
  function convertUnits(kind, from, to) {
    if (from === to) return;
    if (kind === 'len') { var f = E.LEN[from] / E.LEN[to]; S.items.forEach(function (it) { ['l', 'w', 'h'].forEach(function (k) { if (num(it[k])) it[k] = round(num(it[k]) * f, 2); }); }); }
    if (kind === 'wt') { var g = E.WT[from] / E.WT[to]; S.items.forEach(function (it) { if (num(it.wt)) it.wt = round(num(it.wt) * g, 3); }); }
  }

  function onEdit(e) {
    var el = e.target, k = el.dataset ? el.dataset.k : null;
    if (!k) return;
    var isBox = el.type === 'checkbox', isSel = el.tagName === 'SELECT';
    if (e.type === 'input' && (isBox || isSel)) return;
    if (e.type === 'change' && !isBox && !isSel) return;
    var v = isBox ? el.checked : el.value;
    if (k === 'lenUnit') { convertUnits('len', S.lenUnit, v); toast('Sizes converted to ' + D.SHORT[v] + '.'); }
    if (k === 'wtUnit') { convertUnits('wt', S.wtUnit, v); toast('Weights converted to ' + D.SHORT[v] + '.'); }
    if (k === 'weightPer' && v !== S.weightPer) S.items.forEach(function (it) { var q = num(it.qty) || 1; it.wt = round(v === 'total' ? num(it.wt) * q : num(it.wt) / q, 3); });
    if (/^loose\.\w+\.volUnit$/.test(k)) { var L = S.loose[S.cargo]; if (num(L.qty)) L.qty = round(num(L.qty) * E.VOL[L.volUnit] / E.VOL[v], 3); }
    if (/^loose\.\w+\.pack$/.test(k)) { var p = D.PACKAGES[S.cargo].filter(function (x) { return x.id === v; })[0]; if (p && !p.loose) S.loose[S.cargo].pk = pkFrom(p); }
    if (k === 'carrier') { setCarrier(v, true); renderRates(); recalc(); return; }
    if (k === 'lane') { var car = curCarrier(); S.laneId[car.id] = v; S.table = clone(curLane(car).table); if (curLane(car).acc) initAcc(car); renderRates(); recalc(); return; }
    setPath(k, v);
    if (/^custom\./.test(k) && S.rule[S.mode] !== 'custom') { S.rule[S.mode] = 'custom'; markRuleRows(); }
    if (el.dataset.struct) renderCargo();
    recalc();
  }
  document.addEventListener('toggle', function (e) { if (e.target.id === 'pbBox') S.pbOpen = e.target.open; }, true);
  document.addEventListener('click', function (e) { var m = $('#exMenu'); if (m && m.open && !e.target.closest('#exMenu')) m.open = false; });
  document.addEventListener('keydown', function (e) {
    var m = $('#exMenu'); if (!m || !m.open) return;
    var items = $$('#exList .exitem'), i = items.indexOf(document.activeElement);
    if (e.key === 'Escape') { m.open = false; $('#exMenu summary').focus(); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { (items[i + 1] || items[0]).focus(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { (items[i - 1] || items[items.length - 1]).focus(); e.preventDefault(); }
  });
  document.addEventListener('toggle', function (e) { if (e.target.id === 'exMenu' && e.target.open) { var f = $('#exList .exitem'); if (f) setTimeout(function () { f.focus(); }, 0); } }, true);
  document.addEventListener('input', onEdit);
  document.addEventListener('change', onEdit);

  document.addEventListener('click', function (e) {
    var tt = e.target.closest('.tip,.tipi');
    if (tt) { e.preventDefault(); if (tipTarget === tt && tipPinned) hideTip(); else showTip(tt, true); return; }
    if (tipPinned && !e.target.closest('#tipbox')) hideTip();
    var a = e.target.closest('[data-act]'); if (!a) return;
    var act = a.dataset.act, i = parseInt(a.dataset.i, 10);
    if (act === 'rule' && (e.target.closest('input,select'))) { if (S.rule[S.mode] !== 'custom') { S.rule[S.mode] = 'custom'; markRuleRows(); recalc(); } return; }
    switch (act) {
      case 'example': loadEx('w13ltl'); return;
      case 'pbuse':
        var plan = E.palletPlan(S.pb); if (!plan.ok) return;
        S.cargo = 'solid'; S.lenUnit = S.pb.lenUnit; S.wtUnit = S.pb.wtUnit; S.weightPer = 'each';
        S.items = plan.lines.map(function (l) { return { qty: l.qty, l: l.l, w: l.w, h: l.h, wt: l.wt }; });
        renderCargo(); toast('Your freight is now ' + (plan.pallets > 1 ? plan.pallets + ' pallets' : 'the pallet') + ' from the pallet plan.'); break;
      case 'gfilter': S.gFilter = a.dataset.v; renderGlossary(); return;
      case 'loadex': loadEx(a.dataset.v); return;
      case 'cargo': S.cargo = a.dataset.v; renderCargo(); break;
      case 'addrow': var last = S.items[S.items.length - 1] || {}; S.items.push({ qty: 1, l: last.l || 48, w: last.w || 40, h: last.h || 48, wt: last.wt || 100 }); renderCargo(); break;
      case 'delrow': S.items.splice(i, 1); renderCargo(); break;
      case 'mode': if (S.mode === a.dataset.v) return; S.mode = a.dataset.v; renderModes(); renderRules(); setCarrier(S.carrierId[S.mode], false); renderRates(); break;
      case 'rule': if (S.rule[S.mode] === a.dataset.v) return; S.rule[S.mode] = a.dataset.v; markRuleRows(); break;
      case 'addbreak': var bs = S.table.breaks, lb = bs[bs.length - 1]; bs.push({ from: lb ? num(lb.from) * 2 || (S.table.basis === 'wm' ? 5 : 500) : 0, rate: lb ? round(num(lb.rate) * 0.9, 2) : 0, label: '' }); renderRates(); break;
      case 'delbreak': S.table.breaks.splice(i, 1); renderRates(); break;
      case 'resettable': var car = curCarrier(), lane = curLane(car); S.table = clone(lane ? lane.table : car.table); renderRates(); toast('Rate table reset.'); break;
      case 'addextra': S.extras.push({ name: '', basis: 'flat', amt: 0 }); renderRates(); break;
      case 'delextra': S.extras.splice(i, 1); renderRates(); break;
      case 'copy': copyText(stepsText()); return;
      case 'print': window.print(); return;
      default: return;
    }
    recalc();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !tipBox.hidden) { hideTip(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.tip')) { e.preventDefault(); showTip(e.target, true); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('tr[data-act="rule"]')) { e.preventDefault(); e.target.click(); }
  });

  function copyText(txt) {
    function done() { toast('Steps copied. Paste them into your notes or a quote.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (err) { toast('Copy failed. Select the steps and copy them by hand.'); } document.body.removeChild(ta); }
  }

  // ---------- stepper highlight ----------
  function initStepper() {
    var links = $$('.stepper a');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle('cur', l.dataset.step === en.target.id); }); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['p1', 'p2', 'p3', 'p4', 'p5'].forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  // ---------- sources + self-check ----------
  function renderSources() {
    function sk(k) { return D.SOURCES[k].apa.replace(/<[^>]+>/g, '').replace(/^The /, '').replace('(n.d.', '(0000'); }
    var keys = Object.keys(D.SOURCES).sort(function (a, b) { return sk(a).localeCompare(sk(b)); });
    $('#sources').innerHTML = keys.map(function (k) { var s = D.SOURCES[k]; return '<li>' + s.apa + (s.url ? ' <a href="' + esc(s.url) + '" rel="noopener">' + esc(s.url) + '</a>' : '') + '</li>'; }).join('');
  }
  function selfCheck() {
    var m = E.measureItems([{ qty: 2, l: 38, w: 36, h: 30, wt: 150 }], 'in', 'lb', 'each');
    var c = E.chargeable(m, { type: 'lbft3', v: 10 }, 'truck');
    var r = E.rate(E.ratingQty(c, 'cwt'), D.CLASS_TABLE);
    var ok = m.ft3 === 47.5 && c.charge === 475 && r.atActual === 161.5 && r.next.charge === 150 && r.base === 150;
    var el = $('#selfcheck');
    el.textContent = ok ? '✓ Math check passed: the class example gives 47.5 ft³, 475 lb, $161.50, and $150.00 at the next weight break.' : '✗ Math check failed. Please report this.';
    el.classList.toggle('bad', !ok);
  }

  var rsT, lastW = window.innerWidth;
  window.addEventListener('resize', function () { clearTimeout(rsT); rsT = setTimeout(function () { if (Math.abs(window.innerWidth - lastW) > 40) { lastW = window.innerWidth; updateBill(); } }, 200); });

  // ---------- go ----------
  setCarrier(S.carrierId.truck, false);
  renderExMenu(); renderCargo(); renderModes(); renderRules(); renderRates(); renderSources(); renderGlossary(); recalc(); initStepper(); selfCheck();
})();
