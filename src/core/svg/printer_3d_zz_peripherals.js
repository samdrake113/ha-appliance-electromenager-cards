/* Original front-view outlines of exact FDM printer models. Shared pd components display
   the job animation, not live axis telemetry. Physical finishes reference OEM product pages. */
const P3_PERIPHERALS = {
  __proto__: null,
  kobra2_svg: {name:"KOBRA 2", width:72, gantry:95, bed:47, side:"spool", shape:"k2", accent:"#de5935"},
  kobra2pro_svg: {name:"KOBRA 2 PRO", width:72, gantry:95, bed:47, side:"spool", shape:"k2pro", accent:"#df5937"},
  kobra2max_svg: {name:"KOBRA 2 MAX", width:89, gantry:102, bed:68, side:"spool", shape:"k2max", accent:"#dd5936"},
  kobra3_svg: {name:"KOBRA 3", width:75, gantry:93, bed:52, side:"spool", shape:"k3", accent:"#e4653e"},
  kobras1_svg: {name:"KOBRA S1", width:76, gantry:98, bed:55, shape:"s1", accent:"#f16a32"},
  neptune4max_svg: {name:"NEPTUNE 4 MAX", width:86, gantry:99, bed:68, side:"top", shape:"n4max", accent:"#d8e1e9"}
};
const p3PeriphArt = (o,c) => {
  const enclosed=o.shape==="s1", nep=o.shape==="n4max", k3=o.shape==="k3", big=/max/.test(o.shape),
    cx=enclosed||nep?55:64, x=cx-o.width/2, r=cx+o.width/2, top=116-o.gantry,
    bx=cx-o.bed/2, by=111, noz=111, beamY=noz-14, stroke="#20252a";
  const text=(a,b,s,size=4.1)=>`<text x="${a}" y="${b}" font-family="sans-serif" font-size="${size}" fill="#e6e8ec" text-anchor="middle" font-weight="600">${esc(s)}</text>`;
  const post=(p)=>`<rect x="${p}" y="${top}" width="5.5" height="${114-top}" rx=".7" fill="url(#ID-pdpost)" stroke="${stroke}" stroke-width=".55"/><path d="M${p+1.4} ${top+1}V113" stroke="#8a9097" stroke-width=".45"/><path d="M${p+3.8} ${top+1}V113" stroke="#24272a" stroke-width=".7"/>`;
  const screw=(p)=>`<rect x="${p}" y="${top+9}" width="1.5" height="${99-top}" fill="url(#ID-k2rod)"/><path d="M${p} ${top+11}v${96-top}" stroke="#424749" stroke-width=".75" stroke-dasharray="1.2 1.1"/>`;
  const tool = `<g class="pd-x"><rect x="${cx-9}" y="${beamY-7}" width="18" height="16" rx="${k3||enclosed?3:1.5}" fill="url(#ID-pdcoal)" stroke="${stroke}" stroke-width=".6"/>
   ${k3||enclosed?`<path d="M${cx-7} ${beamY-4}H${cx+7}L${cx+5} ${beamY+6}H${cx-5}Z" fill="#dedfe1"/><path d="M${cx-5} ${beamY+6}h10" stroke="${o.accent}" stroke-width="1.4"/>`
   :`<rect x="${cx-7}" y="${beamY-5}" width="14" height="10" rx="1.1" fill="${nep?"#40444c":"#45494f"}"/><path d="M${cx-6} ${beamY-3}H${cx+6}" stroke="${o.accent}" stroke-width="1.1"/><path d="M${cx-4} ${beamY+1}h8m-8 2h8m-8 2h8" stroke="#171a1c" stroke-width=".8"/>`}
   ${pdNozzle(cx,noz,.9)}</g>`;
  const screenX=enclosed?r-16:Math.min(r-1,96), screenY=enclosed?top+5:111, screenW=enclosed?13.5:20;
  let chassis;
  if(enclosed){
    chassis=`<rect x="${x-2}" y="${top-5}" width="${o.width+4}" height="${132-top+5}" rx="5" fill="url(#ID-pdcoal)" stroke="#20262b"/>
     <rect x="${x+5}" y="${top+14}" width="${o.width-10}" height="${113-top-11}" rx="3" fill="#1d232b" stroke="#717981"/>
     <path d="M${x+8} ${top+24}V110M${r-8} ${top+24}V110" stroke="#7d858e" stroke-width="1.2"/>
     <g class="pd-zbed"><rect x="${bx}" y="${by}" width="${o.bed}" height="3.4" rx=".8" fill="url(#ID-pdgold)" stroke="#30291c"/>${pdPart(cx,by,.9)}</g>
     <g transform="translate(0 -35)"><rect x="${x+6}" y="${beamY-2}" width="${o.width-12}" height="4.5" fill="#4d5359"/>${tool}</g>
     <rect x="${x+5}" y="${top+14}" width="${o.width-10}" height="${113-top-11}" rx="3" fill="#9faab8" fill-opacity=".12" stroke="#8b949c" stroke-opacity=".7"/><path d="M${x+8} ${top+16}h18l-12 ${85-top}" fill="none" stroke="#f2f4f6" stroke-opacity=".09" stroke-width="2.5"/>
     <rect x="${r-10}" y="${top+52}" width="2" height="11" rx="1" fill="#a5adb4"/>${text(cx,125,o.name)}`;
  } else {
    chassis=`${big?`<path d="M${x+3} ${top+16}L${x-5} 122M${r-3} ${top+16}L${r+5} 122" stroke="#4b5962" stroke-width="3"/>`:""}
      ${post(x)}${post(r-5.5)}${screw(x+7)}${screw(r-8.5)}
      <rect x="${x}" y="${top-2}" width="${o.width}" height="5.5" rx="1" fill="url(#ID-pdcoal)" stroke="${stroke}" stroke-width=".55"/>
      ${nep?`<path d="M${x+1} ${top+8}v37m2-25v30m${o.width-6} -46v37m-2-25v30" stroke="#d9e0e5" stroke-width="1.4" stroke-dasharray="8 4"/>`:""}
      <g class="pd-bed"><rect x="${bx}" y="${by}" width="${o.bed}" height="2.3" rx=".35" fill="url(#ID-pdgold)" stroke="#493b23"/><rect x="${bx+3}" y="${by+2.3}" width="${o.bed-6}" height="3.2" fill="#272c31"/>${pdPart(cx,by,.8)}</g>
      <g class="pd-gantry">
       ${nep?`<g><rect x="${x+10}" y="${beamY-9}" width="${o.width-20}" height="6" rx="1" fill="#171b20"/>${[0,1,2,3].map(i=>`<circle cx="${x+16+i*(o.width-32)/3}" cy="${beamY-6}" r="2.2" fill="#4b5054" stroke="#15181b"/>`).join("")}</g>`:""}
       <rect x="${x+3}" y="${beamY-2}" width="${o.width-6}" height="4.5" rx=".5" fill="url(#ID-pdpost)" stroke="${stroke}" stroke-width=".5"/>${tool}</g>
       <path d="M${x-2} 117H${r+2}L${r+1} 129H${x-1}Z" fill="url(#ID-pdcoal)" stroke="${stroke}" stroke-width=".8"/>
       <rect x="${x+2}" y="129" width="7" height="3" fill="#16191c"/><rect x="${r-9}" y="129" width="7" height="3" fill="#16191c"/>
       <path d="M${x+3} 119H${r-3}" stroke="#969ba3" stroke-width=".5"/>
       ${text(cx,126,o.name)}`;
  }
  const spool=nep?`<path d="M${cx-7} ${top-2}v-10h9" stroke="#262b31" fill="none" stroke-width="2"/>${pdReel(cx-9,top-8,8)}<path d="M${cx-10} ${top-1}q8 4 10 11" stroke="#828990" fill="none" stroke-width=".6"/>`
    : o.side==="spool"?`<path d="M${x-3} 116V${top+18}h-6" stroke="#41474e" stroke-width="2" fill="none"/>${pdReel(x-10,top+20,8.5)}`:"";
  return pdWrap("p3-periph "+(enclosed?"p3-periph-corexy":"p3-periph-bed"),1,0,0,pdVars(enclosed?28.8:26,enclosed?6:18,Math.min(13,o.bed*.19),-12),47,
    spool+chassis+`<rect x="${screenX-1}" y="${screenY-1}" width="${screenW+2}" height="${enclosed?10:13}" rx="1.5" fill="#25292d" stroke="#555b61" stroke-width=".5"/>${pdScreen(screenX,screenY,screenW,enclosed?8:11,1.2,3.3)}`+
    `<text x="60" y="139" font-size="3.4" text-anchor="middle" fill="currentColor">${esc(o.name)}</text>`);
};
const P3D_BEFORE_PERIPHERALS = SVG.printer_3d;
SVG.printer_3d = (c) => P3_PERIPHERALS[c?.model] ? p3PeriphArt(P3_PERIPHERALS[c.model],c) : P3D_BEFORE_PERIPHERALS(c);
