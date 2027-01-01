// Standalone aquarium-equipment fronts, manual exact model. No commands.
// Physical LED, impeller, actual water flow, heating element and food level
// are not animated/inferred. An external UI pulse reflects only reported activity.
const EHEIM_MODELS={
 eheim_prof_5e_350:{label:'EHEIM professionel 5e 350 · 2274',type:'filter',w:238,h:398,small:true},
 eheim_prof_5e_450_550:{label:'EHEIM professionel 5e 450 / 550 · 2076',type:'filter',w:264,h:474},
 eheim_prof_5e_600t:{label:'EHEIM professionel 5e 600T · 2178',type:'filter',w:264,h:534,thermo:true},
 eheim_prof_5e_700_800:{label:'EHEIM professionel 5e 700 / 800 · 2078',type:'filter',w:264,h:534},
 eheim_thermocontrol_150:{label:'EHEIM thermocontrol+ e 150 W · 3666',type:'heater',w:32,h:327,watts:150},
 eheim_thermocontrol_200:{label:'EHEIM thermocontrol+ e 200 W · 3667',type:'heater',w:32,h:386,watts:200},
 eheim_thermocontrol_250:{label:'EHEIM thermocontrol+ e 250 W · 3668',type:'heater',w:32,h:431,watts:250},
 eheim_thermocontrol_300:{label:'EHEIM thermocontrol+ e 300 W · 3669',type:'heater',w:32,h:486,watts:300},
 eheim_autofeeder_3583:{label:'EHEIM autofeeder+ · 3583 (external sensors)',type:'feeder',w:146.2,h:77.2},
};
const eheimModel=c=>c&&Object.hasOwn(EHEIM_MODELS,c.model)?EHEIM_MODELS[c.model]:null;
const eheimEntity=(h,id,domain)=>id?.startsWith(domain+'.')&&h?.states?.[id]&&!['unknown','unavailable',''].includes(h.states[id].state)?h.states[id]:null;
const eheimNum=(v,{negative=false}={})=>{
 if(typeof v!=='number'&&typeof v!=='string'||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(v)))return null;
 const n=Number(v);return isFinite(n)&&(negative||n>=0)?n:null;
};
const eheimMeasure=(h,id,units)=>{
 const e=eheimEntity(h,id,'sensor');if(!e||!units.includes(e.attributes?.unit_of_measurement))return null;const n=eheimNum(e.state);
 return n===null?null:{n,u:e.attributes.unit_of_measurement};
};
const eheimRead=(m,c,h)=>{
 if(m.type==='filter'){
   const e=eheimEntity(h,c.entity_eheim_pump,'switch'),state=e?.state==='on'?'running':e?.state==='off'?'off':'unavailable';
   return {state,speed:eheimMeasure(h,c.entity_eheim_speed,['Hz']),service:eheimMeasure(h,c.entity_eheim_service,['h','d'])};
 }
 if(m.type==='heater'){
   const e=eheimEntity(h,c.entity_eheim_climate,'climate'),a=e?.attributes||{},u=h?.config?.unit_system?.temperature||a.temperature_unit,
   temp=['°C','°F'].includes(u)?eheimNum(a.current_temperature,{negative:true}):null,action=['heating','idle','off'].includes(a.hvac_action)?a.hvac_action:'unavailable';
   return {state:action,temp:temp===null?null:{n:temp,u}};
 }
 const e=eheimEntity(h,c.entity_eheim_spinning,'binary_sensor'),state=e?.state==='on'?'spinning':e?.state==='off'?'idle':'unavailable';
 return {state,weight:eheimMeasure(h,c.entity_eheim_weight,['g'])};
};
const eheimOverlay=`<g class="eheim-signal" transform="translate(225 31)" fill="none" stroke="var(--eh-state,#9da3a9)" stroke-width="2.4"><circle r="11" opacity=".25"/><circle class="eheim-pulse" r="7"/><circle r="3.5" fill="var(--eh-state,#9da3a9)" stroke="none"/></g>`;
const eheimFront=m=>{
 const s=Math.min(184/m.w,249/m.h),W=m.w*s,H=m.h*s,X=(250-W)/2,Y=(290-H)/2,fw=W.toFixed(2),fh=H.toFixed(2);
 const frame=`<svg id="svg" class="eheim-art" viewBox="0 0 250 290" data-width="${m.w}" data-height="${m.h}" data-type="${m.type}" role="img" aria-label="${esc(m.label)}">`;
 if(m.type==='filter'){
  const head=H*.32,post=W*.145,bodyH=H-head,latW=W*.54,latX=(W-latW)/2;
  return frame+`<defs>
  <linearGradient id="eh-frame" x2="1" y2="0"><stop stop-color="#22282c"/><stop offset=".22" stop-color="#697277"/><stop offset=".47" stop-color="#434c52"/><stop offset="1" stop-color="#24292d"/></linearGradient>
  <linearGradient id="eh-head" x2=".7" y2="1"><stop stop-color="#697378"/><stop offset=".55" stop-color="#434c50"/><stop offset="1" stop-color="#252d31"/></linearGradient>
  <linearGradient id="eh-body" x2=".9" y2="1"><stop stop-color="${m.small||m.thermo?'#42484a':'#131719'}"/><stop offset=".4" stop-color="${m.small||m.thermo?'#343b3e':'#090b0c'}"/><stop offset="1" stop-color="#1b2022"/></linearGradient>
  <linearGradient id="eh-latch" x2="0" y2="1"><stop stop-color="#d2d9d8"/><stop offset=".55" stop-color="#a0a8ab"/><stop offset="1" stop-color="#697277"/></linearGradient></defs>
  <g class="eheim-body" transform="translate(${X} ${Y})">
  <rect x="0" y="0" width="${fw}" height="${fh}" rx="${W*.10}" fill="url(#eh-frame)" stroke="#1a2022" stroke-width="1.2"/>
  <rect x="${post}" y="${head*.77}" width="${W-2*post}" height="${H-head*.77-post*.55}" rx="${post*.27}" fill="url(#eh-body)" stroke="#15191b" stroke-width="1"/>
  ${m.small?`<path d="M${W*.31} ${head*1.07}V${H-post*.7}M${W*.62} ${head*1.07}V${H-post*.7}M${post} ${head+bodyH*.27}H${W-post}M${post} ${head+bodyH*.54}H${W-post}" stroke="#60666a" stroke-opacity=".36" stroke-width=".9"/>`:`<path d="M${post+4} ${head*1.08}L${W*.57} ${head*1.08}L${W*.31} ${H-post*.7}H${post+4}Z" fill="#fff" opacity=".045"/>`}
  <path d="M${W*.12} ${head*.93}V${H-post*.55}M${W*.88} ${head*.93}V${H-post*.55}" stroke="#929b9f" stroke-opacity=".32" stroke-width="1.2"/>
  <path d="M${W*.1} 0H${W*.9}Q${W} 0 ${W} ${head*.42}V${head*.84}H0V${head*.42}Q0 0 ${W*.1} 0Z" fill="url(#eh-head)" stroke="#293236" stroke-width="1.2"/>
  <path d="M${W*.06} ${head*.43}V${head*.19}Q${W*.08} ${head*.07} ${W*.24} ${head*.07}H${W*.76}Q${W*.94} ${head*.07} ${W*.94} ${head*.3}" stroke="#a1acb1" stroke-opacity=".36" stroke-width="1.1" fill="none"/>
  <rect x="${W*.39}" y="${head*.12}" width="${W*.22}" height="${head*.12}" rx="2" fill="#30373b" stroke="#192225"/>
  <rect x="${W*.42}" y="${head*.36}" width="${W*.16}" height="${head*.12}" rx="1.3" fill="#b94331" stroke="#a13a2c" stroke-width=".6"/>
  <path d="M${W*.44} ${head*.39}h${W*.12}m-${W*.12} 2h${W*.12}" stroke="#eb7665" stroke-width=".6"/>
  ${m.small?`<circle cx="${W*.77}" cy="${head*.30}" r="${W*.055}" fill="#22292c" stroke="#a6afb0" stroke-width="1"/><path d="M${W*.74} ${head*.30}h${W*.06}" stroke="#d0d5d3" stroke-width=".9"/>`:''}
  <path d="M${latX-2} ${head*.54}H${latX+latW+2}V${head*.98}H${latX-2}Z" fill="#13181b"/>
  <path d="M${latX} ${head*.55}H${latX+latW}V${head*.9}Q${latX+latW} ${head*.98} ${W/2} ${head*.99}Q${latX} ${head*.98} ${latX} ${head*.9}Z" fill="url(#eh-latch)" stroke="#858d91" stroke-width=".7"/>
  <path d="M${W*.39} ${head*.9}Q${W*.5} ${head*.865} ${W*.61} ${head*.9}" fill="none" stroke="#5b6264" stroke-width="1.5"/>
  <path d="M${post+2} ${H-post*.58}H${W-post-2}" stroke="#8e9699" stroke-opacity=".34"/>
  <rect x="${W*.09}" y="${H*.55}" width="2.8" height="7" rx=".45" fill="#22292d"/><rect x="${W*.89}" y="${H*.55}" width="2.8" height="7" rx=".45" fill="#22292d"/>
  ${m.thermo?`<rect x="${W*.31}" y="${H-post*.58}" width="${W*.39}" height="${post*.36}" rx=".8" fill="#52656c" stroke="#20292e"/><rect x="${W*.38}" y="${H-post*.48}" width="${W*.12}" height="${post*.17}" rx=".7" fill="#22292d"/><rect x="${W*.56}" y="${H-post*.48}" width="${W*.07}" height="${post*.17}" rx=".6" fill="#9b392f"/>`:''}
  <text x="${W/2}" y="${head*.31}" font-family="system-ui" font-weight="700" font-size="${W*.072}" text-anchor="middle" fill="#df5b4d">EHEIM</text>
  </g>${eheimOverlay}</svg>`;
 }
 if(m.type==='heater'){
  const w=W,h=H,x=X,y=Y,cap=h*.15,bodyH=h-cap,cup=w*.48,bodyR=w*.35;
  return frame+`<defs><linearGradient id="eh-glass" x2="1" y2="0"><stop stop-color="#50565a"/><stop offset=".18" stop-color="#c0c6ca"/><stop offset=".42" stop-color="#e5e9e8"/><stop offset=".66" stop-color="#939c9e"/><stop offset="1" stop-color="#50585c"/></linearGradient><linearGradient id="eh-rubber" x2="1" y2="0"><stop stop-color="#101417"/><stop offset=".4" stop-color="#4a5156"/><stop offset="1" stop-color="#15191b"/></linearGradient><linearGradient id="eh-cap" x2="1" y2="0"><stop stop-color="#202426"/><stop offset=".43" stop-color="#555d60"/><stop offset="1" stop-color="#15191b"/></linearGradient></defs>
  <g class="eheim-body" transform="translate(${x} ${y})">
  <path d="M${w/2} -16V0" stroke="#22272a" stroke-width="${w*.19}" stroke-linecap="round"/><rect x="0" y="${cap*.8}" width="${w}" height="${bodyH+cap*.2}" rx="${bodyR}" fill="url(#eh-glass)" stroke="#5c6567" stroke-width=".8"/>
  <rect x="${w*.19}" y="${cap}" width="${w*.63}" height="${bodyH*.57}" rx="${w*.12}" fill="#171c1e" opacity=".88"/>
  <rect x="${w*.17}" y="${h-w*.5}" width="${w*.66}" height="${w*.32}" rx="${w*.15}" fill="#262d30" opacity=".84"/>
  <rect x="0" y="0" width="${w}" height="${cap}" rx="${w*.23}" fill="url(#eh-cap)" stroke="#161c1f" stroke-width=".65"/>
  <path d="M${w*.17} ${cap*.23}H${w*.83}M${w*.17} ${cap*.28}H${w*.83}" stroke="#aab0b2" stroke-width=".7" opacity=".7"/>
  <rect x="${w*.25}" y="${cap*.4}" width="${w*.5}" height="${cap*.17}" rx=".65" fill="#a8aeaf" opacity=".72"/>
  <path d="M${w*.18} ${cap+bodyH*.08}V${h-w*.65}" stroke="#fff" stroke-opacity=".42" stroke-width=".75"/>
  ${[.26,.49].map(v=>`<g><ellipse cx="${w+cup*.46}" cy="${h*v}" rx="${cup}" ry="${cup*.9}" fill="url(#eh-rubber)" stroke="#262b2d" stroke-width=".55"/><rect x="${w*.09}" y="${h*v-w*.16}" width="${w*.98}" height="${w*.32}" rx=".8" fill="url(#eh-rubber)"/></g>`).join('')}
  </g>
  <g transform="translate(145 91)"><rect x="0" y="0" width="59" height="91" rx="7" fill="#dee4e5" stroke="#aeb8bc" stroke-width=".65"/><path d="M0 62L-22 27" stroke="#929d9f" stroke-width=".6" stroke-dasharray="3 3"/><path d="M29 6V18" stroke="#252b2e" stroke-width="4" stroke-linecap="round"/><rect x="16" y="18" width="26" height="53" rx="5" fill="url(#eh-cap)" stroke="#171e20"/><path d="M21 31H37M21 35H37" stroke="#8b969a" stroke-width="1"/><text x="29" y="45" font-size="5.2" font-weight="650" font-family="system-ui" text-anchor="middle" fill="#d8dddd">EHEIM</text><rect x="21" y="50" width="16" height="8" rx="1" fill="#bfc4c5" opacity=".68"/><text x="29" y="83" font-size="8" font-family="system-ui" text-anchor="middle" fill="#46555b">${m.watts} W</text></g>
  ${eheimOverlay}</svg>`;
 }
 // 3583 straight long-face elevation. Smoky drum is retained, never depicts
 // calculated fill or food transfer; mains lead and bracket position are fixed.
 return frame+`<defs><linearGradient id="eh-feedcase" x2="0" y2="1"><stop stop-color="#596367"/><stop offset=".5" stop-color="#424c50"/><stop offset="1" stop-color="#262d31"/></linearGradient><linearGradient id="eh-drum" x2="0" y2="1"><stop stop-color="#434544"/><stop offset=".36" stop-color="#6c6b62"/><stop offset="1" stop-color="#252827"/></linearGradient><linearGradient id="eh-base" x2="0" y2="1"><stop stop-color="#333b3e"/><stop offset="1" stop-color="#171d20"/></linearGradient></defs>
 <g class="eheim-body" transform="translate(${X} ${Y})">
 <path d="M${W*.64} ${H*.65}H${W+8}Q${W+18} ${H*.65} ${W+20} ${H*.76}" stroke="#22292c" stroke-width="3" fill="none"/>
 <path d="M${W*.37} ${H*.76}H${W*.96}V${H*.9}H${W*.37}Z" fill="url(#eh-base)" stroke="#25292b"/><rect x="${W*.43}" y="${H*.89}" width="${W*.35}" height="${H*.1}" rx="1.5" fill="#242b2e"/>
 ${Array.from({length:13},(_,i)=>`<path d="M${(W*.4+i*W*.043).toFixed(2)} ${H*.79}V${H*.88}" stroke="#697074" opacity=".32" stroke-width=".8"/>`).join('')}
 <rect x="${W*.49}" y="${H*.04}" width="${W*.49}" height="${H*.72}" rx="5.5" fill="url(#eh-feedcase)" stroke="#253034" stroke-width="1"/>
 <path d="M${W*.51} ${H*.1}H${W*.96}" stroke="#98a1a1" opacity=".42" stroke-width="1.1"/>
 <path d="M${W*.49} ${H*.66}H${W*.98}" stroke="#242a2c" stroke-width="1.4"/>
 <path d="M${W*.13} ${H*.07}H${W*.47}Q${W*.5} ${H*.09} ${W*.5} ${H*.18}V${H*.69}Q${W*.5} ${H*.78} ${W*.42} ${H*.78}H${W*.12}Q0 ${H*.76} 0 ${H*.62}V${H*.23}Q0 ${H*.12} ${W*.13} ${H*.07}Z" fill="url(#eh-drum)" stroke="#242a2c" stroke-width="1.2"/>
 <path d="M${W*.1} ${H*.14}H${W*.45}V${H*.63}H${W*.1}Q${W*.045} ${H*.59} ${W*.045} ${H*.53}V${H*.25}Q${W*.05} ${H*.17} ${W*.1} ${H*.14}Z" fill="#303332" opacity=".65" stroke="#989b96" stroke-opacity=".38" stroke-width=".8"/>
 <path d="M${W*.12} ${H*.15}H${W*.46}" stroke="#c2c3b5" opacity=".32" stroke-width="1.4"/>
 <rect x="${W*.46}" y="${H*.09}" width="${W*.035}" height="${H*.67}" rx="1.3" fill="#a1a7a7" stroke="#656c6f" stroke-width=".45"/>
 </g>${eheimOverlay}</svg>`;
};
const eheimCSS=`
:host{display:block}:host{height:100%}.eheim-card{height:100%;box-sizing:border-box;padding:12px;overflow:hidden;--eh-state:#9da3a9}
.eheim-card .title{font-weight:600;overflow-wrap:anywhere;margin:0 4px 5px}
.eheim-card .eheim-art{display:block;width:100%;max-width:calc(235px * var(--illus-scale,1));height:auto;margin:auto;overflow:visible}
.eheim-card .eheim-label{text-align:center;font-weight:600;overflow-wrap:anywhere;margin:3px 0 6px}
.eheim-card .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:8px}
.eheim-card .stat{min-width:0;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:7px 4px;text-align:center}
.eheim-card .stat .v{font-weight:650;overflow-wrap:anywhere}.eheim-card .stat .l{font-size:.72em;opacity:.7;overflow-wrap:anywhere}
.eheim-card[data-state="running"],.eheim-card[data-state="spinning"]{--eh-state:#3ca9e7}
.eheim-card[data-state="heating"]{--eh-state:#e99550}
.eheim-card .eheim-pulse{transform-box:fill-box;transform-origin:center;opacity:0}
.eheim-card[data-state="running"] .eheim-pulse,.eheim-card[data-state="heating"] .eheim-pulse,.eheim-card[data-state="spinning"] .eheim-pulse{animation:eheim-pulse 1.8s ease-out infinite}
@keyframes eheim-pulse{from{transform:scale(.55);opacity:.9}to{transform:scale(1.6);opacity:0}}
.eheim-card[data-motion="off"] .eheim-pulse{animation:none!important;opacity:0}
@media(prefers-reduced-motion:reduce){.eheim-card .eheim-pulse{animation:none!important;opacity:0}}
`;
