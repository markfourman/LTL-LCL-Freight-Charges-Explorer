/* Vehicle illustrations: one flat style for all four modes (no carrier logos).
   If a photo or generated image is added as img/<key>.webp it replaces the drawing. */
(function (root) {
  'use strict';
  var NAVY = '#0b1f3a', RED = '#c8102e', GLASS = '#bfe3ff', GREY = '#94a3b8', LIGHT = '#cbd5e1';
  function wheel(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + NAVY + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.42).toFixed(1) + '" fill="' + LIGHT + '"/>'; }
  function wrap(bg, body, label) {
    return '<svg viewBox="0 0 240 110" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">' +
      '<circle cx="190" cy="34" r="46" fill="' + bg + '" opacity=".55"/><circle cx="40" cy="20" r="22" fill="' + bg + '" opacity=".35"/>' + body + '</svg>';
  }

  // Ontario highway LTL: long-nose tractor pulling a white 53 ft dry van
  var truck = wrap('#ffd9c2',
    '<ellipse cx="122" cy="97" rx="114" ry="4" fill="' + NAVY + '" opacity=".12"/>' +
    '<rect x="8" y="28" width="150" height="54" rx="3" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' +
    '<path d="M14 32v46M20 32v46" stroke="' + LIGHT + '" stroke-width="1.5"/>' +
    '<rect x="8" y="68" width="150" height="6" fill="' + RED + '"/>' +
    '<rect x="12" y="82" width="142" height="4" fill="' + NAVY + '"/><rect x="126" y="84" width="3" height="10" fill="' + GREY + '"/>' +
    '<rect x="138" y="80" width="94" height="7" rx="2" fill="' + NAVY + '"/>' +
    '<rect x="154" y="18" width="4" height="44" rx="2" fill="' + GREY + '"/>' +
    '<path d="M160 82V38q0-5 5-5h32q6 0 8 6l5 17 18 2q4 .5 4 5v19z" fill="#f26b1d" stroke="' + NAVY + '" stroke-width="2"/>' +
    '<path d="M189 39h12l4 15h-16z" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="1.5"/>' +
    '<rect x="165" y="40" width="18" height="30" rx="2" fill="none" stroke="' + NAVY + '" stroke-width="1.2" opacity=".5"/>' +
    '<rect x="224" y="72" width="10" height="9" rx="2" fill="' + NAVY + '"/><circle cx="228" cy="65" r="2.4" fill="#fde68a"/>' +
    wheel(30, 88, 8) + wheel(48, 88, 8) + wheel(148, 88, 8) + wheel(166, 88, 8) + wheel(214, 88, 8));

  // Container ship with mixed boxes
  var boxes = '', cols = ['#c8102e', '#0b84c6', '#f26b1d', '#16a34a', '#7c3aed', '#f59e0b', '#0e7490', '#e11d48'], i = 0;
  [[48, 53, 9], [48, 44, 8], [68, 35, 6]].forEach(function (row) {
    for (var n = 0; n < row[2]; n++) { boxes += '<rect x="' + (row[0] + n * 20) + '" y="' + row[1] + '" width="19" height="8.5" rx="1" fill="' + cols[(i * 5 + n * 3) % cols.length] + '" stroke="#fff" stroke-width=".8"/>'; i++; }
  });
  var ocean = wrap('#c6e6f7',
    '<rect x="0" y="86" width="240" height="24" fill="#c6e6f7"/>' +
    '<path d="M0 92q10-4 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#0b84c6" stroke-width="2" opacity=".6"/>' +
    '<rect x="20" y="28" width="24" height="34" rx="2" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' +
    '<rect x="23" y="32" width="18" height="5" rx="1" fill="' + GLASS + '"/><rect x="23" y="41" width="18" height="3" rx="1" fill="' + LIGHT + '"/>' +
    '<rect x="26" y="14" width="10" height="14" rx="1" fill="#0b84c6" stroke="' + NAVY + '" stroke-width="1.5"/><rect x="26" y="17" width="10" height="3" fill="' + RED + '"/>' +
    boxes +
    '<path d="M6 62h226q-4 16-16 28H22Q12 80 6 62z" fill="' + NAVY + '"/>' +
    '<path d="M13 80h211q-3 6-8 10H22q-5-4-9-10z" fill="' + RED + '"/>');

  // Twin-engine wide-body freighter (no passenger windows)
  var air = wrap('#e4d7fd',
    '<ellipse cx="60" cy="96" rx="34" ry="5" fill="#fff" opacity=".9"/><ellipse cx="200" cy="100" rx="26" ry="4" fill="#fff" opacity=".9"/>' +
    '<path d="M28 54L15 16h17l28 34z" fill="#7c3aed" stroke="' + NAVY + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M22 56Q26 47 40 47h156q28 2 36 15-8 11-34 11H44q-16 0-22-8z" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' +
    '<path d="M32 60L8 68h15l32-6z" fill="' + LIGHT + '" stroke="' + NAVY + '" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M206 53l14 1 6 5h-19z" fill="' + NAVY + '"/>' +
    '<rect x="40" y="64" width="166" height="3" fill="#7c3aed"/><rect x="40" y="67" width="166" height="1.5" fill="' + RED + '"/>' +
    '<rect x="62" y="50" width="30" height="12" rx="2" fill="none" stroke="' + GREY + '" stroke-width="1.4" stroke-dasharray="3 2"/>' +
    '<path d="M98 66h56l-26 26h-14z" fill="' + LIGHT + '" stroke="' + NAVY + '" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<rect x="112" y="74" width="34" height="11" rx="5.5" fill="' + GREY + '" stroke="' + NAVY + '" stroke-width="1.5"/><ellipse cx="146" cy="79.5" rx="2.5" ry="5" fill="' + NAVY + '"/>');

  // Freight train: locomotive plus a well car with double-stacked 53 ft containers
  var rail = wrap('#c9f0d6',
    '<path d="M0 95h240" stroke="' + NAVY + '" stroke-width="3"/><path d="M6 99h228" stroke="' + GREY + '" stroke-width="2" stroke-dasharray="4 6"/>' +
    '<rect x="12" y="32" width="128" height="22" rx="1.5" fill="' + RED + '" stroke="' + NAVY + '" stroke-width="1.5"/>' +
    '<rect x="12" y="55" width="128" height="22" rx="1.5" fill="#0b84c6" stroke="' + NAVY + '" stroke-width="1.5"/>' +
    '<path d="M28 34v18M44 34v18M60 34v18M76 34v18M92 34v18M108 34v18M124 34v18M28 57v18M44 57v18M60 57v18M76 57v18M92 57v18M108 57v18M124 57v18" stroke="#fff" stroke-width="1" opacity=".45"/>' +
    '<rect x="6" y="77" width="140" height="7" rx="2" fill="' + NAVY + '"/>' +
    '<path d="M150 84V46h60q8 0 12 7l9 14v17z" fill="#16a34a" stroke="' + NAVY + '" stroke-width="2"/>' +
    '<rect x="158" y="39" width="40" height="7" rx="2" fill="' + NAVY + '"/>' +
    '<path d="M211 51h9l6 11h-15z" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="1.5"/>' +
    '<rect x="150" y="69" width="81" height="4" fill="#fff"/><rect x="146" y="79" width="6" height="3" fill="' + NAVY + '"/>' +
    '<circle cx="229" cy="76" r="2.2" fill="#fde68a"/>' +
    wheel(16, 89, 5.5) + wheel(30, 89, 5.5) + wheel(122, 89, 5.5) + wheel(136, 89, 5.5) + wheel(160, 89, 6) + wheel(175, 89, 6) + wheel(206, 89, 6) + wheel(221, 89, 6));

  var ART = { truck: truck, ocean: ocean, air: air, rail: rail };
  if (typeof module !== 'undefined' && module.exports) module.exports = ART; else root.FCX_ART = ART;
})(this);
