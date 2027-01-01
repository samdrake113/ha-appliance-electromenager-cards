/* Regional, verified Whirlpool fronts. No simulated laundry/heat, airflow,
 * flap position or physical panel readings. External cue = HA status only. */
const WP_MODELS=Object.freeze({
 whirlpool_spiw309a2wf:["ac_split","SPIW309A2WF","White • EU","ac905"],
 whirlpool_spiw312a2wf:["ac_split","SPIW312A2WF","White • EU","ac905"],
 whirlpool_spiw409a2wf:["ac_split","SPIW409A2WF","White • EU","ac888"],
 whirlpool_wtw6120hw2:["washer","WTW6120HW2","White • US","top6120"],
 whirlpool_wtw8127lw1:["washer","WTW8127LW1","White • US","top8127"],
 whirlpool_wgd8127lw3:["dryer","WGD8127LW3","White • US gas","dryer"],
 whirlpool_wed8127lw1:["dryer","WED8127LW1","White • US electric","dryer"],
 whirlpool_wos72ec0hs01:["oven","WOS72EC0HS01","Stainless steel • US","oven"],
});
const whirlpoolModel=(kind,c)=>{
 const m=Object.prototype.hasOwnProperty.call(WP_MODELS,c?.model)?WP_MODELS[c.model]:null;
 return m?.[0]===kind?m:null;
};
const whirlpoolOptions=(kind)=>Object.entries(WP_MODELS).filter(([,m])=>m[0]===kind).map(([value,m])=>({value,label:`Whirlpool ${m[1]} (${m[2]})`}));
function whirlpoolSvg(kind,c){
 const [,sku,region,shape]=whirlpoolModel(kind,c), ac=kind==="ac_split",dry=kind==="dryer",oven=kind==="oven";
 const defs=`<defs>${DEFS}
 <linearGradient id="ID-wp-white" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".42" stop-color="#f7f7f5"/><stop offset=".76" stop-color="#d6d9d9"/><stop offset="1" stop-color="#bfc5c7"/></linearGradient>
 <linearGradient id="ID-wp-panel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#535759"/><stop offset=".45" stop-color="#282d30"/><stop offset="1" stop-color="#101416"/></linearGradient>
 <linearGradient id="ID-wp-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#555a5d"/><stop offset=".3" stop-color="#31383b"/><stop offset=".68" stop-color="#121719"/><stop offset="1" stop-color="#090d0f"/></linearGradient>
 <linearGradient id="ID-wp-steel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#848b8d"/><stop offset=".25" stop-color="#e9eceb"/><stop offset=".5" stop-color="#a7adae"/><stop offset=".8" stop-color="#d5d9d9"/><stop offset="1" stop-color="#646c70"/></linearGradient>
 <linearGradient id="ID-wp-ac" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c3cbd0"/><stop offset=".4" stop-color="#e2e7e9"/><stop offset=".6" stop-color="#f8f9fa"/><stop offset=".85" stop-color="#ccd4d9"/><stop offset="1" stop-color="#e1e5e7"/></linearGradient>
 </defs>`;
 const logo=(x,y,size=3.2)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" font-weight="bold" text-anchor="middle" fill="#33383a">Whirlpool</text><path d="M${x-4} ${y+1}q-1-3 4-4t4 2q0 2-3 3" fill="none" stroke="#ac8b4e" stroke-width=".35" opacity=".75"/>`;
 const indicator=(x,y)=>`<g class="wp-indicator" transform="translate(${x} ${y})"><circle r="6.4" fill="#182229" stroke="#65777e" stroke-width=".6"/><circle r="4.5" fill="none" stroke="#a5b2b8" stroke-width="1.2" opacity=".4"/><circle class="wp-arc" r="4.5" fill="none" stroke="#67d7c7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="10 18.27" transform="rotate(-90)"/><circle class="wp-point" r="1.9" fill="#a6b5bb"/></g>`;
 const door=(x,y)=>`<g class="wp-door" transform="translate(${x} ${y})"><rect x="-5.3" y="-5.3" width="10.6" height="10.6" rx="2.5" fill="#182229" stroke="#65777e" stroke-width=".6"/><path class="wp-closed" d="M-2.5-3h5v6h-5zM.5 0h1" stroke="#bfcccf" stroke-width=".8" fill="none"/><path class="wp-open" d="M-3-3h6v6h-6zM-3-3l4 1v4l-4 1" stroke="#ffbe6d" stroke-width=".8" fill="none"/></g>`;
 let art;
 if(ac){
  const x=shape==="ac888"?5:3,w=120-2*x,h=shape==="ac888"?34.5:34,y=48;
  art=`<ellipse cx="60" cy="87" rx="55" ry="2.7" fill="url(#ID-shadow)"/>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#ID-wp-ac)" stroke="#b0bbc0" stroke-width=".55"/>
   <path d="M${x+1} ${y+6}q2-5 6-5h${w-14}q4 0 6 5" fill="none" stroke="#fff" stroke-width=".8" opacity=".65"/>
   <path d="M${x+2} ${y+24}h${w-4}l-3 7q-2 2-6 2H${x+11}q-4 0-6-2z" fill="#dce1e3" stroke="#adb7bc" stroke-width=".5"/>
   <path d="M${x+10} ${y+28}H${x+w-10}" stroke="#8c999e" stroke-width=".75"/>
   <path d="M${x+11} ${y+31}H${x+w-11}" stroke="#f5f8f9" stroke-width=".7"/>
   <path d="M${x+12} ${y+22}l1-2 1 2-1 2zM${x+w-13} ${y+20}q3 0 3 2t-3 2" fill="none" stroke="#a4aeb1" stroke-width=".5"/>
   ${logo(60,y+24,3.1)}${indicator(111,39)}`;
 }else if(oven){
  art=`<ellipse cx="60" cy="130" rx="48" ry="3" fill="url(#ID-shadow)"/>
   <rect x="9" y="16" width="102" height="107" rx="1.1" fill="url(#ID-wp-steel)" stroke="#626a6e" stroke-width=".7"/>
   <rect x="13" y="20" width="94" height="16" rx=".5" fill="url(#ID-wp-glass)" stroke="#a2abad" stroke-width=".6"/>
   <rect x="53" y="23" width="14" height="9" rx="1" fill="#1c2327" stroke="#556066" stroke-width=".65"/>
   <path d="M43 25h3m-2 4h2m27-4h3m-2 4h2" stroke="#737f84" stroke-width=".8"/>
   <rect x="13" y="41" width="94" height="62" rx="1.4" fill="url(#ID-wp-glass)" stroke="#22292d" stroke-width=".8"/>
   <path d="M14 44h92l-2 5H16z" fill="url(#ID-wp-steel)" stroke="#626b70" stroke-width=".65"/>
   <path d="M16 45h88" stroke="#e4e7e6" stroke-width=".6"/>
   <path d="M16 51h90v46H16z" fill="#101315" opacity=".35"/>
   ${logo(60,113,3.5)}<path d="M10 120h100v3H10z" fill="#282e30"/>${indicator(114,9)}`;
 }else{
  const x=shape==="top8127"?19:20,w=shape==="top8127"?82:80, y=6, back=shape==="top8127"?19:20;
  art=`<ellipse cx="60" cy="135" rx="44" ry="3.2" fill="url(#ID-shadow)"/>
   <path d="M${x+5} ${y}h${w-10}q3 0 5 5v15H${x}V11q2-5 5-5Z" fill="url(#ID-wp-panel)" stroke="#41484b" stroke-width=".55"/>
   <rect x="${x+19}" y="9" width="${w-27}" height="10" rx="1.6" fill="#20272b" stroke="${shape==="top8127"?"#bcc3c4":"#7a8286"}" stroke-width=".55"/>
   <rect x="55" y="10.7" width="10" height="6" rx=".6" fill="#3e474b" stroke="#69747a" stroke-width=".4"/>
   ${Array.from({length:4},(_,i)=>`<path d="M${x+22+i*5} 13h3m-3 2h3M${x+w-27+i*5} 13h3m-3 2h3" stroke="#8f9a9e" stroke-width=".5"/>`).join("")}
   <path d="M${x+6} 20h${w-12}l6 10H${x}z" fill="${dry?"url(#ID-wp-white)":"url(#ID-wp-glass)"}" stroke="#a3abad" stroke-width=".65"/>
   <rect x="${x}" y="27" width="${w}" height="104" rx="2.2" fill="url(#ID-wp-white)" stroke="#aeb6b8" stroke-width=".8"/>
   <path d="M${x+2} 28h${w-4}" stroke="#fbfbfa" stroke-width=".9"/><path d="M${x+2} 30h${w-4}" stroke="#9ba4a7" stroke-width=".5"/>
   ${dry?`<rect x="${x+4}" y="36" width="${w-8}" height="57" rx="3.5" fill="url(#ID-wp-glass)" stroke="#818b90" stroke-width=".9"/>
    <path d="M${x+5} 40q0-3 4-3h${w-18}q4 0 4 3v2H${x+5}z" fill="url(#ID-wp-steel)" stroke="#828c91" stroke-width=".5"/>
    <path d="M${x+15} 53q3-7 11-7h${w-52}q8 0 11 7l2 26q0 5-5 5H${x+20}q-5 0-5-5z" fill="#525a5d" opacity=".34"/>
    <text x="60" y="48" text-anchor="middle" font-size="3" font-weight="bold" fill="#a7aaaa">Whirlpool</text>`:logo(60,39,4)}
   <path d="M${x+2} 128h${w-4}" stroke="#c3c9cb" stroke-width=".8"/>
   ${indicator(111,17)}${door(111,33)}`;
 }
 return `${defs}<g class="whirlpool-native" data-model="${c.model}" aria-label="Whirlpool ${sku} ${region}">${art}</g>`;
}
