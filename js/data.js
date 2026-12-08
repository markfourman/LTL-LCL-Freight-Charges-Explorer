/* LTL & LCL Freight Charges Explorer: data.
   Every published figure carries a source key (see SOURCES). Anything not published is marked illustrative or placeholder. */
(function (root) {
  'use strict';

  // ---------- sources (APA 7) ----------
  var SOURCES = {
    seneca: { cite: 'Seneca Polytechnic, 2026', apa: 'Seneca Polytechnic. (2026). <i>SCM930 Week 13: Calculating the chargeable weight and freight charges for LTL shipments</i> [Lecture slides; originals by L. Thomson].' },
    puroRates: { cite: 'Purolator, 2026a', apa: 'Purolator. (2026a). <i>Purolator LTL rate guide</i> [Rates effective January 1, 2026].', url: 'https://web.purolator.com/app/guides/pdf/PURO_rateguide_ENGLISH_OCT15.pdf' },
    puroFuel: { cite: 'Purolator, 2026b', apa: 'Purolator. (2026b). <i>Freight fuel surcharge</i> [Web page; LTL rate for July 13–19, 2026].', url: 'https://www.purolator.com/en/node/281' },
    odfl: { cite: 'Old Dominion Freight Line, 2026', apa: 'Old Dominion Freight Line. (2026). <i>Accessorial charges</i> [Brochure based on Tariff ODFL 100-Q, effective October 5, 2026].', url: 'https://www.odfl.com/content/dam/odfl/us/en/documents/brochures/Accessorial_Brochure.pdf' },
    odflNmfc: { cite: 'Old Dominion Freight Line, n.d.', apa: 'Old Dominion Freight Line. (n.d.). <i>NMFC class changes: Timeline and what shippers need to know</i>.', url: 'https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html' },
    nmfta: { cite: 'NMFTA, 2025', apa: 'National Motor Freight Traffic Association. (2025). <i>2025 NMFC changes</i>.', url: 'https://info.nmfta.org/2025-nmfc-changes' },
    xpo: { cite: 'XPO, 2026', apa: 'XPO. (2026). <i>Tariff CNWY 199-AK.2: Accessorial rates and charges reference guide</i> [Effective May 18, 2026].', url: 'https://www.xpo.com/cdn/download_files/s1/p2831/CNWY_199-AK.2_Tri-Fold.pdf' },
    fedex: { cite: 'FedEx Freight, 2026a', apa: 'FedEx Freight. (2026a). <i>FedEx Freight surcharge quicksheet</i> [Rates effective January 5, 2026].', url: 'https://www.fedex.com/content/dam/fedex/us-united-states/services/FXF_Quicksheet_2026.pdf' },
    fedexGri: { cite: 'FedEx Freight, 2026b', apa: 'FedEx Freight. (2026b). <i>2026 general rate increase: Rules tariff updates</i>.', url: 'https://www.fedexfreight.com/content/dam/web/us/documents/fxf-gri-updates-english2026.pdf' },
    fedexFuel: { cite: 'FedEx Freight, 2026c', apa: 'FedEx Freight. (2026c). <i>FedEx Freight fuel surcharges: Canada</i> [Web page; LTL rate for August 24–30, 2026].', url: 'https://www.fedexfreight.com/en-ca/support-resources/tariffs-rates-information/fuel-surcharges' },
    estes: { cite: 'Estes Express Lines, 2025', apa: 'Estes Express Lines. (2025). <i>Accessorial charges</i> [Effective January 2, 2025; Rules Tariff EXLA 105].', url: 'https://www.estes-express.com/downloads/EXLAaccessorialCharges.pdf' },
    abf: { cite: 'ABF Freight, 2026', apa: 'ABF Freight. (2026). <i>ABF 111-AU rules tariff</i> [Revised August 21, 2026].', url: 'https://arcb.com/sites/www/files/2026-08/ABF-111-AU-08-21-2026.pdf' },
    ups: { cite: 'UPS, 2025', apa: 'UPS. (2025). <i>UPS Air Freight services: 2026 zones and rates, Canada</i> [Dated December 21, 2025].', url: 'https://assets.ups.com/adobe/assets/urn:aaid:aem:b7251bb5-057a-40aa-8087-854bd34a9eea/original/as/af-zones-rates-upc-ca-en.pdf' },
    acCargo: { cite: 'Air Canada Cargo, 2025', apa: 'Air Canada Cargo. (2025, January). <i>Notice of upcoming Canada ground handling charge adjustments</i> [Effective January 20, 2025]. American Journal of Transportation.', url: 'https://ajot.com/news/air-canada-cargo-notice-of-upcoming-canada-ground-handling-charge-adjustments' },
    iata: { cite: 'IATA, n.d.', apa: 'International Air Transport Association. (n.d.). <i>Air cargo tariffs and rules: What you need to know</i>.', url: 'https://www.iata.org/en/publications/newsletters/iata-knowledge-hub/air-cargo-tariffs-and-rules-what-you-need-to-know' },
    maerskAir: { cite: 'Maersk, 2025', apa: 'Maersk. (2025, March 10). <i>Air cargo chargeable weight</i>.', url: 'https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight' },
    maerskEms: { cite: 'Maersk, 2026', apa: 'Maersk. (2026, September 18). <i>LCL emissions surcharge Q4 2026: EU/EEA</i>.', url: 'https://www.maersk.com/news/articles/2026/09/18/lcl-emissions-surcharge-q4-2026-eu-eea' },
    dhl: { cite: 'DHL Global Forwarding, n.d.', apa: 'DHL Global Forwarding. (n.d.). <i>Calculating chargeable weight by air, ocean, road and rail</i>.', url: 'https://www.dhl.com/gb-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html' },
    cogoport: { cite: 'Cogoport, 2026', apa: 'Cogoport. (2026, February 26). <i>How to calculate volume &amp; weight for ocean freight</i>.', url: 'https://www.cogoport.com/blogs/how-to-calculate-chargeable-weight-ocean-freight' },
    sino: { cite: 'Sino Shipping, 2026', apa: 'Sino Shipping. (2026). <i>Shipping from China to Canada</i> [October 2026 rates].', url: 'https://www.sino-shipping.com/country-guides/shipping-from-China-to-canada/' },
    ghRail: { cite: 'Goodhope Freight, 2026a', apa: 'Goodhope Freight. (2026a). <i>Rail freight from China to Austria 2026: LCL groupage, transit and charges</i> [Updated November 5, 2026].', url: 'https://goodhopefreight.com/austria/2026-freight.html' },
    ghAci: { cite: 'Goodhope Freight, 2026b', apa: 'Goodhope Freight. (2026b). <i>Dangerous goods LCL rates: China to Canada</i> [Valid November 1–14, 2026].', url: 'https://goodhopefreight.com/canada/dg-lcl-rates.html' },
    asean: { cite: 'ASEAN, 2023', apa: 'ASEAN. (2023). <i>Air freight C5: Calculation of air freight</i> [Trainer slides].', url: 'https://asean.org/wp-content/uploads/2023/02/Air-Freight-C5.-Calculation-of-Air-Freight-PPT-Trainer-V2.pdf' },
    cta: { cite: 'Canadian Transportation Agency, n.d.', apa: 'Canadian Transportation Agency. (n.d.). <i>Tariff for the transportation of cargo between points in Canada and points outside Canada</i> [Model tariff, Rule 4].', url: 'https://otc-cta.gc.ca/eng/publication/tariff-transportation-cargo-between-points-canada-and-points-outside-canada' },
    cnorth: { cite: 'Canadian North, n.d.', apa: 'Canadian North. (n.d.). <i>Rates and tariffs</i>.', url: 'https://canadiannorth.com/rates-and-tariffs/' },
    airnorth: { cite: 'Air North, 2026', apa: 'Air North. (2026). <i>Cargo rates</i> [Effective June 1, 2026].', url: 'https://www.flyairnorth.com/sites/default/files/2026-06/Cargo%20Rates%20June%201%202026.pdf' },
    dimwt: { cite: 'Wikipedia, 2026', apa: 'Wikipedia. (2026). <i>Dimensional weight</i>.', url: 'https://en.wikipedia.org/wiki/Dimensional_weight' },
    statcan: { cite: 'Statistics Canada, 1955', apa: 'Statistics Canada. (1955). <i>Weights and measures and other interpretative data</i> [Canada Year Book].', url: 'https://www66.statcan.gc.ca/eng/1955/195500110000_Weights%20and%20Measures%20and%20Other%20Interpretative%20Data.pdf' },
    cgc: { cite: 'Canadian Grain Commission, n.d.', apa: 'Canadian Grain Commission. (n.d.). <i>Test weight for Canadian grains</i>.', url: 'https://www.canada.ca/en/grain-commission/services/grain-quality/grading-factors/test-weight-grain.html' },
    etb: { cite: 'Engineering ToolBox, 2003', apa: 'The Engineering ToolBox. (2003). <i>Liquids: Densities</i>.', url: 'https://www.engineeringtoolbox.com/liquids-densities-d_743.html' },
    uline: { cite: 'Uline, 2026', apa: 'Uline. (2026). <i>IBC tanks</i> [Product listing: H-3886 and H-4420].', url: 'https://www.uline.com/BL_173/IBC-Tank' }
  };

  // ---------- units shown in dropdowns ----------
  var LEN_UNITS = [['in', 'inches (in)'], ['ft', 'feet (ft)'], ['cm', 'centimetres (cm)'], ['m', 'metres (m)'], ['mm', 'millimetres (mm)']];
  var WT_UNITS = [['lb', 'pounds (lb)'], ['kg', 'kilograms (kg)'], ['st', 'stone (st)'], ['ston', 'short tons (2,000 lb)'], ['t', 'metric tonnes (t)'], ['lton', 'long tons (2,240 lb)'], ['oz', 'ounces (oz)'], ['g', 'grams (g)']];
  var VOL_UNITS = [['L', 'litres (L)'], ['m3', 'cubic metres (m³)'], ['ft3', 'cubic feet (ft³)'], ['usgal', 'US gallons'], ['impgal', 'imperial gallons'], ['bbl', 'oil barrels (42 US gal)'], ['impbu', 'bushels, Canadian/imperial'], ['usbu', 'bushels, US'], ['hL', 'hectolitres (hL)']];
  var SHORT = { in: 'in', ft: 'ft', cm: 'cm', m: 'm', mm: 'mm', lb: 'lb', kg: 'kg', st: 'st', ston: 'short tons', t: 't', lton: 'long tons', oz: 'oz', g: 'g', L: 'L', m3: 'm³', ft3: 'ft³', usgal: 'US gal', impgal: 'imp gal', bbl: 'bbl', impbu: 'bu (imp)', usbu: 'bu (US)', hL: 'hL' };

  // ---------- products for liquids and bulk (density in kg per litre) ----------
  var LB_PER_BU = function (lb) { return lb * 0.45359237 / 36.36872; }; // Canadian standard = imperial bushel (36.37 L)
  var PRODUCTS = {
    liquid: [
      { id: 'water', name: 'Water', kgL: 1.0, note: '1 L of water ≈ 1 kg' },
      { id: 'milk', name: 'Milk', kgL: 1.03, note: '1,020–1,050 kg/m³ at 15 °C', src: 'etb' },
      { id: 'canola', name: 'Canola oil', kgL: 0.915, note: '915 kg/m³ at 20 °C', src: 'etb' },
      { id: 'olive', name: 'Olive oil', kgL: 0.911, note: '911 kg/m³ at 20 °C', src: 'etb' },
      { id: 'diesel', name: 'Diesel fuel', kgL: 0.85, note: 'Range 820–950 kg/m³ at 15 °C; 850 used here', src: 'etb' },
      { id: 'gasoline', name: 'Gasoline', kgL: 0.737, note: '737 kg/m³ at 15.6 °C', src: 'etb' },
      { id: 'ethanol', name: 'Ethanol', kgL: 0.79, note: '790 kg/m³ at 20 °C', src: 'etb' },
      { id: 'beer', name: 'Beer', kgL: 1.01, note: '1,010 kg/m³ at 10 °C (varies)', src: 'etb' },
      { id: 'crude', name: 'Crude oil (40° API)', kgL: 0.825, note: '825 kg/m³ at 15.6 °C', src: 'etb' },
      { id: 'custom', name: 'Other: I know the density', kgL: 1.0 },
      { id: 'weight', name: 'Other: I know the total weight', kgL: null }
    ],
    bulk: [
      { id: 'wheat', name: 'Wheat (60 lb/bu)', kgL: LB_PER_BU(60), src: 'statcan' },
      { id: 'barley', name: 'Barley (48 lb/bu)', kgL: LB_PER_BU(48), src: 'statcan' },
      { id: 'oats', name: 'Oats (34 lb/bu)', kgL: LB_PER_BU(34), src: 'statcan' },
      { id: 'corn', name: 'Corn (56 lb/bu)', kgL: LB_PER_BU(56), src: 'statcan' },
      { id: 'rye', name: 'Rye (56 lb/bu)', kgL: LB_PER_BU(56), src: 'statcan' },
      { id: 'flax', name: 'Flaxseed (56 lb/bu)', kgL: LB_PER_BU(56), src: 'statcan' },
      { id: 'soy', name: 'Soybeans ("all others", 60 lb/bu)', kgL: LB_PER_BU(60), src: 'statcan' },
      { id: 'custom', name: 'Other: I know the density', kgL: 0.75 },
      { id: 'weight', name: 'Other: I know the total weight', kgL: null }
    ]
  };

  // ---------- packaging for liquids and bulk ----------
  var PACKAGES = {
    liquid: [
      { id: 'ibc275', name: 'IBC tote, 275 US gal', cap: 275, capUnit: 'usgal', l: 48, w: 40, h: 46, dimUnit: 'in', tare: 128, tareUnit: 'lb', src: 'uline', note: '48 × 40 × 46 in, 128 lb empty' },
      { id: 'ibc330', name: 'IBC tote, 330 US gal', cap: 330, capUnit: 'usgal', l: 48, w: 40, h: 53, dimUnit: 'in', tare: 146, tareUnit: 'lb', src: 'uline', note: '48 × 40 × 53 in, 146 lb empty' },
      { id: 'drums', name: 'Four 55-gal drums on a pallet', cap: 220, capUnit: 'usgal', l: 48, w: 40, h: 42, dimUnit: 'in', tare: 200, tareUnit: 'lb', typical: true, note: 'Typical size and empty weight. Edit to match yours.' },
      { id: 'loose', name: 'Loose: tank truck or tank car', loose: true, note: 'The volume itself is the space. No packages.' },
      { id: 'custom', name: 'Custom container', cap: 1000, capUnit: 'L', l: 120, w: 100, h: 116, dimUnit: 'cm', tare: 60, tareUnit: 'kg', note: 'Type your own size and empty weight.' }
    ],
    bulk: [
      { id: 'bag', name: 'Bulk bag (FIBC), about 1 m³', cap: 1, capUnit: 'm3', l: 48, w: 40, h: 50, dimUnit: 'in', tare: 50, tareUnit: 'lb', typical: true, note: 'Typical bag on a pallet. Edit to match yours.' },
      { id: 'ibc275', name: 'IBC tote, 275 US gal', cap: 275, capUnit: 'usgal', l: 48, w: 40, h: 46, dimUnit: 'in', tare: 128, tareUnit: 'lb', src: 'uline', note: '48 × 40 × 46 in, 128 lb empty' },
      { id: 'loose', name: 'Loose: hopper truck or hopper car', loose: true, note: 'The volume itself is the space. No packages.' },
      { id: 'custom', name: 'Custom container', cap: 1, capUnit: 'm3', l: 120, w: 100, h: 120, dimUnit: 'cm', tare: 25, tareUnit: 'kg', note: 'Type your own size and empty weight.' }
    ]
  };

  // ---------- modes ----------
  var MODES = {
    truck: { name: 'Truck', long: 'LTL (less than truckload)', icon: '🚚', unit: 'per 100 lb (cwt)', color: 'truck' },
    ocean: { name: 'Ocean', long: 'LCL (less than container load)', icon: '🚢', unit: 'per W/M (m³ or tonne)', color: 'ocean' },
    air: { name: 'Air', long: 'Air cargo', icon: '✈️', unit: 'per kg or lb', color: 'air' },
    rail: { name: 'Rail', long: 'Rail LCL / groupage', icon: '🚆', unit: 'per m³ (CBM)', color: 'rail' }
  };

  // ---------- density rules ----------
  var RULES = {
    truck: [
      { id: 'ca10', name: 'LTL cube rule: 10 lb per ft³', rule: { type: 'lbft3', v: 10 }, def: true,
        where: 'Canadian LTL (freight all kinds). The rule in your SCM930 slides. Purolator rates FAK freight at 10 PCF.', src: ['seneca', 'puroRates'] },
      { id: 'inland3', name: 'Inland 1:3 ratio: 1 m³ = 333 kg', rule: { type: 'kgm3', v: 1000 / 3 },
        where: 'A density ratio forwarders use for inland transport. Ratios vary by carrier and location, so check with yours.', src: ['dhl'] }
    ],
    air: [
      { id: 'iata6000', name: 'IATA: 6,000 cm³ per kg', rule: { type: 'cm3kg', v: 6000 }, def: true,
        where: 'The industry standard for general air cargo. Same as 366 in³ per kg or 166 in³ per lb.', src: ['iata', 'maerskAir'] },
      { id: 'courier5000', name: 'Courier and express: 5,000 cm³ per kg', rule: { type: 'cm3kg', v: 5000 },
        where: 'Used by express parcel carriers for international shipments (139 in³ per lb).', src: ['dimwt'] },
      { id: 'cnorth7000', name: 'Canadian North: 7,000 cm³ per kg', rule: { type: 'cm3kg', v: 7000 },
        where: 'A northern Canadian airline with a more generous factor.', src: ['cnorth'] },
      { id: 'airnorth173', name: 'Air North: 173 in³ per lb', rule: { type: 'in3lb', v: 173 },
        where: "Yukon's airline. Works out to about 10 lb per ft³, the same as the LTL cube rule.", src: ['airnorth'] }
    ],
    ocean: [
      { id: 'wm1000', name: 'W/M: 1 m³ = 1,000 kg (1 revenue ton)', rule: { type: 'kgm3', v: 1000 }, def: true,
        where: 'The standard for LCL. You pay on cubic metres or metric tonnes, whichever is greater.', src: ['dhl', 'cogoport'] }
    ],
    rail: [
      { id: 'rail3', name: 'Rail 1:3 ratio: 1 m³ = 333 kg', rule: { type: 'kgm3', v: 1000 / 3 }, def: true,
        where: "DHL's standard rail density ratio. Ratios vary by carrier and location.", src: ['dhl'] },
      { id: 'rail500', name: 'China–Europe rail LCL: 1 m³ = 500 kg', rule: { type: 'kgm3', v: 500 },
        where: 'Used on rail groupage rate cards from China to Europe.', src: ['ghRail'] }
    ]
  };
  var CUSTOM_RULE_UNITS = [['lbft3', 'lb per ft³'], ['kgm3', 'kg per m³'], ['cm3kg', 'cm³ per kg (divisor)'], ['in3lb', 'in³ per lb (divisor)'], ['in3kg', 'in³ per kg (divisor)']];

  // ---------- rate tables ----------
  function cwtTable(min, r) { // Purolator layout: PV MIN, LTL (to 499), 500, 1000, 2000, 5000, 10000
    var froms = [0, 500, 1000, 2000, 5000, 10000];
    var labels = ['LTL (up to 499 lb)', '500–999 lb', '1,000–1,999 lb', '2,000–4,999 lb', '5,000–9,999 lb', '10,000 lb +'];
    return { basis: 'cwt', min: min, breaks: froms.map(function (f, i) { return { from: f, rate: r[i], label: labels[i] }; }) };
  }
  function upsTable(min, r) {
    return { basis: 'lb', min: min, breaks: [
      { from: 0, rate: r[0], label: 'Up to 499 lb (151–499 column)' }, { from: 500, rate: r[1], label: '500–999 lb' },
      { from: 1000, rate: r[2], label: '1,000–1,999 lb' }, { from: 2000, rate: r[3], label: '2,000 lb +' }] };
  }
  var CLASS_TABLE = { basis: 'cwt', min: 105, breaks: [{ from: 0, rate: 34, label: '0–499 lb' }, { from: 500, rate: 30, label: '500–999 lb' }] };

  var PURO_TOR = [
    ['Montreal, QC', 122, [34.57, 28.57, 23.69, 19.18, 14.34, 10.01]],
    ['Ottawa, ON', 122, [35.95, 30.19, 25.42, 20.97, 16.14, 11.26]],
    ['Quebec City, QC', 128, [38.77, 33.44, 28.93, 24.60, 19.77, 13.77]],
    ['Moncton, NB', 144, [57.85, 49.46, 43.90, 37.91, 32.18, 27.35]],
    ['Halifax, NS', 153, [60.25, 52.22, 46.89, 41.02, 35.28, 30.30]],
    ['Winnipeg, MB', 153, [60.71, 50.78, 44.25, 37.48, 31.12, 25.98]],
    ['Regina, SK', 160, [79.02, 67.71, 60.23, 52.21, 44.47, 37.89]],
    ['Saskatoon, SK', 166, [81.10, 70.16, 62.85, 54.91, 47.16, 40.47]],
    ['Calgary, AB', 176, [87.99, 77.43, 70.31, 62.33, 54.34, 47.17]],
    ['Edmonton, AB', 176, [87.99, 77.43, 70.31, 62.33, 54.34, 47.17]],
    ['Vancouver, BC', 182, [94.78, 85.97, 79.92, 72.53, 64.79, 57.30]]
  ];
  var PURO_MTL = [
    ['Montreal, QC (local)', 100, [26.41, 19.92, 14.85, 10.44, 5.95, 4.15]],
    ['Ottawa, ON', 106, [27.59, 21.48, 16.59, 12.33, 7.88, 5.50]],
    ['Quebec City, QC', 106, [28.95, 22.86, 18.03, 13.72, 9.23, 6.44]],
    ['Toronto, ON', 122, [31.67, 26.19, 21.71, 17.59, 13.15, 9.17]],
    ['Moncton, NB', 138, [41.63, 34.46, 29.79, 24.97, 20.49, 16.91]],
    ['Halifax, NS', 144, [54.74, 45.84, 39.99, 33.90, 28.16, 23.51]],
    ["St. John's, NL", 182, [71.63, 65.39, 61.13, 55.69, 49.95, 44.30]],
    ['Winnipeg, MB', 153, [61.91, 52.15, 45.73, 39.01, 32.66, 27.42]],
    ['Regina, SK', 160, [80.33, 69.24, 61.86, 53.90, 46.15, 39.51]],
    ['Saskatoon, SK', 166, [82.53, 71.81, 64.64, 56.76, 49.01, 42.24]],
    ['Calgary, AB', 176, [90.17, 79.97, 73.04, 65.14, 57.15, 49.88]],
    ['Edmonton, AB', 176, [90.17, 79.97, 73.04, 65.14, 57.15, 49.88]],
    ['Vancouver, BC', 191, [96.17, 87.60, 81.69, 74.33, 66.59, 59.01]]
  ];
  var puroLanes = [];
  PURO_TOR.forEach(function (x) { puroLanes.push({ id: 'tor-' + x[0], group: 'From Toronto, ON (p. 115)', name: 'Toronto → ' + x[0], table: cwtTable(x[1], x[2]) }); });
  PURO_MTL.forEach(function (x) { puroLanes.push({ id: 'mtl-' + x[0], group: 'From Montreal, QC (p. 60)', name: 'Montreal → ' + x[0], table: cwtTable(x[1], x[2]) }); });
  puroLanes.push({ id: 'yyc-van', group: 'From Calgary, AB (p. 16)', name: 'Calgary → Vancouver, BC', table: cwtTable(122, [36.39, 32.10, 28.38, 24.70, 20.46, 14.26]) });

  var UPS3 = { // zone: [min, 151-499, 500-999, 1000-1999, 2000+]
    200: [235.77, 1.59, 1.57, 1.55, 1.51], 201: [279.20, 1.76, 1.74, 1.73, 1.69], 202: [280.18, 1.77, 1.76, 1.74, 1.73],
    203: [498.92, 3.33, 3.26, 3.17, 3.09], 204: [570.21, 4.97, 4.87, 4.76, 4.68], 205: [683.05, 6.34, 6.23, 6.06, 5.94],
    206: [746.41, 6.51, 6.39, 6.25, 6.08], 207: [809.43, 7.13, 6.93, 6.78, 6.67], 208: [835.53, 7.24, 7.10, 6.95, 6.79],
    209: [845.41, 7.34, 7.18, 7.01, 6.84], 210: [881.02, 7.37, 7.23, 7.06, 6.86], 211: [882.13, 8.24, 8.02, 7.90, 7.68],
    212: [902.82, 8.39, 8.15, 7.99, 7.77]
  };
  var UPS3US = {
    241: [496.87, 4.41, 4.31, 4.21, 3.98], 242: [498.97, 4.45, 4.32, 4.24, 4.06], 243: [502.03, 4.46, 4.35, 4.27, 4.09],
    244: [503.58, 4.51, 4.37, 4.29, 4.10], 245: [513.13, 4.60, 4.46, 4.35, 4.17], 246: [518.74, 4.63, 4.52, 4.40, 4.21],
    247: [524.52, 4.69, 4.59, 4.41, 4.26]
  };
  var UPSND = {
    400: [460.67, 1.99, 1.98, 1.93, 1.89], 401: [486.71, 2.20, 2.14, 2.11, 2.07], 402: [487.68, 2.23, 2.19, 2.14, 2.08],
    403: [564.96, 4.18, 4.11, 4.02, 3.92], 404: [575.39, 6.26, 6.13, 5.98, 5.89], 405: [691.83, 7.99, 7.86, 7.66, 7.49],
    406: [750.94, 8.24, 8.05, 7.88, 7.67], 407: [823.92, 9.04, 8.87, 8.66, 8.44], 408: [843.05, 9.17, 8.98, 8.75, 8.59],
    409: [855.24, 9.28, 9.06, 8.87, 8.66], 410: [888.25, 9.31, 9.09, 8.92, 8.70], 411: [895.23, 9.35, 9.19, 8.98, 8.75],
    412: [914.34, 9.41, 9.23, 9.04, 8.83]
  };
  var upsLanes = [];
  Object.keys(UPS3).forEach(function (z) { var r = UPS3[z]; upsLanes.push({ id: '3d-' + z, group: '3 Day Freight, non-guaranteed, within Canada', name: '3 Day Freight NGS · zone ' + z, table: upsTable(r[0], r.slice(1)) }); });
  Object.keys(UPS3US).forEach(function (z) { var r = UPS3US[z]; upsLanes.push({ id: '3us-' + z, group: '3 Day Freight, non-guaranteed, Canada → U.S. (lower 48)', name: '3 Day Freight NGS · zone ' + z, table: upsTable(r[0], r.slice(1)) }); });
  Object.keys(UPSND).forEach(function (z) { var r = UPSND[z]; upsLanes.push({ id: 'nd-' + z, group: 'Next Day Air Freight, non-guaranteed, within Canada', name: 'Next Day Air Freight NGS · zone ' + z, table: upsTable(r[0], r.slice(1)) }); });

  var TACT_TEMPLATE = { basis: 'kg', min: 75, breaks: [
    { from: 0, rate: 6.50, label: 'N: under 45 kg' }, { from: 45, rate: 4.95, label: 'Q45' }, { from: 100, rate: 4.30, label: 'Q100' },
    { from: 300, rate: 3.85, label: 'Q300' }, { from: 500, rate: 3.55, label: 'Q500' }, { from: 1000, rate: 3.20, label: 'Q1000' }] };

  // ---------- accessorial helpers ----------
  function len(tiers) { return tiers.map(function (t) { return { minFt: t[0], maxFt: t[1], amt: t[2] }; }); }
  var FUEL_ENTER = 'Enter this week\'s fuel % from the carrier\'s fuel surcharge page.';

  // ---------- carriers and rate sources ----------
  var CARRIERS = {
    truck: [
      { id: 'class', name: 'SCM930 class example (W13 slides)', badge: 'class', cur: '', rule: 'ca10',
        blurb: 'The rate table from Step 5 of the W13 slides: a $105 minimum, then $34 per cwt to 499 lb and $30 per cwt from 500 lb. Only two weight breaks.',
        table: CLASS_TABLE, src: ['seneca'], fuel: { pct: 0, note: 'The slides list fuel as a surcharge but give no %. Type one to see its effect.' },
        acc: [
          { id: 'border', name: 'Border services', type: 'input', basis: 'flat', def: 0, help: 'Type an amount' },
          { id: 'special', name: 'Special handling', type: 'input', basis: 'flat', def: 0, help: 'Type an amount' }
        ] },
      { id: 'purolator', name: 'Purolator Freight (Canada) · published lane rates', badge: 'published', cur: 'CAD', rule: 'ca10',
        blurb: 'Purolator publishes its LTL rates by lane: a minimum (PV MIN) and six weight breaks per 100 lb. These are the Expedited LTL rates from the 2026 rate guide.',
        lanes: puroLanes, src: ['puroRates'],
        fuel: { pct: 38.5, note: 'Purolator Expedited LTL fuel surcharge, July 13–19, 2026 (Purolator, 2026b). It changes weekly, so check this week\'s rate.', src: 'puroFuel' },
        linear: true,
        acc: [
          { id: 'tail', name: 'Tailgate (liftgate)', type: 'cwt', rate: 5.30, min: 84.70, src: 'puroRates', page: 'p. 163' },
          { id: 'res', name: 'Residential delivery', type: 'cwt', rate: 5.30, min: 111.20, src: 'puroRates', page: 'p. 162' },
          { id: 'inside', name: 'Inside pickup or delivery', type: 'cwt', rate: 5.30, min: 84.70, src: 'puroRates', page: 'p. 161' },
          { id: 'notify', name: 'Advance delivery notification', type: 'flat', amt: 42.35, src: 'puroRates', page: 'p. 159' },
          { id: 'appt', name: 'Prebooked appointment', type: 'flat', amt: 158.85, src: 'puroRates', page: 'p. 159' },
          { id: 'dg', name: 'Dangerous goods, no placards (under 20,000 lb)', type: 'flat', amt: 42.35, src: 'puroRates', page: 'p. 159' },
          { id: 'dgp', name: 'Dangerous goods, placards required (under 20,000 lb)', type: 'flat', amt: 84.70, src: 'puroRates', page: 'p. 159' },
          { id: 'heat', name: 'Heat (protect from freezing): 25% of transport charges', type: 'pct', pct: 25, min: 79.45, src: 'puroRates', page: 'p. 160' },
          { id: 'long', name: 'Excessive length (96 in or more)', type: 'flat', amt: 74.15, src: 'puroRates', page: 'p. 164', autoLenIn: 96 },
          { id: 'redel', name: 'Redelivery', type: 'cwt', rate: 5.30, min: 84.70, src: 'puroRates', page: 'p. 161' }
        ] },
      { id: 'fedex', name: 'FedEx Freight · published accessorials', badge: 'acc', cur: 'USD', rule: 'ca10',
        blurb: 'FedEx Freight publishes its accessorial charges, but base rates come from your account\'s tariff and discount. Type your quote into the rate table.',
        table: CLASS_TABLE, placeholder: true, src: ['fedex', 'fedexGri'],
        fuel: { pct: 50.0, note: 'FedEx Freight intra-Canada LTL fuel surcharge, August 24–30, 2026 (FedEx Freight, 2026c). U.S. lanes use a different weekly table.', src: 'fedexFuel' },
        acc: [
          { id: 'lift', name: 'Liftgate service', type: 'cwt', rate: 13.96, min: 207, max: 681, src: 'fedex', page: 'Item 890' },
          { id: 'res', name: 'Residential pickup or delivery', type: 'flat', amt: 243, src: 'fedex', page: 'Item 750-2' },
          { id: 'lim', name: 'Limited-access pickup or delivery', type: 'flat', amt: 229, src: 'fedex', page: 'Item 750-8' },
          { id: 'inside', name: 'Inside pickup or delivery', type: 'cwt', rate: 18.92, min: 200, src: 'fedexGri', page: 'Item 566' },
          { id: 'notify', name: 'Notification prior to delivery', type: 'flat', amt: 65, src: 'fedex', page: 'Item 750-3' },
          { id: 'haz', name: 'Hazardous material handling', type: 'flat', amt: 68, src: 'fedexGri', page: 'Item 920' },
          { id: 'pff', name: 'Protection from freezing', type: 'cwt', rate: 5.17, min: 53, src: 'fedex', page: 'Item 810' },
          { id: 'long', name: 'Over length', type: 'flat', amt: 375, src: 'fedex', page: 'Item 525', autoLenIn: 96 },
          { id: 'redel', name: 'Redelivery', type: 'cwt', rate: 21.05, min: 210, max: 2203, src: 'fedex', page: 'Item 830' }
        ] },
      { id: 'odfl', name: 'Old Dominion (OD) · published accessorials', badge: 'acc', cur: 'USD', rule: 'ca10',
        blurb: 'OD publishes its accessorial charges in the ODFL 100-Q rules tariff. Base rates are quoted per customer, so type your quote into the rate table.',
        table: CLASS_TABLE, placeholder: true, src: ['odfl'], fuel: { pct: 0, note: FUEL_ENTER },
        acc: [
          { id: 'lift', name: 'Hydraulic lift gate', type: 'cwt', rate: 4.40, min: 115, max: 330, src: 'odfl', page: 'Item 891' },
          { id: 'lim', name: 'Limited access (residences, schools, construction sites, military)', type: 'cwt', rate: 7.20, min: 125, max: 580, src: 'odfl', page: 'Items 753-1 to 753-4' },
          { id: 'inside', name: 'Inside pickup or delivery', type: 'cwt', rate: 7.70, min: 125, max: 605, src: 'odfl', page: 'Item 566' },
          { id: 'appt', name: 'Appointment or prior notification', type: 'flat', amt: 30, src: 'odfl', page: 'Item 647' },
          { id: 'haz', name: 'Hazardous materials', type: 'flat', amt: 35, src: 'odfl', page: 'Item 540' },
          { id: 'pff', name: 'Protect from freezing', type: 'cwt', rate: 3.50, min: 45, src: 'odfl', page: 'Item 810' },
          { id: 'long', name: 'Overlength article', type: 'tier', tiers: len([[8, 12, 495], [12, 20, 1000], [20, null, 1300]]), src: 'odfl', page: 'Item 670-5', autoLenIn: 96 },
          { id: 'sort', name: 'Sorting, segregating or palletizing', type: 'cwt', rate: 4.00, min: 100, src: 'odfl', page: 'Item 887' },
          { id: 'redel', name: 'Redelivery', type: 'cwt', rate: 7.20, min: 175, max: 580, src: 'odfl', page: 'Item 830' }
        ] },
      { id: 'xpo', name: 'XPO · published accessorials', badge: 'acc', cur: 'USD', rule: 'ca10',
        blurb: 'XPO publishes its accessorials in tariff CNWY 199. Base rates are quoted per customer, so type your quote into the rate table.',
        table: CLASS_TABLE, placeholder: true, src: ['xpo'], fuel: { pct: 0, note: FUEL_ENTER },
        acc: [
          { id: 'lift', name: 'Liftgate, special or hand loading', type: 'cwt', rate: 13.45, min: 259, max: 644, src: 'xpo', page: 'Item 218' },
          { id: 'res', name: 'Residential or limited access', type: 'cwt', rate: 16.00, min: 180, max: 880, src: 'xpo', page: 'Item 224' },
          { id: 'inside', name: 'Inside pickup or delivery', type: 'cwt', rate: 17.45, min: 179, max: 1504, src: 'xpo', page: 'Item 216' },
          { id: 'notify', name: 'Notification prior to delivery', type: 'flat', amt: 26.30, src: 'xpo', page: 'Item 221' },
          { id: 'appt', name: 'Appointment', type: 'flat', amt: 67.50, src: 'xpo', page: 'Item 253' },
          { id: 'haz', name: 'Hazardous materials', type: 'flat', amt: 54, src: 'xpo', page: 'Item 232' },
          { id: 'pff', name: 'Freezable protection', type: 'cwt', rate: 4.10, min: 51.45, src: 'xpo', page: 'Item 12' },
          { id: 'long', name: 'Excessive length', type: 'tier', tiers: len([[8, 11, 460], [11, 16, 875], [16, 20, 1450], [20, null, 4950]]), src: 'xpo', page: 'Item 238', autoLenIn: 96 },
          { id: 'sort', name: 'Palletizing, sorting or segregating', type: 'cwt', rate: 5.25, min: 206.50, src: 'xpo', page: 'Item 222' },
          { id: 'debris', name: 'Removal of pallet or debris', type: 'flat', amt: 76.25, src: 'xpo', page: 'Item 252' },
          { id: 'redel', name: 'Redelivery', type: 'cwt', rate: 18.50, min: 175.50, max: 553, src: 'xpo', page: 'Item 229' }
        ] },
      { id: 'estes', name: 'Estes · published accessorials', badge: 'acc', cur: 'USD', rule: 'ca10',
        blurb: 'Estes publishes its accessorials (EXLA 105, effective January 2, 2025). Base rates are quoted per customer, so type your quote into the rate table.',
        table: CLASS_TABLE, placeholder: true, src: ['estes'], fuel: { pct: 0, note: FUEL_ENTER },
        acc: [
          { id: 'lift', name: 'Liftgate', type: 'cwt', rate: 4.95, min: 75, max: 350, src: 'estes', page: 'Item 567' },
          { id: 'res', name: 'Residential pickup or delivery', type: 'cwt', rate: 8.50, min: 75, max: 550, src: 'estes', page: 'Item 751' },
          { id: 'lim', name: 'Limited access location', type: 'flat', amt: 85, src: 'estes', page: 'Item 751-10' },
          { id: 'appt', name: 'Notification or scheduled appointment', type: 'flat', amt: 45, src: 'estes', page: 'Item 647' },
          { id: 'haz', name: 'Hazardous materials', type: 'flat', amt: 30, src: 'estes', page: 'Item 540' },
          { id: 'pff', name: 'Protection from freezing', type: 'cwt', rate: 4.00, min: 48, src: 'estes', page: 'Item 809' },
          { id: 'long', name: 'Overlength', type: 'tier', tiers: len([[8, 12, 300], [12, 16, 600], [16, 20, 850], [20, null, 1000]]), src: 'estes', page: 'Item 670-10', autoLenIn: 96 },
          { id: 'border', name: 'Canadian or Mexican border processing fee', type: 'flat', amt: 43, src: 'estes', page: 'Item 368' },
          { id: 'bond', name: 'Customs or in-bond freight', type: 'cwt', rate: 4.50, min: 120, max: 400, src: 'estes', page: 'Item 480' },
          { id: 'redel', name: 'Redelivery', type: 'cwt', rate: 10.00, min: 85, max: 900, src: 'estes', page: 'Item 830' }
        ] },
      { id: 'abf', name: 'ABF Freight · published accessorials', badge: 'acc', cur: 'USD', rule: 'ca10',
        blurb: 'ABF publishes its accessorials in the ABF 111 rules tariff. Base rates are quoted per customer, so type your quote into the rate table.',
        table: CLASS_TABLE, placeholder: true, src: ['abf'], fuel: { pct: 0, note: FUEL_ENTER },
        acc: [
          { id: 'lift', name: 'Liftgate service', type: 'cwt', rate: 12.50, min: 235, max: 650, src: 'abf', page: 'Item 758' },
          { id: 'res', name: 'Residential pickup or delivery', type: 'cwt', rate: 14.50, min: 200, max: 700, src: 'abf', page: 'Item 751' },
          { id: 'lim', name: 'Construction site or limited access', type: 'cwt', rate: 14.50, min: 200, max: 700, src: 'abf', page: 'Item 440' },
          { id: 'inside', name: 'Inside delivery', type: 'cwt', rate: 18.00, min: 185, max: 1850, src: 'abf', page: 'Item 566' },
          { id: 'appt', name: 'Arrival notification and appointment', type: 'flat', amt: 73, src: 'abf', page: 'Item 485-1' },
          { id: 'long', name: 'Over-dimension (excessive length)', type: 'tier', tiers: len([[8, 11, 375], [11, 14, 700], [14, 20, 950], [20, null, 1450]]), src: 'abf', page: 'Item 670', autoLenIn: 96 },
          { id: 'bond', name: 'Customs or in-bond', type: 'cwt', rate: 6.50, min: 210, max: 600, src: 'abf', page: 'Item 480' },
          { id: 'border', name: 'U.S.–Canada border handling', type: 'cwt', rate: 7.60, min: 43.30, src: 'abf', page: 'Item 550' },
          { id: 'redel', name: 'Redelivery', type: 'cwt', rate: 18.00, min: 155, max: 750, src: 'abf', page: 'Item 830' }
        ] },
      { id: 'other', name: 'Other carrier: my own rates', badge: 'custom', cur: '', rule: 'ca10',
        blurb: 'Type your carrier\'s minimum charge and weight breaks. Add or remove rows as needed.',
        table: { basis: 'cwt', min: 0, breaks: [{ from: 0, rate: 0, label: '' }, { from: 500, rate: 0, label: '' }, { from: 1000, rate: 0, label: '' }] },
        fuel: { pct: 0, note: FUEL_ENTER }, acc: [] }
    ],

    ocean: [
      { id: 'bench', name: 'Market benchmark: China → Canada LCL (Oct 2026)', badge: 'benchmark', cur: 'USD', rule: 'wm1000',
        blurb: 'A forwarder\'s published market average for China to Vancouver or Montreal: USD 190 per m³. A benchmark, not a quote. Local charges are extra.',
        table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 190, label: 'All W/M (minimum 1 W/M)' }] }, src: ['sino'],
        fuel: { pct: 0, note: 'LCL rates usually include fuel (BAF) or list it per W/M. Add it below if your quote shows it separately.' },
        acc: [
          { id: 'aci', name: 'ACI eManifest filing (imports to Canada)', type: 'flat', amt: 30, src: 'ghAci', page: 'per B/L' },
          { id: 'cfso', name: 'Origin CFS handling', type: 'input', basis: 'perwm', def: 0, help: 'per W/M' },
          { id: 'cfsd', name: 'Destination CFS and delivery', type: 'input', basis: 'perwm', def: 0, help: 'per W/M' },
          { id: 'broker', name: 'Customs brokerage', type: 'input', basis: 'flat', def: 0, help: 'flat' }
        ] },
      { id: 'maersk', name: 'Maersk LCL · published surcharges', badge: 'acc', cur: 'USD', rule: 'wm1000',
        blurb: 'Maersk prices LCL instantly online, so the base rate is yours to type (placeholder: the USD 190 benchmark). Its emissions surcharge for EU/EEA trades is published per W/M.',
        table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 190, label: 'All W/M (minimum 1 W/M)' }] }, placeholder: true, src: ['maerskEms'],
        fuel: { pct: 0, note: 'Maersk lists surcharges per W/M. Add any your quote shows below.' },
        acc: [
          { id: 'ems', name: 'Emissions surcharge (EMS), Q4 2026', type: 'select', src: 'maerskEms', page: 'EU/EEA trades, from Oct 1, 2026', options: [
            { label: 'T1W North Europe → Canada: USD 4 per W/M', rate: 4 }, { label: 'T1E Canada → North Europe: USD 2 per W/M', rate: 2 },
            { label: 'T2W North Europe → USA: USD 4 per W/M', rate: 4 }, { label: 'T2E USA → North Europe: USD 3 per W/M', rate: 3 },
            { label: 'M1W Mediterranean → North America: USD 6 per W/M', rate: 6 }, { label: 'M1E North America → Mediterranean: USD 4 per W/M', rate: 4 },
            { label: 'E1W Far East → North Europe: USD 4 per W/M', rate: 4 }, { label: 'E1E North Europe → Far East: USD 3 per W/M', rate: 3 },
            { label: 'All remaining EU trades: USD 2 per W/M', rate: 2 }] },
          { id: 'cfso', name: 'Origin CFS handling', type: 'input', basis: 'perwm', def: 0, help: 'per W/M' },
          { id: 'cfsd', name: 'Destination CFS and delivery', type: 'input', basis: 'perwm', def: 0, help: 'per W/M' }
        ] },
      { id: 'other', name: 'Other LCL quote: my own rates', badge: 'custom', cur: 'USD', rule: 'wm1000',
        blurb: 'Type your forwarder\'s rate per W/M and minimum. Some rate cards drop the rate for bigger volumes: add a row for each band.',
        table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 0, label: '' }] }, fuel: { pct: 0, note: '' }, acc: [] }
    ],

    air: [
      { id: 'ups', name: 'UPS Air Freight (Canada) · published zone rates', badge: 'published', cur: 'CAD',
        blurb: 'UPS publishes its 2026 air freight rates for Canada by zone, per pound, with a minimum charge. Higher zone numbers cost more. Find your zone in the UPS Canada zone guide (ups.com/rates/ca).',
        lanes: upsLanes, src: ['ups'],
        fuel: { pct: 0, note: 'The rate guide doesn\'t state a fuel surcharge. Add the current % from ups.com/rates/ca.' },
        acc: [
          { id: 'customs', name: 'Customs clearance (cross-border)', type: 'input', basis: 'flat', def: 0, help: 'UPS charges extra; type it' }
        ] },
      { id: 'aircanada', name: 'Air Canada Cargo · published handling charges', badge: 'acc', cur: 'CAD', rule: 'iata6000',
        blurb: 'Air Canada Cargo quotes rates on request, so the rate table is an IATA-style placeholder. Its Canadian ground handling charges are published.',
        table: TACT_TEMPLATE, placeholder: true, src: ['acCargo'],
        fuel: { pct: 0, note: 'Airlines often charge fuel per kg. Use the "per kg" row below if your quote does.' },
        acc: [
          { id: 'awb', name: 'Air waybill preparation (AW-C)', type: 'flat', amt: 45, src: 'acCargo' },
          { id: 'fb', name: 'Service and handling, domestic shipments (FB)', type: 'flat', amt: 25, src: 'acCargo', page: 'per AWB' },
          { id: 'vl', name: 'Valuable cargo (VL)', type: 'flat', amt: 45, src: 'acCargo' },
          { id: 'elm', name: 'Lithium metal battery check (ELM)', type: 'flat', amt: 45, src: 'acCargo' },
          { id: 'storage', name: 'Storage, regular cargo (days)', type: 'storage', rate: 0.40, minDay: 25, minShip: 75, src: 'acCargo', page: '$0.40/kg per day, $25/day min, $75/shipment min' },
          { id: 'fuelkg', name: 'Fuel surcharge per kg', type: 'input', basis: 'perkg', def: 0, help: 'per chargeable kg' },
          { id: 'seckg', name: 'Security surcharge per kg', type: 'input', basis: 'perkg', def: 0, help: 'per chargeable kg' }
        ] },
      { id: 'tact', name: 'IATA-style rate sheet (TACT layout) · illustrative', badge: 'illustrative', cur: 'CAD', rule: 'iata6000',
        blurb: 'How airline rate sheets are laid out: M (minimum), N (under 45 kg), then quantity rates Q45, Q100, Q300, Q500 and Q1000. The numbers are made up for practice.',
        table: TACT_TEMPLATE, src: ['asean'],
        fuel: { pct: 0, note: '' },
        acc: [
          { id: 'fuelkg', name: 'Fuel surcharge per kg', type: 'input', basis: 'perkg', def: 0, help: 'per chargeable kg' },
          { id: 'seckg', name: 'Security surcharge per kg', type: 'input', basis: 'perkg', def: 0, help: 'per chargeable kg' },
          { id: 'awb', name: 'Air waybill fee', type: 'input', basis: 'flat', def: 0, help: 'flat' }
        ] },
      { id: 'other', name: 'Other airline or forwarder: my own rates', badge: 'custom', cur: '', rule: 'iata6000',
        blurb: 'Type your minimum charge and the rate per kg at each weight break.',
        table: { basis: 'kg', min: 0, breaks: [{ from: 0, rate: 0, label: '' }, { from: 45, rate: 0, label: '' }, { from: 100, rate: 0, label: '' }] },
        fuel: { pct: 0, note: '' }, acc: [] }
    ],

    rail: [
      { id: 'goodhope', name: 'Goodhope Freight · China–Europe rail LCL (Nov 2026)', badge: 'published', cur: 'USD', rule: 'rail500',
        blurb: 'A published rail groupage rate card from Xi\'an to Austria, per CBM, minimum 1 CBM. It uses 1 CBM = 500 kg. The rate includes a USD 30 service fee.',
        lanes: [
          { id: 'vie', group: "From Xi'an, China", name: "Xi'an → Vienna (direct, 16 days)", table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 230, label: 'Per CBM (minimum 1 CBM)' }] } },
          { id: 'lnz', group: "From Xi'an, China", name: "Xi'an → Linz (via Prague, 16 days)", table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 225, label: 'Per CBM (minimum 1 CBM)' }] } }
        ], src: ['ghRail'],
        fuel: { pct: 0, note: 'Included in the rate card.' },
        acc: [
          { id: 'docs', name: 'Documentation and handling', type: 'flat', amt: 100, src: 'ghRail', page: 'per B/L' },
          { id: 'pod', name: 'Proof of delivery (POD)', type: 'flat', amt: 11, src: 'ghRail', page: 'per B/L' }
        ],
        footnote: 'Destination charges are billed in euros and are not added here: delivery order EUR 45 per B/L, consignee fee EUR 20 per W/M, T1 or customs clearance EUR 75 per B/L, palletization EUR 6.50 per W/M (Goodhope Freight, 2026a).' },
      { id: 'other', name: 'Other rail quote: my own rates', badge: 'custom', cur: '', rule: 'rail3',
        blurb: 'In North America, railways usually sell a whole car or container, not part of one. Rail LCL is mostly an international groupage service. Type your quote here.',
        table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 0, label: '' }] }, fuel: { pct: 0, note: '' }, acc: [] }
    ]
  };

  var BASIS_LABEL = { cwt: 'per 100 lb (cwt)', lb: 'per lb', kg: 'per kg', wm: 'per W/M' };
  var BASIS_UNIT = { cwt: 'lb', lb: 'lb', kg: 'kg', wm: 'W/M' };

  var api = {
    SOURCES: SOURCES, LEN_UNITS: LEN_UNITS, WT_UNITS: WT_UNITS, VOL_UNITS: VOL_UNITS, SHORT: SHORT,
    PRODUCTS: PRODUCTS, PACKAGES: PACKAGES, MODES: MODES, RULES: RULES, CUSTOM_RULE_UNITS: CUSTOM_RULE_UNITS,
    CARRIERS: CARRIERS, BASIS_LABEL: BASIS_LABEL, BASIS_UNIT: BASIS_UNIT, CLASS_TABLE: CLASS_TABLE
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FCX_DATA = api;
})(this);
