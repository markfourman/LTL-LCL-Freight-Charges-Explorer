# LTL & LCL Freight Charges Explorer 📦🚚🚢✈️🚆

A free web tool that works out what a less-than-load shipment costs, the way the carrier does it. Enter your freight and pick a mode. It shows the chargeable weight, the shipment's density, whether the next weight break is cheaper, and the bill with accessorial charges, every step written out.

**Use it:** https://markfourman.github.io/LTL-LCL-Freight-Charges-Explorer/

Built by [Mark Fourmanovskis](https://www.linkedin.com/in/mark-fourmanovskis/) for SCM930 Transportation, Seneca Polytechnic (Supply Chain Management). It follows the method in the SCM930 Week 13 slides on calculating chargeable weight and freight charges for LTL (originals by L. Thomson).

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
- **Worked steps like the slides.** Step 1 cubic measurement, Step 2 convert, Step 3 density factor, Step 4 compare, the assessment, Step 5 rate, Step 6 minimum, Step 7 next weight break, Step 8 extra charges, then the total. Copy them or print them as a PDF.

## The class example (W13 slides)

Click **Load the class example**: 2 boxes, 38″ × 36″ × 30″, 150 lb each.

| Step | Slides | This tool |
|---|---|---|
| 1. Cubic measurement | 38 × 36 × 30 × 2 = 82,080 in³ | 82,080 in³ |
| 2. Convert to ft³ | 82,080 ÷ 1,728 = 47.5 ft³ | 47.50 ft³ |
| 3. Density factor | 47.5 × 10 = 475 lb | 475 lb |
| 4. Compare | 475 lb > 300 lb actual | Volume weight wins (low density) |
| 5. Rate | 475 lb × $34 ÷ 100 = $161.50 | $161.50 |
| 6. Minimum | $161.50 > $105.00 | Yes, minimum not reached |
| 7. Next weight break | 500 lb × $30 ÷ 100 = $150.00 | Cheaper by $11.50, billed at 500 lb |

The page re-runs this example every time it loads and shows "Math check passed" in the footer. The same checks, and more, run with `node tests/engine.test.js` (43 tests).

## Real rate data inside

| Mode | Carrier or source | What's real | Date | Source |
|---|---|---|---|---|
| 🚚 Truck | Purolator Freight (Canada) | Full lane rates: minimum + six weight breaks per cwt, 25 lanes from Toronto, Montreal and Calgary. Accessorials. Fuel % | Rates effective Jan 1, 2026; fuel for Jul 13–19, 2026 | Purolator (2026a, 2026b) |
| 🚚 Truck | FedEx Freight, Old Dominion, XPO, Estes, ABF | Published accessorial charges. Base rates are customer-specific, so the table starts with placeholder numbers to replace with your quote | 2025–2026 tariffs | See sources |
| 🚚 Truck | SCM930 class example | The rate table from the slides | W13 | Seneca Polytechnic (2026) |
| ✈️ Air | UPS Air Freight (Canada) | Zone rates per lb with minimums: 3 Day Freight and Next Day Air Freight (non-guaranteed) within Canada, and 3 Day Freight to the U.S. | 2026 rates, dated Dec 21, 2025 | UPS (2025) |
| ✈️ Air | Air Canada Cargo | Canadian ground handling charges (air waybill, handling, valuables, lithium battery check, storage). Rates are quote-only, so the table is an IATA-style placeholder | Effective Jan 20, 2025 | Air Canada Cargo (2025) |
| ✈️ Air | IATA-style rate sheet | The M, N, Q45 to Q1000 layout, with made-up numbers for practice | n/a | ASEAN (2023) |
| 🚢 Ocean | Market benchmark | China → Canada LCL, USD 190 per m³ | October 2026 | Sino Shipping (2026) |
| 🚢 Ocean | Maersk LCL | Emissions surcharge per W/M by trade (EU/EEA). Base rate is your instant-price quote | Q4 2026 | Maersk (2026) |
| 🚆 Rail | Goodhope Freight | China–Europe rail LCL, Xi'an to Vienna and Linz per CBM, minimum 1 CBM, 1 CBM = 500 kg, documentation fee | Updated Nov 5, 2026 | Goodhope Freight (2026a) |

Trucking has thousands of independent carriers, so there's no dropdown for all of them. Pick **Other carrier: my own rates** for anyone else.

## Simplifications (on purpose)

- Truck weights round up to the next full pound (as in the slides). Air weights round up to the next half kilogram. W/M rounds up to 0.01.
- Per-cwt accessorials are charged on the actual weight. Tariffs differ on this.
- Fuel is charged on base freight only. Purolator also applies it to a few accessorials, such as redelivery and protect from freezing.
- Linear feet assume pieces side by side across a 98-inch trailer, long side along the trailer, and two high if stackable. Six 48 × 40 pallets come out at 12 ft, the same as Purolator's worked example.
- The linear-foot rule (1,000 lb per linear foot at 10 ft or more) is Purolator's. Other carriers use different triggers.
- The NMFC class and the cubic-capacity warning are for information. They don't change the bill.
- Package sizes for drums and bulk bags are typical values, marked "typical". The IBC tote sizes and empty weights are Uline's listings.
- Mixed currencies are not converted. Euro destination charges on the rail card are listed in a note, not added.
- North American railways mostly sell whole cars and containers, so rail LCL here is an international groupage service.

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
tests/engine.test.js  checks against the slides and the published worked examples
og-image.png          link preview picture for LinkedIn
```

<img src="screenshot-phone.png" alt="The chargeable weight step on a phone" width="300">

## Sources

ABF Freight. (2026). *ABF 111-AU rules tariff* [Revised August 21, 2026]. https://arcb.com/sites/www/files/2026-08/ABF-111-AU-08-21-2026.pdf

Air Canada Cargo. (2025, January). *Notice of upcoming Canada ground handling charge adjustments* [Effective January 20, 2025]. American Journal of Transportation. https://ajot.com/news/air-canada-cargo-notice-of-upcoming-canada-ground-handling-charge-adjustments

Air North. (2026). *Cargo rates* [Effective June 1, 2026]. https://www.flyairnorth.com/sites/default/files/2026-06/Cargo%20Rates%20June%201%202026.pdf

ASEAN. (2023). *Air freight C5: Calculation of air freight* [Trainer slides]. https://asean.org/wp-content/uploads/2023/02/Air-Freight-C5.-Calculation-of-Air-Freight-PPT-Trainer-V2.pdf

Canadian Grain Commission. (n.d.). *Test weight for Canadian grains*. https://www.canada.ca/en/grain-commission/services/grain-quality/grading-factors/test-weight-grain.html

Canadian North. (n.d.). *Rates and tariffs*. https://canadiannorth.com/rates-and-tariffs/

Canadian Transportation Agency. (n.d.). *Tariff for the transportation of cargo between points in Canada and points outside Canada* [Model tariff, Rule 4]. https://otc-cta.gc.ca/eng/publication/tariff-transportation-cargo-between-points-canada-and-points-outside-canada

Cogoport. (2026, February 26). *How to calculate volume & weight for ocean freight*. https://www.cogoport.com/blogs/how-to-calculate-chargeable-weight-ocean-freight

DHL Global Forwarding. (n.d.). *Calculating chargeable weight by air, ocean, road and rail*. https://www.dhl.com/gb-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html

Estes Express Lines. (2025). *Accessorial charges* [Effective January 2, 2025; Rules Tariff EXLA 105]. https://www.estes-express.com/downloads/EXLAaccessorialCharges.pdf

FedEx Freight. (2026a). *FedEx Freight surcharge quicksheet* [Rates effective January 5, 2026]. https://www.fedex.com/content/dam/fedex/us-united-states/services/FXF_Quicksheet_2026.pdf

FedEx Freight. (2026b). *2026 general rate increase: Rules tariff updates*. https://www.fedexfreight.com/content/dam/web/us/documents/fxf-gri-updates-english2026.pdf

FedEx Freight. (2026c). *FedEx Freight fuel surcharges: Canada* [Web page; LTL rate for August 24–30, 2026]. https://www.fedexfreight.com/en-ca/support-resources/tariffs-rates-information/fuel-surcharges

Goodhope Freight. (2026a). *Rail freight from China to Austria 2026: LCL groupage, transit and charges* [Updated November 5, 2026]. https://goodhopefreight.com/austria/2026-freight.html

Goodhope Freight. (2026b). *Dangerous goods LCL rates: China to Canada* [Valid November 1–14, 2026]. https://goodhopefreight.com/canada/dg-lcl-rates.html

International Air Transport Association. (n.d.). *Air cargo tariffs and rules: What you need to know*. https://www.iata.org/en/publications/newsletters/iata-knowledge-hub/air-cargo-tariffs-and-rules-what-you-need-to-know

Maersk. (2025, March 10). *Air cargo chargeable weight*. https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight

Maersk. (2026, September 18). *LCL emissions surcharge Q4 2026: EU/EEA*. https://www.maersk.com/news/articles/2026/09/18/lcl-emissions-surcharge-q4-2026-eu-eea

National Motor Freight Traffic Association. (2025). *2025 NMFC changes*. https://info.nmfta.org/2025-nmfc-changes

Old Dominion Freight Line. (2026). *Accessorial charges* [Brochure based on Tariff ODFL 100-Q, effective October 5, 2026]. https://www.odfl.com/content/dam/odfl/us/en/documents/brochures/Accessorial_Brochure.pdf

Old Dominion Freight Line. (n.d.). *NMFC class changes: Timeline and what shippers need to know*. https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html

Purolator. (2026a). *Purolator LTL rate guide* [Rates effective January 1, 2026]. https://web.purolator.com/app/guides/pdf/PURO_rateguide_ENGLISH_OCT15.pdf

Purolator. (2026b). *Freight fuel surcharge* [Web page; LTL rate for July 13–19, 2026]. https://www.purolator.com/en/node/281

Seneca Polytechnic. (2026). *SCM930 Week 13: Calculating the chargeable weight and freight charges for LTL shipments* [Lecture slides; originals by L. Thomson].

Sino Shipping. (2026). *Shipping from China to Canada* [October 2026 rates]. https://www.sino-shipping.com/country-guides/shipping-from-China-to-canada/

Statistics Canada. (1955). *Weights and measures and other interpretative data* [Canada Year Book]. https://www66.statcan.gc.ca/eng/1955/195500110000_Weights%20and%20Measures%20and%20Other%20Interpretative%20Data.pdf

The Engineering ToolBox. (2003). *Liquids: Densities*. https://www.engineeringtoolbox.com/liquids-densities-d_743.html

Uline. (2026). *IBC tanks* [Product listing: H-3886 and H-4420]. https://www.uline.com/BL_173/IBC-Tank

UPS. (2025). *UPS Air Freight services: 2026 zones and rates, Canada* [Dated December 21, 2025]. https://assets.ups.com/adobe/assets/urn:aaid:aem:b7251bb5-057a-40aa-8087-854bd34a9eea/original/as/af-zones-rates-upc-ca-en.pdf

Wikipedia. (2026). *Dimensional weight*. https://en.wikipedia.org/wiki/Dimensional_weight

XPO. (2026). *Tariff CNWY 199-AK.2: Accessorial rates and charges reference guide* [Effective May 18, 2026]. https://www.xpo.com/cdn/download_files/s1/p2831/CNWY_199-AK.2_Tri-Fold.pdf

---

Educational project for Seneca Polytechnic. Not a freight quote or professional advice. Carrier names belong to their owners; this project isn't affiliated with any carrier.
