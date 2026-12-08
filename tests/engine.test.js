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

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
