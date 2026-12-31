SVG.heat_pump = () => `
<defs>${DEFS}
<linearGradient id="ID-hp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#cfd5db"/></linearGradient>
<radialGradient id="ID-grill" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3a4048"/><stop offset="1" stop-color="#1c2025"/></radialGradient></defs>
<ellipse cx="60" cy="126" rx="56" ry="4" fill="url(#ID-shadow)"/>
<g class="hp-steam"><path d="M30 30q-3-5 0-9t0-9"/><path d="M46 28q-3-5 0-9t0-9"/><path d="M62 30q-3-5 0-9t0-9"/></g>
<g class="hp-body">
<rect x="14" y="114" width="14" height="8" rx="1" fill="#59616b"/><rect x="92" y="114" width="14" height="8" rx="1" fill="#59616b"/>
<rect x="8" y="34" width="104" height="82" rx="4" fill="url(#ID-hp)" stroke="#9aa2ab" stroke-width=".7"/>
<path d="M10 37h100" stroke="#fff" stroke-width="1.2"/>
<path d="M84 40v72" stroke="#b9c0c7" stroke-width=".7"/>
<g stroke="#bfc6cd" stroke-width=".6"><path d="M88 46h20M88 50h20M88 54h20M88 58h20M88 62h20M88 66h20"/></g>
<rect x="86" y="84" width="24" height="22" rx="1.5" fill="#e3e7eb" stroke="#aab2ba" stroke-width=".5"/>
${lcd(87.5, 86, 21, 12)}
<circle cx="98" cy="102" r="1.3" fill="#9aa2ab"/>
<circle class="hp-led" cx="104" cy="75" r="1.2"/>
<circle cx="46" cy="75" r="31" fill="#d4d9de" stroke="#aab2ba" stroke-width=".6"/>
<circle cx="46" cy="75" r="28" fill="url(#ID-grill)"/>
<g class="hp-fan" fill="#8e979f"><path d="M46 75q-2-16 8-23q3 9-8 23z"/><path d="M46 75q-2-16 8-23q3 9-8 23z" transform="rotate(90 46 75)"/><path d="M46 75q-2-16 8-23q3 9-8 23z" transform="rotate(180 46 75)"/><path d="M46 75q-2-16 8-23q3 9-8 23z" transform="rotate(270 46 75)"/></g>
<circle cx="46" cy="75" r="4" fill="#59616b"/>
<g fill="none" stroke="#e6eaee" stroke-opacity=".8" stroke-width=".7"><circle cx="46" cy="75" r="9"/><circle cx="46" cy="75" r="15"/><circle cx="46" cy="75" r="21"/><circle cx="46" cy="75" r="27"/><path d="M46 47v56M18 75h56"/></g>
</g>
<g class="hp-out"><circle cx="46" cy="75" r="30"/><circle cx="46" cy="75" r="30"/><circle cx="46" cy="75" r="30"/></g>
<path d="M112 98h4q3 0 3 3v19" stroke="#c77b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M112 104h2q2 0 2 2v14" stroke="#2a2f35" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;

const CC_OUTDOOR = {
  daikin_cora_outdoor: ['Daikin Cora outdoor unit', '#e5e5e0', 'single'],
  daikin_rzas_outdoor: ['Daikin RZAS ducted outdoor unit', '#e8e8e3', 'stacked'],
  mitsubishi_ecodan_r290: ['Mitsubishi Electric Ecodan R290 PUZ-WZ', '#e1e2e0', 'r290'],
};
const ccOutdoorModel = c => Object.hasOwn(CC_OUTDOOR, c.model) ? CC_OUTDOOR[c.model] : null;
const ccOutdoorOriginal = SVG.heat_pump;
SVG.heat_pump = c => {
  const m = ccOutdoorModel(c || {}); if (!m) return ccOutdoorOriginal(c);
  const [label, colour, variant] = m, r290 = variant === 'r290', tall = variant === 'stacked' || r290;
  const centres = variant === 'stacked' ? [[46,49],[46,96]] : [[46,77]];
  const fan = ([x,y]) => `<g transform="translate(${x} ${y})"><circle r="23" fill="#20262b" stroke="#7c8790" stroke-width=".9"/><g class="cc-hp-fan" fill="#8d969d">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M0 0C-8-8-6-17 1-20Q8-15 0 0Z"/>`).join('')}</g><circle r="3.5" fill="#6c757a"/><g stroke="${r290?'#555c61':'#c6cbd0'}" fill="none" stroke-width=".8">${[7,12,18,22].map(r=>`<circle r="${r}"/>`).join('')}<path d="M-23 0H23M0-23V23M-16-16L16 16M16-16L-16 16"/></g></g>`;
  return `<defs>${DEFS}<linearGradient id="ID-ccout" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${colour}"/><stop offset="1" stop-color="${r290?'#b6b8b8':'#aab0b3'}"/></linearGradient></defs><g data-model="${c.model}" role="img" aria-label="${label}">
  <rect x="8" y="${tall?20:43}" width="104" height="${tall?105:75}" rx="2" fill="url(#ID-ccout)" stroke="#89939b"/><rect x="16" y="125" width="17" height="5" fill="#515a63"/><rect x="88" y="125" width="17" height="5" fill="#515a63"/>
  <path d="M78 ${tall?22:45}V117M81 ${tall?22:45}V117" stroke="#89939b" stroke-width=".7"/>${r290 ? '<rect x="12" y="24" width="62" height="97" rx="1" fill="#212529"/>' : ''}${centres.map(fan).join('')}${r290?`<g stroke="#555c61" stroke-width=".52" opacity=".85">${Array.from({length:30},(_,i)=>`<path d="M${14+i*2} 26V119"/>`).join('')}</g>`:''}
  <g stroke="${r290?'#8a949d':'#9fa7ad'}" stroke-width=".55">${Array.from({length:6},(_,i)=>`<path d="M85 ${57+i*4}H105"/>`).join('')}</g>
  <text x="96" y="${tall?31:52}" font-size="3.6" fill="${r290?'#303437':'#3c515f'}" text-anchor="middle" font-family="sans-serif">${r290?'ECODAN':'DAIKIN'}</text>
  <circle class="hp-led" cx="104" cy="106" r="1.4"/><g class="hp-steam"><path d="M32 25q-3-5 0-9t0-9M50 25q-3-5 0-9t0-9M68 25q-3-5 0-9t0-9"/></g>
  </g>`;
};
