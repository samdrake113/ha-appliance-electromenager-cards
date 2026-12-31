SVG.ac_split = () => `
<defs>${DEFS}
<radialGradient id="ID-acheat" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ff9a4a" stop-opacity=".45"/><stop offset=".6" stop-color="#ff7a2e" stop-opacity=".15"/><stop offset="1" stop-color="#ff7a2e" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-split" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef1f4"/><stop offset="1" stop-color="#cfd5db"/></linearGradient></defs>
<ellipse class="ac-warm" cx="60" cy="98" rx="54" ry="30" fill="url(#ID-acheat)"/>
<g class="ac-waves"><path d="M30 122q4-4 0-8t0-8"/><path d="M60 126q4-4 0-8t0-8"/><path d="M90 122q4-4 0-8t0-8"/></g>
<g class="ac-air">
  <path d="M22 84q-6 14 0 26t-2 22"/><path d="M40 84q-4 14 2 26t0 22"/><path d="M60 84q-3 14 3 26t-1 22"/>
  <path d="M80 84q-2 14 4 26t0 22"/><path d="M98 84q0 14 6 26t2 22"/>
</g>
<g class="ac-drops"><circle cx="34" cy="90" r="1.3"/><circle cx="56" cy="92" r="1.3"/><circle cx="76" cy="90" r="1.3"/><circle cx="92" cy="93" r="1.3"/></g>
<path d="M6 54q0-10 10-10h88q10 0 10 10v18q0 6-6 8h-96q-6-2-6-8z" fill="url(#ID-split)" stroke="#aab2ba" stroke-width=".7"/>
<path d="M14 48h92" stroke="#c4cbd2" stroke-width=".6"/>
<path d="M16 51h88M16 53.5h88" stroke="#d7dce1" stroke-width=".5"/>
<path d="M10 70h100" stroke="#fff" stroke-opacity=".9" stroke-width="1"/>
<rect class="ac-slot" x="12" y="73.5" width="96" height="5" rx="2.5" fill="#2a2f35"/>
<g class="ac-flap"><path d="M12 74.5h96q0 4.5-4 5h-88q-4-.5-4-5z" fill="#f2f4f6" stroke="#aab2ba" stroke-width=".5"/></g>
<rect x="80" y="56" width="30" height="14" rx="2.5" fill="#0c1720" opacity=".9"/>
<text class="lcd" x="95" y="63.4" text-anchor="middle">OFF</text>
<g class="ac-ico ico-cool" transform="translate(-9 3)" stroke="#4fc3f7" stroke-width=".9" stroke-linecap="round"><path d="M78 59v8M74.5 61l7 4M74.5 65l7-4"/></g>
<g class="ac-ico ico-heat" transform="translate(-9 3)"><circle cx="78" cy="63" r="2" fill="#ff8a3d"/><path d="M78 58.6v1.2M78 66.2v1.2M73.6 63h1.2M81.2 63h1.2M74.9 59.9l.8.8M80.3 65.3l.8.8M74.9 66.1l.8-.8M80.3 60.7l.8-.8" stroke="#ff8a3d" stroke-width=".8" stroke-linecap="round"/></g>
<g class="ac-ico ico-dry" transform="translate(-9 3)"><path d="M78 59q-3 4-3 5.6a3 3 0 0 0 6 0q0-1.6-3-5.6z" fill="#7fd6c0"/></g>
<g class="ac-ico ico-fan" transform="translate(-9 3)" stroke="#cfd6dd" stroke-width="1" stroke-linecap="round" fill="none"><path d="M78 63q-3-4 0-4.5M78 63q4-1 3.5 2.4M78 63q-1 4-4 2"/></g>
<circle class="led l1" cx="18" cy="64" r="1.1"/>`;

// Non-LG climate range. Individual finishes match the published fascia options.
const CC_SPLITS = {
  daikin_cora: ['Daikin Cora FTXM (white)', 'cora', '#f6f8fa', '#cfd4da'],
  daikin_airbase_fdya: ['Daikin AirBase FDYA ducted unit', 'duct', '#aeb8be', '#7f8a92'],
  mitsubishi_msz_ap: ['Mitsubishi Electric MSZ-AP (white)', 'ap', '#f6f7f9', '#d4d9dd'],
  mitsubishi_msz_ay: ['Mitsubishi Electric MSZ-AY (white)', 'ay', '#f6f7f9', '#d4d9dd'],
  mitsubishi_msz_ln_pearl_white: ['Mitsubishi Electric MSZ-LN Pearl White', 'ln', '#f8f8f3', '#dadad8'],
  mitsubishi_msz_ln_natural_white: ['Mitsubishi Electric MSZ-LN Natural White', 'ln', '#eeece4', '#c9c7c2'],
  mitsubishi_msz_ln_onyx_black: ['Mitsubishi Electric MSZ-LN Onyx Black', 'ln', '#282b30', '#111215'],
  mitsubishi_msz_ln_ruby_red: ['Mitsubishi Electric MSZ-LN Ruby Red', 'ln', '#a8313b', '#571319'],
  mitsubishi_msz_ef_white: ['Mitsubishi Electric MSZ-EF Zen White', 'ef', '#f4f5f7', '#cfd5db'],
  mitsubishi_msz_ef_silver: ['Mitsubishi Electric MSZ-EF Zen Silver', 'ef', '#b9bfc3', '#828a90'],
  mitsubishi_msz_ef_black: ['Mitsubishi Electric MSZ-EF Zen Black', 'ef', '#363a3e', '#1a1c1d'],
  mitsubishi_slz_m: ['Mitsubishi Electric SLZ-M four-way cassette', 'cassette', '#f5f6f7', '#d7dbde'],
};
const ccSplitModel = c => Object.hasOwn(CC_SPLITS, c.model) ? CC_SPLITS[c.model] : null;
const ccSplitOptions = () => Object.entries(CC_SPLITS).map(([value, [label]]) => ({ value, label }));
const ccSplitOriginal = SVG.ac_split;
SVG.ac_split = c => {
  const m = ccSplitModel(c || {}); if (!m) return ccSplitOriginal(c);
  const [label, shape, front, shade] = m;
  const brand = label.startsWith('Daikin') ? 'DAIKIN' : 'MITSUBISHI ELECTRIC';
  const cassette = shape === 'cassette', duct = shape === 'duct';
  return `<defs>${DEFS}<linearGradient id="ID-ccfront" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${front}"/><stop offset=".62" stop-color="${front}"/><stop offset="1" stop-color="${shade}"/></linearGradient></defs>
  <g class="cc-split" data-model="${c.model}" role="img" aria-label="${label}">
  ${cassette ? `<g class="cc-cassette"><rect x="19" y="29" width="82" height="82" rx="2" fill="url(#ID-ccfront)" stroke="#aab2ba"/><rect x="26" y="36" width="68" height="68" fill="#dde1e4" stroke="#b9c0c5"/><rect x="38" y="48" width="44" height="44" rx="2" fill="#d1d7db" stroke="#a9b1b8"/><g stroke="#9ca5ad" stroke-width=".55">${Array.from({length:12},(_,i)=>`<path d="M40 ${50+i*3.6}h40M${40+i*3.6} 50v40"/>`).join('')}</g>${[0,90,180,270].map(a=>`<g transform="rotate(${a} 60 70)"><rect x="33" y="33" width="54" height="8" rx="1.5" fill="#252a31"/><rect class="cc-cassette-flap" x="33" y="33" width="54" height="8" rx="1.5" fill="${front}" stroke="#b8bfc3"/><g class="cc-cassette-air"><path d="M43 32 40 13M60 32V10M77 32 80 13"/></g></g>`).join('')}<circle class="led l1" cx="91" cy="98" r="1.3"/></g>` : duct ? `<path d="M8 49 23 37H108L114 45V84L101 93H8Z" fill="#a4acb4" stroke="#737e88"/><path d="M8 49H101L114 45M101 49V93" stroke="#7d8991" fill="none"/><rect x="17" y="54" width="75" height="32" rx="1" fill="#4c5660"/><g stroke="#c0cad0" stroke-width="1.1">${Array.from({length:9},(_,i)=>`<path d="M20 ${56+i*3.3}h69"/>`).join('')}</g><rect x="98" y="59" width="9" height="18" fill="#74828c"/><g class="ac-air"><path d="M29 86Q20 102 28 119M54 86Q45 102 53 119M79 86Q70 102 78 119"/></g>` : `
    <path d="${shape==='ln'?'M5 45Q5 40 10 39H110Q115 40 115 45V74Q114 83 107 83H13Q6 83 5 74Z':shape==='ef'?'M6 45H114V79H6Q3 77 3 73V49Z':shape==='cora'?'M6 49Q6 40 18 40H102Q114 40 114 49L111 72Q109 80 101 82H19Q10 81 8 72Z':'M6 47Q6 42 14 42H106Q114 42 114 47V74Q112 81 106 82H14Q8 81 6 74Z'}" fill="url(#ID-ccfront)" stroke="${shade}" stroke-width=".85"/>
    ${shape==='ln'?`<path d="M6 46Q60 41 114 46M8 72H112" stroke="#fff" opacity=".4" fill="none"/>`:shape==='ef'?'<path d="M6 46H114M8 70H112" stroke="#fff" opacity=".5"/>':shape==='ay'?'<path d="M11 50Q60 47 109 50M8 70H112" stroke="#e7e9eb" fill="none"/>':'<path d="M15 48H105M10 71H110" stroke="#e4e7e9" fill="none"/>'}
    <rect class="ac-slot" x="12" y="73.5" width="96" height="5" rx="2" fill="#232830"/>
    <g class="ac-flap"><path d="M12 74H108V79H12Z" fill="${front}" stroke="${shade}" stroke-width=".6"/>${shape==='ln'||shape==='ap'?`<path d="M13 77H107" stroke="${shade}" stroke-width=".65"/>`:''}</g>
    <text x="60" y="57" font-size="${shape==='cora'?4:2.9}" font-family="sans-serif" text-anchor="middle" fill="${shape==='ln'&&c.model.endsWith('red')||c.model.endsWith('black')?'#e7e8ec':'#69717a'}">${brand}</text>
    ${shape==='ln'?'<rect x="99" y="66" width="7" height="4.5" rx="1.3" fill="#3c4045"/>':''}<circle class="led l1" cx="103" cy="61" r="1.2"/>
    <g class="ac-air"><path d="M22 84Q13 104 23 127M41 84Q34 104 42 127M60 84V127M79 84Q86 104 78 127M98 84Q107 104 97 127"/></g>
    <g class="ac-drops"><circle cx="32" cy="89" r="1.4"/><circle cx="55" cy="88" r="1.4"/><circle cx="78" cy="89" r="1.4"/></g>`}
  </g>`;
};
