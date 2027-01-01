# Hue physical detection sensors and Sensereo MS-1

Seven model/finish choices, displayed as dedicated original front-on illustrations. Four Hue motion hardware generations, two Secure Contact factory finishes, and one certified Sensereo MS-1 model series. No added commands, privacy/occupancy inference, physical LED state, lamp control, or safety guarantee.

| `model` | Factory finish and exact manufacturer identity | Card and mapped primary |
|---|---|---|
| `hue_sml001` | Indoor Motion Sensor, legacy SML001 / 9290012607, white | motion-sensor, `entity` |
| `hue_sml003` | Indoor Motion Sensor, SML003 / 9290030675 (UK 929003067501, 8719514342125), white | motion-sensor, `entity` |
| `hue_sml002` | Outdoor Motion Sensor, legacy SML002 / 9290019758, black case and white lower lens | motion-sensor, `entity` |
| `hue_sml004` | Outdoor Motion Sensor, SML004 / 9290030674 (UK 8719514342262), black case and white lower lens | motion-sensor, `entity` |
| `hue_soc001_white` | Secure Contact Sensor SOC001, 929003563903 (EU/UK 8719514487345), white | door-sensor, `entity` |
| `hue_soc001_black` | Secure Contact Sensor SOC001, 929003563801 (US UPC 046677580957), black | door-sensor, `entity` |
| `sensereo_ms1` | MS-1 LZ-1956Z, including current MS-1 Interlink with the same model series/front geometry, white | smoke-detector, `entity_smoke` |

The legacy and new Hue motion sensors in each indoor/outdoor pair have a deliberately shared original front geometry based on product images; the model identifiers remain individually selectable. The two SOC001 finishes have the same 70 × 22 mm housing and 22 × 12 mm magnet. Magnet separation in the open illustration is schematic, not an actual door position or distance measurement; unknown/unavailable is not a closed reading.

## Native Home Assistant mapping and limits

- Hue PIR: map the physical device's actual `binary_sensor` with class `motion` (Hue Bridge) or `occupancy` (Zigbee2MQTT PIR report). The latter is used strictly as its **reported detection state**, not proof of people, occupancy, identity, presence in a room or lighting. `on` animates a dashboard cue, `off` is clear, and any missing or invalid reading is unavailable/unknown. No inferred recent occupancy. Optional `entity_illuminance` is a nonnegative reported illuminance sensor in lx, `entity_temperature` is a measured temperature sensor in °C/°F, and `entity_battery` a reported battery % or battery binary sensor. None is synthesized. The bright/dark lens does not claim the physical room's light level.
- Hue Secure Contact: map one sensor's reported `binary_sensor` with device class opening, door, window or garage_door. No multi-sensor aggregation in this precise model. The existing open-duration warning is based on the reported open timestamp, not a security judgement, and the battery tile reflects only the named sensor. Do not map locks or motion.
- Sensereo MS-1: **Matter over Thread**, not Zigbee. Map the Matter SmokeCoAlarm local `SmokeState` binary sensor (class smoke) to `entity_smoke`. Do not map the separate interconnected smoke alarm or test-in-progress source as local smoke. Only explicit `on`/ `off` state is accepted; numeric thresholds or the state of another alarm cannot create an alarm or clear the local reading. Optional actual `entity_battery` may be the Matter low-battery alert or a reported percentage. MS-1 has two distinct batteries; the mapped entity is not proof of the sealed detection battery condition, and the module connectivity battery must not be mistaken for the detection battery. Model is read-only; no silence, test, siren or valve action. The product's actual indicator stays neutral; red animated/dashboard ring is an abstract report, retained with reduced motion. This card is not a safety device or replacement for the physical alarm, manufacturer maintenance and local safety instructions. No physical alarm or live Home Assistant tests.
- Sensereo MSC-1 AK-960SCM is separately HA-certified but is a distinct combination detector with an LCD; not covered by this requested MS-1 scope. No interlink command/state display is implemented.

```yaml
type: custom:appliance-motion-sensor-card
model: hue_sml003
entity: binary_sensor.hue_hall_motion
entity_battery: sensor.hue_hall_battery
entity_illuminance: sensor.hue_hall_illuminance
entity_temperature: sensor.hue_hall_temperature
```

```yaml
type: custom:appliance-door-sensor-card
model: hue_soc001_white
entity: binary_sensor.hue_window_contact
entity_battery: sensor.hue_window_battery
```

```yaml
type: custom:appliance-smoke-detector-card
model: sensereo_ms1
entity_smoke: binary_sensor.sensereo_local_smoke
entity_battery: binary_sensor.sensereo_battery_alert
```

## Reference ledger

- Signify [official equipment IDs](https://www.philips-hue.com/en-gb/support/hue-motionaware) lists SML001, SML003, SML002, SML004 and SOC001. OEM current [Indoor](https://www.philips-hue.com/en-gb/p/hue-motion-sensor-indoor-weiss/8719514342125), [Outdoor](https://www.philips-hue.com/en-gb/p/hue-motion-sensor-outdoor-schwarz/8719514342262), [white Secure Contact](https://www.philips-hue.com/en-gb/p/hue-secure-kontaktsensor-weiss/8719514487345), [black Secure Contact](https://www.philips-hue.com/en-us/p/hue-secure-contact-sensor/046677580957), including OEM dimension artwork and colour. Actual device images used for visual reference only; original SVG, no images incorporated.
- Zigbee2MQTT [SML001](https://www.zigbee2mqtt.io/devices/9290012607.html), [SML003](https://www.zigbee2mqtt.io/devices/9290030675.html), [SML002](https://www.zigbee2mqtt.io/devices/9290019758.html), [SML004](https://www.zigbee2mqtt.io/devices/9290030674.html), [SOC001](https://www.zigbee2mqtt.io/devices/9290035639.html) and [exact converter source](https://github.com/Koenkk/zigbee-herdsman-converters/blob/master/src/devices/philips.ts) confirm actual Zigbee model IDs, measured attributes and motion/contact reports. Hue Bridge integration [official documentation](https://www.home-assistant.io/integrations/hue/) and [HA Core 2026.12.4 Hue binary sensor implementation](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/hue/v2/binary_sensor.py) confirm direct motion/contact classes.
- Sensereo [original MS-1 exact model manual](https://sensereo.com/wp-content/uploads/2025/05/MS-1_UserManual_A_Matter_Thread_Smoke_Alarm_Guide_e.pdf), pages 2 and 15, and [current MS-1 Interlink manual](https://cdn.shopify.com/s/files/1/0648/0658/4491/files/MS-1_Interlink_Manual_7.pdf?v=1787988476) identify LZ-1956Z, 110 × 110 × 41.6 mm, front test/hush button, top indicator and lower grille. Current [MS-1 Interlink product](https://sensereo.com/ms-1-interlink/) and [Works With Home Assistant certified model](https://www.home-assistant.io/integrations/sensereo/) confirm the source-backed compatibility via Matter/Thread. [HA Core Matter binary sensor mapping](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/matter/binary_sensor.py) distinguishes SmokeState, interconnected smoke, test state and per-entity battery alert.

## Actual mock-entity browser previews

- Motion: [normal](roadmap-hue-detection-01-normal.gif) / [compact](roadmap-hue-detection-01-compact.gif).
- Contact and MS-1: [normal](roadmap-hue-detection-02-normal.gif) / [compact](roadmap-hue-detection-02-compact.gif).
- [25 fps dashboard cue](roadmap-hue-detection-motion.gif), actual built-card renders. These are smoke/contact/motion entity examples, not live physical detector tests.
