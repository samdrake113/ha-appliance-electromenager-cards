# Automatic litter box

<p align="center"><img src="../litter-box.gif" width="400" alt="Animated automatic litter box card: free, cat inside, cleaning, error"></p>

`custom:appliance-litter-box-card`: an automatic self-cleaning litter box with a drum (PETKIT Pura Max…) on a cut-out photo, with live animations drawn on top. Every entity is optional.

- **Cleaning / emptying / levelling**: the drum turns in the entrance window (rings and falling litter) and the round hatch on the side moves.
- **Cat inside** (`entity_occupied`): a cat sits in the entrance, the badge shows "Occupied" and the status light turns orange.
- **Paused**, **maintenance**, **deodorising** (spray), **error** (red blinking light, with the error text) and **unavailable** have their own look.
- **Alerts**: waste bin full, litter missing, N50 odour eliminator to replace (below `odor_low` days, 3 by default) and spray liquid low (below `spray_low` %, 15 by default).
- **Rings chart** (like the PETKIT dashboards, `rings: false` to go back to tiles): concentric rings for the N50 pellet (days left over `n50_max_days`, 30 by default), the spray liquid, the spray battery (`entity_spray_battery`) and the litter level, with a legend, and the number of uses in the centre.
- **Tiles**: waste bin, number of uses, last cat (and litter, N50 and spray when `rings: false`). Each can be hidden (`show_litter`, `show_waste`, `show_odor`, `show_uses`, `show_spray`, `show_lastcat`).
- **Action buttons** (shown only for the entities you give): clean, pause / resume, deodorise, level, **empty the litter** and **reset N50** (both ask for a confirmation, `confirm_dangerous: false` to turn it off), maintenance start / end.
- **Inner light** (`entity_light`, a `light` or `switch`): a **Light** button turns it on or off, and when it is on the inside of the window is lit up on the photo.
- The status sensor is read from its text: `idle`, `cleaning`, `paused`, `maintenance`, `emptying`, `leveling`, `deodorizing`, `error`, and `resetting_device` (the box recalibrating its position after the maintenance mode, shown as "Recalibrating")…

`device`: choose the device (or several) and the card finds the entities by itself: `entity_status`, `entity_occupied`, `entity_error`, `entity_waste_full`, `entity_no_litter`, `entity_litter_level`, `entity_litter_weight`, `entity_odor_days`, `entity_times_used`, `entity_spray_liquid`, `entity_last_cat`, `entity_last_event`, `entity_light`. Never filled by itself, because it can switch, open or restart something: `button_clean`, `button_pause`, `button_continue`, `button_deodorize`, `button_level`, `button_empty`, `button_maintenance`, `button_maintenance_exit`, `button_reset_n50`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-litter-box-card
name: Litter box
entity_status: sensor.litiere_statu
entity_occupied: binary_sensor.litiere_toilet_occupied
entity_error: sensor.litiere_erreur
entity_waste_full: binary_sensor.litiere_wastebin
entity_no_litter: binary_sensor.litiere_manque_de_litiere
entity_litter_level: sensor.litiere_litter_level
entity_odor_days: sensor.litiere_n50_odor_eliminator
entity_times_used: sensor.litiere_times_used
entity_spray_liquid: sensor.litiere_pura_air_liquid
entity_last_cat: sensor.litiere_derniere_utilisation_par
entity_light: light.litiere_lumiere
button_clean: button.litiere_nettoyer
button_pause: button.litiere_action_pause
button_continue: button.litiere_action_continuer
button_deodorize: button.toilettes_litiere_desodoriser
button_level: button.litiere_level_litter
button_empty: button.litiere_vider_la_litiere
button_maintenance: button.litiere_maintenance_demarrer
button_maintenance_exit: button.litiere_maintenance_quitter
button_reset_n50: button.litiere_reset_n50_odor_eliminator_2
```

## Whisker Litter-Robot 4

Choose `litter_robot_4_white` or `litter_robot_4_black`. Use the [Whisker integration](https://www.home-assistant.io/integrations/litterrobot/) status code sensor for `entity_status`. The globe follows the clean and empty cycles, pauses and cat detection. A strip on the drawer indicates almost full or full. The indicator colours are card overlays. Add controls only if you have matching entities. Omitting the model keeps the original photo.

```yaml
type: custom:appliance-litter-box-card
model: litter_robot_4_white
entity_status: sensor.litter_robot_4_status_code
entity_litter_level: sensor.litter_robot_4_litter_level
```

## Whisker native range and bezel finishes

<p align="center"><img src="../whisker-litter-feeder.gif" width="720" alt="Whisker native litter box and feeder cards with simulated Home Assistant data"></p>

The original `litter_robot_4_white` and `litter_robot_4_black` remain available with their existing functionality. The additional source-backed front portraits below use a read-only native mapping for the [Home Assistant Whisker integration](https://www.home-assistant.io/integrations/litterrobot/). They require the **status code** sensor; enable diagnostic entities in HA if necessary. Do not select the separate pet weight sensor as occupancy.

| Model and exact marketed finish | `model` |
| --- | --- |
| Litter-Robot 3 Connect Grey | `litter_robot_3_connect_grey` |
| Litter-Robot 3 Connect Beige | `litter_robot_3_connect_beige` |
| Litter-Robot 5 Black / White | `litter_robot_5_black` / `litter_robot_5_white` |
| Litter-Robot 5 Pro Black / White | `litter_robot_5_pro_black` / `litter_robot_5_pro_white` |

The existing LR4 base models are not duplicated. Whisker also markets **eight bezel finishes per black/white body** (including the existing matching black or white): Black, White, Woodgrain, Grey Stone, Lilac, Fuschia, Mint, Marble. Select the other 14 combinations as `litter_robot_4_<black|white>_bezel_<black|white|woodgrain|grey_stone|lilac|fuschia|mint|marble>` where the bezel differs from the body. For example `litter_robot_4_white_bezel_woodgrain`. The woodgrain, stone and marble patterns are original illustrative approximations of the OEM finishes.

- **Read only:** select `entity_status` (Whisker status code enum), `entity_waste_level` (native waste drawer %, optional), `entity_litter_level` (native litter %, LR4/LR5 only), and `entity_cycles` (native total cycles, optionally enabled diagnostic sensor). The last value is cycle count, not number of cat visits. The native portraits display strictly valid 0–100% source values; no computed fill from unrelated sensors.
- The status cue moves for native `CCP` (clean cycle) and `EC` (empty cycle), is steady on completion or ready, amber for detection (`CD`), delay (`CST`) or pause/interruption, and red for faults. There is no live globe angle, motor animation, or inferred cat inside the globe. Drawer-full source codes/actual 100% show a warning; almost-full source codes show an alert without inventing a percentage. Off/offline/unknown are distinct; offline/unknown suppress stale telemetry. No invented camera indicator, pet identity or waste type.
- Native portraits disable the legacy action buttons, `extra_controls`, and illustration tap/hold overrides. No remote clean, reset, movement or actuation is issued by these drawings. Legacy/default PETKIT and the two existing LR4 models retain their original behaviour. Reduced motion and animation-off respected.
- Use `entity_waste_level` instead of the old binary waste-full option; the displayed level follows the real Whisker percent sensor. The small strip under the portrait is a **card overlay**, not a physical light.

```yaml
type: custom:appliance-litter-box-card
model: litter_robot_5_pro_black
entity_status: sensor.litter_robot_5_status_code
entity_waste_level: sensor.litter_robot_5_waste_drawer
entity_litter_level: sensor.litter_robot_5_litter_level
entity_cycles: sensor.litter_robot_5_total_cycles
```

**Evidence and limits:** [LR3/4 exact finishes](https://www.litter-robot.com/uk/comparison-chart/), [LR3 dimensions/front](https://www.litter-robot.com/manual_pdf/Litter-Robot-3-Manual-LR3-8008-0K-US.pdf), [LR4 exact bezel/body combinations](https://www.litter-robot.com/lander-litter-robot-4-reliability), [LR4 manual](https://www.litter-robot.com/manual_pdf/Litter-Robot-4-Manual-English-International.pdf), [LR5 manual](https://www.litter-robot.com/manual_pdf/Litter-Robot-5-Manual-English-International.pdf), [5 exact UK black/white](https://www.litter-robot.com/uk/litter-robot-5-whiskercare-bundle.html), [5 Pro exact US black/white](https://www.litter-robot.com/litter-robot-5-pro-whiskercare-bundle.html). The [HA sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/litterrobot/sensor.py) and its pinned [pylitterbot 2025.10.0](https://pypi.org/project/pylitterbot/2025.10.0/) implement LR3/4/5 and explicitly map LR5 and LR5_PRO. The EVO is not explicitly mapped by the pinned dependency's model names; hold that model pending exact evidence. No physical device testing, camera stream or Whisker+ claims. LR3 Connect is discontinued in the UK/EU, 5 Pro is US-market; this is supported artwork for owners, not a claim of current UK stock.

[← All cards](../../README.md#the-cards)
