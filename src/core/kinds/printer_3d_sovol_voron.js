// Sovol physical models and representative Voron Design configurations, not generic stock firmware claims.
const SVV_MODELS = {
  sovol_sv06_ace_svg: { name: "Sovol SV06 ACE", w: 410, h: 600, finish: "black-cyan", front: "ace" },
  sovol_sv06_plus_ace_svg: { name: "Sovol SV06 Plus ACE", w: 575, h: 710, finish: "black-cyan", front: "plus" },
  sovol_sv08_svg: { name: "Sovol SV08", w: 550, h: 575, finish: "silver-cyan", front: "sv08" },
  sovol_sv08_enclosed_svg: { name: "Sovol SV08 (glass enclosure)", w: 550, h: 575, finish: "silver-cyan", front: "sv08-glass" },
  sovol_sv08_max_svg: { name: "Sovol SV08 Max", w: 700, h: 750, finish: "silver-blue", front: "max" },
  sovol_sv08_max_enclosed_svg: { name: "Sovol SV08 Max (enclosure)", w: 700, h: 750, finish: "silver-blue", front: "max-glass" },
  voron_zero_02r1_svg: { name: "Voron 0.2r1 (reference kit)", w: 200, h: 300, finish: "reference-black-red", front: "v0" },
  voron_24r2_250_svg: { name: "Voron 2.4r2 250 (reference kit)", w: 410, h: 430, finish: "reference-black-red", front: "v2" },
  voron_trident_250_svg: { name: "Voron Trident 250 (reference kit)", w: 410, h: 500, finish: "reference-black-red", front: "vt" },
};
const svvModel = model => Object.hasOwn(SVV_MODELS, model) ? SVV_MODELS[model] : null;
const svvFields = ["entity", "progress", "temperature", "bed_temperature"];
const svvRules = { entity: "moonraker.sensor:print_state+one", progress: "moonraker.sensor:progress+one", temperature: "moonraker.sensor:heater_temperature+one", bed_temperature: "moonraker.sensor:bed_temperature+one" };
const svvConfig = (kind, c) => {
  if (kind !== "printer_3d" || !svvModel(c?.model)) return c;
  const out = { ...c };
  for (const k of [...DEF.printer_3d.fields, ...P3_ONE, ...P3_LISTS, "camera", "nozzle_temperatures", "ams", "power_solar", "energy_solar", "price_per_kwh", "switch_low", "switch_high", "extra_tiles", "extra_controls", "estimate", "last_cycle", "unload_entity", "target_temperature", "outlets", "progress_reverse"]) {
    if (!svvFields.includes(k)) delete out[k];
  }
  return out;
};
const svvNumber = (st, id, isTemp) => {
  if (!st || !/^sensor\./.test(String(id))) return null;
  const raw = String(st.state).trim(), val = Number(raw), unit = st.attributes?.unit_of_measurement;
  if (!raw || !Number.isFinite(val)) return null;
  if (!isTemp) return unit === "%" && val >= 0 && val <= 100 ? val : null;
  if (!["°C", "°F"].includes(unit)) return null;
  return unit === "°F" ? (val - 32) * 5 / 9 : val;
};
const svvState = (main, id) => {
  if (!main) return "unavailable";
  if (!/^sensor\./.test(String(id))) return "unknown";
  const word = String(main.state).toLowerCase().trim();
  const map = { standby: "standby", printing: "printing", paused: "paused", complete: "finished", cancelled: "stopped", error: "failed", unavailable: "unavailable" };
  return Object.hasOwn(map, word) ? map[word] : "unknown";
};
const svvCompute = (c, m, S) => {
  m.status = svvState(m.main, c.entity);
  m.progress = ["standby", "unavailable", "unknown"].includes(m.status) ? null : svvNumber(S(c.progress), c.progress, false);
  m.tempVal = svvNumber(S(c.temperature), c.temperature, true);
  m.bedTemp = svvNumber(S(c.bed_temperature), c.bed_temperature, true);
  m.tempUnit = "°C";
  m.watts = m.wGrid = m.wSolar = m.pw = m.pwS = m.sw = m.energy = m.energyS = m.cost = m.remaining = null;
  m.nozzles = []; m.ams = []; m.fans = []; m.amsHum = [];
  m.lights = false;
  return m;
};
const svvRender = (sr, m) => {
  const g = sr.querySelector(".svv-front");
  if (!g) return;
  const pct = g.querySelector(".svv-progress-value"), text = g.querySelector(".svv-lcd");
  const word = { standby:"STBY", printing:"PRINT", paused:"PAUSE", finished:"DONE", stopped:"STOP", failed:"ERROR", unavailable:"—", unknown:"?" }[m.status] || "?";
  text.textContent = word;
  pct.textContent = m.progress == null ? "—" : `${Math.round(m.progress)} %`;
  g.querySelectorAll(".svv-progress").forEach(el=>el.style.setProperty("--svv-progress", m.progress == null ? "0" : String(m.progress / 100)));
  g.classList.toggle("svv-no-progress", m.progress == null);
};
