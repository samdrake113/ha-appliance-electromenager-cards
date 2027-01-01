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


## La Marzocco (native Home Assistant integration)

<p align="center"><img src="../lamarzocco-home-espresso.gif" width="329" alt="Actual Linea Mini R card showing reported state transitions"></p>

Select the exact front and production finish using the style dropdown. The five
supported physical profiles are also listed by the [native HA La Marzocco
integration](https://www.home-assistant.io/integrations/lamarzocco/):

| Machine | Style prefix | Finishes (suffixes) |
| --- | --- | --- |
| [Linea Mini, original](https://www.lamarzocco.com/mktcenter/machine/linea-mini/) | `lm_mini_` | steel, black, white, red, light_blue, yellow |
| [Linea Mini R](https://www.lamarzocco.com/uk/en/home-products/espresso-machines/linea-mini-r/) | `lm_mini_r_` | steel, black, white, red, light_blue, yellow, creme, blue, brushed |
| [Linea Micra](https://www.lamarzocco.com/uk/en/home-products/espresso-machines/linea-micra/) | `lm_micra_` | steel, black, white, red, light_blue, yellow, grey, creme, blue, brushed |
| [GS3 AV](https://www.lamarzocco.com/uk/en/home-products/espresso-machines/gs3/) | `lm_gs3_av_` | steel |
| GS3 MP | `lm_gs3_mp_` | steel |

`blue`, `creme` and `brushed` are the manufacturer's [2026 colourways](https://www.lamarzocco.com/it/en/introducing-creme-blue-brushed-steel/).
Older discontinued production finishes remain selectable; custom or limited
edition front artwork is not implied. Colour renderings approximate the OEM
references, not calibrated paint samples.

```yaml
type: custom:appliance-coffee-maker-card
style: lm_mini_r_blue
entity: switch.linea_mini_main          # Native Main switch, read only
lm_brew: binary_sensor.linea_brewing   # Brewing active
lm_tank: binary_sensor.linea_water_tank_empty
lm_steam: switch.linea_steam_boiler    # Enabled, not actual steaming
lm_backflush: binary_sensor.linea_backflush_enabled # Armed, not cleaning
```

Use your actual entity IDs. These styles use explicit mappings, no physical
power/pressure/flow/LED inference and no heater controls. An off or
unavailable Main supersedes old auxiliary states; tank-empty takes priority
over a conflicting brewing signal. Unknown or unmapped brewing never starts
the brewing animation, even when measured watts are high. The cyan ring
represents the binary brewing report and is not a physical machine lamp;
amber tank, blue steam-enabled, and purple backflush-enabled badges represent
only their associated reports. General gauge detail is illustrative, not
measured pressure. No coffee-ready or steam temperature is inferred from target
numbers, timers, switch state, or electrical power. The integration's optional
cloud/Bluetooth connection sensors do not independently establish machine power.

The generic switch and service action controls are disabled for these styles;
the native Main/steam switches remain accessible via Home Assistant itself.
No appliance has been physically operated in development; card behaviour is
tested using simulated native HA entity states.

[← All cards](../../README.md#the-cards)
