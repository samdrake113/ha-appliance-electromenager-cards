# Air quality

`custom:appliance-air-quality-card`

<p align="center"><img src="../air-quality.gif" width="360" alt="Air quality card"></p>

An air quality monitor in one card. Every sensor is optional: only the ones you configure are shown.

- **Central indicator**: a face in a ring that goes from **Good** to **Bad** following the worst pollutant (CO₂, particulates, VOC, NOx, formaldehyde, gases, radon). Humidity, temperature, pressure, noise and oxygen are coloured but do not count in the indicator. When the air degrades, dust particles float around the face; when it is good, sparkles twinkle.
- **One tile per measurement**: value coloured by thresholds and a mini 24 h curve.
- **24 h curve**: click a tile to show its curve, with the threshold bands in colour and a tooltip (value and time) when you hover or touch the curve. The history comes from the Home Assistant recorder, completed by the values seen live.

| Measurement | Good | Moderate | Poor | Bad |
|---|---|---|---|---|
| CO₂ (ppm) | < 800 | 800 – 1000 | 1000 – 1500 | ≥ 1500 |
| PM2.5 (µg/m³) | < 12 | 12 – 35 | 35 – 55 | ≥ 55 |
| PM10 (µg/m³) | < 20 | 20 – 50 | 50 – 100 | ≥ 100 |
| VOC (ppb) | < 220 | 220 – 660 | 660 – 2200 | ≥ 2200 |
| Formaldehyde (µg/m³) | < 30 | 30 – 60 | 60 – 100 | ≥ 100 |
| PM0.3 (#/cm³) | < 500 | 500 – 1500 | 1500 – 3000 | ≥ 3000 |
| PM1 (µg/m³) | < 10 | 10 – 25 | 25 – 40 | ≥ 40 |
| PM4 (µg/m³) | < 15 | 15 – 40 | 40 – 75 | ≥ 75 |
| NOx (index) | < 20 | 20 – 150 | 150 – 300 | ≥ 300 |
| CO (ppm) | < 9 | 9 – 25 | 25 – 50 | ≥ 50 |
| NO₂ (µg/m³) | < 40 | 40 – 100 | 100 – 200 | ≥ 200 |
| O₃ (µg/m³) | < 60 | 60 – 100 | 100 – 180 | ≥ 180 |
| Radon, radon long term (Bq/m³) | < 100 | 100 – 150 | 150 – 300 | ≥ 300 |
| Propane (%LEL) | < 5 | 5 – 10 | 10 – 20 | ≥ 20 |
| Noise (dB) *(tile only)* | < 45 | 45 – 65 | 65 – 80 | ≥ 80 |
| Humidity (%) | 40 – 60 | 30 – 70 | else | far out of range |
| Temperature (°C) | 19 – 24 | 17 – 26 | else | far out of range |
| Oxygen (%) *(tile only)* | 19.5 – 23.5 | 18 – 25 | else | far out of range |
| Pressure (hPa) *(tile only)* | 1000 – 1026 | 985 – 1040 | else | far out of range |
| Illuminance (lx) *(tile only)* | neutral (no default threshold) | — | — | — |

For VOC, the thresholds adapt to the unit of the entity (ppb, µg/m³, mg/m³, ppm or index). CO (ppb), NO₂ / O₃ (ppb), radon (pCi/L), propane (ppm) and pressure (inHg, mmHg, kPa…) are converted too. Override any of them with `thresholds`.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_humidity`, `entity_co2`, `entity_pm1` to `entity_pm10`, `entity_voc`, `entity_temperature`, `entity_nox`, `entity_co`, `entity_no2`, `entity_o3`, `entity_radon`, `entity_radon_long_term`, `entity_pressure`, `entity_noise`, `entity_illuminance`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-air-quality-card
entity_co2: sensor.living_room_co2
entity_pm25: sensor.living_room_pm25
entity_pm10: sensor.living_room_pm10
entity_voc: sensor.living_room_tvoc
entity_hcho: sensor.living_room_formaldehyde      # optional
# also optional: entity_pm03, entity_pm1, entity_pm4, entity_nox, entity_co, entity_no2, entity_o3,
#   entity_radon, entity_radon_long_term, entity_propane, entity_o2, entity_pressure, entity_noise, entity_illuminance
entity_humidity: sensor.living_room_humidity
entity_temperature: sensor.living_room_temperature
thresholds:                                       # optional: [good→moderate, moderate→poor, poor→bad]
  co2: [700, 1000, 1400]
```

## UniFi Air Quality Sensor

All UniFi devices with a drawing: [UniFi](../unifi.md).

`model: unifi_air_quality` draws the sensor (UP-AirQuality) instead of the face. Its ring takes the colour of the overall level of the card. That is the card's own scale, not the colour Ubiquiti gives the real ring.

These are animated drawings, not photos, in the only colour the products are sold in. The device never changes shape, size or place: only its lights, its moving part and the marks around it change. List the other entities of the device in `indicators`: the card finds out by itself what each one is, a click on a mark opens it, and the marks are larger when there are only a few. Home Assistant's own integration does not cover this sensor: it needs the community integration [ha-unifi-air-quality](https://github.com/mvs90/ha-unifi-air-quality) (checked against 0.6.3).

| Home Assistant | Option | What changes in the picture |
|---|---|---|
| Measurements: good, moderate, poor, bad | `entity_co2`, `entity_pm25`… | ring green, yellow, red, violet |
| Air quality index, vape index and any other measurement | `indicators` | its name with the value |
| Alarm of each measurement (12) | `indicators` | its name in a grey circle, or in a red triangle |
| Alerts of each measurement (12 switches) | `indicators` | green bell, or struck out, with its name |
| Alarm event: started, ended | `indicators` | red bell, or bell struck out, with the measurement; grey after five minutes |
| Status light | `indicators` | light on the top and lamp mark blue, or out and struck out |
| Light ring | `indicators` | ring lit, or only a thin line, and its switch |
| Touch feedback, night mode, vape detection | `indicators` | their sign over a green or grey switch |
| Ring shows: air quality, CO₂ | `indicators` | ring sign with *AQI*, or molecule with *CO₂* |
| any of them: unavailable | | grey dashed box with a cross; the device itself turns dark when its main entity is unavailable |
| any of them: unknown | | yellow dotted box with a question mark |

```yaml
type: custom:appliance-air-quality-card
model: unifi_air_quality
entity_co2: sensor.classroom_co2
entity_pm25: sensor.classroom_pm25
indicators:
  - binary_sensor.classroom_vape_alarm
  - switch.classroom_night_mode
```

Options: `model`, `indicators`, `name`, `thresholds`, `labels`, `illustration_size`, `transparent`, `tap_action` / `hold_action`, `language`, `show_status`, `show_sparklines`, `show_chart`, `animations`.

## Qingping native air and atmospheric sensor fronts

<img src="../xiaomi-qingping-native.gif" width="640" alt="Actual Qingping air and atmospheric sensor card states">

| Model key | Exact device | Real entity types supported by this model |
|---|---|---|
| `qingping_air_monitor_lite_cgdn1_white` | [Air Monitor Lite CGDN1](https://shop.qingping.co/products/qingping-air-monitor-lite), white with black OLED face, 63.6 × 54.6 mm front | CO₂ ppm, PM2.5/PM10 µg/m³, temperature, humidity, battery |
| `qingping_co2_temp_rh_cgp22c_white` | [CO₂ Temp & RH Monitor CGP22C](https://shop.qingping.co/products/qingping-co2-temp-rh-monitor), white 77 × 77 mm, 61 × 49 mm display | CO₂ ppm, temperature, humidity, battery |
| `qingping_baro_pro_s_cgp23w_white` | [Temp & RH Barometer Pro S CGP23W](https://qingping.cleargrass.com/en-US/temp-rh-monitor-pro-s/specifications/), white 77.2 × 77.2 mm, 61.21 × 48.72 mm display | Temperature, humidity, atmospheric pressure, battery |

The [native Home Assistant Qingping integration](https://www.home-assistant.io/integrations/qingping/) is passive read-only, and its [pinned Qingping BLE 1.3.1 parser](https://github.com/Bluetooth-Devices/qingping-ble/blob/v1.3.1/src/qingping_ble/parser.py) recognizes all three. The exact CGP23W Barometer Pro S pressure path is independently covered by the library's two [real CGP23W advertisement tests](https://github.com/Bluetooth-Devices/qingping-ble/blob/v1.3.1/tests/test_parser.py), including pressure in mbar (1009.8 and 965.9 in the fixtures), despite the official integration's shorter model summary only naming CGP1W for pressure. This model represents the verified Barometer Pro S, not a similar non-barometer Pro S or other radio variant. CGP22C has genuine CO₂ TLV readings; no PM/VOC/pressure is invented, and CGP23W has no inferred CO₂. A reported zero for PM2.5/PM10 is displayed as zero; missing PM/CO₂ remain distinctly unknown.

```yaml
type: custom:appliance-air-quality-card
model: qingping_air_monitor_lite_cgdn1_white
entity_co2: sensor.air_monitor_carbon_dioxide
entity_pm25: sensor.air_monitor_pm25
entity_pm10: sensor.air_monitor_pm10
entity_temperature: sensor.air_monitor_temperature
entity_humidity: sensor.air_monitor_humidity
entity_battery: sensor.air_monitor_battery
```

For CGP22C omit both PM fields. For exact CGP23W use `entity_pressure` instead of `entity_co2` and omit both PM fields. Pressure tiles retain the actual HA displayed unit (including hPa/mbar/kPa); the Barometer's small front reading converts that same value to kPa to fit the documented display layout. No guessed CO₂ level. Choose one exact device or manually override the real entities with appropriate sensor units. The stationary original screen illustrates a fixed front dashboard view of known measurements, not the current physical page, setting, light or alarm state. A symbolic update bar fades when a reported environmental reading changes, and an external battery symbol pulses only for a valid reading below `battery_low` (default 20). Reduced motion or `animations: false` stops these animations; unknown/dropped readings do not animate. No VOC/changing alarm colour, fan, controls, charging or occupancy inference; charts/extra controls and generated aggregate air-quality face are absent from these exact read-only variants. Click a tile to open the relevant HA entity details.

Battery/USB-powered Wi-Fi devices may only broadcast periodically and HA can retain the last value (especially on battery). The integration can represent externally powered status as 100% battery; this card shows the reported number, not proof of charging or autonomy. No live hardware or firmware changes were made. Focused tests and actual normal/compact/reduced-motion renders use real model-specific entity-shaped mock readings. Existing generic and UniFi variants remain unchanged.

Other exact Qingping variants (e.g. CGP1W, CGF1W and clock-first products) and other Xiaomi climate/clock devices are intentionally deferred until their separate hardware geometry, variant identity and telemetry are checked. This is a bounded verified batch rather than a claim of every worldwide Xiaomi/Qingping model.

[← All cards](../../README.md#the-cards)
