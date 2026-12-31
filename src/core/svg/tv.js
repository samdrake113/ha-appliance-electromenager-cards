/* style de télé : murale (défaut, rien autour), sur pied central, sur deux pieds */
const tvStyle = (c) => ({ wall: "wall", mural: "wall", stand: "stand", pied: "stand", base: "stand", feet: "feet", pieds: "feet", legs: "feet" }[String(c?.style || "wall").toLowerCase()] || "wall");
const TV_STAND = {
  wall: "",
  // pied central trapézoïdal
  stand: `
<ellipse cx="60" cy="113.5" rx="30" ry="2.6" fill="url(#ID-shadow)"/>
<rect x="53" y="102" width="14" height="7" fill="#15181d"/>
<path d="M40 113l5-5h30l5 5z" fill="#0b0d10" stroke="#2c3138" stroke-width=".5"/>
<path d="M45 108h30" stroke="#fff" stroke-opacity=".18" stroke-width=".6"/>`,
  // deux pieds inclinés aux extrémités
  feet: `
<ellipse cx="60" cy="108.5" rx="46" ry="2.4" fill="url(#ID-shadow)"/>
<path d="M13 102l-5 5.6q-.8 1 .5 1h10.5q1.5 0 2-1l3.5-5.6z" fill="#0b0d10" stroke="#2c3138" stroke-width=".5"/>
<path d="M107 102l5 5.6q.8 1-.5 1h-10.5q-1.5 0-2-1l-3.5-5.6z" fill="#0b0d10" stroke="#2c3138" stroke-width=".5"/>`,
};

/* Ambilight (#1100) : halo continu derrière la télé, sur 3 côtés ou 4 (ambilight_sides). Trois jeux de couleurs, repris de l'écran animé, se
 * fondent l'un dans l'autre au rythme de la rangée de tuiles ; ambilight_mode: light = un seul halo, à la couleur de l'entité.
 * Le halo est calculé une fois dans une petite image (somme de la lumière de LED réparties sur le contour) : dégradé lisse, sans bosses ni
 * filtre de flou à recalculer à chaque image sur une tablette murale. */
const AMBI_COLORS = [ // du bas gauche au bas droit en passant par le haut (9), puis retour par le bas (3)
  ["#2fa79c", "#2389c9", "#3f6be0", "#6a4fe0", "#9a4fdc", "#d9569a", "#ff8a4a", "#ffb04a", "#e8705a", "#a55cd6", "#5b7cfa", "#3f9bd0"],
  ["#5b7cfa", "#7a55e6", "#b04fd6", "#e0568e", "#ff8a5a", "#ffb35c", "#e8b04a", "#6fb86a", "#2fae9c", "#2f9bc9", "#5b7cfa", "#6a68ee"],
  ["#e8705a", "#e0568e", "#b04fd6", "#6a5ae6", "#3f86ea", "#29aed0", "#3f8fe8", "#6a5ae6", "#9a4fdc", "#d9569a", "#f08a5a", "#f0a04a"],
];
const AMBI_BOX = [-34, 2, 188, 135], AMBI_REACH = 34, AMBI_CACHE = {};
const tvHalo = (set, four) => {
  const key = `${set}-${four}`; if (AMBI_CACHE[key]) return AMBI_CACHE[key];
  const [bx, by, bw, bh] = AMBI_BOX, W = 94, H = 68, x1 = 4, y1 = 38, x2 = 116, y2 = 101;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext && cv.getContext("2d"); if (!g) return "";
  const rgb = set < 0 ? null : AMBI_COLORS[set].map((h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)));
  // LED tous les 4 environ : gauche (de bas en haut), haut, droite, puis bas ; couleur interpolée entre les couleurs clés
  const leds = [], up = 2 * (y2 - y1) + (x2 - x1), low = x2 - x1;
  const mix = (t, from, n) => { const f = t * (n - 1), k = Math.min(n - 2, Math.floor(f)), u = f - k, a = rgb[(from + k) % 12], b = rgb[(from + k + 1) % 12]; return a.map((v, q) => v + (b[q] - v) * u); };
  for (let d = 0; d <= up; d += 4) leds.push([...(d < y2 - y1 ? [x1, y2 - d] : d < y2 - y1 + low ? [x1 + d - (y2 - y1), y1] : [x2, y1 + d - (y2 - y1) - low]), rgb ? mix(d / up, 0, 9) : [255, 255, 255]]);
  if (four) for (let d = 4; d < low; d += 4) leds.push([x2 - d, y2, rgb ? mix(d / low, 8, 5) : [255, 255, 255]]);
  const im = g.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = bx + ((i + .5) * bw) / W, y = by + ((j + .5) * bh) / H;
    let l = 0, sw = 0; const col = [0, 0, 0];
    for (const [lx, ly, c] of leds) {
      const r2 = (x - lx) ** 2 + (y - ly) ** 2, w = Math.exp(-r2 / 500); l += .75 * Math.exp(-r2 / 150) + .16 * Math.exp(-r2 / 700); sw += w;
      for (let q = 0; q < 3; q++) col[q] += c[q] * w;
    }
    // s'éteint complètement avant le bord de l'image
    const dist = Math.hypot(Math.max(x1 - x, 0, x - x2), Math.max(y1 - y, 0, y - y2)), f = Math.max(0, 1 - dist / AMBI_REACH), k = (j * W + i) * 4;
    for (let q = 0; q < 3; q++) im.data[k + q] = sw > 1e-6 ? col[q] / sw : 0;
    im.data[k + 3] = 255 * .92 * (1 - Math.exp(-l / 3.2)) * f * f * (3 - 2 * f);
  }
  g.putImageData(im, 0, 0);
  return (AMBI_CACHE[key] = cv.toDataURL("image/png"));
};
const tvAmbi = (c) => {
  if (!c || !c.ambilight || typeof document === "undefined") return "";
  const four = String(c.ambilight_sides) === "4", box = `x="${AMBI_BOX[0]}" y="${AMBI_BOX[1]}" width="${AMBI_BOX[2]}" height="${AMBI_BOX[3]}"`;
  const img = (n, cls) => `<image${cls ? ` class="${cls}"` : ""} ${box} preserveAspectRatio="none" href="${tvHalo(n, four)}"/>`;
  if (c.ambilight_mode === "light") return `<g class="tv-ambi own"><mask id="ID-ambi" style="mask-type:alpha" maskUnits="userSpaceOnUse" ${box}>${img(-1)}</mask><rect class="tv-am-own" ${box} mask="url(#ID-ambi)"/></g>`;
  return `<g class="tv-ambi">${AMBI_COLORS.map((_, n) => img(n, `tv-am tv-am${n}`)).join("")}</g>`;
};

/* Regional representative model families. Display geometry normalized to the existing card coordinates, not screen inches.
   Frame colours are interchangeable cosmetic bezels, not states. */
const TV_AV_RANGE = {
  samsung_frame: ["Samsung The Frame", "frame", ["black","brown","teak","white","sand_gold"], "wall"],
  samsung_frame_pro: ["Samsung The Frame Pro", "framepro", ["black","brown","teak","white","sand_gold"], "wall"],
  samsung_serif: ["Samsung The Serif", "serif", ["white","ivy_green"], "feet"],
  samsung_terrace: ["Samsung The Terrace", "terrace", ["black"], "wall"],
  samsung_sero: ["Samsung The Sero", "sero", ["navy_blue"], "stand"],
  samsung_qn90f: ["Samsung QN90F (2025)", "thin", ["black"], "stand"],
  samsung_qn80f: ["Samsung QN80F (2025)", "thin", ["silver","black"], "stand"],
  samsung_s90f: ["Samsung S90F (2025)", "thin", ["black"], "stand"],
  samsung_s95f: ["Samsung S95F (2025)", "thin", ["black"], "stand"],
  sony_bravia_a80l: ["Sony BRAVIA A80L (2023)", "sony", ["black"], "feet"],
  sony_bravia_a95l: ["Sony BRAVIA A95L (2023)", "sony", ["black"], "feet"],
  sony_bravia_3: ["Sony BRAVIA 3 (2024)", "sony", ["black"], "feet"],
  sony_bravia_7: ["Sony BRAVIA 7 (2024)", "sony", ["dark_silver"], "feet"],
  sony_bravia_8: ["Sony BRAVIA 8 (2024)", "sony", ["black"], "feet"],
  sony_bravia_9: ["Sony BRAVIA 9 (2024)", "sony", ["dark_silver"], "feet"],
  tcl_c6k: ["TCL C6K (UK Google TV)", "tcl", ["black"], "feet"],
  tcl_c7k: ["TCL C7K (UK Google TV)", "tcl", ["black"], "stand"],
  tcl_c855k: ["TCL C855K (UK Google TV)", "tcl", ["black"], "stand"],
  tcl_roku_6_2018: ["TCL R617 / R613 (US Roku TV)", "tcl_roku", ["black"], "feet"],
};
const tvAvRange = c => Object.hasOwn(TV_AV_RANGE,c?.model) ? TV_AV_RANGE[c.model] : null;
const tvAvView = c => {
  const v=tvAvRange(c); if(!v) return "";
  const [label, shape, finishes, stand]=v, f=finishes.includes(c.finish)?c.finish:finishes[0],
    colors={black:"#24272a",brown:"#70432f",teak:"#b38a55",white:"#edece7",sand_gold:"#c3aa83",ivy_green:"#52634e",navy_blue:"#25364c",silver:"#777c81",dark_silver:"#51565a"},
    col=colors[f], frame=shape.startsWith("frame"), serif=shape==="serif", terrace=shape==="terrace", sero=shape==="sero", narrow=shape==="thin",
    support=tvStyle({...c,style:c.style||stand});
  const holster=serif&&support==="feet"?`<path d="M10 104l-5 24h2l8-24m91 0l8 24h2l-5-24" fill="${col}" stroke="#777" stroke-width=".5"/>`:
    sero&&support==="stand"?`<rect x="17" y="98" width="86" height="27" rx="1" fill="${col}"/><rect x="19" y="101" width="82" height="22" fill="url(#ID-avtv-mesh)"/>`:TV_STAND[support];
  return `<defs>${DEFS}<clipPath id="ID-avtv-screen"><rect x="4" y="38" width="112" height="63" rx=".4"/></clipPath>
  <linearGradient id="ID-avtv-panel" x2="1" y2="1"><stop stop-color="#18222b"/><stop offset=".5" stop-color="#0b0d12"/><stop offset="1" stop-color="#20272b"/></linearGradient>
  <linearGradient id="ID-avtv-play" x2="1" y2="1"><stop stop-color="#305975"/><stop offset=".5" stop-color="#323c68"/><stop offset="1" stop-color="#141b23"/></linearGradient>
  <pattern id="ID-avtv-mesh" width="1.4" height="1.4" patternUnits="userSpaceOnUse"><rect width="1.4" height="1.4" fill="${col}"/><circle cx=".7" cy=".7" r=".35" fill="#777"/></pattern></defs>
  <g class="av-tv-range m-${c.model} f-${f}"><title>${label}</title>
   ${tvAmbi(c)}${holster}
   ${serif ? `<path d="M0 31h120v5h-2v67h2v5H0v-5h2V36H0z" fill="${col}" stroke="#777" stroke-width=".55"/>` :
     `<rect x="${frame||terrace?0:narrow?3:2}" y="${frame||terrace?34:narrow?37:36}" width="${frame||terrace?120:narrow?114:116}" height="${frame||terrace?71:narrow?65:67}" rx="${narrow?.4:1}" fill="${col}" stroke="#737679" stroke-width=".6"/>`}
   ${frame?'<path d="M1 35h118M1 104h118M1 35v69M119 35v69" stroke="#fff" stroke-opacity=".3" stroke-width=".55"/>':''}
   ${shape==="framepro"?'<rect x="96" y="112" width="21" height="4.8" rx="1" fill="#202226" stroke="#64676b" stroke-width=".45"/>':''}
   <rect x="4" y="38" width="112" height="63" rx=".4" fill="url(#ID-avtv-panel)"/>
   <g clip-path="url(#ID-avtv-screen)">
    <g class="tv-content">
     <rect x="4" y="38" width="112" height="63" fill="url(#ID-avtv-play)"/>
     <g class="av-tv-scene"><circle class="av-tv-light" cx="91" cy="55" r="14" fill="#ffb77c" opacity=".7"/><path d="M4 91L34 59l22 19 16-9 44 27v5H4z" fill="#152735"/><path d="M4 94l36-16 27 15 24-9 25 12v5H4z" fill="#33475d"/></g>
     <g class="av-tv-pause" fill="#fff"><circle cx="60" cy="69.5" r="11" fill="#172331" opacity=".75"/><rect x="55" y="64" width="3.5" height="11" rx=".6"/><rect x="61.5" y="64" width="3.5" height="11" rx=".6"/></g>
     <circle class="av-tv-buffer" cx="60" cy="69.5" r="8" fill="none" stroke="#fff" stroke-width="2.1" stroke-dasharray="29 20" stroke-linecap="round"/>
     <g class="av-tv-mute" fill="#f3c583" stroke="#f3c583" stroke-width=".8"><path d="M96 45h3l4-3v10l-4-3h-3z" stroke="none"/><path d="M105 44l5 5m0-5l-5 5" fill="none"/></g>
     <g class="av-tv-home"><path d="M9 81h27v13H9zm36 0h27v13H45zm36 0h28v13H81z" fill="#a0c8d8" opacity=".3"/><path d="M12 85h20m16 0h20m16 0h20" stroke="#f3f5f6" opacity=".65" stroke-width=".8"/></g>
    </g>
    <rect class="tv-flash" x="4" y="38" width="112" height="63" fill="#eaf5ff"/>
   </g>
   <path d="M4 38h35L4 64z" fill="#fff" opacity=".035"/>
   ${shape==="sony"?'<rect x="40" y="101" width="40" height="1.3" rx=".3" fill="#1a1b1c"/>':''}
   ${shape==="tcl"||shape==="tcl_roku"?'<rect x="2" y="100.8" width="116" height="2.4" fill="#22262a"/><text x="60" y="102.5" text-anchor="middle" font-size="1.6" fill="#ddd">TCL</text>':''}
   ${terrace?'<path d="M1 37h2v64H1zm116 0h2v64h-2z" fill="#494d51"/>':''}
   <circle class="tv-led" cx="60" cy="103.3" r=".7"/>
  </g>`;
};

SVG.tv = (c) => tvAvView(c) || `
<defs>${DEFS}<clipPath id="ID-scr"><rect x="4" y="38" width="112" height="63" rx="1"/></clipPath>
<linearGradient id="ID-off" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2027"/><stop offset=".6" stop-color="#0a0c0f"/><stop offset="1" stop-color="#14181d"/></linearGradient>
<linearGradient id="ID-hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f5a73"/><stop offset=".55" stop-color="#3b2a7a"/><stop offset="1" stop-color="#0f1420"/></linearGradient>
<linearGradient id="ID-fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f1420" stop-opacity=".95"/><stop offset=".6" stop-color="#0f1420" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-tvgloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-logo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38e1ff"/><stop offset="1" stop-color="#8a5cff"/></linearGradient></defs>
${tvAmbi(c)}
${TV_STAND[tvStyle(c)]}
<rect x="2.5" y="36.5" width="115" height="66" rx="2" fill="#0b0d10" stroke="#2c3138" stroke-width=".7"/>
<rect x="4" y="38" width="112" height="63" rx="1" fill="url(#ID-off)"/>
<g clip-path="url(#ID-scr)">
  <g class="tv-content">
    <rect x="4" y="38" width="112" height="63" fill="#0f1420"/>
    <rect x="4" y="38" width="112" height="33" fill="url(#ID-hero)"/>
    <circle cx="92" cy="50" r="9" fill="#ffb35c" opacity=".85"/>
    <path d="M60 71l14-12l9 6l12-10l21 16z" fill="#1d1640" opacity=".9"/>
    <rect x="4" y="38" width="112" height="33" fill="url(#ID-fade)"/>
    <rect x="9" y="51" width="30" height="3.2" rx="1" fill="#fff"/>
    <rect x="9" y="56" width="22" height="1.6" rx=".8" fill="#9aa3b8"/>
    <rect x="9" y="61" width="11" height="4" rx="1" fill="#fff"/><path d="M12 61.9l2.4 1.1l-2.4 1.1z" fill="#0f1420"/>
    <rect x="22" y="61" width="11" height="4" rx="1" fill="#59616b"/>
    <rect x="9" y="74" width="16" height="1.6" rx=".8" fill="#c9d0db"/>
    <g class="tv-row">
      <rect x="9" y="77.5" width="17" height="11" rx="1.2" fill="#e85d75"/><rect x="28" y="77.5" width="17" height="11" rx="1.2" fill="#3fb6a8"/>
      <rect x="47" y="77.5" width="17" height="11" rx="1.2" fill="#f2b84b"/><rect x="66" y="77.5" width="17" height="11" rx="1.2" fill="#5b7cfa"/>
      <rect x="85" y="77.5" width="17" height="11" rx="1.2" fill="#a55cd6"/><rect x="104" y="77.5" width="17" height="11" rx="1.2" fill="#4fb36b"/>
      <rect x="123" y="77.5" width="17" height="11" rx="1.2" fill="#e8834a"/><rect x="142" y="77.5" width="17" height="11" rx="1.2" fill="#3a8fd6"/>
      <path d="M12 86h8M31 86h10M50 86h7M69 86h9M88 86h10M107 86h8M126 86h9M145 86h8" stroke="#fff" stroke-opacity=".75" stroke-width="1" stroke-linecap="round"/>
    </g>
    <rect class="tv-sel" x="8.4" y="76.9" width="18.2" height="12.2" rx="1.6" fill="none" stroke="#fff" stroke-width=".9"/>
    <rect x="9" y="91.5" width="12" height="1.6" rx=".8" fill="#c9d0db"/>
    <g class="tv-row2">
      <rect x="9" y="95" width="24" height="9" rx="1.2" fill="#2f6f8f"/><rect x="35" y="95" width="24" height="9" rx="1.2" fill="#8f3f5f"/>
      <rect x="61" y="95" width="24" height="9" rx="1.2" fill="#6f6f2f"/><rect x="87" y="95" width="24" height="9" rx="1.2" fill="#3f4f8f"/>
      <rect x="113" y="95" width="24" height="9" rx="1.2" fill="#2f8f5f"/>
    </g>
  </g>
  <g class="tv-intro">
    <rect x="4" y="38" width="112" height="63" fill="#05070c"/>
    <g class="tv-streaks" stroke-linecap="round" fill="none">
      <path d="M4 44L60 69.5" stroke="#38e1ff"/><path d="M116 44L60 69.5" stroke="#8a5cff"/>
      <path d="M4 95L60 69.5" stroke="#8a5cff"/><path d="M116 95L60 69.5" stroke="#38e1ff"/>
      <path d="M60 38v31.5" stroke="#5fd0ff"/><path d="M60 101v-31.5" stroke="#a07cff"/>
    </g>
    <g class="tv-logo">
      <circle cx="60" cy="69.5" r="11" fill="none" stroke="url(#ID-logo)" stroke-width="2.2"/>
      <path d="M56.5 63.5q0-1.6 1.4-.8l8.6 5.4q1.3.8 0 1.6l-8.6 5.4q-1.4.8-1.4-.8z" fill="url(#ID-logo)"/>
    </g>
  </g>
  <rect class="tv-flash" x="4" y="38" width="112" height="63" fill="#eef6ff"/>
</g>
<path d="M4 38L46 38L4 78z" fill="#fff" opacity=".06"/>
<path class="tv-gloss" d="M4 38L78 38L30 101H4z" fill="url(#ID-tvgloss)"/>
<rect x="4" y="38" width="112" height="63" rx="1" fill="none" stroke="#000" stroke-opacity=".5"/>
<circle class="tv-led" cx="60" cy="101.8" r=".7"/>`;
