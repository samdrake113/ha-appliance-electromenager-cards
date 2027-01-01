# EHEIM aquarium equipment — native and documented external telemetry

The existing `custom:appliance-aquarium-card` gains four professionel 5e filter fronts, four thermocontrol+ e heater fronts and one autofeeder+ front. The original generic tank, lighting, fish animation and energy/cost handling remain unchanged. Selecting an EHEIM model uses a standalone, **read-only** equipment illustration. It does not access an appliance directly, install an integration, call a service or claim live physical testing.

## Exact OEM model inventory

The native [Home Assistant EHEIM Digital documentation (2026.12.4)](https://www.home-assistant.io/integrations/eheimdigital/) lists professionel5e and thermocontrol+e with their actual entities. EHEIM's OEM product pages establish the installed device front/finish and dimensions; product imagery is reference only, the drawings are original SVG. All filter units are the marketed graphite/black housing with silver latch, and the heater units have black head/glass tube. Filter 350 has the Xtender dial and opaque canister with reinforcing contours; 450/550 and 700/800 have the dark translucent canister; 600T is an integrated-heater variant with its lower front control strip, which is drawn inert. The dimensions represent the same physical unit whether marketed under the legacy capacity name or updated rating.

| Model key | Exact OEM product | Width × height (mm) / finish |
|---|---|---|
| `eheim_prof_5e_350` | [professionel 5e 350, 2274020/type 2274](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-350) | 238 × 398, graphite |
| `eheim_prof_5e_450_550` | [professionel 5e 450, currently 550, 2076010/type 2076](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-450) | 264 × 474, graphite/black |
| `eheim_prof_5e_600t` | [professionel 5e 600T, 2178010/type 2178](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-600t) | 264 × 534, graphite |
| `eheim_prof_5e_700_800` | [professionel 5e 700, currently 800, 2078010/type 2078](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-700) | 264 × 534, graphite/black |
| `eheim_thermocontrol_150` | [thermocontrol+ e 150 W, 3666010](https://eheim.com/en_GB/aquatics/technology/aquarium-heaters/thermocontrol-e/thermocontrol-e-150) | 32 × 327, black/glass |
| `eheim_thermocontrol_200` | [thermocontrol+ e 200 W, 3667010](https://eheim.com/en_GB/aquatics/technology/aquarium-heaters/thermocontrol-e/thermocontrol-e-200) | 32 × 386, black/glass |
| `eheim_thermocontrol_250` | [thermocontrol+ e 250 W, 3668010](https://eheim.com/en_GB/aquatics/technology/aquarium-heaters/thermocontrol-e/thermocontrol-e-250) | 32 × 431, black/glass |
| `eheim_thermocontrol_300` | [thermocontrol+ e 300 W, 3669010](https://eheim.com/en_GB/aquatics/technology/aquarium-heaters/thermocontrol-e/thermocontrol-e-300) | 32 × 486, black/glass |
| `eheim_autofeeder_3583` | [autofeeder+, 3583220/type 3583](https://eheim.com/en_GB/aquatics/accessories/feeding/autofeeder/eheim-autofeeder) | 146.2 × 77.2, graphite/smoky drum; [OEM dimensions](https://eheim.com/media/pdf/f2/9b/a2/3583_autofeeder.pdf) |

The [pinned eheimdigital protocol library filter model resolver](https://github.com/autinerd/eheimdigital/blob/0ddc78fe967ff2de5ac3826f38280f73827b5475/eheimdigital/filter.py#L356) maps protocol versions 74, 76, 78, and differentiates the 600T via the reported thermo flag. The modern 550/800 names are OEM aliases for types 2076/2078 respectively; no duplicate physical artwork or unsupported variant claim. All four thermocontrol+e ratings are explicitly in the OEM range and the native HA climate integration supports the family. The heater shows the actual full-length front with a separate enlarged static control head detail to retain readability; no simulated screen/electrical state. Neither its housing, cable nor suction cups is animated. The 600T's integrated heater is not a separate thermocontrol+ e HA climate entity and no temperature or heater operation is inferred from its filter telemetry.

## Filter telemetry — native HA integration

```yaml
type: custom:appliance-aquarium-card
model: eheim_prof_5e_350
entity_eheim_pump: switch.my_eheim_pump
entity_eheim_speed: sensor.my_eheim_current_pump_speed
entity_eheim_service: sensor.my_eheim_remaining_hours_until_service
```

Use actual same-device HA entities, not these example IDs. The [HA 2026.12.4 sensor source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/eheimdigital/sensor.py) defines current pump speed as frequency (Hz) and remaining service time as duration (hours, potentially HA display days). [Native switch source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/eheimdigital/switch.py) reports pump state. A read-only on/off status badge and exterior UI pulse indicate the explicitly reported pump switch state; no inferred rotation, measured water flow, L/h conversion, filtration performance, health or animal status. A measured speed reading alone is insufficient for activity animation. Service time is the reported duration only, no prediction or treatment recommendation. Invalid units, missing and unavailable sensor values are unknown; zero is a genuine value.

## Heater telemetry — native HA integration

```yaml
type: custom:appliance-aquarium-card
model: eheim_thermocontrol_250
entity_eheim_climate: climate.my_eheim_heater
```

The [native HA 2026.12.4 climate source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/eheimdigital/climate.py#L110-L132) maps the heater's actual measured `current_temperature`, native temperature unit, and explicit `hvac_action` from reported heating and active flags. The card takes only the mapped climate entity's measured water temperature with explicit HA temperature unit (°C or °F), and the reported action `heating`, `idle` or `off`. **No target-temperature comparison**, inferred heating, physical heating animation, heater operation, set point, alarm or health assessment. The neutral UI signal pulses when reported action is `heating` only. Unavailable or unsupported action remains unknown; reported temperature is independent. No colour-based temperature risk assertion.

## Autofeeder+ — external read-only entity mapping, not native HA support

The native EHEIM Digital integration explicitly [does not support autofeeder+ entities](https://www.home-assistant.io/integrations/eheimdigital/#known-limitations); the [HA feature request](https://github.com/orgs/home-assistant/discussions/545) documents the gap. EHEIM's [documented GET status](https://api.eheimdigital.com/docs/eheim_digital_api/autofeeder-status/) and the [pinned eheimdigital protocol library autofeeder handler](https://github.com/autinerd/eheimdigital/blob/0ddc78fe967ff2de5ac3826f38280f73827b5475/eheimdigital/autofeeder.py#L93-L112) expose actual reported `FEEDER_DATA.weight` in grams and `FEEDER_DATA.isSpinning`. This choice only accepts **existing user-created external HA sensors** that genuinely mirror that particular feeder's reported fields, not native eheimdigital entities, command history, scheduled feeding, a physical switch, or a calculated estimate. The card never connects to a feeder API.

```yaml
type: custom:appliance-aquarium-card
model: eheim_autofeeder_3583
entity_eheim_spinning: binary_sensor.my_external_feeder_drum_spinning
entity_eheim_weight: sensor.my_external_feeder_reported_food_weight
```

The external binary sensor `on` means the device actually reports its drum is spinning; `off` means idle, and unknown/unavailable remains unknown. Only the exterior status overlay pulses in the spinning state. No animation of the physical mechanism, pellet graphic, food output, consumption, successful feeding, feeding quantity or fill percentage. Food weight is the reported grams (no volumetric inference or health assessment). The protocol does not establish an actual last-feed timestamp, so this card does not calculate or display one. No feed command or any remote actuator capability.

## Explicitly held

**powerLED+**: Passive luminaires rely on LEDcontrol+; the official HA integration supports only the separate classicLEDcontrol+e brightness-only channels. [HA issue #160405](https://github.com/home-assistant/core/issues/160405) confirms LEDControl+ type 3 was not fully supported; contemporary native documentation still omits it. No individually recognised exact powerLED+ fixture or genuine per-fixture colour/brightness telemetry established. Do not substitute the classicLED controller or interpret shared channels as individual fixture readings. Hold powerLED+ artwork pending exact per-unit evidence. Other EHEIM categories (classicVARIO+e, reeflexUV+e, pH/climacontrol, etc.) are not in this requested slice.

## Verification

Exact tested upstream `bb33a53b6a5d91c4eeb1e01039094c4a86b93262`; full hosted Validate and integration against actual current main are required before an upstream PR. Focused repository aquarium tests cover prior generic tank and all nine exact EHEIM models, including known/unavailable/missing/invalid status and units, real Chromium normal/compact/reduced gallery, deterministic build, all 20 locales and Portuguese checks. Only the card's exterior UI signal animates when actual activity is reported; reduced motion and `animations: false` disable it. Native options ignore legacy generic tank settings/controls and arbitrary extra tiles/controls. No live hardware, credentials or actions were used.

![Actual rendered EHEIM card states](eheim-aquarium-states.gif)
