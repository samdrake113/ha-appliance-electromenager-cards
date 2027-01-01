/* Original, source-verified Gaggenau UK Home Connect fronts. The small stroke below the
   portrait represents reported operation/local-control state only, not a real status lamp.
   Physical glass/control panel stays neutral; no implied fan, heat, steam or coffee flow. */
const gagDefs = m => {
  const pal = ({
    anthracite: ["#11161a","#4e565d","#20272c"], metallic:["#5b6368","#c2c6c8","#737b7f"],
    silver:["#abb0b3","#f1f3f3","#b8bec1"], steel:["#70777d","#e9ecec","#9ca3a6"],
    black_glass:["#191e24","#393d43","#080d13"], steel_frame:["#191e24","#373d43","#070b12"],
    panel:["#a1a6a9","#e1e2de","#aab0b3"],
  })[m.finish];
  return `<defs>${DEFS}
  <linearGradient id="ID-gg-sur" x2="1" y2=".12"><stop stop-color="${pal[0]}"/><stop offset=".16" stop-color="${pal[1]}"/><stop offset=".67" stop-color="${pal[1]}"/><stop offset="1" stop-color="${pal[2]}"/></linearGradient>
  <linearGradient id="ID-gg-steel"><stop stop-color="#5b6268"/><stop offset=".12" stop-color="#eef0ee"/><stop offset=".45" stop-color="#a9b0b4"/><stop offset=".78" stop-color="#edf0f0"/><stop offset="1" stop-color="#60686d"/></linearGradient>
  <linearGradient id="ID-gg-glass" x2=".9" y2="1"><stop stop-color="#13171c"/><stop offset=".5" stop-color="#262d34"/><stop offset=".51" stop-color="#393f45"/><stop offset="1" stop-color="#11181c"/></linearGradient>
  <linearGradient id="ID-gg-steam" x2="1" y2=".2"><stop stop-color="#636d72"/><stop offset=".45" stop-color="#aeb6ba"/><stop offset="1" stop-color="#515c65"/></linearGradient>
  <linearGradient id="ID-gg-dark" x2="0" y2="1"><stop stop-color="#343a3f"/><stop offset="1" stop-color="#14171a"/></linearGradient>
  <radialGradient id="ID-gg-knob"><stop stop-color="#f3f5f5"/><stop offset=".7" stop-color="#b4b9bc"/><stop offset=".84" stop-color="#f0f1ef"/><stop offset="1" stop-color="#62686d"/></radialGradient>
  </defs>`;
};
const gagPanel=(top=14)=>`<g transform="translate(0 ${top})">
  <rect x="46" y="0" width="28" height="26" rx=".3" fill="#252a2f" stroke="#5f666a" stroke-width=".65"/>
  <rect x="50" y="3.5" width="20" height="10.5" rx=".5" fill="#14191e" stroke="#515a5e" stroke-width=".5"/>
  <path d="M52 5.1h16" stroke="#6e777a" opacity=".35" stroke-width=".45"/>
  <circle cx="52" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  <circle cx="68" cy="20" r="4" fill="url(#ID-gg-knob)" stroke="#737a7e" stroke-width=".45"/>
  </g>`;
const gagPortrait = m => {
  const compact = m.size === "compact", wide = m.size === "wide", w=wide ? 112 : 102, h=compact ? 78 : wide ? 100 : 104;
  const x=(120-w)/2, y=(136-h)/2, bottom=y+h, panelY=y+1, cx=60;
  const isCoffee=m.kind==="coffee_maker", isSteam=m.layout==="steam", frame=m.series===400 && m.finish==="steel";
  const wx=frame ? x+13 : x+22, ww=120-2*wx, wy=panelY+30, wh=isCoffee?25:compact?30:53;
  const hx=m.hinge==="left"?x+w-4.2:x+4.2;
  const logo=m.finish==="anthracite"?"#90999f":"#50595e";
  return `${gagDefs(m)}<g class="gaggenau-front" data-gg-sku="${m.sku}" data-gg-finish="${m.finish}" data-gg-hinge="${m.hinge}" data-gg-size="${m.size}">
  <ellipse cx="60" cy="${bottom+2}" rx="${w*.47}" ry="2.7" fill="#11171c" opacity=".22"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".5" fill="url(#ID-gg-sur)" stroke="#555d62" stroke-width=".7"/>
  <path d="M${x+1} ${y+1}h${w-2} M${x+1} ${bottom-1}h${w-2}" stroke="#f3f4f4" opacity=".35" stroke-width=".45"/>
  ${m.series===200&&!isCoffee?`<rect x="${x}" y="${bottom-3}" width="${w}" height="2.7" fill="#242a2d"/><path d="M${x+3} ${bottom-2}h${w-6}" stroke="#697177" stroke-width=".4" stroke-dasharray="3 2"/>`:""}
  ${gagPanel(panelY)}
  ${isCoffee ? `
   <rect x="${x+10}" y="${wy-1}" width="${w-20}" height="${wh+13}" rx="1.1" fill="${frame?"url(#ID-gg-steel)":"#10161b"}" stroke="#4b555c" stroke-width=".6"/>
   <path d="M${x+14} ${wy+1}h${w-28}v${wh+8}h-${w-28}z" fill="${frame?"url(#ID-gg-sur)":"url(#ID-gg-dark)"}"/>
   <path d="M${x+15} ${wy+1}v${wh+8}m${w-30} -${wh+8}v${wh+8}" stroke="#80898d" opacity=".4"/>
   <rect x="47" y="${wy+1}" width="26" height="16.5" rx="1.6" fill="${frame?"url(#ID-gg-steel)":"#2e353a"}" stroke="#171b1e" stroke-width=".55"/>
   <rect x="51" y="${wy+15}" width="18" height="3.5" rx="1" fill="#acb1b5"/><circle cx="55" cy="${wy+18.5}" r=".8" fill="#1b2024"/><circle cx="65" cy="${wy+18.5}" r=".8" fill="#1b2024"/>
   <rect x="57.5" y="${wy+18}" width="5" height="13" rx="1.1" fill="${frame?"#aab3b7":"#333b40"}" stroke="#585f62" stroke-width=".5"/>
   <path d="M${x+14} ${wy+wh+5}h${w-28}l5 5h-${w-38}z" fill="url(#ID-gg-steel)"/>
   ${Array.from({length:12},(_,i)=>`<path d="M${x+20+i*(w-40)/11} ${wy+wh+6}v3" stroke="#22282c" stroke-width=".5"/>`).join("")}
  ` : `
   ${frame?`<rect x="${wx}" y="${wy-1}" width="${ww}" height="${wh+2}" fill="url(#ID-gg-steel)" stroke="#737a7e" stroke-width=".6"/>`:""}
   <rect x="${frame?wx+7:wx}" y="${wy}" width="${frame?ww-14:ww}" height="${wh}" fill="${isSteam?"url(#ID-gg-steam)":"url(#ID-gg-glass)"}" stroke="#171c21" stroke-width=".6"/>
   ${!isSteam?`<circle cx="60" cy="${wy+wh*.49}" r="10.3" fill="#151a1e" stroke="#586168" stroke-width=".5" opacity=".67"/>
   ${Array.from({length:12},(_,i)=>`<path d="M60 ${wy+wh*.49-1}v-8q2.5 2.5 2.6 6.5z" fill="#626c74" opacity=".3" transform="rotate(${i*30} 60 ${wy+wh*.49})"/>`).join("")}`:""}
   ${Array.from({length:3},(_,i)=>`<path d="M${(frame?wx+9:wx+2)} ${wy+wh-6-i*4}h${(frame?ww-18:ww-4)}" stroke="#858f92" stroke-opacity=".32" stroke-width=".45"/>`).join("")}
   <path d="M${frame?wx+8:wx+1} ${wy+1}h${frame?ww-16:ww-2}" stroke="#bac4c8" stroke-opacity=".25" stroke-width=".5"/>
   ${m.series===200?`<rect x="${hx-1}" y="${wy+1}" width="2.6" height="${wh}" rx="1.2" fill="url(#ID-gg-steel)" stroke="#6e7479" stroke-width=".45"/>`:""}
  `}
  <text x="${cx}" y="${bottom-7}" font-size="2.5" font-family="Arial,sans-serif" text-anchor="middle" font-weight="600" fill="${logo}">GAGGENAU</text>
  <path class="gg-phase" d="M25 ${Math.min(137,bottom+7)}h70"/>
  </g>`;
};
const gagHob = m => {
  const w=110, h=Number(m.size)===60?88:Number(m.size)===70?78:Number(m.size)===80?68:62, x=5, y=(126-h)/2, frame=m.finish==="steel_frame", bottom=y+h, full=m.layout==="full";
  // Near-front plan shows the glass layout and a separate thin front edge; no live zone highlights.
  const zones = full ? `<path d="M17 ${y+13}h86M17 ${bottom-13}h86" stroke="#383e43" opacity=".65" fill="none" stroke-width=".6"/>` :
  m.layout==="circle" ? (m.size==="90" ? `<circle cx="60" cy="${y+h*.43}" r="${h*.31}" fill="none" stroke="#626b70" stroke-opacity=".36" stroke-width=".55"/><path d="M15 ${y+12}h18m-18 ${h-30}h18M87 ${y+12}h18m-18 ${h-30}h18" stroke="#596068" stroke-opacity=".5" stroke-width=".65"/>` :
      m.sku==="CI282101" ? `<path d="M15 ${y+12}h30v${h-24}H15" stroke="#596268" fill="none" stroke-width=".6"/><circle cx="75" cy="${y+22}" r="19" fill="none" stroke="#697078" stroke-width=".55"/><circle cx="98" cy="${bottom-19}" r="9" fill="none" stroke="#697078" stroke-width=".55"/>` :
      `<circle cx="29" cy="${y+17}" r="12" fill="none" stroke="#596068" stroke-width=".55"/><circle cx="29" cy="${bottom-18}" r="14" fill="none" stroke="#596068" stroke-width=".55"/><circle cx="64" cy="${y+30}" r="20" fill="none" stroke="#596068" stroke-width=".55"/>`) :
  `<path d="M13 ${y+12}h34m-34 ${h-24}h34M73 ${y+12}h34m-34 ${h-24}h34M13 ${y+h/2}h34m26 0h34" stroke="#5b626b" stroke-opacity=".5" stroke-width=".6"/>`;
  return `${gagDefs(m)}<g class="gaggenau-front gg-hob" data-gg-sku="${m.sku}" data-gg-finish="${m.finish}" data-gg-size="${m.size}">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4" fill="${frame?"url(#ID-gg-steel)":"#11161b"}" stroke="#747d82" stroke-width=".55"/>
    <rect x="${x+(frame?3:1)}" y="${y+(frame?3:1)}" width="${w-(frame?6:2)}" height="${h-(frame?6:2)}" rx=".7" fill="url(#ID-gg-glass)"/>
    ${zones}
    ${full?`<rect x="46" y="${bottom-13}" width="28" height="10" rx="1" fill="#11171b" stroke="#545b60" stroke-width=".5"/>`:`<circle cx="60" cy="${bottom-9.4}" r="4.5" fill="url(#ID-gg-knob)" stroke="#525c64" stroke-width=".55"/><path d="M22 ${bottom-7}h26m24 0h26" stroke="#737d83" stroke-width=".5" stroke-dasharray="1 2"/>`}
    <path d="M${x+2} ${bottom}h${w-4}v3H${x+2}z" fill="${frame?"url(#ID-gg-steel)":"#20262b"}" stroke="#49545d" stroke-width=".4"/>
    <path class="gg-phase" d="M25 ${bottom+9}h70"/>
  </g>`;
};
const gagDishwasher = m => `${gagDefs(m)}<g class="gaggenau-front gg-dishwasher" data-gg-sku="${m.sku}" data-gg-finish="panel" data-gg-size="integrated">
  <ellipse cx="60" cy="130" rx="45" ry="3" fill="#22282e" opacity=".2"/>
  <rect x="18" y="12" width="84" height="114" rx="1" fill="url(#ID-gg-steel)" stroke="#667076" stroke-width=".7"/>
  <g class="gg-dw-shut"><rect x="20" y="15" width="80" height="108" rx=".7" fill="url(#ID-gg-sur)" stroke="#969d9f" stroke-width=".6"/>
  ${m.layout==="handle"?`<rect x="30" y="23" width="60" height="3.4" rx="1.1" fill="url(#ID-gg-steel)" stroke="#6c7376" stroke-width=".45"/>`:""}<path d="M20 121H100" stroke="#5e656a" opacity=".43" stroke-width=".65"/></g>
  <g class="gg-dw-open">
   <rect x="22" y="16" width="76" height="82" rx="3" fill="url(#ID-gg-dark)" stroke="#888e91" stroke-width="1.3"/>
   <rect x="25" y="19" width="70" height="75" rx="2" fill="url(#ID-gg-steel)" opacity=".68"/>
   <path d="M29 22v70m62-70v70M32 23l4 5v61M88 23l-4 5v61" fill="none" stroke="#f1f2f1" stroke-opacity=".5" stroke-width="1"/>
   <path d="M32 26H88L92 30H28Z" fill="url(#ID-gg-steel)" stroke="#566168" stroke-width=".55"/>
   <path d="M30 30H90v8H30z" fill="#3c444a" stroke="#858c8e" stroke-width=".6"/>
   ${Array.from({length:18},(_,n)=>`<path d="M${31+n*3.35} 31v6" stroke="#b1b8bc" stroke-width=".48"/>`).join("")}
   <path d="M30 34H90" stroke="#d0d6d8" stroke-width=".55"/>
   ${[47,73].map((v,i)=>`<path d="M31 ${v-5}h58l4 6H27Z" fill="#4d585e" stroke="#a2a9ac" stroke-width=".5"/>
    <path d="M27 ${v+1}h66v${i?15:12}H27Z" fill="#1f282d" stroke="#92999f" stroke-width=".7"/>
    ${Array.from({length:16},(_,n)=>`<path d="M${29+n*4.1} ${v+2}v${i?12:9}m0 -8l2 2" stroke="#aeb5b8" stroke-width=".6" fill="none"/>`).join("")}
    <path d="M27 ${v+6}H93M27 ${v+(i?13:10)}H93" stroke="#949fa4" stroke-width=".75"/>
    <rect x="51" y="${v+3}" width="18" height="2.5" rx=".8" fill="#8b959b" stroke="#414a50" stroke-width=".45"/>`).join("")}
   <path d="M23 99H97L106 123H14Z" fill="url(#ID-gg-steel)" stroke="#5e676e" stroke-width=".65"/>
   <path d="M31 102H89L97 117H23Z" fill="#555f65" stroke="#b4bdc0" stroke-width=".6"/>
   <rect x="68" y="108" width="10" height="6" rx="1" fill="#737f85" stroke="#d0d4d5" stroke-width=".6"/>
   <path d="M18 119H102v5H18z" fill="url(#ID-gg-dark)"/><rect x="48" y="120" width="24" height="3" fill="#151a1e" />
   ${Array.from({length:8},(_,n)=>`<circle cx="${24+n*2.8}" cy="121.3" r=".55" fill="#aeb8bb"/><circle cx="${76+n*2.8}" cy="121.3" r=".55" fill="#aeb8bb"/>`).join("")}
  </g>
  <path class="gg-phase" d="M25 137h70"/>
  </g>`;
for (const kind of ["oven","coffee_maker","hob","dishwasher"]) {
  const prior=SVG[kind];
  SVG[kind]=c=>{const m=gagModel(kind,c);return m ? kind==="hob"?gagHob(m):kind==="dishwasher"?gagDishwasher(m):gagPortrait(m) : prior(c);};
}
