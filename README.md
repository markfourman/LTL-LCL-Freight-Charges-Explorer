# LTL & LCL Freight Charges Explorer 📦🚚🚢✈️🚆

A free web tool that works out what a less-than-load shipment costs, the way the carrier does it. Enter your freight and pick a mode. It shows the chargeable weight, the shipment's density, whether the next weight break is cheaper, and the bill with accessorial charges, every step written out.

**Use it:** https://markfourman.github.io/LTL-LCL-Freight-Charges-Explorer/

Built by [Mark Fourmanovskis](https://www.linkedin.com/in/mark-fourmanovskis/) for SCM930 Transportation, Seneca Polytechnic (Supply Chain Management). It follows the methods in the SCM930 Week 12 and Week 13 slides on freight rates, chargeable weight, and air and ocean surcharges (originals by L. Thomson), and reproduces every worked example in them.

> ⚠️ **Rates change, some of them weekly. This is a learning tool, not a quote.** Real published numbers carry a source and a date. Anything that isn't a carrier's own published rate is labelled **placeholder**, **benchmark** or **illustrative** in the app.

![The bill, step by step](screenshot-desktop.png)

## What it does

- **Any freight, any units.** Boxes and pallets (several lines, each with its own size and weight), bulk grain, or liquids. Lengths in in, ft, cm, m or mm. Weights in lb, kg, stone, short tons, tonnes, long tons, oz or g. Volumes in litres, m³, ft³, US or imperial gallons, oil barrels, bushels or hectolitres. Changing a unit converts the numbers you already typed.
- **Liquids and bulk get packed.** Pick the product (water, milk, oils, fuels, wheat, barley and more) and the packaging (IBC totes, drums, bulk bags, or loose in a tank or hopper). The tool works out how many packages you need, the gross weight, and the space they take.
- **Four modes, each with its own density rule.** A table lists the common rules for the mode, with the most common one starred and an "other" row for your carrier's own factor:
  - Truck: 10 lb per ft³ (the class rule), plus the linear-foot rule
  - Air: IATA 6,000 cm³ per kg, courier 5,000, Canadian North 7,000, Air North 173 in³ per lb
  - Ocean: W/M, 1 m³ = 1,000 kg
  - Rail: 1:3 (1 m³ = 333 kg) and China–Europe 1 m³ = 500 kg
- **High or low density, shown visually.** Actual weight vs volume weight bars, a density gauge ("concrete vs pillows"), and the chargeable weight. For trucks it also shows the U.S. NMFC freight class at your density, the linear feet you take up, and a warning if a cubic-capacity rule would kick in.
- **A side-by-side check of all four modes** for the same freight, so you can see a pallet that is "heavy" by sea and "light" by air.
- **Real rate tables you can edit.** Pick a carrier and lane from a dropdown. Every cell can be edited if you have your own quote, and you can add or remove weight breaks.
- **Next weight break.** It checks every heavier break, shows the break-even weight, the free capacity you've already paid for, and why you should add product rather than over-declare the weight. A chart shows the charge at every weight, with the zones where the next break is cheaper shaded green.
- **Accessorials and fuel.** Checkboxes for each carrier's published accessorial charges, using the carrier's own per-cwt rates, minimums and maximums. The amounts show even when unticked, so you can compare. A fuel % field, plus an "other charges" list for anything else (border services, special handling, a line from your quote).
- **Tooltips on every acronym and charge.** Hover or tap an underlined acronym (BAF, CAF, OTHC, DTHC, VGM, B/L, NAV, AWB, ULD, W/M, cwt, L5C…) or the ⓘ next to any charge. Each note says what it is, why carriers charge it, and whether it can be negotiated, with sources. Names and codes (CFS, ACI, USD, ODFL, TEU…) get a short note too, wherever they appear. A **Surcharges and acronyms** panel lists the 74 main entries, filtered by mode.
- **Pallet plan (W12).** Type a box and a pallet. It works out boxes per layer (with or without turning boxes 90°), layers, pallet height and weight, draws a top view and a side view, and splits into several pallets if the maximum height is reached. One click makes it your freight.
- **Every class example in one menu.** Eleven worked examples from the W12 and W13 slides and handouts load with one pick, and the totals match the class answers. The pallet homework loads too (truck, air and ocean), with no answer key, so you can check your own work.
- **The full class rate chart.** All 18 freight classes (50 to 500) with their six weight breaks, a $100 minimum and 12% fuel. The class dropdown lists example products for each class, and a hint shows the class your density alone would suggest.
- **Pictures of each vehicle.** Matching drawings of an Ontario highway tractor-trailer, a container ship, a cargo plane and a freight train. Press **+ Common vehicles** in Step 4 for a short list of what fits in a straight truck, a 53 ft trailer, a container, a freighter or a boxcar, with sources.
- **Surcharges charged per billed kg.** Air security, fuel and NAV are charged on the billed (declared) weight with their own minimums, like the W13 air handout. The next-weight-break check compares whole bills, so it catches the W12 case where the next break lowers the base freight but raises the total.
- **Worked steps like the slides.** Step 1 cubic measurement, Step 2 convert, Step 3 density factor, Step 4 compare, the assessment, Step 5 rate, Step 6 minimum, Step 7 next weight break, Step 8 extra charges, then the total. Copy them or print them as a PDF.

## Class examples (W12 and W13)

Pick any of these from the **class examples** menu at the top of the page.

| Example | Source | Slide answer | This tool |
|---|---|---|---|
| Truck: 2 boxes, 38″ × 36″ × 30″, 150 lb each | W13 LTL slides | 475 lb, $161.50, then $150.00 at the 500 lb break | $150.00 |
| Truck: pallet of auto parts, 122 × 102 × 110 cm, 520 kg, class 70 | W12 slides 5–9 | 1,147 lb, $361.99 + 12% fuel = $405.43 | $405.43 |
| Truck: 1,950 lb, class 70 | W12 slides 10–11 | Declare 2,000 lb: $599.80 + $71.98 = $671.78 | $671.78 |
| Air: YYZ → NRT, 520 kg | W12 slide 14 | $1,040 + $78 + $416 + $36.40 = $1,570.40 | $1,570.40 |
| Air: 900 kg | W12 slide 15 | Stay at 900 kg: $2,718 (1,000 kg would be $2,770) | $2,718.00 |
| Air: 950 kg | W12 slide 15 | Declare 1,000 kg: $2,770 (950 kg would be $2,869) | $2,770.00 |
| Air: 1 box, 43 kg, 50 × 50 × 50 cm | W13 air handout, example 1 | Billed at 45 kg: $307.25 | $307.25 |
| Air: 2 boxes, 52 lb each, 30″ cubes | W13 air handout, example 2 | 148 kg: $393.68 | $393.68 |
| Ocean LCL: 1.37 W/M with handling, CAF, BAF, OTHC, B/L, VGM | W12 slide 19 | $268.31 | $268.30 (see note) |
| Truck: 3 boxes of coffeemakers, 38″ × 36″ × 45″, 160 lb each, class 125 | Class table handout, exercise 1 | 1,069 lb, $502.22 + $60.27 fuel = $562.49 | $562.49 |
| Truck: 2 pallets of hats, 1.2 × 1.2 × 1.6 m, 120 kg each, class 175 | Class table handout, exercise 2 | 1,628 lb, $843.14 + $101.18 fuel = $944.32 | $944.32 |
| Pallet homework: 32 boxes on 130 × 130 cm pallets, by truck, air and ocean | Pallet homework | No answer key | Plan: 6 boxes per layer, 3 layers, 2 pallets |

Note on the ocean example: the slide works out the CAF as 12% of $116.45 = 13.974 and shows $13.98. This tool rounds to the nearest cent ($13.97), so its total is one cent lower. The slides round the other charges to the nearest cent too (for example $361.9932 → $361.99).

The page re-runs the W13 truck example every time it loads and shows "Math check passed" in the footer. All eleven examples, the pallet plans and the published worked examples are checked by `node tests/engine.test.js` (93 tests).

## Real rate data inside

| Mode | Carrier or source | What's real | Date | Source |
|---|---|---|---|---|
| 🚚 Truck | Purolator Freight (Canada) | Full lane rates: minimum + six weight breaks per cwt, 25 lanes from Toronto, Montreal and Calgary. Accessorials. Fuel % | Rates effective Jan 1, 2026; fuel for Jul 13–19, 2026 | Purolator (2026a, 2026b) |
| 🚚 Truck | FedEx Freight, Old Dominion, XPO, Estes, ABF | Published accessorial charges. Base rates are customer-specific, so the table starts with placeholder numbers to replace with your quote | 2025–2026 tariffs | See sources |
| 🚚 Truck | SCM930 class examples | The W13 table and the course's full class rate chart: 18 classes, L5C to 10M | W12, W13, class table handout | Seneca Polytechnic (2026a, 2026d, 2026f) |
| ✈️ Air | SCM930 class examples | The W12 YYZ → NRT table and both W13 handout tables, with security, fuel and NAV | W12, W13 | Seneca Polytechnic (2026a, 2026b) |
| 🚢 Ocean | SCM930 class example | The W12 LCL table: O/F, handling, CAF, BAF, OTHC, B/L, VGM | W12 | Seneca Polytechnic (2026a) |
| ✈️ Air | UPS Air Freight (Canada) | Zone rates per lb with minimums: 3 Day Freight and Next Day Air Freight (non-guaranteed) within Canada, and 3 Day Freight to the U.S. | 2026 rates, dated Dec 21, 2025 | UPS (2025) |
| ✈️ Air | Air Canada Cargo | Canadian ground handling charges (air waybill, handling, valuables, lithium battery check, storage). Rates are quote-only, so the table is an IATA-style placeholder | Effective Jan 20, 2025 | Air Canada Cargo (2025) |
| ✈️ Air | IATA-style rate sheet | The M, N, Q45 to Q1000 layout, with made-up numbers for practice | n/a | ASEAN (2023) |
| 🚢 Ocean | Market benchmark | China → Canada LCL, USD 190 per m³ | October 2026 | Sino Shipping (2026) |
| 🚢 Ocean | Maersk LCL | Emissions surcharge per W/M by trade (EU/EEA). Base rate is your instant-price quote | Q4 2026 | Maersk (2026) |
| 🚆 Rail | Goodhope Freight | China–Europe rail LCL, Xi'an to Vienna and Linz per CBM, minimum 1 CBM, 1 CBM = 500 kg, documentation fee | Updated Nov 5, 2026 | Goodhope Freight (2026a) |

Trucking has thousands of independent carriers, so there's no dropdown for all of them. Pick **Other carrier: my own rates** for anyone else.

![A tooltip explaining BAF](screenshot-tooltip.png)

## Simplifications (on purpose)

- Air volume weight in inches uses 366 in³ per kg, as in the class handout (it's the same rule as 6,000 cm³ per kg). This is why 54,000 in³ comes out at 148 kg, matching example 2.
- Per-kg air surcharges are charged on the billed weight. If the next weight break is used, they are charged on that heavier weight, as in the W13 handout and W12 slide 15.
- The "negotiable" notes are general guidance drawn from the sources listed, not a promise. What you can negotiate depends on your volume and your contract.

- Truck weights round up to the next full pound (as in the slides). Air weights round up to the next half kilogram. W/M rounds up to 0.01.
- Per-cwt accessorials are charged on the actual weight. Tariffs differ on this.
- Fuel is charged on base freight only. Purolator also applies it to a few accessorials, such as redelivery and protect from freezing.
- Linear feet assume pieces side by side across a 98-inch trailer, long side along the trailer, and two high if stackable. Six 48 × 40 pallets come out at 12 ft, the same as Purolator's worked example.
- The linear-foot rule (1,000 lb per linear foot at 10 ft or more) is Purolator's. Other carriers use different triggers.
- The NMFC class and the cubic-capacity warning are for information. They don't change the bill.
- Package sizes for drums and bulk bags are typical values, marked "typical". The IBC tote sizes and empty weights are Uline's listings.
- Mixed currencies are not converted. Euro destination charges on the rail card are listed in a note, not added.
- North American railways mostly sell whole cars and containers, so rail LCL here is an international groupage service.

## Pictures

The app draws its own vehicles in one matching style, so it works with no image files. No carrier logos are used, because logos and truck liveries belong to the carriers.

To use your own pictures (photos you're allowed to use, or images you generate):

1. Save them in the `img` folder with these names: `truck`, `ocean`, `air`, `rail` (one per mode). For one carrier, use `carrier-` plus its id, for example `carrier-purolator`. Any of .webp, .jpg or .png works. A wide picture (about 2:1) fits best.
2. Add the file names to `img/images.js`, for example `window.FCX_IMAGES = ['truck.webp', 'ocean.webp'];`

A picture replaces the drawing everywhere for that mode. If you generate them, one shared style keeps them consistent. Example prompts:

- *Clean, realistic 3D render, side view, soft daylight, plain light grey background, no text, no logos, 2:1.* A white 53-foot dry van trailer pulled by an orange long-nose highway tractor, as seen on Ontario's Highway 401.
- *(same style)* A mid-size container ship loaded with containers in mixed colours, at sea.
- *(same style)* A twin-engine wide-body cargo freighter plane with no passenger windows, in flight.
- *(same style)* A freight train: a green diesel locomotive pulling a well car with two 53-foot containers stacked.

## Run it or publish it

It is plain HTML, CSS and JavaScript. No build step, no tracking, nothing stored.

- **Run it locally:** download the repo and double-click `index.html`.
- **Run the tests:** `node tests/engine.test.js`
- **Publish on GitHub Pages:** Settings → Pages → Build and deployment → Deploy from a branch → `main` and `/ (root)` → Save. After a minute it's live at `https://markfourman.github.io/LTL-LCL-Freight-Charges-Explorer/`.

```
index.html            page layout
css/style.css         styles (Seneca red theme)
js/engine.js          the math: units, density rules, chargeable weight, weight breaks, accessorials
js/data.js            carriers, lanes, rules, products, packaging and sources
js/app.js             the interface
js/art.js             the vehicle drawings
img/images.js         list of your own pictures (empty means use the drawings)
tests/engine.test.js  checks against every slide example and the published worked examples
og-image.png          link preview picture for LinkedIn
```

<img src="screenshot-phone.png" alt="The chargeable weight step on a phone" width="300">

## Sources

ABF Freight. (2026). *ABF 111-AU rules tariff* [Revised August 21, 2026]. https://arcb.com/sites/www/files/2026-08/ABF-111-AU-08-21-2026.pdf

Air Canada Cargo. (2025, January). *Notice of upcoming Canada ground handling charge adjustments* [Effective January 20, 2025]. American Journal of Transportation. https://ajot.com/news/air-canada-cargo-notice-of-upcoming-canada-ground-handling-charge-adjustments

Air Cargo News. (2021, December 10). *Air Canada Cargo freighter operations are underway*. https://www.aircargonews.net/?p=1044256

Air North. (2026). *Cargo rates* [Effective June 1, 2026]. https://www.flyairnorth.com/sites/default/files/2026-06/Cargo%20Rates%20June%201%202026.pdf

American Journal of Transportation. (n.d.). *Paying the freight: Accessorial charges, what's fair?* https://www.ajot.com/insights/full/blog-paying-the-freight-accessorial-charges-whats-fair

ASEAN. (2023). *Air freight C5: Calculation of air freight* [Trainer slides]. https://asean.org/wp-content/uploads/2023/02/Air-Freight-C5.-Calculation-of-Air-Freight-PPT-Trainer-V2.pdf

ATS. (n.d.). *How many pallets fit in a 53-foot dry van trailer?* https://www.atsinc.com/blog/how-many-pallets-fit-in-trailer-explained

Boeing. (n.d.). *Boeing freighters*. https://www.boeing.com/commercial/freighters

Canadian Grain Commission. (n.d.). *Test weight for Canadian grains*. https://www.canada.ca/en/grain-commission/services/grain-quality/grading-factors/test-weight-grain.html

Canadian International Freight Forwarders Association. (n.d.). *International transportation and trade* (p. 309) [Volume conversion factors, as reproduced in Seneca Polytechnic, 2026a].

Canadian North. (n.d.). *Rates and tariffs*. https://canadiannorth.com/rates-and-tariffs/

Canadian Transportation Agency. (n.d.). *Tariff for the transportation of cargo between points in Canada and points outside Canada* [Model tariff, Rule 4]. https://otc-cta.gc.ca/eng/publication/tariff-transportation-cargo-between-points-canada-and-points-outside-canada

Cargolinked. (n.d.). *Freight surcharges decoded: BAF, CAF, PSS guide*. https://cargolinked.com/guides/freight-surcharges-decoded-baf-caf-pss-guide

Clarksons. (n.d.). *What does demurrage mean?* https://www.clarksons.com/home/glossary/d/demurrage

CN. (n.d.). *Equipment specifications* [Equipment guide]. https://www.cn.ca/-/media/files/customer-centre/brochures/cn-equipment-guide-en.pdf

Cogoport. (2026, February 26). *How to calculate volume & weight for ocean freight*. https://www.cogoport.com/blogs/how-to-calculate-chargeable-weight-ocean-freight

DHL Global Forwarding. (n.d.-a). *Calculating chargeable weight by air, ocean, road and rail*. https://www.dhl.com/gb-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html

DHL Global Forwarding. (n.d.-b). *Freight forwarding surcharges*. https://www.dhl.com/gb-en/home/our-divisions/global-forwarding/customer-service/freight-forwarding-surcharges.html

DHL Global Forwarding. (n.d.-c). *A shipper's guide to cargo vessel types and sizes*. https://www.dhl.com/us-en/home/global-forwarding/freight-forwarding-education-center/cargo-vessel-types-and-sizes.html

DSV. (n.d.). *Dry container*. https://www.dsv.com/en/our-solutions/modes-of-transport/sea-freight/shipping-container-dimensions/dry-container

The Engineering ToolBox. (2003). *Liquids: Densities*. https://www.engineeringtoolbox.com/liquids-densities-d_743.html

Estes Express Lines. (2025). *Accessorial charges* [Effective January 2, 2025; Rules Tariff EXLA 105]. https://www.estes-express.com/downloads/EXLAaccessorialCharges.pdf

FedEx Freight. (2026a). *FedEx Freight surcharge quicksheet* [Rates effective January 5, 2026]. https://www.fedex.com/content/dam/fedex/us-united-states/services/FXF_Quicksheet_2026.pdf

FedEx Freight. (2026b). *2026 general rate increase: Rules tariff updates*. https://www.fedexfreight.com/content/dam/web/us/documents/fxf-gri-updates-english2026.pdf

FedEx Freight. (2026c). *FedEx Freight fuel surcharges: Canada* [Web page; LTL rate for August 24–30, 2026]. https://www.fedexfreight.com/en-ca/support-resources/tariffs-rates-information/fuel-surcharges

Goodhope Freight. (2026a). *Rail freight from China to Austria 2026: LCL groupage, transit and charges* [Updated November 5, 2026]. https://goodhopefreight.com/austria/2026-freight.html

Goodhope Freight. (2026b). *Dangerous goods LCL rates: China to Canada* [Valid November 1–14, 2026]. https://goodhopefreight.com/canada/dg-lcl-rates.html

International Air Transport Association. (n.d.). *Air cargo tariffs and rules: What you need to know*. https://www.iata.org/en/publications/newsletters/iata-knowledge-hub/air-cargo-tariffs-and-rules-what-you-need-to-know

The Loadstar. (n.d.). *Airlines move to chargeable-weight surcharges* [Quoting J. van Doesburg, European Shippers' Council]. https://theloadstar.com/?p=16555

Maersk. (n.d.). *Terms for detention and demurrage*. https://terms.maersk.com/dnd

Maersk. (2025, March 10). *Air cargo chargeable weight*. https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight

Maersk. (2026, September 18). *LCL emissions surcharge Q4 2026: EU/EEA*. https://www.maersk.com/news/articles/2026/09/18/lcl-emissions-surcharge-q4-2026-eu-eea

Mainfreight. (n.d.). *Shipping container dimensions & specifications*. https://www.mainfreight.com/australia/en-nz/au-services/au-air-ocean/shipping-container-specifications

Mercer Transportation. (2026, January 14). *How many pallets fit in a truck?* https://mercer-trans.com/2026/01/14/how-many-pallets-fit-in-a-truck/

National Motor Freight Traffic Association. (2025). *2025 NMFC changes*. https://info.nmfta.org/2025-nmfc-changes

Nuvocargo. (2026). *Accessorial charges in freight: What they are and how to control them*. https://www.nuvocargo.com/blog-posts/accessorial-charges-freight-cost

Old Dominion Freight Line. (n.d.). *NMFC class changes: Timeline and what shippers need to know*. https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html

Old Dominion Freight Line. (2026). *Accessorial charges* [Brochure based on Tariff ODFL 100-Q, effective October 5, 2026]. https://www.odfl.com/content/dam/odfl/us/en/documents/brochures/Accessorial_Brochure.pdf

Purolator. (2026a). *Purolator LTL rate guide* [Rates effective January 1, 2026]. https://web.purolator.com/app/guides/pdf/PURO_rateguide_ENGLISH_OCT15.pdf

Purolator. (2026b). *Freight fuel surcharge* [Web page; LTL rate for July 13–19, 2026]. https://www.purolator.com/en/node/281

RXO. (n.d.). *A tale of two markets: 53' domestic vs. 40' international intermodal containers*. https://rxo.com/resources/shipper/intermodal-containers/

Seneca Polytechnic. (2026a). *SCM930 Week 12: Freight rates, charges and chargeable weight* [Lecture slides; originals by L. Thomson].

Seneca Polytechnic. (2026b). *SCM930 Week 13: Air calculations examples* [Course handout].

Seneca Polytechnic. (2026c). *SCM930 Week 13: Air freight surcharges* [Lecture slides; originals by L. Thomson].

Seneca Polytechnic. (2026d). *SCM930 Week 13: Calculating the chargeable weight and freight charges for LTL shipments* [Lecture slides; originals by L. Thomson].

Seneca Polytechnic. (2026e). *SCM930 Week 13: Ocean freight surcharges* [Lecture slides; originals by L. Thomson].

Seneca Polytechnic. (2026f). *SCM930: LTL examples using class table* [Course handout].

Seneca Polytechnic. (2026g). *SCM930: Pallet planning and freight charges homework* [Course handout].

Sino Shipping. (2026). *Shipping from China to Canada* [October 2026 rates]. https://www.sino-shipping.com/country-guides/shipping-from-China-to-canada/

Statistics Canada. (1955). *Weights and measures and other interpretative data* [Canada Year Book]. https://www66.statcan.gc.ca/eng/1955/195500110000_Weights%20and%20Measures%20and%20Other%20Interpretative%20Data.pdf

Uline. (2026). *IBC tanks* [Product listing: H-3886 and H-4420]. https://www.uline.com/BL_173/IBC-Tank

Union Pacific. (n.d.). *EMP and UMAX container specifications*. https://www.up.com/shipping/intermodal/emp/empcont

UPS. (2025). *UPS Air Freight services: 2026 zones and rates, Canada* [Dated December 21, 2025]. https://assets.ups.com/adobe/assets/urn:aaid:aem:b7251bb5-057a-40aa-8087-854bd34a9eea/original/as/af-zones-rates-upc-ca-en.pdf

UPS Air Cargo. (n.d.). *Fuel and security surcharges*. https://aircargo.ups.com/en-US/Surcharges

WARP. (n.d.-a). *Box truck sizes*. https://www.wearewarp.com/box-truck-sizes

WARP. (n.d.-b). *Freight contract terms guide*. https://www.wearewarp.com/warp-blogs/freight-contract-terms-guide

Wikipedia. (2026). *Dimensional weight*. https://en.wikipedia.org/wiki/Dimensional_weight

Xeneta. (n.d.). *Should BAF be included in the freight rate?* https://www.xeneta.com/blog/should-baf-be-included-in-the-ocean-freight-rate

XPO. (2026). *Tariff CNWY 199-AK.2: Accessorial rates and charges reference guide* [Effective May 18, 2026]. https://www.xpo.com/cdn/download_files/s1/p2831/CNWY_199-AK.2_Tri-Fold.pdf

---

Educational project for Seneca Polytechnic. Not a freight quote or professional advice. Carrier names belong to their owners; this project isn't affiliated with any carrier.
