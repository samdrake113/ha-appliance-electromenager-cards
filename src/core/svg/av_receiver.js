// Additional OEM reference-based front elevations. Width is normalized; heights reflect the chassis families.
const AV_RANGE = {
  denon_avr_x4800h: ["Denon AVR/AVC-X4800H", "denon", 44, true, ["black","silver"]],
  denon_avr_x6800h: ["Denon AVR/AVC-X6800H", "denon", 49, true, ["black"]],
  denon_avr_s670h: ["Denon AVR-S670H", "denon", 40, false, ["black"]],
  denon_avr_s770h: ["Denon AVR-S770H", "denon", 40, false, ["black"]],
  denon_avr_s970h: ["Denon AVR-S970H", "denon", 43, false, ["black"]],
  yamaha_rx_v4a: ["Yamaha RX-V4A", "yamaha", 39, false, ["black"]],
  yamaha_rx_v6a: ["Yamaha RX-V6A", "yamaha", 42, false, ["black"]],
  yamaha_rx_a2a: ["Yamaha RX-A2A", "yamaha", 42, false, ["black"]],
  yamaha_rx_a4a: ["Yamaha RX-A4A", "yamaha", 45, true, ["black"]],
  yamaha_rx_a6a: ["Yamaha RX-A6A", "yamaha", 49, true, ["black"]],
  yamaha_rx_a8a: ["Yamaha RX-A8A", "yamaha", 50, true, ["black"]],
  onkyo_tx_nr5100: ["Onkyo TX-NR5100", "onkyo", 37, false, ["black"]],
  onkyo_tx_nr6100: ["Onkyo TX-NR6100", "onkyo", 42, false, ["black"]],
  onkyo_tx_nr7100: ["Onkyo TX-NR7100", "onkyo", 42, false, ["black"]],
  onkyo_tx_rz50: ["Onkyo TX-RZ50", "onkyo", 46, true, ["black"]],
  onkyo_tx_rz70: ["Onkyo TX-RZ70", "onkyo", 51, true, ["black"]],
};
const avRange = c => Object.hasOwn(AV_RANGE, c?.model) ? AV_RANGE[c.model] : null;
const avRangeView = c => {
  const v = avRange(c); if (!v) return "";
  const [name, brand, h, premium, finishes] = v;
  const finish = finishes.includes(c.finish) ? c.finish : finishes[0], silver = finish === "silver";
  const y = 96-h, bottom=96, yamaha=brand==="yamaha", onkyo=brand==="onkyo";
  const knob=(x,cy,r)=>`<circle cx="${x}" cy="${cy}" r="${r}" fill="url(#ID-avmetal)" stroke="#08090a" stroke-width=".55"/><circle cx="${x}" cy="${cy}" r="${r-1.2}" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width=".45"/>`;
  const display = (x,w) => `<rect x="${x}" y="${y+8}" width="${w}" height="14" rx="1" fill="#050809"/><text class="lcd av-lcd" x="${x+w/2}" y="${y+16}" text-anchor="middle" font-size="4.1">OFF</text><g class="av-eq">${Array.from({length:8},(_,i)=>`<rect x="${x+5+i*(w-10)/8}" y="${y+19}" width="${(w-12)/8}" height="2.1"/>`).join("")}</g>`;
  return `<defs>${DEFS}
  <linearGradient id="ID-avbody" x2="0" y2="1"><stop stop-color="${silver?"#d9dbd9":"#54575b"}"/><stop offset=".2" stop-color="${silver?"#b9bcbd":"#232629"}"/><stop offset="1" stop-color="${silver?"#929697":"#151719"}"/></linearGradient>
  <linearGradient id="ID-avmetal" x2=".8" y2="1"><stop stop-color="${silver?"#d8d8d7":"#34373b"}"/><stop offset=".36" stop-color="${silver?"#f4f4f2":"#595e63"}"/><stop offset=".8" stop-color="${silver?"#9a9d9d":"#17191b"}"/></linearGradient></defs>
  <g class="av-roadmap m-${c.model} f-${finish}">
   <ellipse cx="60" cy="104" rx="58" ry="3" fill="url(#ID-shadow)"/><path d="M12 96h13v4H12zm83 0h13v4H95z" fill="#17191b"/>
   <path d="M8 ${y}l4-3h96l4 3" fill="#373a3e"/><rect x="3" y="${y}" width="114" height="${h}" rx="1.3" fill="url(#ID-avbody)" stroke="#111" stroke-width=".6"/>
   <text x="9" y="${y+5}" font-size="2.8" font-weight="bold" fill="${silver?"#222":"#cacecf"}">${name.split(" ")[0].toUpperCase()}</text>
   ${yamaha ? `<rect x="5" y="${y+6}" width="110" height="${h-14}" rx="1.2" fill="#11171e"/><path d="M6 ${y+6}h108" stroke="#aaa" stroke-opacity=".25"/>${display(66,44)}${knob(60,y+h*.55,11)}<circle class="av-pwr" cx="12" cy="${y+12}" r="1.3"/>${knob(14,bottom-7,3.4)}<path d="M28 89h22m21 0h36" stroke="#888" stroke-width=".8" stroke-dasharray="3 2"/>`:
   onkyo ? `${display(14,73)}${knob(101,y+17,premium?10:8)}<circle class="av-pwr" cx="9" cy="${y+12}" r="1"/><path d="M8 ${y+24}h80" stroke="#777" stroke-width=".8" stroke-dasharray="4 2"/>${premium?`<rect x="8" y="${bottom-16}" width="89" height="12" rx=".5" fill="#1b1d20" stroke="#777" stroke-width=".4"/>`:`<path d="M9 ${bottom-9}h78" stroke="#888" stroke-width="2" stroke-dasharray="3 3"/>`}<rect x="101" y="${bottom-9}" width="6" height="2" fill="#08090a"/>`:
   `${display(29,62)}${knob(15,y+20,6)}${knob(102,y+20,8.6)}<circle class="av-pwr" cx="15" cy="${bottom-9}" r="1.2"/>${premium?`<rect x="31" y="${bottom-18}" width="59" height="15" rx=".6" fill="url(#ID-avbody)" stroke="#101214" stroke-width=".45"/><path d="M58 ${bottom-16}h5" stroke="#777" stroke-width=".6"/>`:`<path d="M29 ${y+25}h62" stroke="#aaa" stroke-width="1.3" stroke-dasharray="4 2"/><circle cx="36" cy="${bottom-7}" r="1.6" fill="#090a0b"/><rect x="81" y="${bottom-8}" width="6" height="2" fill="#090a0b"/>`}`}
   <text x="112" y="94" text-anchor="end" font-size="2.35" fill="${silver?"#292929":"#c2c6c5"}">${name.split(" ").slice(1).join(" ")}</text>
  </g>`;
};
// Vue de face. Les barres représentent l'activité audio, pas les niveaux de chaque canal.
const denonView = (model) => {
  const index = ["denon_avr_x1800h", "denon_avr_x2800h", "denon_avr_x3800h"].indexOf(model);
  if (index < 0) return "";
  const h = [35, 38, 40][index], y = 74 - h / 3, bottom = y + h;
  const dial = (x, r) => `<circle cx="${x}" cy="75" r="${r + .7}" fill="#09090a"/>
    <circle cx="${x}" cy="74" r="${r}" fill="url(#ID-dial)" stroke="#080808" stroke-width=".7"/>
    <path d="M${x} 74l${-r*.8} ${-r*.45}a${r} ${r} 0 0 1 ${r*.44} ${-r*.42}z" fill="#fff" opacity=".17"/>`;
  return `<defs>${DEFS}
    <linearGradient id="ID-avface" x2="0" y2="1"><stop stop-color="#484749"/><stop offset=".2" stop-color="#202123"/><stop offset="1" stop-color="#131417"/></linearGradient>
    <linearGradient id="ID-dial" x2=".7" y2="1"><stop stop-color="#242527"/><stop offset=".33" stop-color="#98989b"/><stop offset=".53" stop-color="#36363a"/><stop offset=".78" stop-color="#737478"/><stop offset="1" stop-color="#27282a"/></linearGradient>
    <pattern id="ID-brush" width="4" height="1" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#fff" opacity=".05" stroke-width=".45"/></pattern>
  </defs>
  <g class="denon">
    <ellipse cx="60" cy="${bottom+4}" rx="60" ry="4" fill="url(#ID-shadow)"/>
    <path d="M10 ${bottom}h14v4H10zm86 0h14v4H96z" fill="url(#ID-dial)"/>
    ${index === 1 ? `<path d="M16 ${y}v-13M104 ${y}v-13" stroke="#242426" stroke-width="1.7" stroke-linecap="round"/>` : ""}
    <rect x="3" y="${y}" width="114" height="${h}" rx=".8" fill="url(#ID-avface)" stroke="#111" stroke-width=".5"/>
    <rect x="3" y="${y}" width="114" height="${h}" fill="url(#ID-brush)"/>
    <text x="10" y="${y+3.5}" font-size="2.6" font-weight="bold" fill="#d6d2c9">DENON</text>
    <rect x="29" y="67" width="60" height="14" rx=".6" fill="#050608"/>
    <g transform="translate(59 72.8) scale(.84)"><text class="lcd av-lcd" text-anchor="middle">OFF</text></g>
    <g class="av-eq">${Array.from({length:10}, (_,i)=>`<rect x="${45+i*2.9}" y="76.8" width="2" height="3.2"/>`).join("")}</g>
    <path d="M29 82H89" stroke="#adadad" stroke-width="1"/>
    <path d="M29 83H89" stroke="#666" stroke-width="1.3" stroke-dasharray="4 1"/>
    ${dial(16, 6.1)}
    <circle class="av-ring" cx="99" cy="74" r="8.8" fill="#82d4f2"/>
    ${dial(99, 7.8)}
    <g class="av-knob"><path d="M99 67v2" stroke="#eee" stroke-width=".7"/></g>
    <circle cx="16" cy="${bottom-5}" r="2.1" stroke="#65666a" stroke-width=".5" fill="#161619"/>
    <circle class="av-pwr" cx="16" cy="${bottom-8.5}" r=".75"/>
    <circle cx="35" cy="${bottom-5}" r="1.35" stroke="#888" stroke-width=".6"/>
    <circle cx="42" cy="${bottom-5}" r=".85" stroke="#888" stroke-width=".35"/>
    <rect x="82" y="${bottom-6.3}" width="4.8" height="2" stroke="#858585" stroke-width=".35"/>
    <text x="113" y="${bottom-3}" text-anchor="end" font-size="2.1" fill="#bcafa3">AVR-X${[1800,2800,3800][index]}H</text>
  </g>`;
};

SVG.av_receiver = (c) => avRangeView(c) || denonView(c?.model) || `
<defs>${DEFS}
<linearGradient id="ID-avb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4048"/><stop offset=".15" stop-color="#1d2126"/><stop offset="1" stop-color="#0d0f12"/></linearGradient>
<radialGradient id="ID-ring" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#38d9ff" stop-opacity="0"/><stop offset=".85" stop-color="#38d9ff" stop-opacity=".9"/><stop offset="1" stop-color="#38d9ff" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="60" cy="104" rx="58" ry="4" fill="url(#ID-shadow)"/>
<g class="av-notes" fill="#9fd3f0"><path d="M30 44v-9l6-2v9"/><circle cx="29" cy="44" r="1.8"/><circle cx="35" cy="42" r="1.8"/><path d="M60 40v-8"/><circle cx="59" cy="40" r="1.8"/><path d="M60 32l4 1.5" stroke="#9fd3f0" stroke-width="1"/><path d="M88 44v-9l6-2v9"/><circle cx="87" cy="44" r="1.8"/><circle cx="93" cy="42" r="1.8"/></g>
<g class="av-waves" fill="none" stroke-linecap="round"><path d="M2 64q-4 8 0 16"/><path d="M-3 60q-6 12 0 24"/><path d="M118 64q4 8 0 16"/><path d="M123 60q6 12 0 24"/></g>
<rect x="10" y="96" width="12" height="5" rx="1.5" fill="#15181b"/><rect x="98" y="96" width="12" height="5" rx="1.5" fill="#15181b"/>
<rect x="4" y="52" width="112" height="45" rx="3.5" fill="url(#ID-avb)" stroke="#000" stroke-width=".6"/>
<path d="M6 54.5h108" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>
<path d="M6 92h108" stroke="#2c3138" stroke-width=".8"/>
<circle class="av-pwr" cx="14" cy="62" r="1.4"/>
<circle cx="16" cy="78" r="6.5" fill="url(#ID-chrome)" stroke="#2a2f35" stroke-width=".6"/>
<circle cx="16" cy="78" r="4.4" fill="#2a2f35"/><path d="M16 78l0-3.6" stroke="#cfd6dd" stroke-width="1" stroke-linecap="round"/>
<rect x="30" y="58" width="52" height="14" rx="2" fill="#071016" stroke="#2c3138" stroke-width=".6"/>
<text class="lcd av-lcd" x="56" y="67.4" text-anchor="middle">OFF</text>
<g class="av-eq">
  <rect x="33" y="76" width="3.2" height="12" rx=".6"/><rect x="38" y="76" width="3.2" height="12" rx=".6"/><rect x="43" y="76" width="3.2" height="12" rx=".6"/>
  <rect x="48" y="76" width="3.2" height="12" rx=".6"/><rect x="53" y="76" width="3.2" height="12" rx=".6"/><rect x="58" y="76" width="3.2" height="12" rx=".6"/>
  <rect x="63" y="76" width="3.2" height="12" rx=".6"/><rect x="68" y="76" width="3.2" height="12" rx=".6"/><rect x="73" y="76" width="3.2" height="12" rx=".6"/>
  <rect x="78" y="76" width="3.2" height="12" rx=".6"/>
</g>
<circle class="av-ring" cx="99" cy="74" r="16" fill="url(#ID-ring)"/>
<circle cx="99" cy="74" r="12.5" fill="url(#ID-chrome)" stroke="#2a2f35" stroke-width=".7"/>
<circle cx="99" cy="74" r="10" fill="url(#ID-steel)"/>
<g class="av-knob"><circle cx="99" cy="66.5" r="1.1" fill="#2a2f35"/></g>
<path d="M92 68a10 10 0 0 1 8-4" stroke="#fff" stroke-opacity=".7" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
