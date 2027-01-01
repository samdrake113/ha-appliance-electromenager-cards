// Verified QIDI physical models. Moonraker's print_stats.state is not printer.info.state.
// Never infer axis movement, a part, readiness, a heater state, or print progress from other telemetry.
const QIDI_MODELS = {
  qidi_q1_pro_svg: { name: "QIDI Q1 Pro", w: 477, h: 489, depth: 467, finish: "graphite", front: "q1" },
  qidi_plus4_svg: { name: "QIDI Plus4", w: 505, h: 550, depth: 487, finish: "silver", front: "plus4" },
  qidi_q2_svg: { name: "QIDI Q2", w: 402, h: 494, depth: 438, finish: "silver", front: "q2" },
  qidi_q2c_svg: { name: "QIDI Q2C", w: 402, h: 494, depth: 438, finish: "graphite", front: "q2c" },
  qidi_max4_svg: { name: "QIDI Max4", w: 558, h: 612, depth: 578, finish: "silver", front: "max4" },
};
const qidiModel = model => Object.hasOwn(QIDI_MODELS, model) ? QIDI_MODELS[model] : null;
const qidiFields = ["entity", "progress", "temperature", "bed_temperature"];
const qidiRules = { entity: "moonraker.sensor:print_state+one", progress: "moonraker.sensor:progress+one", temperature: "moonraker.sensor:heater_temperature+one", bed_temperature: "moonraker.sensor:bed_temperature+one" };
const qidiConfig = (kind, c) => {
  if (kind !== "printer_3d" || !qidiModel(c?.model)) return c;
  const out = { ...c };
  for (const k of [...DEF.printer_3d.fields, ...P3_ONE, ...P3_LISTS, "camera", "nozzle_temperatures", "ams", "power_solar", "energy_solar", "price_per_kwh", "switch_low", "switch_high", "extra_tiles", "extra_controls", "estimate", "last_cycle", "unload_entity", "target_temperature", "outlets", "progress_reverse"]) {
    if (!qidiFields.includes(k)) delete out[k];
  }
  return out;
};
const qidiNumber = (st, id, isTemp) => {
  if (!st || !/^sensor\./.test(String(id))) return null;
  const raw = String(st.state).trim(), val = Number(raw), unit = st.attributes?.unit_of_measurement;
  if (!raw || !Number.isFinite(val)) return null;
  if (!isTemp) return unit === "%" && val >= 0 && val <= 100 ? val : null;
  if (!["°C", "°F"].includes(unit)) return null;
  return unit === "°F" ? (val - 32) * 5 / 9 : val;
};
const qidiState = (main, id) => {
  if (!main) return "unavailable";
  if (!/^sensor\./.test(String(id))) return "unknown";
  const word = String(main.state).toLowerCase().trim();
  const map = { standby: "standby", printing: "printing", paused: "paused", complete: "finished", cancelled: "stopped", error: "failed", unavailable: "unavailable" };
  return Object.hasOwn(map, word) ? map[word] : "unknown";
};
const qidiCompute = (c, m, S) => {
  m.status = qidiState(m.main, c.entity);
  m.progress = ["standby", "unavailable", "unknown"].includes(m.status) ? null : qidiNumber(S(c.progress), c.progress, false);
  m.tempVal = qidiNumber(S(c.temperature), c.temperature, true);
  m.bedTemp = qidiNumber(S(c.bed_temperature), c.bed_temperature, true);
  m.tempUnit = "°C";
  m.watts = m.wGrid = m.wSolar = m.pw = m.pwS = m.sw = m.energy = m.energyS = m.cost = m.remaining = null;
  m.nozzles = []; m.ams = []; m.fans = []; m.amsHum = [];
  m.lights = false;
  return m;
};
const qidiRender = (sr, m) => {
  const g = sr.querySelector(".qd-front");
  if (!g) return;
  const pct = g.querySelector(".qd-progress-value"), text = g.querySelector(".qd-lcd");
  const word = { standby:"STBY", printing:"PRINT", paused:"PAUSE", finished:"DONE", stopped:"STOP", failed:"ERROR", unavailable:"—", unknown:"?" }[m.status] || "?";
  text.textContent = word;
  pct.textContent = m.progress == null ? "—" : `${Math.round(m.progress)} %`;
  g.querySelectorAll(".qd-progress").forEach(el=>el.style.setProperty("--qd-progress", m.progress == null ? "0" : String(m.progress / 100)));
  g.classList.toggle("qd-no-progress", m.progress == null);
};
