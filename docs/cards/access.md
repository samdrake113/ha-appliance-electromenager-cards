# Barrier, sliding gate, swing gate, garage door

`custom:appliance-barrier-card` · `custom:appliance-sliding-gate-card` · `custom:appliance-swing-gate-card` · `custom:appliance-garage-door-card`

Four cards for motorised access, no background:

- **Barrier**: yellow cabinet, red and white arm that rises to 90° and lowers back, support fork, LEDs in the arm (red closed, green open).
- **Sliding gate**: barred leaf on its rail that slides behind the pillar along a low wall, wheels that turn, ground motor.
- **Swing gate**: one or two leaves drawn in 3D that swing **inwards** (away from the street) on their pillars, driveway behind.
- **Garage door**: sectional door that rises under the lintel and reveals the lit garage and the car.

States: open, closed, opening, closing, partly open (`current_position` between 1 and 99) and unavailable. The orange beacon flashes while moving, or as soon as the motor draws more than `moving_threshold`. **Unknown** (the `cover` reports `unknown`, e.g. a gate or shutter without position feedback, or only `entity_open` / `entity_close` / `entity_stop` configured without `entity`): the status badge is hidden and **the Open / Stop / Close buttons stay usable**; only `unavailable` disables them.

The movement lasts as long as the real motor (`travel_time`). The buttons act on the illustration **immediately**: Open / Close start the movement without waiting for the gate to report it, **Stop** freezes the drawing where it is (shown as partially open), and the real state takes over as soon as it changes. With a cover that reports `current_position`, the illustration follows the position and the transitions smooth out the updates. Without it, the drawing goes from one end to the other in `travel_time` when the cover switches to opening or closing.

Buttons: **Open / Stop / Close** for a `cover` (Stop is hidden when the cover does not support it), or a single **Command** button for an impulse entity (`entity_control`: `button`, `input_button`, `script`, `switch`…). Tapping the illustration opens the entity's more-info dialog.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_power`, `entity_energy`, `entity_cost`, `entity`. Here the main entity can be the cover of that device, since the card is about it. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

Every value tile can be hidden with its `show_…` option, and `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn` forces the language.

- `entity` (cover, or binary_sensor / input_boolean / switch where on = open, or a text sensor: open / closed / opening / closing…)
- `entity_control` (optional impulse entity: button, input_button, script or switch)
- `entity_open`, `entity_close`, `entity_stop` (optional, for a double dry contact: one `button`, `script`, `switch`… per command; the Open / Close / Stop buttons then trigger these entities instead of the `cover` services, and only the buttons you configured are shown. `entity` still gives the state)
- `entity_pedestrian` (optional pedestrian / partial opening: `button`, `input_button`, `script`, `scene`, `switch` or a `cover`; adds a **Pedestrian** button)
- `entity_power` (motor)
- `entity_energy`
- `entity_cost` or `price_per_kwh` (with `currency`)
- `travel_time` (seconds, default 4 for the barrier, 15 for the sliding gate, 14 for the swing gate and the garage door)
- `pedestrian_time` (seconds, default: `travel_time` × `pedestrian_position` / 100) and `pedestrian_position` (% of the full opening, default 30): the **Pedestrian** button animates the opening for `pedestrian_time` and then **stops with the gate ajar** (a cover that reports `current_position` takes over). Set them to the real pedestrian travel of your motor
- `auto_close` (seconds, default 0 = off): for a gate **without position feedback** (a single push button, which closes by itself after a delay). After an opening (press on the card button, impulse of the `button` / `input_button` entity, or an "open" state), the card shows *opening* for `travel_time`, then *open*, and goes back to *closed* `auto_close` seconds after the opening started (with a closing movement of `travel_time`). Example for a gate that closes after 60 s: `auto_close: 60`. Don't use it with a real open/closed sensor that can stay open longer
- `moving_threshold` (default 15 W: above it, the beacon flashes)
- `invert` (default false: on = closed, for a contact sensor that is on when closed)
- `leaves` (swing gate only: 1 or 2, default 2)
- `animations` (default true)
- `show_status`
- `show_controls`
- `show_position` (only shown when the cover reports `current_position`)
- `show_power`
- `show_energy`
- `show_cost`
- `show_since` (time since the last change)

## Examples

```yaml
type: custom:appliance-garage-door-card
name: Garage
entity: cover.garage_door
entity_power: sensor.garage_plug_power
entity_energy: sensor.garage_plug_energy
price_per_kwh: 0.2516
travel_time: 14
```

```yaml
type: custom:appliance-swing-gate-card
name: Front gate
entity: binary_sensor.gate_contact   # on = open
entity_control: button.gate_impulse  # dry contact of the motor
entity_power: sensor.gate_power
leaves: 2
travel_time: 18
```

[← All cards](../../README.md#the-cards)

Double dry contact (separate open and close commands):

```yaml
type: custom:appliance-sliding-gate-card
entity: binary_sensor.portail_ouvert
entity_open: button.portail_ouverture
entity_close: button.portail_fermeture
entity_pedestrian: script.portail_pieton
```

## Somfy motor range (original illustrations)

![Somfy access cards using simulated Home Assistant feedback](../roadmap-somfy.gif)

On the garage door, sliding gate and swing gate cards, `model` can specify a Somfy motor. These render a separate motor silhouette alongside the existing generic garage/gate scene, with animated direction indication only if actual movement is reported.

| Card | Model IDs |
|---|---|
| Garage door | `somfy_dexxo_smart_800_io`, `somfy_dexxo_smart_1000_io`, `somfy_dexxo_pro_800_rts`, `somfy_dexxo_pro_1000_rts`, `somfy_dexxo_pro_800_io`, `somfy_dexxo_pro_1000_io` |
| Sliding gate | `somfy_elixo_500_3s_io` |
| Swing gate | `somfy_exavia_500`, `somfy_exavia_star`, `somfy_exavia_star_connect` |

References: [Dexxo Smart 800 io](https://www.somfy.fr/produits/1216540/dexxo-800-smart-io-pack-confort), [Dexxo Smart 1000 io](https://www.somfy.co.uk/products/1241570/dexxo-smart-1000-io), [Dexxo Pro 800 RTS](https://www.somfy.co.uk/products/1216269/dexxo-pro-800-rts-motor-head), [Somfy RTS compatible motor list](https://boutique.somfy.fr/commande-murale-rts-3-canaux-portail-et-porte-de-garage.html), [Somfy io technology](https://www.somfy.co.uk/help-me-choose/somfy-motor), [Elixo 500 3S io](https://www.somfy.fr/produits/1216365/motorisation-elixo-500-3s-io-pack-confort-pour-portail-coulissant), [Exavia Star](https://www.somfy.co.uk/products/1240653/exavia-star), [Exavia Star Connect](https://www.somfy.fr/produits/1241957/exavia-star-connect-motorisation-a-vis-sans-fin-pour-portail-battant-connecte). The specific Dexxo Pro io casing variants use the Pro family drawing pending exact straight-on references. The original illustrations are approximate. No marketed alternative housing color was established, so no unverified finish is selectable. Elixo other generations and Exavia regional revisions require separate reference verification.

```yaml
type: custom:appliance-garage-door-card
model: somfy_dexxo_smart_1000_io
entity: cover.garage
# entity_fault: binary_sensor.garage_obstruction
# show_controls: true  # opt in only after entity and control path are verified
```

The [Overkiz](https://www.home-assistant.io/integrations/overkiz/) integration reports actual position only when the supported device provides it; RTS products are stateless. The Somfy views specifically **ignore presumed RTS cover state**. You may supply an actual independent `binary_sensor` contact as the main entity instead; it can report open versus closed but does not tell the card how far open the gate is. Only io covers with numeric `current_position` show a percentage. A real closed state may close the graphic; open without position and movement without position show a question mark rather than pretend a known angle. Contradictory endpoint and position reports remain unknown rather than implying a safely closed gate. Fault indication uses an optional `entity_fault` binary sensor supplied by the installation. No movement or timed return is faked based on a command, motor wattage or auto-close setting.

For Somfy models, controls are hidden unless `show_controls: true` is explicit. Open/close and other movement requests require confirmation, and an unsupported operation, missing command entity or unavailable equipment is disabled; a stop is not delayed by confirmation. No controls are shown or executed by default. Existing generic models and older settings retain their original behavior.
