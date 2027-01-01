/* Whirlpool Core 2026.12.4: explicit native entity state and device
 * availability. Do not estimate phase from power, infer compressor activity,
 * or expose a switch/remote heat/start control. */
const WP_LAUNDRY=Object.freeze({
 standby:["standby","idle"],setting:["ready","ready"],delay_countdown:["idle","delay"],
 delay_paused:["paused","paused"],smart_delay:["idle","delay"],smart_grid_pause:["paused","paused"],
 pause:["paused","paused"],running_maincycle:["running","running"],running_postcycle:["running","running"],
 exception:["attention","alert"],complete:["finished","finished"],power_failure:["error","error"],
 service_diagnostic_mode:["idle","diagnostic"],factory_diagnostic_mode:["idle","diagnostic"],life_test:["idle","diagnostic"],
 customer_focus_mode:["idle","diagnostic"],demo_mode:["idle","diagnostic"],hard_stop_or_error:["error","error"],
 system_initialize:["idle","diagnostic"],cancelled:["idle","cancelled"],cycle_sensing:["running","running"],
 cycle_filling:["running","running"],cycle_rinsing:["running","running"],cycle_soaking:["running","running"],
 cycle_spinning:["running","running"],cycle_washing:["running","running"]
});
const WP_OVEN=Object.freeze({standby:["standby","idle"],preheating:["preheating","heating"],cooking:["cooking","heating"]});
const WP_AC=Object.freeze({off:["off","idle"],heat:["idle","mode-heat"],cool:["idle","mode-cool"],fan_only:["idle","mode-fan"]});
function whirlpoolReport(kind,c,m,hass){
 const entity=(id,d)=>typeof id==="string" && d.includes(domainOf(id))?hass.states[id]:undefined;
 const val=(s)=>String(s?.state??"").toLowerCase().trim();
 const ac=kind==="ac_split",oven=kind==="oven",main=entity(c.entity,[ac?"climate":"sensor"]),raw=val(main),states=ac?WP_AC:oven?WP_OVEN:WP_LAUNDRY;
 Object.assign(m,{main,sw:null,program:null,phase:null,door:null,remaining:null,progress:null,tempVal:null,targetVal:null,humidity:null,status:"unavailable",wp:{cue:"unknown",door:"unknown",text:"",tank:null}});
 // The Core integration marks entities unavailable according to appliance.get_online().
 if(main?.attributes?.restored===true || !Object.prototype.hasOwnProperty.call(states,raw))return m;
 // Only the washer exports individual wash phases; only dryers export cancelled.
 if((kind==="dryer"&&raw.startsWith("cycle_")&&raw!=="cycle_sensing")||(kind==="washer"&&raw==="cancelled"))return m;
 [m.status,m.wp.cue]=states[raw];
 const attr=main.attributes||{},number=(v)=>typeof v==="number"&&Number.isFinite(v)?v:null;
 if(ac){
  // The climate platform publishes powered HVAC mode, not hvac_action.
  if(raw!=="off")m.wp.text=tr(hass,{cool:"wp_mode_cool",heat:"wp_mode_heat",fan_only:"wp_mode_fan"}[raw]);
  m.tempVal=number(attr.current_temperature); m.targetVal=number(attr.temperature);
  const rh=number(attr.current_humidity); if(rh!=null&&rh>=0&&rh<=100)m.humidity=rh;
  m.tempUnit=hass.config?.unit_system?.temperature||"°C";
 }else if(oven){
  const temp=entity(c.temperature,["sensor"]),target=entity(c.target_temperature,["sensor","number"]);
  const t=(e)=>/^-?\d+(?:\.\d+)?$/.test(val(e))&&Number.isFinite(Number(e.state))?Number(e.state):null;
  const unit=(e)=>["°C","°F"].includes(e?.attributes?.unit_of_measurement)?e.attributes.unit_of_measurement:null;
  const tu=unit(temp),gu=unit(target);m.tempUnit=tu||gu||hass.config?.unit_system?.temperature||"°C";
  if(tu)m.tempVal=t(temp);
  if(gu===m.tempUnit)m.targetVal=t(target);
  // Only publish the active reported cook mode as secondary text.
  if(raw!=="standby"){
   const prog=entity(c.program,["sensor","select"]);
   if(prog&&["bake","convection_bake","broil","convection_broil","convection_roast","keep_warm","air_fry"].includes(val(prog)))m.program=prog;
  }
 }else{
  if(!["standby","setting","pause","complete","hard_stop_or_error"].includes(raw))m.wp.text=stateText(hass,main).replace(/_/g," ");
  if(raw==="exception")m.alerts.push("attention");
  if(raw==="power_failure"||raw==="hard_stop_or_error")m.alerts.push("error");
  const door=val(entity(c.door,["binary_sensor"]));
  if(door==="on"){m.wp.door="open";m.doorErr=true;m.alerts.push("door_open");if(m.wp.cue==="running")m.wp.cue="alert";}
  else if(door==="off")m.wp.door="closed";
  if(m.status==="running"){
   const rem=entity(c.remaining,["sensor"]);
   if(rem?.attributes?.device_class==="timestamp"&&/^\d{4}-\d\d-\d\dT/.test(String(rem.state)))m.remaining=parseRemaining(rem);
  }
  // Exact discrete dispenser-level enum; disabled by default in Core.
  if(kind==="washer"){
   const tank=entity(c.wp_tank,["sensor"]);
   if(["empty","25","50","100","active"].includes(val(tank)))m.wp.tank=tank;
  }
 }
 return m;
}
