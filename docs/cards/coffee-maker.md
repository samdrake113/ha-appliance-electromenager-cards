# Coffee maker

<p align="center"><img src="../coffee-maker.gif" width="520" alt="Coffee maker card"></p>

Illustrations chosen with `style`: `filtre` (drip coffee maker with glass carafe, default), `dosette` (pod machine: Senseo, Nespresso, Dolce Gusto…), `expresso` (bean-to-cup espresso machine) or `e61` (portafilter machine with an E61 group, see below).

- **Brewing** (power above `threshold`, 300 W by default): coffee drips or flows, the carafe or cup fills up, the water tank empties, steam rises, the buttons blink and the display shows `BREW` (`CAFE` in French).
- **Keeping warm** (drip only, between `warm_threshold` — 5 W by default — and `threshold`): the hot plate glows and the full carafe steams.
- **Ready** (pods / espresso, same power range): green LEDs, display `READY`.
- Designed for a smart plug (power + energy). If your keep-warm plate draws more than 300 W, raise `threshold`.

`device`: choose the device (or several) and the card finds the entities by itself: `power`, `energy`, `cost`. Never filled by itself, because it can switch, open or restart something: `switch`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-coffee-maker-card
style: dosette                 # filtre | dosette | expresso | e61 | latte | eletta_explore
entity: switch.coffee_plug
power: sensor.coffee_power
energy: sensor.coffee_energy_today
```

## E61 portafilter espresso machine

`style: e61` draws a stainless-steel espresso machine with an E61 group head, portafilter, steam wand, pressure gauge and drip tray (Isomac, Profitec, Rocket, Lelit, Bezzera…). It follows the same power thresholds as the other styles: the red lamps light up when the machine heats or brews, the gauge rises while brewing, two coffee streams fall under the group into the cup, which fills, then steam rises. A plug with power monitoring is enough.

```yaml
type: custom:appliance-coffee-maker-card
style: e61
entity: switch.espresso_plug
power: sensor.espresso_power
```

## Philips 5400 LatteGo (photo)

`style: latte` shows the Philips EP544X (5400 series, LatteGo) as a cut-out photo: the screen lights up, a coffee stream falls into the cup, which fills while brewing (power above `threshold`), then steam.

## De'Longhi Eletta Explore (photo)

`style: eletta_explore` shows the De'Longhi Eletta Explore (titanium, ECAM450.86.T) as a cut-out photo.

<p align="center"><img src="../1136-eletta-explore.gif" width="420" alt="De'Longhi Eletta Explore: the glass fills with coffee and milk foam"></p>

- **Brewing** (power above `threshold`, 300 W by default): the screen lights up, coffee and milk flow, the glass fills up to the foam, steam rises.
- **Ready** (above `warm_threshold`, 5 W by default): the screen stays on, the glass is empty.
- **Idle or off**: the screen and the drink buttons are dark.

```yaml
type: custom:appliance-coffee-maker-card
style: eletta_explore
entity: switch.coffee_plug
power: sensor.coffee_power
```

## De'Longhi connected native status (hand-drawn fronts)

<p align="center"><img src="../delonghi-native.gif" width="329" alt="Actual card rendering with reported BLE dispensing, an external HA progress cue and no simulated drink flow"></p>

Unlike the existing power-based styles, these options show only the operational states reported by the named integration. The external status indicator is green for reported ready, teal and moving for reported activity, amber for a known warning and neutral for standby or unavailable. It is **not** the machine display, an inferred drink type, coffee flow, water level or heating. Reduced motion and `animations: false` keep it still.

| Style | Physical reference / finish | Status source |
|---|---|---|
| `delonghi_ecam370_85_sb` | [Dinamica Plus ECAM370.85.SB, silver/black](https://www.delonghi.com/en/p/dinamica-plus-ecam370.85.sb-dinamica-plus-automatic-coffee-maker/ECAM370.85.SB.html) | BLE |
| `delonghi_ecam370_95_s` | [Dinamica Plus ECAM370.95.S, silver](https://www.delonghi.com/en/p/dinamica-plus-ecam370.95.s-dinamica-plus-automatic-coffee-maker/ECAM370.95.S.html) | BLE family |
| `delonghi_ecam370_95_t` | [Dinamica Plus ECAM370.95.T, titanium](https://www.delonghi.com/en/p/dinamica-plus-ecam370.95.t-dinamica-plus-automatic-coffee-machine/ECAM370.95.T.html) | BLE family |
| `delonghi_ecam510_55_m` | [PrimaDonna S Evo ECAM510.55.M, metal](https://www.delonghi.com/en/p/automatic-coffee-makers-ecam510.55.m-primadonna-s-evo-automatic-coffee-maker/ECAM510.55.M.html) | BLE |
| `delonghi_ecam550_55_sb` | [PrimaDonna Class ECAM550.55.SB, silver/black](https://www.delonghi.com/en-gb/s/ECAM550.55.SB) | BLE family |
| `delonghi_ecam550_55_w` | [PrimaDonna Class ECAM550.55.W, white](https://www.delonghi.com/en-us/s/ECAM550.55.W) | BLE |
| `delonghi_ecam650_55_ms_ex1` | [PrimaDonna Elite ECAM650.55.MS EX:1, metal](https://www.delonghi.com/hr-hr/p/primadonna-elite-ecam650.55.ms-ex1-primadonna-elite-automatic-coffee-maker/ECAM650.55.MS%2BEX%253A1.html?pid=0132217030) | BLE |
| `delonghi_ecam650_85_ms` | [PrimaDonna Elite Experience ECAM650.85.MS, metal](https://www.delonghi.com/en/p/primadonna-elite-ecam650.85.ms-primadonna-elite-experience-automatic-coffee-maker/ECAM650.85.MS.html?pid=0132219009) | BLE |
| `delonghi_epam960_75_glm` | [Maestosa EPAM960.75.GLM, metal/black glass](https://www.delonghi.com/en-gb/p/maestosa-maestosa-automatic-coffee-maker-epam960.75.glm/EPAM960.75.GLM.html) | BLE |
| `delonghi_ecam610_74_mb` | [PrimaDonna Soul ECAM610.74.MB, metal/black](https://www.delonghi.com/en/p/primadonna-soul-ecam610.74.mb-primadonna-soul-automatic-coffee-maker/ECAM610.74.MB.html) | Wi-Fi family |
| `delonghi_ecam610_75_mb` | [PrimaDonna Soul ECAM610.75.MB, metal/black](https://www.delonghi.com/en-gb/p/primadonna-soul-primadonna-soul-fully-automatic-coffee-machine-ecam610.75.mb/ECAM610.75.MB.html) | Wi-Fi family (same front) |
| `delonghi_ecam450_86_t` | [Eletta Explore ECAM450.86.T, titanium](https://www.delonghi.com/en/p/eletta-explore-eletta-explore-automatic-coffee-maker-ecam450.86.t/ECAM450.86.T.html) | Wi-Fi family |

The community [BLE integration](https://github.com/Arbuzov/home_assistant_delonghi_primadonna/tree/f4eeaf1a65ad3f89846fe5e4036f18f6076c4989) publishes Device Status, Device Tracker, Dispensing (with percentage), Descaling and Filter. Its compatibility list includes model families as well as exact variants: manually selecting a visually matching finish is not proof that every regional SKU has been tested. Enable its Device Tracker if disabled; the card requires its explicit `home` state because the integration can retain status values after disconnect. The tracker is connectivity, never physical power.

```yaml
type: custom:appliance-coffee-maker-card
style: delonghi_ecam370_85_sb
entity: sensor.coffee_device_status
dl_connection: device_tracker.coffee_machine
dl_dispensing: binary_sensor.coffee_dispensing
dl_descale: binary_sensor.coffee_descaling
dl_filter: binary_sensor.coffee_filter
dl_counter: sensor.coffee_total_beverages
```

The community [Wi-Fi Coffee Link integration](https://github.com/actabi/delonghi_coffeelink/tree/5930074c3a69afb6923c4cab279b578a95b52208) publishes Machine Status (decoded monitor packet) and Connection Status for supported ECAM45x and ECAM610/612/613 family machines. Map its status and connection sensor explicitly. Unrecognised, offline, stale or undecodable monitor data is unavailable. The Wi-Fi monitor's raw progress is not presented as a beverage percentage; the monitor's `ready` code alone cannot prove coffee dispensing. Model-specific counters may be mapped manually; no inferred counters or cloud replay.

```yaml
type: custom:appliance-coffee-maker-card
style: delonghi_ecam610_75_mb
entity: sensor.coffee_machine_status
dl_connection: sensor.coffee_connection_status
dl_counter: sensor.coffee_total_beverages
```

All optional telemetry must be real entities for the same appliance. No native style exposes a default smart-plug toggle, brew, heat, teach, replay or other machine action. The previous `eletta_explore` photo style remains unchanged. ECAM612/613 and other ECAM45x finishes are held until exact OEM appearance is verified; BLE/Wi-Fi models not listed by the integrations are not assumed compatible. Source-based and browser-fixture validation only; physical device testing is not claimed.

## Samsung MS23F301TAK microwave (photo)

On the microwave card, `model: samsung_ms23f301tak` shows the Samsung MS23F301TAK as a cut-out photo: lit window, turning plate, steam, clock / countdown on the display.


[← All cards](../../README.md#the-cards)
