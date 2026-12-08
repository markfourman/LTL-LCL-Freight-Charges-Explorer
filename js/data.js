/* LTL & LCL Freight Charges Explorer: data.
   Every published figure carries a source key (see SOURCES). Anything not published is marked illustrative or placeholder. */
(function (root) {
  'use strict';

  // ---------- sources (APA 7) ----------
  var SOURCES = {
    senecaW12: { cite: 'Seneca Polytechnic, 2026a', apa: 'Seneca Polytechnic. (2026a). <i>SCM930 Week 12: Freight rates, charges and chargeable weight</i> [Lecture slides; originals by L. Thomson].' },
    senecaPdf: { cite: 'Seneca Polytechnic, 2026b', apa: 'Seneca Polytechnic. (2026b). <i>SCM930 Week 13: Air calculations examples</i> [Course handout].' },
    senecaAir: { cite: 'Seneca Polytechnic, 2026c', apa: 'Seneca Polytechnic. (2026c). <i>SCM930 Week 13: Air freight surcharges</i> [Lecture slides; originals by L. Thomson].' },
    seneca: { cite: 'Seneca Polytechnic, 2026d', apa: 'Seneca Polytechnic. (2026d). <i>SCM930 Week 13: Calculating the chargeable weight and freight charges for LTL shipments</i> [Lecture slides; originals by L. Thomson].' },
    senecaClass: { cite: 'Seneca Polytechnic, 2026f', apa: 'Seneca Polytechnic. (2026f). <i>SCM930: LTL examples using class table</i> [Course handout].' },
    senecaHw: { cite: 'Seneca Polytechnic, 2026g', apa: 'Seneca Polytechnic. (2026g). <i>SCM930: Pallet planning and freight charges homework</i> [Course handout].' },
    senecaOcean: { cite: 'Seneca Polytechnic, 2026e', apa: 'Seneca Polytechnic. (2026e). <i>SCM930 Week 13: Ocean freight surcharges</i> [Lecture slides; originals by L. Thomson].' },
    ciffa: { cite: 'CIFFA, n.d.', apa: 'Canadian International Freight Forwarders Association. (n.d.). <i>International transportation and trade</i> (p. 309) [Volume conversion factors, as reproduced in Seneca Polytechnic, 2026a].' },
    cargolinked: { cite: 'Cargolinked, n.d.', apa: 'Cargolinked. (n.d.). <i>Freight surcharges decoded: BAF, CAF, PSS guide</i>.', url: 'https://cargolinked.com/guides/freight-surcharges-decoded-baf-caf-pss-guide' },
    xenetaBaf: { cite: 'Xeneta, n.d.', apa: 'Xeneta. (n.d.). <i>Should BAF be included in the freight rate?</i>', url: 'https://www.xeneta.com/blog/should-baf-be-included-in-the-ocean-freight-rate' },
    ajotSurch: { cite: 'AJOT, n.d.', apa: 'American Journal of Transportation. (n.d.). <i>Paying the freight: Accessorial charges, what\'s fair?</i>', url: 'https://www.ajot.com/insights/full/blog-paying-the-freight-accessorial-charges-whats-fair' },
    warpBox: { cite: 'WARP, n.d.-a', apa: 'WARP. (n.d.-a). <i>Box truck sizes</i>.', url: 'https://www.wearewarp.com/box-truck-sizes' },
    mercer: { cite: 'Mercer Transportation, 2026', apa: 'Mercer Transportation. (2026, January 14). <i>How many pallets fit in a truck?</i>', url: 'https://mercer-trans.com/2026/01/14/how-many-pallets-fit-in-a-truck/' },
    ats: { cite: 'ATS, n.d.', apa: 'ATS. (n.d.). <i>How many pallets fit in a 53-foot dry van trailer?</i>', url: 'https://www.atsinc.com/blog/how-many-pallets-fit-in-trailer-explained' },
    dhlVessel: { cite: 'DHL Global Forwarding, n.d.-c', apa: 'DHL Global Forwarding. (n.d.-c). <i>A shipper\'s guide to cargo vessel types and sizes</i>.', url: 'https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/cargo-vessel-types-and-sizes.html' },
    dsv: { cite: 'DSV, n.d.', apa: 'DSV. (n.d.). <i>Dry container</i>.', url: 'https://www.dsv.com/en/our-solutions/modes-of-transport/sea-freight/shipping-container-dimensions/dry-container' },
    mainfreight: { cite: 'Mainfreight, n.d.', apa: 'Mainfreight. (n.d.). <i>Shipping container dimensions &amp; specifications</i>.', url: 'https://www.mainfreight.com/australia/en-nz/au-services/au-air-ocean/shipping-container-specifications' },
    boeing: { cite: 'Boeing, n.d.', apa: 'Boeing. (n.d.). <i>Boeing freighters</i>.', url: 'https://www.boeing.com/commercial/freighters' },
    acNews: { cite: 'Air Cargo News, 2021', apa: 'Air Cargo News. (2021, December 10). <i>Air Canada Cargo freighter operations are underway</i>.', url: 'https://www.aircargonews.net/?p=1044256' },
    unionPacific: { cite: 'Union Pacific, n.d.', apa: 'Union Pacific. (n.d.). <i>EMP and UMAX container specifications</i>.', url: 'https://www.up.com/shipping/intermodal/emp/empcont' },
    rxo: { cite: 'RXO, n.d.', apa: 'RXO. (n.d.). <i>A tale of two markets: 53\' domestic vs. 40\' international intermodal containers</i>.', url: 'https://rxo.com/resources/shipper/intermodal-containers/' },
    cn: { cite: 'CN, n.d.', apa: 'CN. (n.d.). <i>Equipment specifications</i> [Equipment guide].', url: 'https://www.cn.ca/-/media/files/customer-centre/brochures/cn-equipment-guide-en.pdf' },
    dhlSec: { cite: 'DHL Global Forwarding, n.d.-b', apa: 'DHL Global Forwarding. (n.d.-b). <i>Freight forwarding surcharges</i>.', url: 'https://www.dhl.com/gb-en/home/our-divisions/global-forwarding/customer-service/freight-forwarding-surcharges.html' },
    upsAir: { cite: 'UPS Air Cargo, n.d.', apa: 'UPS Air Cargo. (n.d.). <i>Fuel and security surcharges</i>.', url: 'https://aircargo.ups.com/en-US/Surcharges' },
    loadstar: { cite: 'The Loadstar, n.d.', apa: 'The Loadstar. (n.d.). <i>Airlines move to chargeable-weight surcharges</i> [Quoting J. van Doesburg, European Shippers\' Council].', url: 'https://theloadstar.com/?p=16555' },
    warp: { cite: 'WARP, n.d.-b', apa: 'WARP. (n.d.-b). <i>Freight contract terms guide</i>.', url: 'https://www.wearewarp.com/warp-blogs/freight-contract-terms-guide' },
    nuvo: { cite: 'Nuvocargo, 2026', apa: 'Nuvocargo. (2026). <i>Accessorial charges in freight: What they are and how to control them</i>.', url: 'https://www.nuvocargo.com/blog-posts/accessorial-charges-freight-cost' },
    clarksons: { cite: 'Clarksons, n.d.', apa: 'Clarksons. (n.d.). <i>What does demurrage mean?</i>', url: 'https://www.clarksons.com/home/glossary/d/demurrage' },
    maerskDnd: { cite: 'Maersk, n.d.', apa: 'Maersk. (n.d.). <i>Terms for detention and demurrage</i>.', url: 'https://terms.maersk.com/dnd' },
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
    dhl: { cite: 'DHL Global Forwarding, n.d.-a', apa: 'DHL Global Forwarding. (n.d.-a). <i>Calculating chargeable weight by air, ocean, road and rail</i>.', url: 'https://www.dhl.com/gb-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html' },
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
      { id: 'iata6000', name: 'IATA: 6,000 cm³ per kg', rule: { type: 'cm3kg', v: 6000, inAlt: 366 }, def: true,
        where: 'The industry standard for general air cargo. In inches the class uses 366 in³ per kg (or 166 in³ per lb), so this tool does too.', src: ['iata', 'maerskAir', 'senecaPdf'] },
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
  // SCM930 sample matrix of weight break and freight class, rates per cwt (min $100, fuel 12%)
  var CLASS_ROWS = [
    ['50', 'clean freight, very durable', [34.30, 28.32, 24.25, 23.04, 17.58, 15.74]],
    ['55', 'bricks, cement, mortar, hardwood flooring', [36.94, 30.50, 26.12, 24.82, 18.93, 17.41]],
    ['60', 'car accessories', [39.59, 32.69, 27.99, 26.60, 20.29, 19.08]],
    ['65', 'bottled beverages, books in boxes', [41.94, 34.64, 29.66, 28.18, 21.49, 20.27]],
    ['70', 'car parts, food items, engines', [44.64, 36.86, 31.56, 29.99, 22.88, 21.94]],
    ['77.5', 'tires, bathroom fixtures', [48.10, 39.72, 34.01, 32.32, 24.65, 23.85]],
    ['85', 'crated machinery, cast iron stoves', [51.90, 42.86, 36.70, 34.87, 26.60, 26.24]],
    ['92.5', 'computers, monitors, refrigerators', [55.89, 46.15, 39.52, 37.56, 28.64, 28.38]],
    ['100', 'boat and car covers, wine cases, caskets', [60.27, 49.77, 42.61, 40.50, 30.89, 30.77]],
    ['110', 'cabinets, framed artwork, table saws', [63.28, 52.26, 44.74, 42.53, 32.43, 32.31]],
    ['125', 'small household appliances, coffeemakers', [66.45, 54.87, 46.98, 44.65, 34.06, 33.92]],
    ['150', 'auto sheet metal parts, bookcases', [69.77, 57.61, 49.33, 46.88, 35.76, 35.62]],
    ['175', 'clothing, hats, couches, stuffed furniture', [73.26, 60.50, 51.79, 49.23, 37.55, 37.40]],
    ['200', 'aircraft parts, aluminum tables, packaged mattresses', [76.92, 63.52, 54.38, 51.69, 39.42, 39.27]],
    ['250', 'bamboo furniture, mattress and box spring, plasma TV', [80.77, 66.70, 57.10, 54.27, 41.40, 41.23]],
    ['300', 'wood cabinets, assembled tables and chairs, model boats', [84.81, 70.03, 59.96, 56.99, 43.47, 43.30]],
    ['400', 'deer antlers', [89.05, 73.53, 62.95, 59.84, 45.64, 45.46]],
    ['500', 'low density or high value: gold dust, ping pong balls', [93.50, 77.21, 66.10, 62.83, 47.92, 47.73]]
  ];
  function classTable(r) {
    var froms = [0, 500, 1000, 2000, 5000, 10000], labels = ['L5C (less than 500 lb)', '5C (500 lb +)', '1M (1,000 lb +)', '2M (2,000 lb +)', '5M (5,000 lb +)', '10M (10,000 lb +)'];
    return { basis: 'cwt', min: 100, breaks: r.map(function (x, i) { return { from: froms[i], rate: x, label: labels[i] }; }) };
  }
  var classLanes = CLASS_ROWS.map(function (c) { return { id: 'c' + c[0], group: 'Freight class (cheapest to most expensive)', name: 'Class ' + c[0] + ': ' + c[1], table: classTable(c[2]) }; });
  function airClass(min, r) {
    var froms = [0, 45, 100, 300, 500, 1000], labels = ['N (normal, under 45 kg)', '+45 kg', '+100 kg', '+300 kg', '+500 kg', '+1,000 kg'];
    return { basis: 'kg', min: min, breaks: r.map(function (x, i) { return { from: froms[i], rate: x, label: labels[i] }; }) };
  }
  function perkg(id, name, rate, min, src) { return { id: id, name: name, type: 'perkg', rate: rate, min: min || 0, on: true, src: src }; }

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

  // ---------- surcharges listed in the SCM930 slides (you type the amounts) ----------
  function inp(id, name, basis, help, extra) { var a = { id: id, name: name, type: 'input', basis: basis, def: 0, help: help }; for (var k in extra || {}) a[k] = extra[k]; return a; }
  var TRUCK_SLIDE = [
    inp('lift', 'Liftgate or tailgate', 'flat', 'flat'), inp('inside', 'Inside delivery', 'flat', 'flat'),
    inp('dg', 'Dangerous goods surcharge', 'flat', 'flat'), inp('reclass', 'Reclassification and reweigh', 'flat', 'flat'),
    inp('deadrun', 'Dead run (missed pickup)', 'flat', 'flat'), inp('stops', 'Additional stops', 'flat', 'flat'),
    inp('wait', 'Waiting time or detention', 'flat', 'flat')
  ];
  var AIR_SLIDE = [
    inp('seckg', 'Security charge', 'perkg', 'per billed kg', { minIn: true }), inp('fuelkg', 'Fuel surcharge', 'perkg', 'per billed kg', { minIn: true }),
    inp('navkg', 'NAV Canada fee (Nav Can)', 'perkg', 'per billed kg', { minIn: true }), inp('awb', 'Documentation charge (AWB)', 'flat', 'flat'),
    inp('valuation', 'Valuation charge', 'flat', 'flat'), inp('dgair', 'Dangerous goods (DG) handling', 'flat', 'flat'),
    inp('collect', 'Collect charges fee', 'flat', 'flat'), inp('disb', 'Disbursement fee', 'flat', 'flat'),
    inp('uld', 'Bulk unitization charge (per ULD)', 'flat', 'flat')
  ];
  var OCEAN_SLIDE = [
    inp('handling', 'Handling fee', 'flat', 'flat'), inp('caf', 'Currency adjustment factor (CAF)', 'pct', '% of O/F'),
    inp('baf', 'Bunker adjustment factor (BAF)', 'perwm', 'per W/M'), inp('othc', 'Origin terminal handling (OTHC)', 'perwm', 'per W/M'),
    inp('dthc', 'Destination terminal handling (DTHC)', 'perwm', 'per W/M'), inp('bl', 'Bill of lading fee (B/L)', 'flat', 'flat'),
    inp('vgm', 'Verified gross mass fee (VGM)', 'flat', 'flat'), inp('drayage', 'Drayage', 'flat', 'flat')
  ];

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
          { id: 'border', name: 'Border services', type: 'input', basis: 'flat', def: 0, help: 'flat' },
          { id: 'special', name: 'Special handling', type: 'input', basis: 'flat', def: 0, help: 'flat' }
        ].concat(TRUCK_SLIDE) },
      { id: 'w12', name: 'SCM930 class rate chart: pick a freight class (W12)', badge: 'class', short: 'SCM930 class rate chart (W12)', cur: '', rule: 'ca10', laneLabel: 'Freight class', defLane: 'c70',
        blurb: 'The course\'s sample matrix of weight breaks and freight classes: a $100 minimum, six weight breaks per cwt, 12% fuel. Pick the class for your product: class 50 is the cheapest (dense, durable freight), class 500 the most expensive (low density or high value). C = 100 lb and M = 1,000 lb.',
        lanes: classLanes, src: ['senecaClass', 'senecaW12'], fuel: { pct: 12, note: 'The class rate chart uses a 12% fuel surcharge.' },
        acc: TRUCK_SLIDE },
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
        fuel: { pct: 0, note: FUEL_ENTER }, acc: TRUCK_SLIDE }
    ],

    ocean: [
      { id: 'w12ocean', name: 'SCM930 class example: LCL table (W12)', badge: 'class', cur: '', rule: 'wm1000',
        blurb: 'The W12 ocean rate table: O/F $85 per W/M with an $85 minimum, then the surcharges below. The slide rounds the CAF up ($13.98); this tool rounds to the nearest cent ($13.97), so its total is one cent lower.',
        table: { basis: 'wm', min: 85, breaks: [{ from: 0, rate: 85, label: 'O/F rate per W/M' }] }, src: ['senecaW12'],
        fuel: { pct: 0, note: 'Ocean fuel is the BAF, charged per W/M below.' },
        acc: [
          { id: 'handling', name: 'Handling fee', type: 'flat', amt: 75, on: true, src: 'senecaW12' },
          { id: 'caf', name: 'Currency adjustment factor (CAF)', type: 'pct', pct: 12, on: true, src: 'senecaW12', page: 'on O/F' },
          { id: 'baf', name: 'Bunker adjustment factor (BAF)', type: 'perwm', rate: 14, on: true, src: 'senecaW12' },
          { id: 'othc', name: 'Origin terminal handling (OTHC)', type: 'perwm', rate: 10, on: true, src: 'senecaW12' },
          { id: 'bl', name: 'Bill of lading fee (B/L)', type: 'flat', amt: 15, on: true, src: 'senecaW12' },
          { id: 'vgm', name: 'Verified gross mass fee (VGM)', type: 'flat', amt: 15, on: true, src: 'senecaW12' }
        ] },
      { id: 'bench', name: 'Market benchmark: China → Canada LCL (Oct 2026)', badge: 'benchmark', cur: 'USD', rule: 'wm1000',
        blurb: 'A forwarder\'s published market average for China to Vancouver or Montreal: USD 190 per m³. A benchmark, not a quote. Local charges are extra.',
        table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 190, label: 'All W/M (minimum 1 W/M)' }] }, src: ['sino'],
        fuel: { pct: 0, note: 'LCL rates usually include fuel (BAF) or list it per W/M. Add it below if your quote shows it separately.' },
        acc: [
          { id: 'aci', name: 'ACI eManifest filing (imports to Canada)', type: 'flat', amt: 30, src: 'ghAci', page: 'per B/L' },
          { id: 'cfso', name: 'Origin CFS handling', type: 'input', basis: 'perwm', def: 0, help: 'per W/M' },
          { id: 'cfsd', name: 'Destination CFS and delivery', type: 'input', basis: 'perwm', def: 0, help: 'per W/M' },
          { id: 'broker', name: 'Customs brokerage', type: 'input', basis: 'flat', def: 0, help: 'flat' }
        ].concat(OCEAN_SLIDE) },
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
        ].concat(OCEAN_SLIDE) },
      { id: 'other', name: 'Other LCL quote: my own rates', badge: 'custom', cur: 'USD', rule: 'wm1000',
        blurb: 'Type your forwarder\'s rate per W/M and minimum. Some rate cards drop the rate for bigger volumes: add a row for each band.',
        table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 0, label: '' }] }, fuel: { pct: 0, note: '' }, acc: OCEAN_SLIDE }
    ],

    air: [
      { id: 'classair', name: 'SCM930 class examples: air rate tables (W12, W13)', badge: 'class', cur: '', rule: 'iata6000',
        blurb: 'The air rate tables from the W12 slides and the W13 calculation handout. Security, fuel and NAV are charged per kg on the billed weight, with their own minimums.',
        src: ['senecaW12', 'senecaPdf'], fuel: { pct: 0, note: 'Air fuel is charged per kg below, as in the class tables.' },
        lanes: [
          { id: 'w12', group: 'W12 slides', name: 'YYZ → NRT (W12)', table: airClass(195, [8.50, 5.75, 4.65, 2.60, 2.00, 1.75]),
            acc: [perkg('seckg', 'Security charge', 0.15, 7.50, 'senecaW12'), perkg('fuelkg', 'Fuel surcharge', 0.80, 0, 'senecaW12'), perkg('navkg', 'NAV Canada fee (Nav Can)', 0.07, 7.00, 'senecaW12')] },
          { id: 'p1', group: 'W13 air calculations handout', name: 'Example 1 table (1 box, 43 kg)', table: airClass(195, [8.50, 5.75, 4.65, 2.60]),
            acc: [perkg('seckg', 'Security charge', 0.15, 7.50, 'senecaPdf'), perkg('fuelkg', 'Fuel surcharge', 0.80, 0, 'senecaPdf'), perkg('navkg', 'NAV Canada fee (Nav)', 0.05, 5.00, 'senecaPdf')] },
          { id: 'p2', group: 'W13 air calculations handout', name: 'Example 2 table (2 boxes, 52 lb each)', table: airClass(125, [5.95, 2.01, 1.84, 1.15]),
            acc: [perkg('seckg', 'Security charge', 0.15, 0, 'senecaPdf'), perkg('fuelkg', 'Fuel surcharge', 0.60, 0, 'senecaPdf'), perkg('navkg', 'NAV Canada fee (Nav)', 0.07, 5.00, 'senecaPdf')] }
        ],
        acc: [] },
      { id: 'ups', name: 'UPS Air Freight (Canada) · published zone rates', badge: 'published', cur: 'CAD',
        blurb: 'UPS publishes its 2026 air freight rates for Canada by zone, per pound, with a minimum charge. Higher zone numbers cost more. Find your zone in the UPS Canada zone guide (ups.com/rates/ca).',
        lanes: upsLanes, src: ['ups'],
        fuel: { pct: 0, note: 'The rate guide doesn\'t state a fuel surcharge. Add the current % from ups.com/rates/ca.' },
        acc: [
          { id: 'customs', name: 'Customs clearance (cross-border)', type: 'input', basis: 'flat', def: 0, help: 'UPS charges extra; type it' }
        ].concat(AIR_SLIDE.filter(function (a) { return ['seckg', 'fuelkg', 'navkg', 'valuation', 'dgair', 'collect'].indexOf(a.id) >= 0; })) },
      { id: 'aircanada', name: 'Air Canada Cargo · published handling charges', badge: 'acc', cur: 'CAD', rule: 'iata6000',
        blurb: 'Air Canada Cargo quotes rates on request, so the rate table is an IATA-style placeholder. Its Canadian ground handling charges are published.',
        table: TACT_TEMPLATE, placeholder: true, src: ['acCargo'],
        fuel: { pct: 0, note: 'Airlines often charge fuel per kg. Use the "per kg" row below if your quote does.' },
        acc: [
          { id: 'awb', name: 'Air waybill preparation (AW-C)', type: 'flat', amt: 45, src: 'acCargo' },
          { id: 'fb', name: 'Service and handling, domestic shipments (FB)', type: 'flat', amt: 25, src: 'acCargo', page: 'per AWB' },
          { id: 'vl', name: 'Valuable cargo (VL)', type: 'flat', amt: 45, src: 'acCargo' },
          { id: 'elm', name: 'Lithium metal battery check (ELM)', type: 'flat', amt: 45, src: 'acCargo' },
          { id: 'storage', name: 'Storage, regular cargo (days)', type: 'storage', rate: 0.40, minDay: 25, minShip: 75, src: 'acCargo', page: '$0.40/kg per day, $25/day min, $75/shipment min' }
        ].concat(AIR_SLIDE.filter(function (a) { return a.id !== 'awb'; })) },
      { id: 'tact', name: 'IATA-style rate sheet (TACT layout) · illustrative', badge: 'illustrative', cur: 'CAD', rule: 'iata6000',
        blurb: 'How airline rate sheets are laid out: M (minimum), N (under 45 kg), then quantity rates Q45, Q100, Q300, Q500 and Q1000. The numbers are made up for practice.',
        table: TACT_TEMPLATE, src: ['asean'],
        fuel: { pct: 0, note: '' },
        acc: AIR_SLIDE },
      { id: 'other', name: 'Other airline or forwarder: my own rates', badge: 'custom', cur: '', rule: 'iata6000',
        blurb: 'Type your minimum charge and the rate per kg at each weight break.',
        table: { basis: 'kg', min: 0, breaks: [{ from: 0, rate: 0, label: '' }, { from: 45, rate: 0, label: '' }, { from: 100, rate: 0, label: '' }] },
        fuel: { pct: 0, note: '' }, acc: AIR_SLIDE }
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
        table: { basis: 'wm', minQty: 1, breaks: [{ from: 0, rate: 0, label: '' }] }, fuel: { pct: 0, note: '' },
        acc: [inp('docs', 'Documentation and handling', 'flat', 'flat'), inp('drayage', 'Drayage', 'flat', 'flat'), inp('handling', 'Handling fee', 'flat', 'flat')] }
    ]
  };

  // ---------- glossary: acronyms and surcharges (tooltips + the glossary panel) ----------
  // neg: often | sometimes | rarely | no | null (a term, not a charge)
  function G(t, full, modes, what, why, neg, negTxt, src) { return { t: t, full: full, modes: modes, what: what, why: why, neg: neg, negTxt: negTxt, src: src || [] }; }
  function H(t, full, what) { var g = G(t, full, ['term'], what, null, null, null, []); g.hide = true; return g; }
  var GLOSSARY = {
    // ----- ocean
    BAF: G('BAF', 'Bunker Adjustment Factor', ['ocean'], 'A surcharge that offsets the changing cost of ship fuel (bunker). LCL tables usually charge it per W/M.', 'Fuel is a large and volatile cost. A separate BAF lets the base rate stay fixed while fuel prices move.', 'sometimes', 'Not on a spot booking: it follows the line\'s published formula. A shipper with a yearly contract can sometimes lock a fixed BAF for the year.', ['senecaOcean', 'cargolinked', 'xenetaBaf']),
    CAF: G('CAF', 'Currency Adjustment Factor', ['ocean'], 'A percentage added to the base ocean freight (O/F) when freight is paid in a currency that swings against the carrier\'s own.', 'It protects the carrier from exchange-rate losses between quoting and getting paid.', 'sometimes', 'Like BAF it follows a published formula. Its terms are best settled when the contract is negotiated, not argued on the invoice.', ['senecaOcean', 'senecaW12', 'ajotSurch']),
    THC: G('THC', 'Terminal Handling Charge', ['ocean'], 'The port terminal\'s charge for using the terminal, its container-handling equipment and the labour to run it. Billed at origin and at destination.', 'The terminal sets it to cover its costs, and the carrier or forwarder passes it on.', 'rarely', 'The terminal sets it, so it is largely non-negotiable. Being billed at both ends is normal; being billed twice at the same end is not.', ['senecaOcean', 'cargolinked']),
    OTHC: G('OTHC', 'Origin Terminal Handling Charge', ['ocean'], 'The THC at the port of loading. Also written OHC (origin handling charge).', 'Covers the loading terminal\'s equipment and labour.', 'rarely', 'Set by the terminal, so it is largely non-negotiable.', ['senecaW12', 'senecaOcean', 'cargolinked']),
    DTHC: G('DTHC', 'Destination Terminal Handling Charge', ['ocean'], 'The THC at the port of discharge. Also written DHC (destination handling charge).', 'Covers the unloading terminal\'s equipment and labour.', 'rarely', 'Set by the terminal, so it is largely non-negotiable.', ['senecaW12', 'senecaOcean', 'cargolinked']),
    VGM: G('VGM', 'Verified Gross Mass', ['ocean'], 'A fee for processing the VGM: the weight of the cargo, its dunnage and bracing, plus the container\'s tare. SOLAS requires it before a packed container can be loaded.', 'Someone has to weigh, record and file the figure before the cut-off.', 'sometimes', 'It is a documentation-type fee, and forwarder documentation and handling fees are among the charges you can negotiate.', ['senecaOcean', 'cargolinked']),
    BL: G('B/L', 'Bill of Lading fee', ['ocean', 'rail'], 'A fee for issuing and processing the bill of lading, the contract and receipt for the shipment.', 'Covers the paperwork and the system work behind each B/L.', 'sometimes', 'Forwarder documentation fees can be negotiated, especially if you ship often.', ['senecaW12', 'cargolinked']),
    OF: G('O/F', 'Ocean Freight', ['ocean'], 'The base sea-freight rate, per W/M for LCL. Percentage surcharges such as CAF are worked out on it.', 'It pays for the port-to-port voyage itself.', 'often', 'The base rate is the most negotiable part of the bill. Get several quotes.', ['senecaW12', 'cargolinked']),
    HANDLING: G('Handling fee', 'Handling fee', ['ocean', 'rail'], 'A flat fee the forwarder or consolidator charges for handling your shipment.', 'Covers their staff time and admin.', 'often', 'Forwarder handling fees are among the charges you can genuinely negotiate.', ['senecaW12', 'cargolinked']),
    DRAYAGE: G('Drayage', 'Drayage', ['ocean', 'rail'], 'Moving freight a short distance by truck, for example between the port or rail yard and a warehouse.', 'It is a separate trucking job on top of the main voyage.', 'often', 'It is a trucking service, so you can compare truckers and negotiate.', ['senecaOcean', 'senecaW12']),
    DETENTION: G('Detention', 'Detention (container)', ['ocean'], 'A charge when a container you picked up is not returned to the depot by the end of the free time.', 'The carrier wants its equipment back so it can be used again.', 'sometimes', 'The free time is set in the contract and can be negotiated. The charge itself is avoided by returning the container on time.', ['senecaW12', 'senecaOcean', 'maerskDnd']),
    DEMURRAGE: G('Demurrage', 'Demurrage', ['ocean'], 'A charge for leaving a full container at the terminal past the free period, for example at CN Brampton or CP Vaughan.', 'It frees up terminal space and keeps containers moving.', 'sometimes', 'You may be able to negotiate more free days, or ask for an extension if you expect a delay.', ['senecaW12', 'clarksons']),
    CFS: G('CFS', 'Container Freight Station', ['ocean'], 'The warehouse where LCL cargo from many shippers is packed into, or unpacked from, a shared container. CFS charges pay for that handling.', 'Consolidating LCL takes labour, forklifts and warehouse space at both ends.', 'sometimes', 'It is a local charge set by the CFS; some forwarders bundle it into an all-in rate.', ['cargolinked']),
    EMS: G('EMS', 'Emissions Surcharge (Maersk)', ['ocean'], 'Maersk\'s surcharge, per W/M, for EU/EEA trades. It covers the cost of the EU Emissions Trading System and FuelEU Maritime rules.', 'Regulations make the carrier pay for its emissions on EU voyages.', 'no', 'Maersk applies it to both spot and contract bookings.', ['maerskEms']),
    ACI: G('ACI', 'Advance Commercial Information (eManifest)', ['ocean', 'air', 'truck'], 'Canada\'s rule that cargo data is sent to the CBSA before the goods arrive. Forwarders charge a fee to file it.', 'Filing is mandatory, and someone has to prepare and send the data.', 'rarely', 'The filing is required. The fee is the forwarder\'s, so it can differ between forwarders.', ['ghAci']),
    SOLAS: G('SOLAS', 'International Convention for the Safety of Life at Sea', ['ocean'], 'The safety treaty that requires shippers to give a VGM before a packed container is loaded.', null, null, null, ['senecaOcean']),
    // ----- air
    SECURITY: G('Security charge', 'Security charge', ['air'], 'Covers the extra security measures that the origin or destination airport authority requires. Charged per kg.', 'Screening and security programs cost the airline money.', 'no', 'Forwarders collect it for the airline without adding a margin: a pass-through. UPS Air Cargo skips it if you hand over cargo already screened.', ['senecaAir', 'dhlSec', 'upsAir']),
    FUELAIR: G('Fuel surcharge (air)', 'Fuel surcharge (air)', ['air'], 'Collected by airlines to partly offset swings in fuel costs. Usually per kg of chargeable or billed weight.', 'Jet fuel is a big, volatile cost.', 'rarely', 'Shipper groups say air surcharges are the one thing that is not negotiable. Negotiate the base rate or an all-in rate instead.', ['senecaAir', 'loadstar']),
    NAV: G('NAV', 'NAV Canada fee', ['air'], 'Covers the fees the airline pays NAV Canada and foreign governments for using their air navigation systems.', 'Airlines pay these fees on every flight and pass them on.', 'no', 'It is a pass-through of government and agency fees.', ['senecaAir', 'senecaW12']),
    AWB: G('AWB', 'Air Waybill (documentation charge)', ['air'], 'The air waybill is the contract and receipt for an air shipment. The documentation charge pays for processing it.', 'Covers the paperwork and system entry for each AWB.', 'sometimes', 'It is a documentation fee, and those can be negotiated with a forwarder.', ['senecaAir', 'cargolinked']),
    VALUATION: G('Valuation charge', 'Valuation charge', ['air'], 'Charged on top of the freight when the declared value is higher than the carrier\'s standard liability.', 'The carrier takes on more risk if the goods are lost.', 'rarely', 'You can avoid it by not declaring a higher value and buying cargo insurance instead.', ['senecaAir']),
    DGAIR: G('DG', 'Dangerous Goods handling', ['air', 'truck'], 'A charge for the special handling, paperwork and placement that dangerous goods need.', 'DG need trained staff, checks and safe spots on board or in the trailer.', 'rarely', 'Required by safety rules. Declaring DG correctly avoids much bigger problems.', ['senecaAir', 'senecaW12']),
    COLLECT: G('Collect charges fee', 'Collect charges fee', ['air'], 'A fee for billing the freight to the consignee at destination (collect) instead of the shipper paying up front.', 'The carrier waits longer to be paid and takes on collection risk. Collect is not always allowed for air.', 'rarely', 'Avoid it by prepaying the freight.', ['senecaAir']),
    DISBURSEMENT: G('Disbursement fee', 'Disbursement fee', ['air'], 'Amounts collected at destination for extra services, such as surface transport or storage. The shipper or the consignee may pay.', 'Someone pays for those services up front and recovers the cost.', 'sometimes', 'Ask what it covers and compare it between forwarders.', ['senecaAir']),
    ULD: G('ULD', 'Unit Load Device', ['air'], 'An air cargo container or pallet shaped to fit the aircraft. The bulk unitization charge is per ULD, based on the ULD used and the weight.', 'Loading a whole ULD takes special equipment and space planning.', 'sometimes', 'Usually agreed in contract rates with the airline or forwarder.', ['senecaAir']),
    AWC: G('AW-C', 'Air Canada air waybill preparation code', ['air'], 'Air Canada Cargo\'s code for its $45 air waybill preparation fee.', 'Covers preparing the AWB for you.', 'rarely', 'A published airline fee. It applies when Air Canada prepares the AWB for you.', ['acCargo']),
    FB: G('FB', 'Air Canada domestic service and handling code', ['air'], 'Air Canada Cargo\'s $25 per-AWB fee for shipments within Canada.', 'Covers handling domestic shipments.', 'rarely', 'A published airline fee.', ['acCargo']),
    VL: G('VL', 'Valuable cargo code', ['air'], 'Air Canada Cargo\'s code for shipments of extraordinary value, such as gold or jewellery.', 'Valuable cargo needs extra security and handling.', 'rarely', 'A published airline fee.', ['acCargo']),
    ELM: G('ELM', 'Lithium metal batteries (excepted) code', ['air'], 'The IATA handling code for lithium metal batteries shipped under the excepted rules. Air Canada charges a check fee.', 'Batteries are a fire risk, so each shipment is checked.', 'rarely', 'A published airline fee.', ['acCargo']),
    STORAGE: G('Storage', 'Storage charge', ['air', 'ocean', 'truck'], 'Charged when freight sits at the carrier\'s warehouse or terminal past the free time.', 'Space is limited and costs money.', 'sometimes', 'Pick up on time. Free time can sometimes be extended if you ask ahead.', ['acCargo', 'clarksons']),
    AF: G('A/F', 'Air Freight', ['air'], 'The base air-freight charge: chargeable weight times the rate for the weight break.', 'It pays for the flight itself.', 'often', 'Forwarders and airlines compete on it, so compare quotes.', ['senecaW12']),
    // ----- truck
    FUELTRUCK: G('Fuel surcharge (truck)', 'Fuel surcharge (truck)', ['truck', 'rail'], 'A percentage of the freight charges that moves with diesel prices, usually updated weekly.', 'Fuel is one of a carrier\'s biggest costs and changes faster than rates.', 'sometimes', 'Contract shippers negotiate the fuel table, how often it updates, or a cap. Spot shippers pay the carrier\'s weekly %.', ['senecaW12', 'warp']),
    LIFTGATE: G('Liftgate', 'Liftgate or tailgate', ['truck'], 'A hydraulic platform that lowers freight to the ground where there is no loading dock.', 'The carrier has to send a special truck and the driver needs more time.', 'often', 'Contract shippers can get liftgate fees capped. Shipping dock to dock avoids it.', ['senecaW12', 'nuvo']),
    RESIDENTIAL: G('Residential / limited access', 'Residential and limited-access delivery', ['truck'], 'Delivery to homes, schools, construction sites, military bases and other places that are hard to reach or have no dock.', 'These stops take extra time and smaller equipment.', 'sometimes', 'Accessorials can be negotiated in a contract. Tell the carrier at booking to avoid a re-bill.', ['odfl', 'nuvo']),
    INSIDE: G('Inside delivery', 'Inside delivery', ['truck'], 'The driver brings the freight past the door or dock, inside the building.', 'Extra labour and time at the stop.', 'sometimes', 'Can be negotiated in a contract; avoid it by unloading at the dock.', ['senecaW12', 'nuvo']),
    APPT: G('Appointment', 'Notification or appointment', ['truck'], 'The carrier calls before delivery, or delivers within a set time window.', 'Fitting your time slot makes route planning harder.', 'sometimes', 'Can be negotiated in a contract, especially if you ship regularly.', ['nuvo']),
    DGTRUCK: G('Dangerous goods', 'Dangerous goods surcharge', ['truck'], 'Charged for hazardous materials, which need placards, paperwork and careful loading.', 'Extra training, handling rules and liability.', 'rarely', 'Required for hazmat. Declaring it correctly matters more than the fee.', ['senecaW12']),
    RECLASS: G('Reclass / reweigh', 'Reclassification and reweigh', ['truck'], 'The carrier re-measures or re-weighs your freight, finds the wrong class or weight, and re-bills you plus a fee.', 'Wrong bills of lading cost the carrier space and money.', 'no', 'Avoid it by giving accurate dimensions, weight and class at booking.', ['senecaW12', 'nuvo']),
    DEADRUN: G('Dead run', 'Dead run (missed pickup)', ['truck'], 'The truck arrives but the freight is not ready, so the trip is wasted.', 'The carrier paid for the driver and fuel anyway.', 'no', 'Avoid it by having freight ready, or cancelling in time.', ['senecaW12']),
    STOPS: G('Additional stops', 'Additional stops', ['truck'], 'Extra pickup or delivery points on the same shipment.', 'Each stop adds distance and time.', 'sometimes', 'Can be priced into a contract.', ['senecaW12']),
    WAIT: G('Waiting time', 'Waiting time or detention (truck)', ['truck'], 'Charged when the driver is held at pickup or delivery past the free time.', 'A waiting truck can\'t earn money elsewhere.', 'sometimes', 'Free time can be extended in a contract. Fast loading avoids it.', ['senecaW12', 'nuvo']),
    PFF: G('Protect from freezing', 'Protect from freezing or heated service', ['truck'], 'A heated trailer or space keeps freight from freezing in winter.', 'Heated equipment costs more to run and is limited.', 'sometimes', 'Can be negotiated in a contract.', ['nuvo']),
    OVERLENGTH: G('Overlength', 'Overlength or excessive length', ['truck'], 'Charged for pieces about 8 ft (96 in) long or more.', 'Long pieces block trailer space and need extra handling.', 'sometimes', 'Rarely waived; shorter packaging avoids it.', ['puroRates', 'odfl']),
    REDELIVERY: G('Redelivery', 'Redelivery', ['truck'], 'A second delivery attempt after the first one failed.', 'The carrier makes the trip twice.', 'no', 'Avoid it with a correct address, an appointment and someone there to receive.', ['nuvo']),
    SORT: G('Sort and segregate', 'Sorting, segregating or palletizing', ['truck'], 'The carrier sorts, marks or palletizes freight that arrived mixed or loose.', 'Extra dock labour.', 'no', 'Avoid it by labelling and palletizing freight yourself.', ['odfl']),
    DEBRIS: G('Debris removal', 'Removal of pallets or debris', ['truck'], 'The driver takes away empty pallets, shrink wrap or packaging.', 'Labour and disposal costs.', 'sometimes', 'Only charged when you ask for it.', ['xpo']),
    INBOND: G('In-bond', 'Customs or in-bond freight', ['truck'], 'Moving goods that have not cleared customs yet, under a customs bond.', 'Extra paperwork, security and rules for the carrier.', 'rarely', 'Set in the carrier\'s tariff.', ['estes', 'abf']),
    BORDER: G('Border fee', 'Border processing or handling', ['truck'], 'A fee for processing or handling freight that crosses the Canada–U.S. border.', 'Customs paperwork and waiting time at the border.', 'rarely', 'Set in the carrier\'s tariff.', ['estes', 'abf', 'seneca']),
    SPECIAL: G('Special handling', 'Special handling', ['truck'], 'Extra care for freight that is fragile, oddly shaped or needs special equipment.', 'More labour, time or equipment than a standard pallet.', 'sometimes', 'Ask for it to be quoted up front so it is not added later.', ['seneca']),
    BROKER: G('Customs brokerage', 'Customs brokerage', ['truck', 'ocean', 'air'], 'A customs broker\'s fee to clear your goods through customs.', 'The broker prepares and files the entry and takes on responsibility.', 'often', 'Brokers compete, so compare fees.', []),
    // ----- terms (not charges)
    LTL: G('LTL', 'Less than truckload', ['truck', 'term'], 'Freight that shares a trailer with other shippers. Priced on actual or volume weight, whichever is higher.', null, null, null, ['seneca', 'senecaW12']),
    FTL: G('FTL', 'Full truckload', ['truck', 'term'], 'You book the whole trailer at a set price, no matter how much space you use.', null, null, null, ['seneca', 'senecaW12']),
    LCL: G('LCL', 'Less than container load', ['ocean', 'term'], 'Your cargo shares an ocean container with other shippers. Priced per W/M.', null, null, null, ['senecaW12']),
    FCL: G('FCL', 'Full container load', ['ocean', 'term'], 'You book the whole container at a set price, no matter how much space you use.', null, null, null, ['senecaW12']),
    CWT: G('cwt', 'Hundredweight (100 lb)', ['truck', 'term'], 'Truck rates are quoted per cwt, so divide the weight by 100 before multiplying by the rate.', null, null, null, ['seneca']),
    WM: G('W/M', 'Weight or measure (revenue ton)', ['ocean', 'rail', 'term'], 'LCL is billed on cubic metres or metric tonnes, whichever is greater. One W/M is also called a revenue ton.', null, null, null, ['senecaW12', 'cogoport']),
    CBM: G('CBM', 'Cubic metre (m³)', ['ocean', 'rail', 'term'], 'The volume unit for ocean and rail LCL. 1 m³ = 35.3147 ft³.', null, null, null, ['ciffa']),
    NWB: G('NWB', 'Next weight break', ['term'], 'The next heavier bracket in a rate table. If billing at its minimum weight costs less, you can declare that higher chargeable weight.', null, null, null, ['seneca', 'senecaW12']),
    FAK: G('FAK', 'Freight all kinds', ['truck', 'term'], 'One rate for mixed freight, instead of a separate class for each product.', null, null, null, ['puroRates']),
    PCF: G('PCF', 'Pounds per cubic foot', ['truck', 'term'], 'The density unit for truck freight.', null, null, null, ['puroRates']),
    NMFC: G('NMFC', 'National Motor Freight Classification', ['truck', 'term'], 'The U.S. system that gives freight a class from 50 to 400. Since July 2025 many items are classed by density alone.', null, null, null, ['nmfta', 'odflNmfc']),
    IATA: G('IATA', 'International Air Transport Association', ['air', 'term'], 'The airline trade group. Its standard volume rule is 1 kg per 6,000 cm³.', null, null, null, ['iata']),
    TACT: G('TACT', 'The Air Cargo Tariff', ['air', 'term'], 'IATA\'s published air cargo rates and rules, laid out as M, N and Q rates.', null, null, null, ['iata', 'asean']),
    Q: G('M, N, Q', 'Air rate codes', ['air', 'term'], 'M = minimum charge, N = normal rate under 45 kg, Q = quantity rates at heavier breaks (Q45, Q100, Q300…). Q is the next weight break.', null, null, null, ['senecaPdf']),
    WBCODE: G('L5C … 10M', 'LTL weight-break codes', ['truck', 'term'], 'C = 100 lb and M = 1,000 lb. L5C is less than 500 lb, 5C is 500 lb and up, 1M is 1,000 lb, 2M is 2,000 lb, 5M is 5,000 lb and 10M is 10,000 lb and up.', null, null, null, ['senecaW12']),
    PVMIN: G('PV MIN', 'Purolator minimum charge', ['truck', 'term'], 'The minimum charge column on each lane in Purolator\'s rate guide.', null, null, null, ['puroRates']),
    NGS: G('NGS', 'Non-guaranteed service (UPS)', ['air', 'term'], 'Cheaper than guaranteed service, but without a promised delivery time.', null, null, null, ['ups']),
    IBC: G('IBC', 'Intermediate bulk container', ['term'], 'A plastic tank in a steel cage on a pallet, usually 275 or 330 US gal.', null, null, null, ['uline']),
    FIBC: G('FIBC', 'Flexible intermediate bulk container', ['term'], 'A large woven bulk bag, often about 1 m³, used for grain, seeds and powders.', null, null, null, []),
    T1: G('T1', 'EU transit document', ['rail', 'term'], 'Lets goods travel under customs control to an inland customs office before clearance. Agents charge to raise it.', null, null, null, ['ghRail']),
    POD: G('POD', 'Proof of delivery', ['rail', 'term'], 'A signed record that the goods were delivered. Some rate cards charge for a copy.', null, null, null, ['ghRail']),
    YYZ: G('YYZ', 'Toronto Pearson International Airport', ['air', 'term'], 'The IATA airport code for Toronto Pearson.', null, null, null, []),
    NRT: G('NRT', 'Tokyo Narita International Airport', ['air', 'term'], 'The IATA airport code for Tokyo Narita.', null, null, null, []),
    // ----- names and codes that appear on the page (tooltips only, hidden from the glossary panel)
    W12: H('W12', 'SCM930 Week 12', 'The Week 12 lecture: freight rates, charges and chargeable weight, with the truck, air and ocean examples.'),
    W13: H('W13', 'SCM930 Week 13', 'The Week 13 lectures: LTL chargeable weight, air and ocean surcharges, and the air calculation handout.'),
    CIFFA: H('CIFFA', 'Canadian International Freight Forwarders Association', 'The trade body for Canadian freight forwarders. Its textbook supplies the course\'s conversion chart.'),
    USD: H('USD', 'U.S. dollars', 'The currency of the rate or charge.'), CAD: H('CAD', 'Canadian dollars', 'The currency of the rate or charge.'), EUR: H('EUR', 'Euros', 'The currency of the charge.'),
    US: H('US', 'United States', 'Here, U.S. units: a US gallon is 3.785 L, smaller than an imperial gallon (4.546 L).'),
    EUEEA: H('EU/EEA', 'European Union / European Economic Area', 'The EU countries plus Iceland, Liechtenstein and Norway. EU emissions rules apply to voyages to and from these ports.'),
    PDF: H('PDF', 'Portable Document Format', 'Print the page or save it as a PDF to hand in or share.'),
    Q4: H('Q4', 'Fourth quarter', 'October to December.'),
    DHL: H('DHL', 'DHL Global Forwarding', 'A global freight forwarder whose guides explain chargeable weight by mode.'),
    UPS: H('UPS', 'United Parcel Service', 'Parcel, freight and air cargo carrier. Its air freight rates for Canada are published by zone.'),
    XPO: H('XPO', 'XPO', 'A large U.S. LTL carrier. It publishes its accessorials in tariff CNWY 199.'),
    ABF: H('ABF', 'ABF Freight', 'A U.S. LTL carrier. It publishes its accessorials in the ABF 111 rules tariff.'),
    OD: H('OD', 'Old Dominion Freight Line', 'A large U.S. LTL carrier. Its accessorials are in the ODFL 100 rules tariff.'),
    ODFL: H('ODFL', 'Old Dominion Freight Line (tariff prefix)', 'ODFL 100-Q is Old Dominion\'s rules tariff, where its accessorial charges are published.'),
    CNWY: H('CNWY', 'XPO tariff prefix', 'CNWY 199 is XPO\'s accessorial tariff. The prefix comes from Con-way, the carrier XPO bought.'),
    EXLA: H('EXLA', 'Estes tariff prefix', 'EXLA 105 is the Estes Express Lines rules tariff.'),
    NMFTA: H('NMFTA', 'National Motor Freight Traffic Association', 'The U.S. group that publishes the NMFC freight classes.'),
    TEU: G('TEU', 'Twenty-foot equivalent unit', ['ocean', 'term'], 'How container ships are sized: one 20 ft container is 1 TEU, a 40 ft container is 2 TEU.', null, null, null, ['dhlVessel']),
    ASEAN: H('ASEAN', 'Association of Southeast Asian Nations', 'Its air freight training slides explain TACT rules such as rounding to the next half kilogram.')
  };
  // text that gets a tooltip wherever it appears -> glossary key
  var TIP_TERMS = {
    'BAF': 'BAF', 'CAF': 'CAF', 'THC': 'THC', 'OTHC': 'OTHC', 'OHC': 'OTHC', 'DTHC': 'DTHC', 'DHC': 'DTHC', 'VGM': 'VGM', 'B/L': 'BL',
    'O/F': 'OF', 'A/F': 'AF', 'CFS': 'CFS', 'EMS': 'EMS', 'ACI': 'ACI', 'SOLAS': 'SOLAS', 'NAV': 'NAV', 'Nav Can': 'NAV', 'Nav': 'NAV',
    'AWB': 'AWB', 'AW-C': 'AWC', 'FB': 'FB', 'VL': 'VL', 'ELM': 'ELM', 'ULD': 'ULD', 'DG': 'DGAIR',
    'LTL': 'LTL', 'FTL': 'FTL', 'LCL': 'LCL', 'FCL': 'FCL', 'cwt': 'CWT', 'W/M': 'WM', 'CBM': 'CBM', 'NWB': 'NWB', 'FAK': 'FAK', 'PCF': 'PCF',
    'NMFC': 'NMFC', 'IATA': 'IATA', 'TACT': 'TACT', 'Q45': 'Q', 'Q100': 'Q', 'Q300': 'Q', 'Q500': 'Q', 'Q1000': 'Q',
    'L5C': 'WBCODE', '5C': 'WBCODE', '1M': 'WBCODE', '2M': 'WBCODE', '5M': 'WBCODE', '10M': 'WBCODE', 'PV MIN': 'PVMIN', 'NGS': 'NGS',
    'IBC': 'IBC', 'FIBC': 'FIBC', 'T1': 'T1', 'POD': 'POD', 'YYZ': 'YYZ', 'NRT': 'NRT',
    'W12': 'W12', 'W13': 'W13', 'CIFFA': 'CIFFA', 'USD': 'USD', 'CAD': 'CAD', 'EUR': 'EUR', 'US': 'US', 'EU/EEA': 'EUEEA', 'PDF': 'PDF', 'Q4': 'Q4',
    'DHL': 'DHL', 'UPS': 'UPS', 'XPO': 'XPO', 'ABF': 'ABF', 'OD': 'OD', 'ODFL': 'ODFL', 'CNWY': 'CNWY', 'EXLA': 'EXLA', 'NMFTA': 'NMFTA', 'ASEAN': 'ASEAN', 'TEU': 'TEU'
  };
  // accessorial id -> glossary key, for the ⓘ next to each charge
  var ACC_GLOSS = {
    lift: 'LIFTGATE', tail: 'LIFTGATE', res: 'RESIDENTIAL', lim: 'RESIDENTIAL', inside: 'INSIDE', notify: 'APPT', appt: 'APPT',
    haz: 'DGTRUCK', dg: 'DGTRUCK', dgp: 'DGTRUCK', pff: 'PFF', heat: 'PFF', long: 'OVERLENGTH', redel: 'REDELIVERY', sort: 'SORT',
    debris: 'DEBRIS', bond: 'INBOND', border: 'BORDER', reclass: 'RECLASS', deadrun: 'DEADRUN', stops: 'STOPS', wait: 'WAIT',
    customs: 'BROKER', broker: 'BROKER', aci: 'ACI', cfso: 'CFS', cfsd: 'CFS', ems: 'EMS', baf: 'BAF', caf: 'CAF', othc: 'OTHC', dthc: 'DTHC',
    bl: 'BL', vgm: 'VGM', handling: 'HANDLING', drayage: 'DRAYAGE', awb: 'AWB', fb: 'FB', vl: 'VL', elm: 'ELM', storage: 'STORAGE',
    fuelkg: 'FUELAIR', seckg: 'SECURITY', navkg: 'NAV', valuation: 'VALUATION', dgair: 'DGAIR', collect: 'COLLECT', disb: 'DISBURSEMENT',
    uld: 'ULD', docs: 'BL', pod: 'POD', special: 'SPECIAL'
  };

  // "+ Common vehicles" panel in Step 4 (kept short on purpose)
  var VEHICLES = {
    truck: { cap: 'A typical Ontario highway LTL rig: a tractor pulling a 53 ft dry van. Drawn, not any one carrier.', list: [
      ['26 ft straight truck', 'City pickup and delivery. Fits about 12 standard pallets.', ['warpBox']],
      ['53 ft dry van trailer', 'Highway runs between terminals. Fits 26 standard 48″ × 40″ pallets on the floor, about 98 to 100 in wide inside.', ['mercer', 'ats']]],
      note: 'That inside width is why the linear-foot check here puts pallets two across in a 98-inch trailer.' },
    ocean: { cap: 'A container ship. LCL freight shares a container that is packed at a CFS.', list: [
      ['Ship sizes', 'Feeder ships carry a few hundred TEU, Panamax about 5,000, Neo-Panamax up to 14,000 and the largest ships 18,000 TEU or more.', ['dhlVessel']],
      ['20 ft dry container (1 TEU)', 'About 33.2 m³ inside and 25,000 kg of payload.', ['dsv']],
      ['40 ft high cube', 'About 76 m³ inside and 26,500 kg of cargo.', ['mainfreight']]] },
    air: { cap: 'A wide-body freighter. Freighters have no passenger windows.', list: [
      ['Boeing 767-300 freighter', 'The type Air Canada Cargo flies: nearly 58 tonnes or 438 m³ of cargo.', ['acNews']],
      ['Boeing 777 Freighter', 'About 107 tonnes of structural payload.', ['boeing']]] },
    rail: { cap: 'A freight train with double-stacked domestic containers.', list: [
      ['53 ft domestic container', 'About 3,970 ft³. Holds 26 pallets like a 53 ft trailer, then rides the train.', ['unionPacific', 'rxo']],
      ['60 ft boxcar', 'Up to 6,600 ft³, used for lumber, panels and wood pellets.', ['cn']]] }
  };

  var BASIS_LABEL = { cwt: 'per 100 lb (cwt)', lb: 'per lb', kg: 'per kg', wm: 'per W/M' };
  var BASIS_UNIT = { cwt: 'lb', lb: 'lb', kg: 'kg', wm: 'W/M' };

  var api = {
    SOURCES: SOURCES, LEN_UNITS: LEN_UNITS, WT_UNITS: WT_UNITS, VOL_UNITS: VOL_UNITS, SHORT: SHORT,
    PRODUCTS: PRODUCTS, PACKAGES: PACKAGES, MODES: MODES, RULES: RULES, CUSTOM_RULE_UNITS: CUSTOM_RULE_UNITS,
    CARRIERS: CARRIERS, BASIS_LABEL: BASIS_LABEL, BASIS_UNIT: BASIS_UNIT, CLASS_TABLE: CLASS_TABLE,
    GLOSSARY: GLOSSARY, TIP_TERMS: TIP_TERMS, ACC_GLOSS: ACC_GLOSS, VEHICLES: VEHICLES
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FCX_DATA = api;
})(this);
