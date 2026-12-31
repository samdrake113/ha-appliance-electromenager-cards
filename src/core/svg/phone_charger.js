/* Chargeur d'appareil Apple / Android : iPhone (défaut) sur un support de charge à induction, iPad sur son pied ou Apple Watch sur son
   socle de charge magnétique (option model). Dessins détaillés : cadres en métal brossé, boutons latéraux, verre avec reflet, socles en
   épaisseur avec câble. Écran : heure, batterie et éclair en charge (.phn-ui) ; hors charge, écran « toujours allumé » à luminosité réduite
   (.phn-aod) avec le mode Concentration ou l'activité (icône + libellé), remplis par la carte. Mêmes classes (phn-*) et même CSS pour les trois. */
const PHN_BOLT = "M61 63l-5 9h4l-2 7l6-10h-4z"; // éclair, boîte 56-66 × 63-79, centre (61, 71)
// petit logo Apple, discret, sur la tranche avant du socle (icône 24 × 24)
const PHN_APPLE = "M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z";
const PHN_LAYOUT = {
  // iphone / ipad : écran vertical centré en (60, 64)
  phone: { time: [60, 52, 12], batt: [45, 66, 30, 12], bolt: [61, 71, 1], pct: [60, 92, 7], aTime: [60, 40, 9], aIcon: [60, 66, 20], aLab: [60, 88, 6.4], aPct: [60, 99, 6] },
  // apple watch : cadran carré 36 × 36
  watch: { time: [60, 57, 9], batt: [50, 63, 20, 8], bolt: [60, 67, .78], pct: [60, 77, 5.5], aTime: [60, 54, 8.5], aIcon: [60, 63.5, 12], aLab: [60, 72.5, 4.8], aPct: [60, 77.5, 4.4] },
};
const phnUi = (L) => `
  <g class="phn-ui">
    <text class="phn-time" x="${L.time[0]}" y="${L.time[1]}" text-anchor="middle" font-size="${L.time[2]}" font-weight="700" fill="#fff" font-family="sans-serif">--:--</text>
    <rect x="${L.batt[0]}" y="${L.batt[1]}" width="${L.batt[2]}" height="${L.batt[3]}" rx="${L.batt[3] / 4}" fill="none" stroke="#fff" stroke-width="${L.batt[3] > 10 ? 1.4 : 1}"/><rect x="${L.batt[0] + L.batt[2]}" y="${L.batt[1] + L.batt[3] / 2 - 2}" width="2.4" height="4" rx="1" fill="#fff"/>
    <rect class="phn-fill" x="${L.batt[0] + 2}" y="${L.batt[1] + 2}" width="${L.batt[2] - 4}" height="${L.batt[3] - 4}" rx="1.4"/>
    <path class="phn-bolt" transform="translate(${(L.bolt[0] - 61 * L.bolt[2]).toFixed(2)} ${(L.bolt[1] - 71 * L.bolt[2]).toFixed(2)}) scale(${L.bolt[2]})" d="${PHN_BOLT}" fill="#fff" stroke="#1b1f24" stroke-width=".5"/>
    <text class="phn-pct" x="${L.pct[0]}" y="${L.pct[1]}" text-anchor="middle" font-size="${L.pct[2]}" fill="#fff" font-family="sans-serif"></text>
  </g>
  <g class="phn-aod">
    <text class="phn-atime" x="${L.aTime[0]}" y="${L.aTime[1]}" text-anchor="middle" font-size="${L.aTime[2]}" font-weight="600" fill="#fff" font-family="sans-serif">--:--</text>
    <path class="phn-aico" fill="#fff" d="" transform="translate(${L.aIcon[0] - L.aIcon[2] / 2} ${L.aIcon[1] - L.aIcon[2] / 2}) scale(${(L.aIcon[2] / 24).toFixed(3)})"/>
    <text class="phn-alab" x="${L.aLab[0]}" y="${L.aLab[1]}" text-anchor="middle" font-size="${L.aLab[2]}" fill="#fff" font-family="sans-serif"></text>
    <text class="phn-apct" x="${L.aPct[0]}" y="${L.aPct[1]}" text-anchor="middle" font-size="${L.aPct[2]}" fill="#fff" opacity=".7" font-family="sans-serif"></text>
  </g>`;
// dégradés communs : fond d'écran, titane / aluminium, socle mat, reflet du verre
const PHN_DEFS = `
<linearGradient id="ID-phnwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d1450"/><stop offset=".45" stop-color="#5b34c4"/><stop offset=".8" stop-color="#d9609b"/><stop offset="1" stop-color="#ffb08a"/></linearGradient>
<linearGradient id="ID-phnti" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d727a"/><stop offset=".08" stop-color="#d6d9dd"/><stop offset=".22" stop-color="#9ea4ab"/><stop offset=".78" stop-color="#8f959c"/><stop offset=".92" stop-color="#dfe2e5"/><stop offset="1" stop-color="#666b72"/></linearGradient>
<linearGradient id="ID-phnalu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".4" stop-color="#c3c8cd"/><stop offset=".7" stop-color="#9aa0a7"/><stop offset="1" stop-color="#d3d7db"/></linearGradient>
<linearGradient id="ID-phnglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity=".04"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-phnpadtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset="1" stop-color="#25292e"/></linearGradient>
<linearGradient id="ID-phnpadside" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#15181b"/><stop offset=".5" stop-color="#3a4047"/><stop offset="1" stop-color="#15181b"/></linearGradient>
<linearGradient id="ID-phnstand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c1f23"/><stop offset=".55" stop-color="#3b4148"/><stop offset="1" stop-color="#202428"/></linearGradient>
<linearGradient id="ID-phnband" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#23272c"/><stop offset=".5" stop-color="#454c54"/><stop offset="1" stop-color="#23272c"/></linearGradient>
<radialGradient id="ID-phnled" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#38a8ff" stop-opacity="0"/><stop offset="1" stop-color="#38a8ff" stop-opacity=".55"/></radialGradient>`;
// socle de charge en épaisseur (dessus mat, tranche, anneau lumineux, câble qui part à droite) ; (cx, cy) = centre du dessus
const phnPad = (cx, cy, rx, ry, h) => `
<ellipse cx="${cx}" cy="${cy + h + 9}" rx="${rx + 8}" ry="${ry * .7}" fill="url(#ID-shadow)"/>
<path d="M${cx + rx - 4} ${cy + h * .6} q14 2 20 9" fill="none" stroke="#1a1d21" stroke-width="3.6" stroke-linecap="round"/>
<path d="M${cx + rx - 4} ${cy + h * .6} q14 2 20 9" fill="none" stroke="#e8eaed" stroke-width="2.4" stroke-linecap="round"/>
<path d="M${cx - rx} ${cy}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${h}a${rx} ${ry} 0 0 1 ${-rx * 2} 0z" fill="url(#ID-phnpadside)"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#ID-phnpadtop)"/>
<ellipse cx="${cx}" cy="${cy - ry * .15}" rx="${rx * .86}" ry="${ry * .7}" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1"/>
<ellipse class="phn-ring" cx="${cx}" cy="${cy}" rx="${rx - 3.5}" ry="${ry - 1.6}" fill="none" stroke-width="1.8"/>
<circle class="phn-ring" cx="${cx + rx * .55}" cy="${cy + ry * .84 + h * .5}" r="1.1" fill="#38a8ff" stroke-width="0"/>
<path d="${PHN_APPLE}" fill="#fff" opacity=".55" transform="translate(${cx - 2.6} ${cy + ry + h * .5 - 2.9}) scale(.22)"/>`;
// Exact marketed finishes; native rear-view geometry preserves visible material and camera layout.
// No screen, dock or notification is inferred from Companion App battery telemetry.
const PHN_MOBILE_GROUPS = [
  [["iPhone 13","iPhone 13 mini"],"apple-diagonal",[["Midnight","#252a34"],["Starlight","#f0ede6"],["(PRODUCT)RED","#c72534"],["Blue","#3e6b91"],["Pink","#f0d8d7"],["Green","#405649"]]],
  [["iPhone 13 Pro","iPhone 13 Pro Max"],"apple-triple",[["Graphite","#515256"],["Gold","#ead8b7"],["Silver","#edf0ed"],["Sierra Blue","#9ab4cd"],["Alpine Green","#596d59"]]],
  [["iPhone 14","iPhone 14 Plus"],"apple-diagonal",[["Midnight","#282b36"],["Starlight","#eeeae1"],["(PRODUCT)RED","#c62e37"],["Blue","#a7c2d9"],["Purple","#d7d0e5"],["Yellow","#f8dc61"]]],
  [["iPhone 14 Pro","iPhone 14 Pro Max"],"apple-triple",[["Silver","#f1f0ed"],["Gold","#e1cba6"],["Space Black","#39383a"],["Deep Purple","#50465b"]]],
  [["iPhone 15","iPhone 15 Plus"],"apple-diagonal",[["Black","#303335"],["Blue","#d8e7ed"],["Green","#c9ded1"],["Yellow","#f3e8b1"],["Pink","#edc3cb"]]],
  [["iPhone 15 Pro","iPhone 15 Pro Max"],"apple-triple",[["Black Titanium","#444447"],["White Titanium","#e8e8e6"],["Blue Titanium","#485366"],["Natural Titanium","#b0ada5"]]],
  [["iPhone 16","iPhone 16 Plus"],"apple-vertical",[["Black","#313235"],["White","#eff1ee"],["Pink","#e594b8"],["Teal","#71adb1"],["Ultramarine","#657ad5"]]],
  [["iPhone 16 Pro","iPhone 16 Pro Max"],"apple-triple",[["Black Titanium","#353639"],["White Titanium","#edeeec"],["Natural Titanium","#b4b0a7"],["Desert Titanium","#c6a78d"]]],
  [["iPhone 16e"],"apple-single",[["Black","#303135"],["White","#f0f0ed"]]],
  [["iPhone 17e"],"apple-single",[["Black","#303135"],["White","#f0f0ed"],["Soft Pink","#ebcfd8"]]],
  [["iPhone 17"],"apple-vertical",[["Black","#303135"],["White","#f0f0ee"],["Mist Blue","#afc3d7"],["Sage","#b5c5b5"],["Lavender","#c7bed9"]]],
  [["iPhone 17 Pro","iPhone 17 Pro Max"],"apple-plateau",[["Silver","#dfe1e3"],["Cosmic Orange","#d77636"],["Deep Blue","#324a6b"]]],
  [["iPhone Air"],"apple-air",[["Space Black","#353638"],["Cloud White","#edf0ee"],["Light Gold","#e4dccb"],["Sky Blue","#cad9e3"]]],
  [["iPad mini (A17 Pro)","iPad Air 11 (M4)","iPad Air 13 (M4)"],"tablet-single",[["Space Grey","#666a70"],["Blue","#9aafc5"],["Purple","#b0a8c2"],["Starlight","#e2d9c8"]]],
  [["iPad Pro 11 (M4)","iPad Pro 13 (M4)"],"tablet-square",[["Space Black","#3e4042"],["Silver","#d9dadb"]]],
  [["Pixel 6"],"pixel-6",[["Stormy Black","#424448"],["Kinda Coral","#f7b8aa"],["Sorta Seafoam","#b7d7c7"]]],
  [["Pixel 7"],"pixel-bar",[["Obsidian","#303236"],["Snow","#e9eae8"],["Lemongrass","#d3d5a0"]]],
  [["Pixel 8"],"pixel-bar",[["Obsidian","#303236"],["Hazel","#a4a89e"],["Rose","#e7b1a9"],["Mint","#b6dfc7"]]],
  [["Pixel 9"],"pixel-pill",[["Obsidian","#333437"],["Porcelain","#eae6df"],["Peony","#da7396"],["Wintergreen","#b6d6be"]]],
  [["Pixel 10"],"pixel-pill3",[["Indigo","#6677bc"],["Frost","#bfc9df"],["Lemongrass","#cbd59d"],["Obsidian","#303235"]]],
  [["Galaxy S22","Galaxy S22+"],"galaxy-island",[["Phantom Black","#343638"],["Phantom White","#eeefed"],["Green","#426960"],["Pink Gold","#e4baaa"]]],
  [["Galaxy S23","Galaxy S23+"],"galaxy-rings",[["Phantom Black","#333536"],["Green","#727e6f"],["Cream","#e6e0d0"],["Lavender","#d8c8d8"]]],
  [["Galaxy S24","Galaxy S24+"],"galaxy-rings",[["Onyx Black","#414145"],["Marble Grey","#b5b5b4"],["Cobalt Violet","#73677e"],["Amber Yellow","#dfd2a0"],["Sapphire Blue","#9aaec5"],["Sandstone Orange","#e6b595"],["Jade Green","#9eaea1"]]],
  [["Galaxy S25","Galaxy S25+"],"galaxy-rings",[["Navy","#3c5276"],["Icyblue","#c5d8e5"],["Mint","#bfcfc6"],["Silver Shadow","#b5bac0"],["Blueblack","#343944"],["Coralred","#ce6259"],["Pinkgold","#dfc2ba"]]],
  [["Galaxy S26","Galaxy S26+"],"galaxy-pill",[["Cobalt Violet","#746b91"],["Sky Blue","#afc9df"],["Black","#303236"],["White","#f1f1ef"],["Silver Shadow","#b8bbc0"],["Pink Gold","#dfc2b3"]]],
  [["Galaxy Tab S11"],"tablet-single",[["Grey","#64686c"],["Silver","#d3d5d7"]]],
  [["Galaxy Tab S11 Ultra"],"tablet-double",[["Grey","#64686c"],["Silver","#d3d5d7"]]]
];
const phnSlug = (s) => s.toLowerCase().replace(/\+/g," plus").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
const PHN_MOBILE_MODELS = Object.assign(Object.create(null), Object.fromEntries(PHN_MOBILE_GROUPS.flatMap(([names,design,finishes]) =>
  names.flatMap(name => finishes.map(([finish,color]) => [phnSlug(name)+"_"+phnSlug(finish), { label: name+" – "+finish, name, design, finish, color }])))));
function phnMobileArt({label,name,design,finish,color}) {
  const tab=design.startsWith("tablet"), large=/Plus|\+|Max|Ultra|13 \(/.test(name), mini=/mini/.test(name);
  const h=tab?(mini?84:large?106:96):(mini?80:/iPhone Air/.test(name)?96:large?99:91), w=tab?(large?72:mini?55:64):h*.485;
  const x=60-w/2, y=8+(106-h)/2, r=tab?4.5:6.3, lens=(cx,cy,lr=4.1) =>
    `<circle cx="${cx}" cy="${cy}" r="${lr+1}" fill="#22272d" stroke="#a6aaae" stroke-width=".45"/><circle cx="${cx}" cy="${cy}" r="${lr-.5}" fill="#131922"/><circle cx="${cx-1}" cy="${cy-1}" r="${lr*.32}" fill="#42536e"/>`;
  const cx=x+8, cy=y+8, flash=(fx,fy)=>`<circle cx="${fx}" cy="${fy}" r="1.4" fill="#f6e7c2" opacity=".85"/>`;
  let cam="";
  if(design.startsWith("apple")) {
    const diagonal=design==="apple-diagonal", triple=/triple|plateau/.test(design), plateau=/plateau|air/.test(design),
      single=/single|air/.test(design), islandW=plateau?w-5:triple||diagonal?22:12, islandH=single?13:23;
    cam=`<rect x="${x+2.5}" y="${y+2.5}" width="${islandW}" height="${islandH}" rx="${single?6:5}" fill="${color}" stroke="#272b30" stroke-opacity=".4"/>`+
      lens(cx,cy)+(single?"":lens(diagonal?cx+10:cx,cy+10))+(triple?lens(cx+10,cy+5):"")+
      flash(plateau?x+w-7:diagonal||triple?cx+10:cx+7,diagonal?cy:cy+11)+
      (triple?`<circle cx="${plateau?x+w-7:cx+10}" cy="${cy+16}" r="1.7" fill="#33383d"/>`:"");
  } else if(design.startsWith("pixel")) {
    const first=design==="pixel-6", pill=design.includes("pill"), third=design==="pixel-pill3", barX=pill?x+3:x, barW=pill?w-6:w, by=y+13;
    cam=`<rect x="${barX}" y="${by}" width="${barW}" height="15" rx="${pill?7.5:1}" fill="${first?"#202327":color}" stroke="#34383c" stroke-width=".55"/><rect x="${barX+3}" y="${by+3}" width="${third?28:22}" height="9" rx="4.5" fill="#1b2026"/>`+
      lens(barX+8,by+7.5,3)+lens(barX+17,by+7.5,3)+(third?lens(barX+25,by+7.5,2.5):"")+flash(barX+barW-5,by+7.5);
  } else if(design.startsWith("galaxy")) {
    cam=(design==="galaxy-rings"?"":`<rect x="${design==="galaxy-island"?x:x+3}" y="${y+2}" width="14" height="35" rx="6" fill="${color}" stroke="#373b40" stroke-width=".5"/>`)+
      [0,1,2].map(i=>lens(cx,cy+10*i)).join("")+flash(cx+9,cy+3);
  } else {
    const square=design==="tablet-square", twin=design==="tablet-double";
    cam=(square?`<rect x="${x+3}" y="${y+3}" width="15" height="15" rx="3.5" fill="${color}" stroke="#40444a" stroke-width=".5"/>`:"")+
      lens(cx,cy,tab?3.6:4)+(twin?lens(cx,cy+10,3.6):"")+(square?flash(cx+6,cy+6):"");
  }
  return `<defs>${DEFS}<linearGradient id="ID-mobile-sheen" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient></defs>
  <g class="phn-range" data-mobile-model="${esc(label)}" data-mobile-finish="${esc(finish)}">
    <ellipse cx="60" cy="${y+h+3}" rx="${w*.59}" ry="4.3" fill="url(#ID-shadow)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="#24272a" stroke-width="1.1"/>
    <rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" rx="${r-1}" fill="url(#ID-mobile-sheen)" stroke="#fff" stroke-opacity=".35" stroke-width=".4"/>
    <rect x="${x-.6}" y="${y+22}" width="1.4" height="8" rx=".5" fill="#9a9a9c"/><rect x="${x+w-.8}" y="${y+23}" width="1.4" height="11" rx=".5" fill="#9b9b9d"/>
    ${cam}
    ${design.startsWith("apple")||name.startsWith("iPad")?`<path d="${PHN_APPLE}" fill="#fff" opacity=".35" transform="translate(55 ${y+h*.54}) scale(.42)"/>`:""}
    <g class="mobile-indicator">
      <rect x="39" y="118" width="34" height="10" rx="3" fill="#171c20" stroke="#828b93" stroke-width="1"/>
      <rect x="73" y="121" width="2.5" height="4" rx="1" fill="#828b93"/>
      <rect class="mobile-level" x="41" y="120" width="30" height="6" rx="1.3"/>
      <path class="mobile-bolt" d="M58 116l-5 7h4l-1 6 7-9h-4z" fill="#fff" stroke="#222" stroke-width=".4"/>
      <text class="mobile-value" x="60" y="137" text-anchor="middle" font-size="7" fill="currentColor" font-family="sans-serif">–</text>
    </g>
  </g>`;
}

SVG.phone_charger = (c) => {
  if (PHN_MOBILE_MODELS[c?.model]) return phnMobileArt(PHN_MOBILE_MODELS[c.model]);
  const model = c && ["ipad", "apple_watch"].includes(c.model) ? c.model : "iphone";
  const defs = `<defs>${DEFS}${PHN_DEFS}</defs>`;
  if (model === "ipad") return `${defs}
${phnPad(60, 112, 32, 7.5, 5)}
<path d="M55 113 L59 66 L66 66 L65 113 Z" fill="url(#ID-phnstand)"/><path d="M59 66 L66 66 L65.5 72 L59.5 72 Z" fill="#4b525a"/>
<g>
  <rect x="25" y="14" width="70" height="90" rx="8.5" fill="url(#ID-phnalu)"/>
  <rect x="25.8" y="14.8" width="68.4" height="88.4" rx="7.8" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/>
  <rect x="26.6" y="15.6" width="66.8" height="86.8" rx="7.2" fill="#08090b"/>
  <rect x="30" y="19" width="60" height="80" rx="4.5" fill="#0d1116"/>
  <rect class="phn-scr" x="30" y="19" width="60" height="80" rx="4.5" fill="url(#ID-phnwall)"/>
  <circle cx="60" cy="17.3" r="1" fill="#141b24"/><circle cx="60" cy="17.3" r=".4" fill="#2c4a66"/>
  <rect x="79" y="13.3" width="9" height="1.2" rx=".6" fill="#8c939a"/>
  <rect x="94.9" y="24" width="1.2" height="7" rx=".6" fill="#8c939a"/><rect x="94.9" y="33" width="1.2" height="7" rx=".6" fill="#8c939a"/>
  ${phnUi(PHN_LAYOUT.phone)}
  <rect x="30" y="19" width="60" height="80" rx="4.5" fill="url(#ID-phnglass)" pointer-events="none"/>
</g>`;
  if (model === "apple_watch") return `${defs}
${phnPad(60, 113, 28, 6.5, 5)}
<rect x="53" y="76" width="14" height="38" rx="4" fill="url(#ID-phnstand)"/>
<circle cx="60" cy="62" r="13" fill="#f1f2f4"/><circle cx="60" cy="62" r="11" fill="#e2e4e7"/>
<rect x="44" y="10" width="32" height="34" rx="10" fill="url(#ID-phnband)"/>
${[18, 25, 32].map((y) => `<circle cx="60" cy="${y}" r="1.3" fill="#15181b"/>`).join("")}
<rect x="44" y="80" width="32" height="34" rx="10" fill="url(#ID-phnband)"/>
<rect x="44" y="96" width="32" height="5" rx="2" fill="#2a2f35" stroke="#3d444b" stroke-width=".6"/>
<rect x="46" y="38" width="28" height="6" fill="#1c2024"/><rect x="46" y="80" width="28" height="6" fill="#1c2024"/>
<rect x="36.5" y="37.5" width="47" height="49" rx="13.5" fill="url(#ID-phnalu)"/>
<rect x="37.3" y="38.3" width="45.4" height="47.4" rx="12.8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".5"/>
<rect x="38.8" y="39.8" width="42.4" height="44.4" rx="11.6" fill="#050607"/>
<rect x="42" y="44" width="36" height="36" rx="9" fill="#0d1116"/>
<rect class="phn-scr" x="42" y="44" width="36" height="36" rx="9" fill="url(#ID-phnwall)"/>
<rect x="83" y="49" width="5" height="10" rx="2" fill="url(#ID-phnalu)" stroke="#7b828a" stroke-width=".4"/>
${[50.8, 52.6, 54.4, 56.2, 58].map((y) => `<line x1="83.6" y1="${y}" x2="87.4" y2="${y}" stroke="#7d848b" stroke-width=".35"/>`).join("")}
<circle cx="87.2" cy="54" r=".7" fill="#e5484d"/>
<rect x="83" y="64" width="2.6" height="11" rx="1.2" fill="#a7adb4"/>
${phnUi(PHN_LAYOUT.watch)}
<rect x="38.8" y="39.8" width="42.4" height="44.4" rx="11.6" fill="url(#ID-phnglass)" pointer-events="none"/>`;
  return `${defs}
${phnPad(60, 114, 34, 7.5, 5)}
<g>
  <path d="M42 30 Q42 26 46 26 L80 26 Q84 26 84 30 L86 112 L40 112 Z" fill="url(#ID-phnstand)"/>
  <circle cx="63" cy="64" r="11" fill="none" stroke="#4a5158" stroke-width="1"/>
</g>
<g>
  <rect x="32.4" y="38" width="1.8" height="7" rx=".9" fill="#a1a7ae"/><rect x="32.4" y="49" width="1.8" height="11" rx=".9" fill="#a1a7ae"/><rect x="32.4" y="62" width="1.8" height="11" rx=".9" fill="#a1a7ae"/>
  <rect x="85.8" y="46" width="1.8" height="16" rx=".9" fill="#a1a7ae"/>
  <rect x="34" y="18" width="52" height="92" rx="10" fill="url(#ID-phnti)"/>
  <rect x="34.8" y="18.8" width="50.4" height="90.4" rx="9.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".5"/>
  <rect x="35.4" y="19.4" width="49.2" height="89.2" rx="8.8" fill="#060708"/>
  <rect x="37" y="22" width="46" height="84" rx="7.5" fill="#0d1116"/>
  <rect class="phn-scr" x="37" y="22" width="46" height="84" rx="7.5" fill="url(#ID-phnwall)"/>
  <rect x="52" y="24.4" width="16" height="4.6" rx="2.3" fill="#000"/><circle cx="64.6" cy="26.7" r="1" fill="#14202c"/><circle cx="64.6" cy="26.7" r=".4" fill="#2f5577"/>
  ${phnUi(PHN_LAYOUT.phone)}
  <rect x="37" y="22" width="46" height="84" rx="7.5" fill="url(#ID-phnglass)" pointer-events="none"/>
</g>
<path d="M36 108 Q36 104 40 104 L82 104 Q86 104 86 108 L86 112 L36 112 Z" fill="url(#ID-phnstand)"/>
<rect x="38" y="104.6" width="46" height="1" rx=".5" fill="#fff" opacity=".12"/>`;
};
