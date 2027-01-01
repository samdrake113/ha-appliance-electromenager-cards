// Source-backed Pioneer / Integra fronts. Onkyo reports receiver power, not audio level.
const piAvModels = {
  pioneer_vsx_lx305_black: ["Pioneer", "VSX-LX305", false, 173],
  pioneer_vsx_lx305_silver: ["Pioneer", "VSX-LX305", true, 173],
  pioneer_vsx_lx505_black: ["Pioneer", "VSX-LX505", false, 185],
  pioneer_vsx_lx505_silver: ["Pioneer", "VSX-LX505", true, 185],
  integra_drx_34: ["Integra", "DRX-3.4", false, 174],
  integra_drx_54: ["Integra", "DRX-5.4", false, 198],
};
const piAvModel = (c) => Object.hasOwn(piAvModels, c?.model) ? piAvModels[c.model] : null;
const piAvView = (c) => {
  const model = piAvModel(c);
  if (!model) return "";
  const [brand, name, silver, mm] = model, inte = brand === "Integra";
  const h = mm / 435 * 114 - 3.8, y = 76-h/2, b = y+h;
  const fg = silver ? "#303438" : "#c3c4c4", dial = (x, cy, r, metallic = silver) => `<circle cx="${x}" cy="${cy}" r="${r+.5}" fill="#08090a" stroke="${fg}" stroke-opacity=".5" stroke-width=".2"/><circle cx="${x}" cy="${cy}" r="${r-.3}" fill="url(#ID-${metallic ? "pi-silver" : "pi-dark"})"/><circle cx="${x}" cy="${cy}" r="${r-1.3}" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width=".25"/>`;
  const buttons = (n,x,cy,step,r=.65) => Array.from({length:n},(_,i)=>`<circle cx="${x+i*step}" cy="${cy}" r="${r}" fill="url(#ID-pi-dark)" stroke="${fg}" stroke-opacity=".45" stroke-width=".2"/>`).join("");
  const port = (x,cy,r=1.15) => `<circle cx="${x}" cy="${cy}" r="${r}" fill="#0a0a0b" stroke="#9c8c63" stroke-width=".34"/>`;
  return `<defs>${DEFS}
    <linearGradient id="ID-pi-body" x2="0" y2="1"><stop stop-color="${silver?"#e0e1e2":"#35383a"}"/><stop offset=".12" stop-color="${silver?"#b4b5b6":"#202224"}"/><stop offset=".7" stop-color="${silver?"#d2d2d3":"#282a2b"}"/><stop offset="1" stop-color="${silver?"#95979a":"#111214"}"/></linearGradient>
    <linearGradient id="ID-pi-dark" x1="0" y1="1" x2=".85" y2="0"><stop stop-color="#0a0b0c"/><stop offset=".32" stop-color="#53575b"/><stop offset=".48" stop-color="#25282b"/><stop offset=".72" stop-color="#101315"/><stop offset="1" stop-color="#676a6d"/></linearGradient>
    <linearGradient id="ID-pi-silver" x1="0" y1="1" x2=".85" y2="0"><stop stop-color="#777c80"/><stop offset=".21" stop-color="#f0f0ef"/><stop offset=".44" stop-color="#a3a7aa"/><stop offset=".64" stop-color="#d8d9d9"/><stop offset="1" stop-color="#777a7e"/></linearGradient>
    <pattern id="ID-pi-brush" width="3" height=".6" patternUnits="userSpaceOnUse"><path d="M0 .2H3" stroke="${fg}" stroke-opacity=".12" stroke-width=".16"/></pattern>
   </defs><g class="pi-front" data-model="${c.model}">
    <ellipse cx="60" cy="${b+4.1}" rx="59" ry="3.4" fill="url(#ID-shadow)"/>
    <rect x="9" y="${b-1}" width="12" height="4" rx="1" fill="url(#ID-pi-dark)"/><rect x="99" y="${b-1}" width="12" height="4" rx="1" fill="url(#ID-pi-dark)"/>
    <rect x="3" y="${y}" width="114" height="${h}" rx="1.1" fill="url(#ID-pi-body)" stroke="#151619" stroke-width=".45"/><rect x="4" y="${y+.8}" width="112" height="${h-1.6}" fill="url(#ID-pi-brush)" rx=".5"/>
    <path d="M4 ${y+1}H116" stroke="#fff" stroke-opacity=".24" stroke-width=".4"/>
    <text x="7.5" y="${y+4.7}" font-size="2.6" font-weight="600" fill="${fg}">${brand}</text>
    <text x="112" y="${y+4.7}" font-size="1.65" fill="${fg}" text-anchor="end">${name}</text>
    ${inte ? `<path d="M4 ${y+7}H116M4 ${b-8}H116" stroke="#0a0a0a" stroke-width=".7" opacity=".7"/><rect x="29" y="${y+7}" width="52" height="12" rx=".5" fill="#06080a"/><text class="lcd" x="53.5" y="${y+14.6}" text-anchor="middle" font-size="3.5"></text>
      ${dial(88,y+13,4.3,false)}${dial(105,y+14,7.6,true)}
      ${dial(11,y+12,2.6,true)}<circle cx="11" cy="${y+12}" r="1.6" fill="#555" class="pi-ind"/>
      ${buttons(9,27,y+23,5.2,.62)}<path d="M42 ${y+21.5}h28" stroke="${fg}" stroke-width=".6" opacity=".35"/>
      ${buttons(12,23,b-11,5.5,1.05)}${port(11,b-8,1.55)}
      <path d="M8 ${y+18}h6m-6 3h6${name==="DRX-5.4"?"m-6 5h6":""}" stroke="#07080a" stroke-width="1.3"/>
      ${name==="DRX-3.4" ? `<rect x="16" y="${b-9.7}" width="6" height="3" rx=".4" fill="#08090a" stroke="#777" stroke-width=".2"/>${port(94,b-8)}${port(98,b-8)}${port(102,b-8)}${port(107,b-8,.85)}` : `${port(18,b-8,.85)}<rect x="89" y="${b-9.7}" width="6" height="3" rx=".4" fill="#08090a" stroke="#777" stroke-width=".2"/>`}`
    : `<rect x="29" y="${y+6}" width="62" height="12.8" rx=".4" fill="#07090a"/><path d="M30 ${y+7}h60" stroke="#6c7072" stroke-opacity=".5" stroke-width=".35"/>
      <text class="lcd" x="60" y="${y+14.1}" text-anchor="middle" font-size="3.6"></text>
      ${dial(16,y+17,8.8)}${dial(103,y+17,8.8)}
      <text x="14" y="${y+28}" font-size="1.6" text-anchor="middle" fill="${fg}">INPUT</text><text x="103" y="${y+29}" font-size="1.6" text-anchor="middle" fill="${fg}">VOLUME</text>
      ${name.endsWith("505") ? `<rect x="29" y="${y+19.2}" width="62" height="${h-19.4}" rx=".3" fill="url(#ID-pi-body)" stroke="#73777a" stroke-opacity=".6" stroke-width=".32"/><path d="M29 ${y+19.8}H91" stroke="#ddd" stroke-opacity=".4" stroke-width=".4"/>` :
      `<path d="M29 ${y+19}H91v${h-20}M29 ${y+19}v${h-20}" fill="none" stroke="${fg}" stroke-opacity=".55" stroke-width=".35"/>${buttons(5,47,y+23.7,5.9,.73)}
      <rect x="96" y="${b-9}" width="17" height="3.8" rx=".4" fill="#161719" stroke="#777" stroke-width=".25"/><rect x="97" y="${b-8.3}" width="4" height="2" fill="#08090a" stroke="#777" stroke-width=".2"/>${port(104,b-7.3,.8)}<rect x="108" y="${b-8.3}" width="4" height="2" rx=".3" fill="#08090a" stroke="#777" stroke-width=".2"/>`}
      <circle cx="11" cy="${b-7}" r="2.5" fill="url(#ID-pi-dark)" stroke="#828589" stroke-width=".4"/><circle cx="11" cy="${b-7}" r="1.75" class="pi-ind" fill="#555"/>${name.endsWith("305") ? `${port(19,b-6.8,1.45)}${port(24,b-6.8,.9)}`:""}`}
    <text class="pi-cue" x="60" y="${y-4}" text-anchor="middle" font-size="3.2">●</text>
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

SVG.av_receiver = (c) => piAvView(c) || denonView(c?.model) || `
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
