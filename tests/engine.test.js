// Run with: node tests/engine.test.js
// Checks the engine against worked examples from the course slides and the published sources.
const E = require('../js/engine.js');
let pass = 0, fail = 0;
function eq(name, got, want, tol = 1e-6) {
  const ok = typeof want === 'number' ? Math.abs(got - want) <= tol : got === want;
  if (ok) pass++; else { fail++; console.log('FAIL', name, '\n   got ', got, '\n   want', want); }
}

// 1. SCM930 W13 class example: 2 boxes, 38 x 36 x 30 in, 150 lb each
const m = E.measureItems([{ qty: 2, l: 38, w: 36, h: 30, wt: 150 }], 'in', 'lb', 'each');
eq('in3', m.in3, 82080);
eq('ft3', m.ft3, 47.5);
const c = E.chargeable(m, { type: 'lbft3', v: 10 }, 'truck');
eq('volume weight', c.volR, 475);
eq('actual weight', c.actR, 300);
eq('chargeable', c.charge, 475);
eq('low density', c.high, false);
const table = { basis: 'cwt', min: 105, breaks: [{ from: 0, rate: 34 }, { from: 500, rate: 30 }] };
const r = E.rate(E.ratingQty(c, 'cwt'), table);
eq('charge at 475 lb', r.atActual, 161.5);
eq('minimum not applied', r.minApplies, false);
eq('NWB charge', r.next.charge, 150);
eq('NWB cheaper', r.next.cheaper, true);
eq('base after NWB', r.base, 150);
eq('break-even', r.next.breakEven, 441.1764705882353);
eq('free capacity', r.next.freeCapacity, 25);

// 2. Minimum charge kicks in for a small shipment
const r2 = E.rate(200, table);
eq('200 lb plain', r2.atActual, 68);
eq('200 lb minimum', r2.base, 105);

// 3. Purolator cube example: 48 x 40 x 50 in = 55.56 ft3 x 10 PCF = 556 lb
const mp = E.measureItems([{ qty: 1, l: 48, w: 40, h: 50, wt: 300 }], 'in', 'lb', 'each');
eq('purolator ft3', Math.round(mp.ft3 * 100) / 100, 55.56);
eq('purolator dim lb', E.chargeable(mp, { type: 'lbft3', v: 10 }, 'truck').volR, 556);

// 4. DHL: two packages 120 x 80 x 50 cm, air 1:6 -> 160 kg; ocean 1:1 -> 960 kg; rail 1:3 -> 320 kg
const md = E.measureItems([{ qty: 2, l: 120, w: 80, h: 50, wt: 50 }], 'cm', 'kg', 'each');
eq('DHL air', E.chargeable(md, { type: 'cm3kg', v: 6000 }, 'air').volKg, 160);
eq('DHL ocean m3', md.m3, 0.96);
eq('DHL ocean kg', E.chargeable(md, { type: 'kgm3', v: 1000 }, 'ocean').volKg, 960, 1e-9);
eq('DHL rail', Math.round(E.chargeable(md, { type: 'kgm3', v: 1000 / 3 }, 'rail').volKg * 1e6) / 1e6, 320);

// 5. TACT rounding to the next half kilogram (ASEAN trainer examples)
eq('25.665 kg', E.ceilTo(25.665, 0.5), 26);
eq('36.5 kg', E.ceilTo(36.5, 0.5), 36.5);
eq('88.358 kg', E.ceilTo(88.358, 0.5), 88.5);
const ma = E.measureItems([{ qty: 1, l: 162, w: 156, h: 141, wt: 100 }], 'cm', 'kg', 'each');
eq('ASEAN volume weight', E.chargeable(ma, { type: 'cm3kg', v: 6000 }, 'air').volR, 594);

// 6. Ocean W/M: 6.5 m3 and 1,200 kg -> 6.5 W/M (volume wins)
const mo = E.measureLoose(6.5, 'm3', 1200);
const co = E.chargeable(mo, { type: 'kgm3', v: 1000 }, 'ocean');
eq('W/M', co.charge, 6.5);
eq('W/M rating qty', E.ratingQty(co, 'wm'), 6.5);
const ro = E.rate(0.4, { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 190 }] });
eq('LCL minimum 1 W/M', ro.base, 190);

// 7. Rule conversions
eq('10 lb/ft3 in kg/m3', E.ruleKgPerM3({ type: 'lbft3', v: 10 }), 160.18463373960138, 1e-9);
eq('6000 cm3/kg', E.ruleKgPerM3({ type: 'cm3kg', v: 6000 }), 166.66666666666666, 1e-9);
eq('173 in3/lb ~ 10 lb/ft3', Math.round(E.ruleLbPerFt3({ type: 'in3lb', v: 173 }) * 100) / 100, 9.99);

// 8. Accessorials
const ctx = { actLb: 300, chargeKg: 215.5, chargeLb: 475, wm: 1, base: 150, maxLenFt: 3.2 };
eq('cwt with minimum', E.accAmount({ type: 'cwt', rate: 4.4, min: 115, max: 330 }, ctx), 115);
eq('cwt with maximum', E.accAmount({ type: 'cwt', rate: 4.4, min: 115, max: 330 }, Object.assign({}, ctx, { actLb: 9000 })), 330);
eq('pct with minimum', E.accAmount({ type: 'pct', pct: 25, min: 79.45 }, ctx), 79.45);
eq('storage', E.accAmount({ type: 'storage', rate: 0.4, minDay: 25, minShip: 75 }, ctx, 2), 172.4);

// 9. NMFC classes
eq('class at 6.32 pcf', E.nmfcClass(6.32), '125');
eq('class at 10 pcf', E.nmfcClass(10), '92.5');
eq('class at 0.5 pcf', E.nmfcClass(0.5), '400');

// 10. Packaging: 2,000 L of water in 275-gal IBC totes
const pk = E.packLoad(2000, 'L', 2000, { cap: 275, capUnit: 'usgal', l: 48, w: 40, h: 46, dimUnit: 'in', tare: 128, tareUnit: 'lb' });
eq('IBC count', pk.count, 2);
eq('IBC gross kg', Math.round(pk.grossKg * 100) / 100, 2116.12);

// 11. Linear feet: Purolator's example, 6 non-stackable 48 x 40 pallets -> 12 ft -> 12,000 lb
const m6 = E.measureItems([{ qty: 6, l: 48, w: 40, h: 48, wt: 1000 }], 'in', 'lb', 'each');
eq('6 pallets linear ft', E.linearFeet(m6, false), 12);
eq('6 pallets stacked', E.linearFeet(m6, true), 8);
eq('class example linear ft', Math.round(E.linearFeet(m, false) * 100) / 100, 3.17);


// ===== SCM930 W12 and W13 class examples =====
const IATA = { type: 'cm3kg', v: 6000, inAlt: 366 };
// helper: price per-kg surcharges on the billed weight (kg tables), plus fuel %
function pricer(acc, fuelPct) {
  return (o, base) => {
    const ctx = { actLb: 0, chargeKg: o.weight, billedKg: o.weight, billedLb: o.weight / E.LB, wm: o.weight, base };
    let extras = E.money(base * (fuelPct || 0) / 100);
    acc.forEach(a => { extras += E.accAmount(a, ctx); });
    return { extras: E.money(extras), lines: [] };
  };
}

// W12 pallet plan: 20 boxes 40x30x30 cm 25 kg on a 122x102x20 cm 20 kg pallet, max 150 cm
const pp = E.palletPlan({ bl: 40, bw: 30, bh: 30, bwt: 25, n: 20, pl: 122, pw: 102, ph: 20, pwt: 20, maxH: 150, rotate: true });
eq('pallet per layer', pp.perLayer, 9);
eq('pallet layers', pp.plans[0].layers, 3);
eq('pallet layer list', pp.plans[0].layerList.join(','), '9,9,2');
eq('pallet height', pp.plans[0].h, 110);
eq('pallet weight', pp.plans[0].wt, 520);

// W12 truck: 122 x 102 x 110 cm, 520 kg, class 70, min $100, fuel 12%
const C70 = { basis: 'cwt', min: 100, breaks: [{ from: 0, rate: 44.64 }, { from: 500, rate: 36.86 }, { from: 1000, rate: 31.56 }, { from: 2000, rate: 29.99 }, { from: 5000, rate: 22.88 }, { from: 10000, rate: 21.94 }] };
const mw = E.measureItems([{ qty: 1, l: 122, w: 102, h: 110, wt: 520 }], 'cm', 'kg', 'each');
const cw = E.chargeable(mw, { type: 'lbft3', v: 10 }, 'truck');
eq('W12 ft3', Math.round(mw.ft3 * 1000) / 1000, 48.34);
eq('W12 volume lb', cw.volR, 484);
eq('W12 actual lb', cw.actR, 1147);
const rw = E.rate(E.ratingQty(cw, 'cwt'), C70);
const bw = E.billOptions(rw, pricer([], 12));
eq('W12 freight', bw.best.base, 361.99);
eq('W12 NWB 2000', bw.next.base, 599.8);
eq('W12 total with fuel', bw.best.total, 405.43);
// W12 1,950 lb example
const r1950 = E.rate(1950, C70), b1950 = E.billOptions(r1950, pricer([], 12));
eq('1950 at actual', b1950.actual.base, 615.42);
eq('1950 billed at 2000', b1950.best.base, 599.8);
eq('1950 total', b1950.best.total, 671.78);

// W12 air YYZ-NRT: 520 kg; security 0.15 min 7.50, fuel 0.80, Nav Can 0.07 min 7.00
const AIR12 = { basis: 'kg', min: 195, breaks: [{ from: 0, rate: 8.5 }, { from: 45, rate: 5.75 }, { from: 100, rate: 4.65 }, { from: 300, rate: 2.6 }, { from: 500, rate: 2.0 }, { from: 1000, rate: 1.75 }] };
const ACC12 = [{ type: 'perkg', rate: 0.15, min: 7.5 }, { type: 'perkg', rate: 0.8 }, { type: 'perkg', rate: 0.07, min: 7 }];
const ca = E.chargeable(mw, IATA, 'air');
eq('W12 air volume kg', ca.volR, 228.5);
const ba = E.billOptions(E.rate(E.ratingQty(ca, 'kg'), AIR12), pricer(ACC12));
eq('W12 air total', ba.best.total, 1570.4);
// W12 slide 15: 900 kg stays (total $2,718), 950 kg goes to the 1,000 kg break (total $2,770)
const b900 = E.billOptions(E.rate(900, AIR12), pricer(ACC12));
eq('900 kg stays', b900.best.o.weight, 900);
eq('900 kg total', b900.best.total, 2718);
eq('900 kg NWB total', b900.next.total, 2770);
const b950 = E.billOptions(E.rate(950, AIR12), pricer(ACC12));
eq('950 kg moves to 1000', b950.best.o.weight, 1000);
eq('950 kg total', b950.best.total, 2770);
eq('950 kg actual total', b950.actual.total, 2869);

// W13 PDF example 1: 1 box 43 kg, 50x50x50 cm; Nav 0.05 min 5.00
const AIRP1 = { basis: 'kg', min: 195, breaks: [{ from: 0, rate: 8.5 }, { from: 45, rate: 5.75 }, { from: 100, rate: 4.65 }, { from: 300, rate: 2.6 }] };
const ACCP1 = [{ type: 'perkg', rate: 0.15, min: 7.5 }, { type: 'perkg', rate: 0.8 }, { type: 'perkg', rate: 0.05, min: 5 }];
const m1 = E.measureItems([{ qty: 1, l: 50, w: 50, h: 50, wt: 43 }], 'cm', 'kg', 'each');
const c1 = E.chargeable(m1, IATA, 'air');
eq('PDF1 volume', c1.volR, 21);
eq('PDF1 chargeable', c1.charge, 43);
const b1 = E.billOptions(E.rate(E.ratingQty(c1, 'kg'), AIRP1), pricer(ACCP1));
eq('PDF1 at 43 kg', b1.actual.base, 365.5);
eq('PDF1 NWB 45 kg', b1.best.base, 258.75);
eq('PDF1 total', b1.best.total, 307.25);

// W13 PDF example 2: 2 boxes 52 lb, 30x30x30 in (class divides by 366 in3/kg)
const AIRP2 = { basis: 'kg', min: 125, breaks: [{ from: 0, rate: 5.95 }, { from: 45, rate: 2.01 }, { from: 100, rate: 1.84 }, { from: 300, rate: 1.15 }] };
const ACCP2 = [{ type: 'perkg', rate: 0.15 }, { type: 'perkg', rate: 0.6 }, { type: 'perkg', rate: 0.07, min: 5 }];
const m2 = E.measureItems([{ qty: 2, l: 30, w: 30, h: 30, wt: 52 }], 'in', 'lb', 'each');
const c2 = E.chargeable(m2, IATA, 'air');
eq('PDF2 volume kg', c2.volR, 148);
eq('PDF2 actual kg', c2.actR, 47.5);
const b2 = E.billOptions(E.rate(E.ratingQty(c2, 'kg'), AIRP2), pricer(ACCP2));
eq('PDF2 freight', b2.best.base, 272.32);
eq('PDF2 NWB not taken', b2.next.base, 345);
eq('PDF2 total', b2.best.total, 393.68);

// W12 ocean: 1.37 W/M; O/F $85 W/M (min $85), handling $75, CAF 12%, BAF $14, OTHC $10, B/L $15, VGM $15
const co12 = E.chargeable(mw, { type: 'kgm3', v: 1000 }, 'ocean');
eq('W12 revenue tons', co12.charge, 1.37);
const ro12 = E.rate(E.ratingQty(co12, 'wm'), { basis: 'wm', min: 85, breaks: [{ from: 0, rate: 85 }] });
const ACCO = [{ type: 'flat', amt: 75 }, { type: 'pct', pct: 12 }, { type: 'perwm', rate: 14 }, { type: 'perwm', rate: 10 }, { type: 'flat', amt: 15 }, { type: 'flat', amt: 15 }];
const bo = E.billOptions(ro12, (o, base) => { const ctx = { base, wm: o.weight }; let x = 0; ACCO.forEach(a => x += E.accAmount(a, ctx)); return { extras: E.money(x), lines: [] }; });
eq('W12 O/F', bo.best.base, 116.45);
eq('W12 CAF (nearest cent)', E.accAmount({ type: 'pct', pct: 12 }, { base: 116.45 }), 13.97);
eq('W12 ocean total (slide shows $268.31 after rounding CAF up)', bo.best.total, 268.3);

// user minimum on an input surcharge
eq('input min', E.accAmount({ type: 'input', basis: 'perkg', minIn: true }, { billedKg: 45 }, 0.15, 0, 7.5), 7.5);

// Class table handout: coffeemakers (class 125) and hats (class 175), min $100, fuel 12%
const C125 = { basis: 'cwt', min: 100, breaks: [{ from: 0, rate: 66.45 }, { from: 500, rate: 54.87 }, { from: 1000, rate: 46.98 }, { from: 2000, rate: 44.65 }, { from: 5000, rate: 34.06 }, { from: 10000, rate: 33.92 }] };
const C175 = { basis: 'cwt', min: 100, breaks: [{ from: 0, rate: 73.26 }, { from: 500, rate: 60.50 }, { from: 1000, rate: 51.79 }, { from: 2000, rate: 49.23 }, { from: 5000, rate: 37.55 }, { from: 10000, rate: 37.40 }] };
const mc = E.measureItems([{ qty: 3, l: 38, w: 36, h: 45, wt: 160 }], 'in', 'lb', 'each');
const cc = E.chargeable(mc, { type: 'lbft3', v: 10 }, 'truck');
eq('coffee ft3', mc.ft3, 106.875);
eq('coffee volume lb', cc.volR, 1069);
const bc = E.billOptions(E.rate(E.ratingQty(cc, 'cwt'), C125), pricer([], 12));
eq('coffee freight', bc.best.base, 502.22);
eq('coffee NWB 2000', bc.next.base, 893);
eq('coffee total', bc.best.total, 562.49);
const mh = E.measureItems([{ qty: 2, l: 1.2, w: 1.2, h: 1.6, wt: 120 }], 'm', 'kg', 'each');
const ch = E.chargeable(mh, { type: 'lbft3', v: 10 }, 'truck');
eq('hats volume lb', ch.volR, 1628);
eq('hats actual lb', ch.actR, 530);
const bh = E.billOptions(E.rate(E.ratingQty(ch, 'cwt'), C175), pricer([], 12));
eq('hats freight', bh.best.base, 843.14);
eq('hats NWB 2000', bh.next.base, 984.6);
eq('hats total', bh.best.total, 944.32);
// Pallet homework layout check (130 x 130 pallet, 55 x 40 x 45 boxes, max 160 cm): 6 per layer, 3 layers
const ph = E.palletPlan({ bl: 55, bw: 40, bh: 45, bwt: 15, n: 32, pl: 130, pw: 130, ph: 15, pwt: 15, maxH: 160, rotate: true });
eq('homework per layer', ph.perLayer, 6);
eq('homework layers max', ph.layersMax, 3);
eq('homework pallets', ph.pallets, 2);

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
