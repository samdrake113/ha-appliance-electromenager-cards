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

## Sage Oracle Dual Boiler (SES995 / BES995)

Choose either of the two UK [Oracle Dual Boiler](https://www.sageappliances.com/en-gb/product/bes995) finishes: `sage_oracle_dual_boiler_bss` (SES995BSS4GUK1, Brushed Stainless Steel) or `sage_oracle_dual_boiler_btr` (SES995BTR4GUK1, Black Truffle). Both use an original front illustration of the same manufacturer-confirmed machine geometry. The [community Sage Coffee integration](https://github.com/simonjgreen/sageha) supports the Oracle Dual Boiler BES995 (Sage UK SES995). No hardware testing was performed for this card.

**Read-only native telemetry mode.** The `entity` must be the integration's State sensor, not a power switch. Only reported `asleep`, `warming`, `ready` and `offline` produce those respective state appearances. Unknown, missing, unrecognized or unavailable states remain neutral/unavailable. The amber line below the portrait moves during reported warming; ready is still green; asleep and offline are still. This line is a card-level status marker, not a physical lamp or the machine's screen. The integration does not reliably report extraction, grinding, steaming or shot progress, so no simulated coffee flow, cup filling, steam, estimated progress or power-based state inference is used. No remote wake, heater, power or extra-control commands are exposed in this mode.

Manually select the actual corresponding entities on the machine. Optional mapped readouts show two dashes if missing, malformed or unavailable; boiler units must be °C or °F. The water fault diagnostic can remain visible during an outage, reflecting the latest cloud-reported indication; it does not prove current water level or a successful refill. Other state-dependent readouts are suppressed while the machine state is unavailable.

| Option | Actual HA entity |
|---|---|
| `entity` | State sensor (`machine_state`) |
| `sage_brew_temperature` | Brew Temperature (`brew_temperature`) |
| `sage_brew_target` | Brew Target Temperature (`brew_target` sensor, read-only) |
| `sage_steam_temperature` | Steam Temperature (`steam_temperature`) |
| `sage_steam_target` | Steam Target Temperature (`steam_target` sensor, read-only) |
| `sage_grind_size` | Grind Size (`grind_size`, current setting rather than grinding activity) |
| `sage_water_fault` | Water fault reported binary sensor |
| `layout`, `illustration_size`, `show_tiles`, `show_state`, `animations`, `labels`, `language`, `transparent`, `tile_background`, `tile_order`, `tile_sort` | Standard display options; reduced-motion preference stops the motion. |

The generic editor's other coffee options remain available for its existing styles, but smart plug, power thresholds, automatic device discovery, actions and extra controls do not apply to this Sage mode.

```yaml
type: custom:appliance-coffee-maker-card
style: sage_oracle_dual_boiler_bss
entity: sensor.oracle_dual_boiler_state
sage_brew_temperature: sensor.oracle_dual_boiler_brew_temperature
sage_brew_target: sensor.oracle_dual_boiler_brew_target_temperature
sage_steam_temperature: sensor.oracle_dual_boiler_steam_temperature
sage_steam_target: sensor.oracle_dual_boiler_steam_target_temperature
sage_grind_size: sensor.oracle_dual_boiler_grind_size
sage_water_fault: binary_sensor.oracle_dual_boiler_water_fault_reported
```

The above entity IDs are examples. Oracle Jet BES985/SES985 is explicitly unsupported by this integration; other Sage coffee machines are not represented as native connected models.

<p align="center"><img src="../sage-oracle-dual-boiler.gif" width="450" alt="Sage Oracle Dual Boiler front in its two UK finishes, with simulated HA warming, ready, asleep and unavailable states."></p>

## Samsung MS23F301TAK microwave (photo)

On the microwave card, `model: samsung_ms23f301tak` shows the Samsung MS23F301TAK as a cut-out photo: lit window, turning plate, steam, clock / countdown on the display.


[← All cards](../../README.md#the-cards)
