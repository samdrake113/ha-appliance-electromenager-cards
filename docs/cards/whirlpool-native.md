# Whirlpool – native regional connected appliance fronts

<p align="center"><img src="../whirlpool-native.gif" width="329" alt="Actual rendered Whirlpool card with reported state cue"></p>

These models use the official [Home Assistant Whirlpool Appliances integration](https://www.home-assistant.io/integrations/whirlpool/), with the [2026.12.4 Core implementation](https://github.com/home-assistant/core/tree/2026.12.4/homeassistant/components/whirlpool) and its pinned [Whirlpool sixth sense 2.2.0 library fixtures](https://github.com/abmantis/whirlpool-sixth-sense/tree/2.2.0/tests/data). The model revisions are kept exact. OEM marketing pages use the base model (omitting the service revision suffix); the specific HA revisions are documented or present in the pinned integration fixtures.

| Card | Model and region | Front reference | `model` |
|---|---|---|---|
| Air conditioner | SPIW309A2WF, EU white | [Whirlpool Spain product](https://www.whirlpool.es/w/aire-acondicionado-whirlpool-spiw309a2wf/853120201070) | `whirlpool_spiw309a2wf` |
| Air conditioner | SPIW312A2WF, EU white | [Whirlpool Spain product](https://www.whirlpool.es/w/aire-acondicionado-whirlpool-spiw312a2wf/853120201080) | `whirlpool_spiw312a2wf` |
| Air conditioner | SPIW409A2WF, EU white | [OEM exact product sheet (archived copy)](https://manualzz.com/doc/58467742/whirlpool-spiw409a2wf-air-conditioner-product-data-sheet), [OEM manual](https://whirlpool-cdn.thron.com/static/LQM2DP_Ifu1_2EXZ5Z.pdf) | `whirlpool_spiw409a2wf` |
| Washer | WTW6120HW2, US white top-load | [Whirlpool US model and photo](https://www.whirlpool.com/owners-center-pdp.WTW6120HW.html), [white smart family](https://www.whirlpool.com/content/whirlpoolv2/en_us/compare.WTW6120HW.WED6120HW.html) | `whirlpool_wtw6120hw2` |
| Washer | WTW8127LW1, US white top-load | [Whirlpool US model/photo](https://www.whirlpool.com/laundry/washers/top-load/p.WTW8127LW.html) | `whirlpool_wtw8127lw1` |
| Dryer | WGD8127LW3, US white gas | [Whirlpool US model](https://www.whirlpool.com/laundry/dryers/gas/p.WGD8127LW.html), [OEM front/dimensions](https://www.whirlpool.ca/content/dam/global/documents/202009/dimension-guide-w11412666-revb.pdf) | `whirlpool_wgd8127lw3` |
| Dryer | WED8127LW1, US white electric | [Whirlpool US model](https://www.whirlpool.com/laundry/dryers/electric/p.7.4-cu.-ft.-top-load-electric-dryer-with-advanced-moisture-sensing.wed8127lw.html), [OEM front/dimensions](https://www.whirlpool.ca/content/dam/global/documents/202009/dimension-guide-w11412666-revb.pdf), [pinned library fixture](https://github.com/abmantis/whirlpool-sixth-sense/blob/2.2.0/tests/data/dryer_data.json) | `whirlpool_wed8127lw1` |
| Oven | WOS72EC0HS01, US stainless single wall oven | [Whirlpool OEM front/specification](https://www.whirlpool.com/content/dam/global/documents/202003/specification-sheet-wos72ec0hspecsheetv01.pdf), [pinned library fixture](https://github.com/abmantis/whirlpool-sixth-sense/blob/2.2.0/tests/data/oven_data.json) | `whirlpool_wos72ec0hs01` |

The 309/312 indoor units and 8127 white dryers share their manufacturer front geometry. The older 409 is slightly narrower. All drawings are original and independent of cloud picture URLs. The exact model selects its finish. Legacy `view: side` or `finish` cannot overwrite these native fronts.

**Regional limitation:** the Whirlpool integration requires the account's own region and correct app brand. The manufacturer’s UK “6th Sense” wording often refers to local load sensing, not Wi-Fi; none of the exact UK Whirlpool laundry SKUs examined had both verified OEM connected status and HA model evidence. This is a bounded region-labelled range, not a claim that US laundry or cooking hardware works on a UK account. Other colour variants may be genuine (e.g. Chrome Shadow dryers and black/white wall ovens) but their exact HA revisions are not established here. No refrigerator is claimed: the pinned refrigerator fixture is CZE12 (Consul), not Whirlpool. New AWS-only devices and unverified older/newer appliance variants are held; the documented backend/account discovery issues can affect real availability. The W9 OS2 4S1 P EU oven has an owner experiment but not established support in the pinned Core integration. The WOC54EC0HS00 combination oven is community-reported in a separate unofficial integration; its dual-cavity semantics are not assumed here.

## Washer / dryer

Map the actual native state sensor and optional binary door, end time and (washer only) dispenser level entities. When Core reports the appliance offline, the entity becomes unavailable. Unknown, restored and missing states display unavailable rather than retaining activity. Only known machine-running states animate the separate external status marker; individual washer phase names are the integration's own reported status. No drum rotation, water, actual panel lighting, gas flame or drying heat are assumed. Door glyph reflects the reported open/closed binary sensor. The end-time sensor is shown only during reported running, not after a cycle has finished. The dispenser level, if configured, follows the exact discrete enum; no interpolated percentages. The integration may not expose this sensor on every washer, and it is disabled by default.

```yaml
type: custom:appliance-washer-card
model: whirlpool_wtw8127lw1
entity: sensor.washer_state
door: binary_sensor.washer_door
remaining: sensor.washer_end_time
wp_tank: sensor.washer_whirlpool_tank   # optional
```

```yaml
type: custom:appliance-dryer-card
model: whirlpool_wed8127lw1
entity: sensor.dryer_state
door: binary_sensor.dryer_door
remaining: sensor.dryer_end_time
```

## Air conditioner

Map the native climate entity. Core 2026.12.4 exposes HVAC **mode**, current and target temperatures, and optionally humidity; it does not publish an actual compressor `hvac_action`. The external teal/blue/amber cue depicts the reported fan-only/cool/heat **mode**, not active airflow or compressor operation. The unit itself does not animate a flap, fan or air stream; no target-temperature, power or fan service is offered by this card.

```yaml
type: custom:appliance-ac-split-card
model: whirlpool_spiw312a2wf
entity: climate.whirlpool_aircon
```

## Oven

Map the single oven cavity **state sensor** (not the cook mode select). The Core integration exposes standby, preheating and cooking; optional current temperature, target and cook mode are read for display only. Unknown cavity status never implies heat from temperature/target or watts; no estimated progress bar or remote command. Core's target temperature setter can actually start cooking when idle: this card never calls it.

```yaml
type: custom:appliance-oven-card
model: whirlpool_wos72ec0hs01
entity: sensor.oven_state
temperature: sensor.oven_current_temperature
target_temperature: number.oven_target_temperature  # optional, read only
program: select.oven_cook_mode  # optional, read only
```

Native models suppress the generic switch, unload and inferred cycle behaviour; any separately configured measured power/energy tiles remain separate readings. The existing generic and other manufacturer models are unchanged. Motion obeys reduced-motion and `animations: false`. Source and browser-fixture verification only; no real account or appliance was accessed or operated.

[← All cards](../../README.md#the-cards)
