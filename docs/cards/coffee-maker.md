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

## Samsung MS23F301TAK microwave (photo)

On the microwave card, `model: samsung_ms23f301tak` shows the Samsung MS23F301TAK as a cut-out photo: lit window, turning plate, steam, clock / countdown on the display.



## JURA Connect Wi-Fi (read-only)

<p align="center"><img src="../jura-connect-coffee.gif" width="760" alt="Three JURA coffee machine fronts; reported heating status has a separate rotating ring"></p>

The following exact UK model/finish selections use independently drawn fronts and the
[community JURA Connect integration](https://github.com/makefu/jura-connect-hass)
rather than a power-to-brewing estimate. The integration lists the S8 EB (EF1091),
GIGA 6 (EF566) and GIGA 10 EA (EF1065) as tested on real hardware; the card uses
manual entity mapping and has not been tested against a live machine.

| Style | UK model and finish | Width × height | Manufacturer |
|---|---|---|---|
| `jura_s8_eb_piano_black` | S8 EB, Piano Black, 15482 | 28 × 34.8 cm | [Product](https://uk.jura.com/en/homeproducts/factory-service-machines/s8-piano-black-eb-s1-15482) |
| `jura_giga6_ea_aluminium` | GIGA 6 EA, Aluminium, 15394 | 32 × 41.5 cm | [Product](https://uk.jura.com/en/homeproducts/automatic-coffee-machines/giga-6-aluminium-ea-15394) |
| `jura_giga10_ea_diamond_black` | GIGA 10 EA, Diamond Black, 15478 | 32 × 41.5 cm | [Product](https://uk.jura.com/en/homeproducts/automatic-coffee-machines/giga-10-diamond-black-ea-15478) |

```yaml
type: custom:appliance-coffee-maker-card
style: jura_giga10_ea_diamond_black
entity: sensor.jura_status
online: binary_sensor.jura_connectivity
```

Choose your actual integration Status sensor and Connectivity binary sensor.
The status is shown only while connectivity reports `on` and the status sensor
has not explicitly reported poll failure. Statuses such as `heating_up`,
`coffee_rinsing`, `system_filling` and `system_emptying` animate the separate
status ring beneath the machine. Ready, finished, maintenance/attention,
error, idle and unavailable have stationary indicators. The text uses the
reported status. The status ring is a card indicator, not a physical JURA lamp.

The [status and progress implementation](https://github.com/makefu/jura-connect-hass/blob/c960de0bab1806f17fc8b2bb909cbf6ab403e791/custom_components/jura/sensor.py)
does not prove current normal coffee dispensing: command-in-progress attributes,
the last brew progress frame, counters, power and alerts are not interpreted as
dispensing. No invented coffee stream, cup fill, temperature, bean/water level,
or display state. No switch, remote start, heating or brew commands; the
illustration only opens the selected entity information. This is not a claim
of support for other firmware, the unqualified Z10 generation, simulator-only
profiles, or the separate [JURA BLE integration](https://github.com/AlexxIT/Jura).

[← All cards](../../README.md#the-cards)
