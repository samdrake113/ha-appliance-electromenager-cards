/* purificateur d'air colonne (type IKEA FÖRNUFTIG) : façade textile, grille de sortie en haut, bouton rotatif 0-1-2-3 */
SVG.air_purifier = () => `
<defs>${DEFS}
<linearGradient id="ID-apbody" x1="0" x2="1"><stop offset="0" stop-color="#d9dee3"/><stop offset=".45" stop-color="#f7f8f9"/><stop offset="1" stop-color="#c3cad1"/></linearGradient>
<linearGradient id="ID-apfab" x1="0" x2="1"><stop offset="0" stop-color="#4a5159"/><stop offset=".5" stop-color="#5d656e"/><stop offset="1" stop-color="#434a52"/></linearGradient>
<pattern id="ID-apweave" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 1.2h2.4M1.2 0v2.4" stroke="#fff" stroke-opacity=".07" stroke-width=".5"/></pattern>
<radialGradient id="ID-apknob" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#d4d9de"/><stop offset="1" stop-color="#9aa3ac"/></radialGradient>
<clipPath id="ID-apfront"><rect x="37" y="34" width="46" height="86" rx="3"/></clipPath></defs>
<ellipse cx="60" cy="133" rx="34" ry="3.5" fill="url(#ID-shadow)"/>
<g class="ap-out" fill="none" stroke-linecap="round"><path d="M44 12q-3-5 0-10"/><path d="M53 12q3-5 0-10"/><path d="M67 12q-3-5 0-10"/><path d="M76 12q3-5 0-10"/></g>
<g class="ap-dust"><circle cx="10" cy="50" r="1.3"/><circle cx="16" cy="72" r="1.1"/><circle cx="8" cy="92" r="1.4"/><circle cx="18" cy="108" r="1"/><circle cx="12" cy="62" r=".9"/><circle cx="14" cy="84" r="1.2"/></g>
<rect x="32" y="14" width="56" height="114" rx="6" fill="url(#ID-apbody)" stroke="#9aa3ac" stroke-width=".6"/>
<rect x="35" y="16.5" width="50" height="9" rx="2" fill="#d1d7dc"/>
<g stroke="#69727c" stroke-width="1" stroke-linecap="round"><path d="M38 19h44M38 21h44M38 23h44"/></g>
<rect x="37" y="34" width="46" height="86" rx="3" fill="url(#ID-apfab)"/>
<rect x="37" y="34" width="46" height="86" rx="3" fill="url(#ID-apweave)"/>
<g clip-path="url(#ID-apfront)"><g class="ap-flow" fill="none" stroke-linecap="round">
  <path d="M42 112q6 -24 0 -48t0 -26"/><path d="M52 116q-6 -26 0 -52t0 -26"/><path d="M68 116q6 -26 0 -52t0 -26"/><path d="M78 112q-6 -24 0 -48t0 -26"/></g></g>
<path d="M39 37v80" stroke="#fff" stroke-opacity=".12" stroke-width="1.2"/>
<circle cx="74" cy="30" r="5" fill="#b8c0c7"/>
<g class="ap-knob"><circle cx="74" cy="30" r="4.2" fill="url(#ID-apknob)" stroke="#8b949d" stroke-width=".4"/>
  <path d="M74 30v-3.4" stroke="#3a424b" stroke-width="1.1" stroke-linecap="round"/></g>
<g class="ap-ticks" fill="#6c757e"><circle cx="68.8" cy="32" r=".55"/><circle cx="69.6" cy="27" r=".55"/><circle cx="74" cy="24.4" r=".55"/><circle cx="78.4" cy="27" r=".55"/></g>
${lcd(45, 102, 30, 11)}
<rect x="34" y="124" width="52" height="5" rx="2" fill="#3a3f45"/>`;

const CC_PURIFIERS = {
  switchbot_air_purifier: ['SwitchBot Air Purifier', ''],
  switchbot_air_purifier_table_white: ['SwitchBot Air Purifier Table White', '#f5f6f7'],
  switchbot_air_purifier_table_wood: ['SwitchBot Air Purifier Table Natural Wood', '#cba778'],
};
const ccPurifierOriginal = SVG.air_purifier;
SVG.air_purifier = c => {
  const model = c && CC_PURIFIERS[c.model]; if (!model || !Object.hasOwn(CC_PURIFIERS,c.model)) return ccPurifierOriginal(c);
  const [label, table] = model;
  return `<defs>${DEFS}<linearGradient id="ID-ccap-shell"><stop stop-color="#cfd5d8"/><stop offset=".25" stop-color="#fff"/><stop offset=".75" stop-color="#f4f5f6"/><stop offset="1" stop-color="#bfc7cc"/></linearGradient><linearGradient id="ID-ccap-grille" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a2abb1"/><stop offset=".2" stop-color="#384249"/><stop offset=".84" stop-color="#333d44"/><stop offset="1" stop-color="#a6b0b5"/></linearGradient><clipPath id="ID-ccap-grille-clip"><path d="M31 55Q60 60 89 55V118Q89 128 60 128Q31 128 31 118Z"/></clipPath></defs>
  <g role="img" data-model="${c.model}" aria-label="${label}"><ellipse cx="60" cy="131" rx="35" ry="4" fill="url(#ID-shadow)"/>
  <path d="M31 21Q31 11 60 11Q89 11 89 21V118Q89 128 60 128Q31 128 31 118Z" fill="url(#ID-ccap-shell)" stroke="#b6bec3" stroke-width=".7"/>
  <path d="M31 55Q60 60 89 55V118Q89 128 60 128Q31 128 31 118Z" fill="url(#ID-ccap-grille)"/><g clip-path="url(#ID-ccap-grille-clip)" fill="none" stroke="#edf0f1" stroke-width="1.65">${Array.from({length:25},(_,i)=>`<path d="M${32+i*2.35} 54V127"/>`).join('')}<path d="M31 68Q60 76 89 68M31 91Q60 99 89 91M31 112Q60 120 89 112" stroke-width=".8"/></g>
  <ellipse cx="60" cy="22" rx="28" ry="9" fill="#f4f5f6" stroke="#b6bec3"/><ellipse cx="60" cy="22" rx="23" ry="6.5" fill="#444b50"/>
  <g stroke="#d3d9dd" fill="none" stroke-width=".8">${[1,2,3,4,5].map(i=>`<ellipse cx="60" cy="22" rx="${i*4.1}" ry="${i*1.1}"/>`).join('')}</g>
  <path class="cc-ap-light" d="M31 21Q60 30 89 21L86 13Q60 18 34 13Z" fill="#68717b" stroke="none"/>
  <text x="60" y="42" fill="#8a9297" text-anchor="middle" font-family="sans-serif" font-size="3.6">SwitchBot</text>
  <g class="ap-dust">${[20,42,67,90,112].map((y,i)=>`<circle cx="${i%2?106:17}" cy="${y}" r="1.2"/>`).join('')}</g>
  <g class="ap-flow" fill="none"><path d="M40 115Q37 78 38 46M52 115Q49 78 50 46M68 115Q65 78 66 46M80 115Q77 78 78 46"/></g>
  ${table ? `<ellipse cx="60" cy="4" rx="52" ry="10" fill="${table}" stroke="#a8a8a1"/><path d="M8 4Q60 15 112 4V8Q63 21 8 8Z" fill="${table}" stroke="#a8a8a1" stroke-width=".5"/><ellipse cx="87" cy="4" rx="9" ry="2" fill="none" stroke="#7d807d" opacity=".45"/>${table==='#cba778'?'<path d="M13 7Q41 4 82 9M20 10Q59 6 108 10" stroke="#997449" opacity=".55" fill="none" stroke-width=".5"/>':''}<g class="ap-out" fill="none"><path d="M39 20Q19 19 10 25M48 24Q20 30 17 37M72 24Q102 30 105 37M81 20Q101 19 110 25"/></g>` : '<path d="M31 3Q60 18 89 3Q88 12 60 16Q32 12 31 3Z" fill="#eef1f2" stroke="#c2c8cd"/><ellipse cx="60" cy="3" rx="29" ry="5" fill="#f8f9fa" stroke="#c4c9ce"/><g class="ap-out" fill="none"><path d="M38 17Q24 10 16 14M45 20Q20 22 13 28M75 20Q102 22 109 28M82 17Q96 10 104 14"/></g>'}
  </g>`;
};
