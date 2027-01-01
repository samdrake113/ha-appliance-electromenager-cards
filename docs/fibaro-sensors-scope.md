# FIBARO hazard sensor illustrations (Z-Wave / Home Assistant)

Three front-on white factory finishes, with precisely mapped dashboard status. A dashboard visualization is **not** a certified safety device, not a substitute for the actual detector or its maintenance, and cannot confirm the physical LED, siren, condition, test or safety of the environment. Follow the detector's instructions independently. No service calls are added by these three model choices.

| Model selector | Exact device | Required Home Assistant entity |
|---|---|---|
| `fibaro_fgsd_002` | FIBARO Smoke Sensor FGSD-002 Z-Wave Plus, 65 × 28 mm, white with metal grille | `binary_sensor` with device class `smoke`, mapped to `entity_smoke` |
| `fibaro_fgcd_001` | FIBARO CO Sensor FGCD-001 Z-Wave Plus, white with metal grille | `binary_sensor` with device class `carbon_monoxide`, mapped to `entity_co` |
| `fibaro_fgfs_101` | FIBARO Flood Sensor FGFS-101 (Z-Wave Plus; original Z-Wave hardware only where HA publishes a typed moisture binary sensor), 72 × 28 mm, white | `binary_sensor` with device class `moisture`, mapped to `entity_leak` |

For the first two use `custom:appliance-smoke-detector-card`, for flood use `custom:appliance-leak-detector-card`. Select the named model and explicitly map the corresponding entity. A real binary `on` displays the reported alarm, `off` displays the reported clear/dry result, and missing, incorrectly typed, unavailable, unknown or unsupported states display Unavailable. A known wet probe outranks another unavailable probe; a partly unavailable set cannot report dry. The UI ring (not a physical LED) pulses during a reported alarm, remains visible under reduced motion, and distinguishes low battery and unavailable state. No simulated smoke, CO gas, flooding or test. Temperature does not infer a hazard. The native optional low-battery binary sensor or battery sensor with % is displayed only when valid; optional measured temperature requires a real temperature sensor and °C/°F. Optional smoke/CO fault indication requires a separate reported problem binary sensor; no remote test, silence, valve or siren action. The named model does not change the generic card behavior for unrelated models. No inferred humidity, ppm threshold, heat/ice alarm or utility shutoff.

Example (substitute your own actual HA entity IDs):

```yaml
type: custom:appliance-smoke-detector-card
model: fibaro_fgcd_001
entity_co: binary_sensor.fibaro_co_detected
entity_battery: sensor.fibaro_co_battery_level
entity_temperature: sensor.fibaro_co_air_temperature
```

## Compatibility evidence

- OEM Alliance product records with manufacturer/model identifiers and product photos/operating manuals: [FGSD-002](https://products.z-wavealliance.org/z-wave-product/fibaro-smoke-sensor-2/), [FGCD-001](https://products.z-wavealliance.org/z-wave-product/fibaro-co-sensor/), [FGFS-101 Z-Wave Plus](https://products.z-wavealliance.org/z-wave-product/fibaro-flood-sensor-4/), [older FGFS-101](https://products.z-wavealliance.org/z-wave-product/fibaro-flood-sensor/). Product manual front drawings confirm concentric sensor faces, and photo confirms white and metal finish. Original artwork (no reused product photos). FGFS-101 face is shown looking straight down at its front surface as installed.
- Z-Wave JS exact configuration files: [FGSD-002](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x010f/fgsd-002.json), [FGCD-001](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x010f/fgcd-001.json), [FGFS-101 ZW5](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x010f/fgfs-101_zw5.json), [FGFS-101 ZW3](https://github.com/zwave-js/zwave-js/blob/master/packages/config/config/devices/0x010f/fgfs-101_zw3.json). Hardware generations are different protocol IDs; existing older FGFS-101 can use the same pictured case only if a real typed moisture entity is actually provided.
- [HA Z-Wave JS integration](https://www.home-assistant.io/integrations/zwave_js/), [HA binary_sensor device classes](https://www.home-assistant.io/integrations/binary_sensor/), [HA Core 2026.12.4 discovery](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/zwave_js/discovery.py), [binary sensor implementation](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/zwave_js/binary_sensor.py). These are native notification-class mappings, not a model-specific physical-device test. Verify the actual device reports the required typed entity after inclusion.
- Earlier FGSS-001 has exact Z-Wave JS recognition but its legacy alarm support has not been verified as the required HA smoke binary entity; held. The HomeKit FGBHCD-001 and FGBHFS-101 are distinct protocols and are not claimed here; their specific native HAP entity routing needs separate verification. No additional colours evidenced.

## Actual browser visual evidence

[Normal layout](roadmap-fibaro-normal.gif), [compact layout](roadmap-fibaro-compact.gif), [25 fps dashboard-ring cue](roadmap-fibaro-motion.gif). Recorded from mocked HA entity states in the built card; no physical alarm or live Home Assistant tested.
