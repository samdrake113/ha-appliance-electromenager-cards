# Gaggenau UK 200 and 400 series — Home Connect telemetry

The following exact model identifiers are documented in individual Gaggenau UK product specification sheets (linked for each SKU). They are a **bounded verified model set**, including discontinued UK models still documented for installed owners, not a claim of worldwide or current retail availability. Every drawing is an original front illustration of that model's OEM specification photo. Identical front geometries are deliberately shared between model identifiers; hinge, glass finish, frame, dimensions, and distinctive layout are preserved where visibly different. For flat induction surfaces the drawing shows the user-facing front edge plus the cooking-surface plan. The fully integrated dishwasher's exterior panel is a neutral depiction of the customer-supplied cabinet door, not a claim that Gaggenau supplies that finish.

The official [Home Assistant Gaggenau integration page](https://www.home-assistant.io/integrations/gaggenau/) points to [Home Connect](https://www.home-assistant.io/integrations/home_connect/), which documents operation-state, progress and finish-time sensors for ovens, coffee machines, and dishwashers, door state for ovens/dishwashers, and local control/connectivity for cooktops. Availability is appliance- and firmware-dependent; the card does not claim physical testing on each SKU.

These models are **read-only**: the cards never call appliance services, start programs, adjust heat, operate doors or expose generic action/extra controls. All sensors are mapped manually. Generic plug/power thresholds, zone estimates and automatic device mappings are not used. Use only matching sensors actually exposed by your appliance. Unavailable/unknown/unrecognized states remain neutral; no animation starts from temperature, power or guessed remaining time. The line below the portrait is an abstract card status marker, not a physical lamp. Running program = animated blue line, ready/finished = still green, pause/action-required/delayed = still amber, error = still red. For dishwasher doors, the interior is shown only on explicitly reported open; otherwise the neutral closed front is drawn. Oven door state is shown separately; the physical LCD is intentionally neutral. There is no simulated oven fan, steam, burner heat, coffee flow, dishwash water, or inferred stage.

## Mapping actual HA telemetry

| Option | Home Connect entity | Supported models |
|---|---|---|
| `entity` | Operation state **sensor** (inactive, ready, delayedstart, run, pause, actionrequired, finished, error, aborting) | oven, coffee maker, dishwasher |
| `gaggenau_connectivity` | Connectivity **binary sensor** (optional; when explicitly mapped, missing/off/unknown suppresses motion) | all |
| `gaggenau_local_control` | Local control **binary sensor** | hob only |
| `gaggenau_door` | Door state **sensor** (open, closed, locked) | oven, dishwasher |
| `gaggenau_progress` | Program progress **sensor** (%; only displayed during reported run) | oven, coffee maker, dishwasher |
| `gaggenau_finish_time` | Finish time **sensor** (reported timestamp; only during reported run) | oven, coffee maker, dishwasher |
| `gaggenau_temperature` | Current cavity temperature **sensor** | oven |
| `gaggenau_target` | Setpoint temperature **number** or sensor (display only; no write or more-info command) | oven |

The official integration warns that cavity temperature may have insufficient accuracy; these are reported readings, not independent safety or food-temperature measurements. Target and measured temperature remain separate. Optional mapped fields display two dashes when unavailable or invalid.

The Home Connect cooktop integration does not report reliable individual zone heating/power. A cooktop therefore displays only actual connectivity and, when mapped, local-control state. Local interaction animates the separate blue marker; it is **not** a claim of active cooking or heating. A connected but not locally controlled cooktop stays still. No burner glows, no assumed cookware, power distribution or residual heat.

```yaml
type: custom:appliance-oven-card
model: gaggenau_bop251132
entity: sensor.oven_operation_state
gaggenau_connectivity: binary_sensor.oven_connectivity
gaggenau_door: sensor.oven_door_state
gaggenau_progress: sensor.oven_program_progress
gaggenau_finish_time: sensor.oven_finish_time
gaggenau_temperature: sensor.oven_current_cavity_temperature
gaggenau_target: number.oven_setpoint_temperature
```

Coffee maker uses `style: gaggenau_cm450112` rather than model. Cooktop uses `model: gaggenau_cx492101`, `gaggenau_connectivity`, and `gaggenau_local_control` with the corresponding binary sensors. Dishwasher uses `model: gaggenau_df481101f` and the relevant operation/door/progress/time sensors. Replace every example ID with your actual HA entity. The editor provides all compatible model and telemetry fields. Standard presentation options include `layout`, `illustration_size`, `show_tiles`, `show_state`, `animations`, `labels`, `language`, `transparent`, `tile_background`, `tile_order`, `tile_sort`; reduced motion stops animation.

<p align="center"><img src="../gaggenau-home-connect.gif" width="600" alt="Representative exact Gaggenau oven, coffee maker, cooktop and dishwasher fronts with simulated reported Home Connect states."></p>

## Verified UK specification ledger

### Oven (42 models)

| Model / OEM source | Series | Finish / geometry | Card configuration |
|---|---|---|---|
| [BO420102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO420102.pdf) | 400 | Anthracite, 60×60 cm, right hinge | `model: gaggenau_bo420102` |
| [BO420112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO420112.pdf) | 400 | Stainless steel-backed glass, 60×60 cm, right hinge | `model: gaggenau_bo420112` |
| [BO421102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO421102.pdf) | 400 | Anthracite, 60×60 cm, left hinge | `model: gaggenau_bo421102` |
| [BO421112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO421112.pdf) | 400 | Stainless steel-backed glass, 60×60 cm, left hinge | `model: gaggenau_bo421112` |
| [BO450112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO450112.pdf) | 400 | Stainless steel-backed glass, 60×60 cm, right hinge | `model: gaggenau_bo450112` |
| [BO451112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO451112.pdf) | 400 | Stainless steel-backed glass, 60×60 cm, left hinge | `model: gaggenau_bo451112` |
| [BO470102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO470102.pdf) | 400 | Anthracite, 60×60 cm, right hinge | `model: gaggenau_bo470102` |
| [BO470112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO470112.pdf) | 400 | Stainless steel-backed glass, 60×60 cm, right hinge | `model: gaggenau_bo470112` |
| [BO471102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO471102.pdf) | 400 | Anthracite, 60×60 cm, left hinge | `model: gaggenau_bo471102` |
| [BO471112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO471112.pdf) | 400 | Stainless steel-backed glass, 60×60 cm, left hinge | `model: gaggenau_bo471112` |
| [BO480112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO480112.pdf) | 400 | Stainless steel-backed glass, 76×67 cm, right hinge | `model: gaggenau_bo480112` |
| [BO481112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BO481112.pdf) | 400 | Stainless steel-backed glass, 76×67 cm, left hinge | `model: gaggenau_bo481112` |
| [BOP210102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP210102.pdf) | 200 | Anthracite, 60×60 cm, right hinge | `model: gaggenau_bop210102` |
| [BOP210112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP210112.pdf) | 200 | Metallic, 60×60 cm, right hinge | `model: gaggenau_bop210112` |
| [BOP210132](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP210132.pdf) | 200 | Silver, 60×60 cm, right hinge | `model: gaggenau_bop210132` |
| [BOP211102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP211102.pdf) | 200 | Anthracite, 60×60 cm, left hinge | `model: gaggenau_bop211102` |
| [BOP211112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP211112.pdf) | 200 | Metallic, 60×60 cm, left hinge | `model: gaggenau_bop211112` |
| [BOP211132](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP211132.pdf) | 200 | Silver, 60×60 cm, left hinge | `model: gaggenau_bop211132` |
| [BOP220102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP220102.pdf) | 200 | Anthracite, 60×60 cm, right hinge | `model: gaggenau_bop220102` |
| [BOP220112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP220112.pdf) | 200 | Metallic, 60×60 cm, right hinge | `model: gaggenau_bop220112` |
| [BOP220132](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP220132.pdf) | 200 | Silver, 60×60 cm, right hinge | `model: gaggenau_bop220132` |
| [BOP221102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP221102.pdf) | 200 | Anthracite, 60×60 cm, left hinge | `model: gaggenau_bop221102` |
| [BOP221112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP221112.pdf) | 200 | Metallic, 60×60 cm, left hinge | `model: gaggenau_bop221112` |
| [BOP221132](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP221132.pdf) | 200 | Silver, 60×60 cm, left hinge | `model: gaggenau_bop221132` |
| [BOP250102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP250102.pdf) | 200 | Anthracite, 60×60 cm, right hinge | `model: gaggenau_bop250102` |
| [BOP250112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP250112.pdf) | 200 | Metallic, 60×60 cm, right hinge | `model: gaggenau_bop250112` |
| [BOP250132](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP250132.pdf) | 200 | Silver, 60×60 cm, right hinge | `model: gaggenau_bop250132` |
| [BOP251102](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP251102.pdf) | 200 | Anthracite, 60×60 cm, left hinge | `model: gaggenau_bop251102` |
| [BOP251112](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP251112.pdf) | 200 | Metallic, 60×60 cm, left hinge | `model: gaggenau_bop251112` |
| [BOP251132](https://media3.gaggenau.com/Documents/specsheet/en-GB/BOP251132.pdf) | 200 | Silver, 60×60 cm, left hinge | `model: gaggenau_bop251132` |
| [BSP220101](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP220101.pdf) | 200 | Anthracite, 60×45 cm, right hinge | `model: gaggenau_bsp220101` |
| [BSP220111](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP220111.pdf) | 200 | Metallic, 60×45 cm, right hinge | `model: gaggenau_bsp220111` |
| [BSP220131](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP220131.pdf) | 200 | Silver, 60×45 cm, right hinge | `model: gaggenau_bsp220131` |
| [BSP221101](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP221101.pdf) | 200 | Anthracite, 60×45 cm, left hinge | `model: gaggenau_bsp221101` |
| [BSP221111](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP221111.pdf) | 200 | Metallic, 60×45 cm, left hinge | `model: gaggenau_bsp221111` |
| [BSP221131](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP221131.pdf) | 200 | Silver, 60×45 cm, left hinge | `model: gaggenau_bsp221131` |
| [BSP270101](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP270101.pdf) | 200 | Anthracite, 60×45 cm, right hinge | `model: gaggenau_bsp270101` |
| [BSP270111](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP270111.pdf) | 200 | Metallic, 60×45 cm, right hinge | `model: gaggenau_bsp270111` |
| [BSP270131](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP270131.pdf) | 200 | Silver, 60×45 cm, right hinge | `model: gaggenau_bsp270131` |
| [BSP271101](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP271101.pdf) | 200 | Anthracite, 60×45 cm, left hinge | `model: gaggenau_bsp271101` |
| [BSP271111](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP271111.pdf) | 200 | Metallic, 60×45 cm, left hinge | `model: gaggenau_bsp271111` |
| [BSP271131](https://media3.gaggenau.com/Documents/specsheet/en-GB/BSP271131.pdf) | 200 | Silver, 60×45 cm, left hinge | `model: gaggenau_bsp271131` |

### Coffee Maker (5 models)

| Model / OEM source | Series | Finish / geometry | Card configuration |
|---|---|---|---|
| [CM450102](https://media3.gaggenau.com/Documents/specsheet/en-GB/CM450102.pdf) | 400 | Anthracite, 60×45 cm | `style: gaggenau_cm450102` |
| [CM450112](https://media3.gaggenau.com/Documents/specsheet/en-GB/CM450112.pdf) | 400 | Stainless steel-backed glass, 60×45 cm | `style: gaggenau_cm450112` |
| [CMP250102](https://media3.gaggenau.com/Documents/specsheet/en-GB/CMP250102.pdf) | 200 | Anthracite, 60×45 cm | `style: gaggenau_cmp250102` |
| [CMP250112](https://media3.gaggenau.com/Documents/specsheet/en-GB/CMP250112.pdf) | 200 | Metallic, 60×45 cm | `style: gaggenau_cmp250112` |
| [CMP250132](https://media3.gaggenau.com/Documents/specsheet/en-GB/CMP250132.pdf) | 200 | Silver, 60×45 cm | `style: gaggenau_cmp250132` |

### Hob (10 models)

| Model / OEM source | Series | Finish / geometry | Card configuration |
|---|---|---|---|
| [CI262105](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI262105.pdf) | 200 | Black glass, 60 cm | `model: gaggenau_ci262105` |
| [CI262115](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI262115.pdf) | 200 | Stainless steel frame, black glass, 60 cm | `model: gaggenau_ci262115` |
| [CI272103](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI272103.pdf) | 200 | Black glass, 70 cm | `model: gaggenau_ci272103` |
| [CI272113](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI272113.pdf) | 200 | Stainless steel frame, black glass, 70 cm | `model: gaggenau_ci272113` |
| [CI282101](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI282101.pdf) | 200 | Black glass, 80 cm | `model: gaggenau_ci282101` |
| [CI283113](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI283113.pdf) | 200 | Stainless steel frame, black glass, 80 cm | `model: gaggenau_ci283113` |
| [CI292102](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI292102.pdf) | 200 | Black glass, 90 cm | `model: gaggenau_ci292102` |
| [CI292112](https://media3.gaggenau.com/Documents/specsheet/en-GB/CI292112.pdf) | 200 | Stainless steel frame, black glass, 90 cm | `model: gaggenau_ci292112` |
| [CX482101](https://media3.gaggenau.com/Documents/specsheet/en-GB/CX482101.pdf) | 400 | Black glass, 80 cm | `model: gaggenau_cx482101` |
| [CX492101](https://media3.gaggenau.com/Documents/specsheet/en-GB/CX492101.pdf) | 400 | Black glass, 90 cm | `model: gaggenau_cx492101` |

### Dishwasher (7 models)

| Model / OEM source | Series | Finish / geometry | Card configuration |
|---|---|---|---|
| [DF261101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF261101.pdf) | 200 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df261101` |
| [DF270101F](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF270101F.pdf) | 200 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df270101f` |
| [DF271101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF271101.pdf) | 200 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df271101` |
| [DF480101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF480101.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df480101` |
| [DF480101F](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF480101F.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df480101f` |
| [DF481101](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF481101.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df481101` |
| [DF481101F](https://media3.gaggenau.com/Documents/specsheet/en-GB/DF481101F.pdf) | 400 | Cabinet panel (user supplied), 60 cm integrated | `model: gaggenau_df481101f` |

Other Gaggenau models and colours are not silently assumed compatible. This set excludes the separately marketed Expressive/Minimalistic ranges, combi-microwaves, extractors, refrigeration and other models pending individual UK evidence and corresponding HA telemetry. UK BO480102 and BO481102 specification URLs could not be substantiated and are not offered.

[← All cards](../../README.md#the-cards)
