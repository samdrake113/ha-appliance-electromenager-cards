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

[← All cards](../../README.md#the-cards)

### AirGradient connected monitors

<p align="center"><img src="../roadmap-airgradient-motion.gif" width="600" alt="AirGradient ONE, Open Air and Go with an animated Home Assistant data-availability cue"></p>

The following manual model options use original front-view illustrations and the native [AirGradient integration](https://www.home-assistant.io/integrations/airgradient/). The visible hardware display and indicator lights remain neutral: the moving line below the device is a **card-only data availability cue**, not the physical LED, power, measured air safety, occupancy or charging status. The badge counts valid mapped measurements; individual tiles retain the existing configurable air-quality thresholds. The artwork and cue are compatible with reduced motion and the card's animation toggle.

| Model option | Device and physical finish |
| --- | --- |
| `airgradient_one_i9psl_de` | ONE I-9PSL-DE, display-equipped white case |
| `airgradient_open_air_o1pst` | Open Air O-1PST, white cover and blue base |
| `airgradient_open_air_o1ppt` | Open Air O-1PPT, same external case, two PM modules instead of CO₂ |
| `airgradient_go_p1psg` | Go P-1PSG, translucent upper shell and blue base as in the specification |

Select the appropriate physical model manually and map only sensors actually created by your integration. Do not map raw gas ticks, raw PM25, particle counts or unrelated sensors. CO₂ is ppm; PM1/2.5/10 are µg/m³; TVOC and NOx are unitless **indexes** (not concentrations); humidity is percent; temperature is °C/°F. The O-1PPT configuration does not expose CO₂. Open Air's reported temperature/humidity can differ from ambient conditions; Go likewise has internal heat limitations. No measurements are synthesized, and no control is added. AirGradient's native particle-count entity uses particles/dL and is intentionally excluded from the generic PM0.3 thresholds; Go battery, pressure and GPS are not represented in this card. Exact physical device testing is not claimed.

```yaml
type: custom:appliance-air-quality-card
model: airgradient_one_i9psl_de
entity_co2: sensor.my_airgradient_carbon_dioxide
entity_pm1: sensor.my_airgradient_pm1
entity_pm25: sensor.my_airgradient_pm25
entity_pm10: sensor.my_airgradient_pm10
entity_voc: sensor.my_airgradient_voc_index
entity_nox: sensor.my_airgradient_nox_index
entity_temperature: sensor.my_airgradient_temperature
entity_humidity: sensor.my_airgradient_humidity
```

Replace the example entity IDs with your actual entities. Missing, unknown, incompatible units or invalid values remain unavailable. Additional source-backed models are held until their physical finish and actual HA entity support can be verified. See the [OEM model list](https://www.airgradient.com/documentation/kb/kb-diy-airgradient-models/), [ONE specification](https://www.airgradient.com/documents/spec-sheets/Spec_Sheet_AirGradient_ONE_I-9PSL.pdf), [Open Air specification](https://www.airgradient.com/documents/spec-sheets/Spec_Sheet_AirGradient_Open_Air_O-1PST.pdf), [OEM comparison of both Open Air configurations](https://www.airgradient.com/blog/airgradient-vs-purple-air/), and [Go specification](https://www.airgradient.com/documents/manuals/Spec_Sheet_AirGradient_Go.pdf). These are references only; no OEM artwork is embedded.
