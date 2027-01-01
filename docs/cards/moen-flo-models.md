# Moen Flo smart water monitor and shutoff fronts

The `custom:appliance-water-meter-card` includes three explicit Moen Flo selectors. These are the marketed North American devices shown in the current OEM photographs: navy housing, cyan manual handle, brass tailpieces. The artwork follows the handle-facing front, oriented vertically. There is no alternate factory colour confirmed by the current OEM model pages.

| `model` | Model | OEM engineering profile |
|---|---|---|
| `flo_moen_900_001` | 900-001, ¾″ | 66 mm width, 146 mm bare assembly length, polymer union nuts |
| `flo_moen_900_006` | 900-006, 1″ | 66 mm width and 218 mm installed tailpiece-to-tailpiece length, polymer union nuts; shared small case |
| `flo_moen_900_002` | 900-002, 1¼″ | 86 mm width, 178 mm bare assembly length, brass union nuts |

Dimensions are model-specific drawing datums, not directly comparable assembly lengths: the 1″ OEM drawing includes tailpieces in the stated 218 mm dimension. Illustrations include the characteristic connectors and use a common visual scale. The manual handle and all physical controls remain still: HA does not report their exact pose or LED colour.

<img src="../moen-flo-states.gif" alt="Three Moen Flo profiles with reported water measurements and independent On or Off valve switch" width="900">

## Native Home Assistant state only

Set up the official [Flo integration](https://www.home-assistant.io/integrations/flo/) using your compatible Flo account. This is cloud polling. Account migrations have caused authentication failures; see [official Core issue #171600](https://github.com/home-assistant/core/issues/171600). Only use this card for a working integration reporting the actual device entities. This is a read-only UI addition, not a new authentication method, security system, sensor implementation, or installation guide.

The three exact models use the same entity schema for the native Flo shutoff type. The official API integration provides sensors for flow rate, daily water use, water temperature and water pressure, plus a switch representing the shutoff’s last-known open state. Model selection is manual because these physical connector sizes are not determined by the generic telemetry. Example:

```yaml
type: custom:appliance-water-meter-card
model: flo_moen_900_001
name: Moen Flo
entity_flow: sensor.flo_current_flow_rate
entity_today: sensor.flo_daily_consumption
entity_temperature: sensor.flo_water_temperature
entity_pressure: sensor.flo_water_pressure
entity_valve: switch.flo_shutoff_valve
```

Use your own exact entity IDs. The single selected device may fill compatible native **sensors** automatically; manually select its shutoff switch for display only. No automatic actuator discovery, service call, tap action, extra action, leak inference or automatic shutoff is included. Generic water-meter behavior and the Watergate Sonic mode are preserved.

- Actual non-negative flow value is displayed in its reported unit. Off-device chevrons pulse when the sensor reports nonzero flow, as a visual activity cue only: no physical motion or inferred actual flow direction. Zero stays still.
- The daily total is the native provider's reported value, not an inferred local-midnight or cumulative total. The cloud may lag; do not infer missing flow from changes to that total or from the switch.
- The native shutoff **switch** reports On when its last-known valve status is open, and Off otherwise. Displayed On/Off are raw integration states; Off does not prove a fully closed physical valve. Unknown/unavailable readings stay unknown, never an inferred safe state.
- Reduced motion and `animations: false` suppress motion. Unsupported or malformed values/units are not fabricated. Old generic extra controls/actions are removed for these read-only selectors.

### Evidence

[OEM model range](https://solutions.moen.com/Moen_Flo_Shutoff/Get_to_know_your_Product/What_size_is_my_Moen_Flo_Shutoff%3F), [900-001](https://www.moen.com/products/900-001), [900-006](https://www.moen.com/products/900-006), [900-002](https://www.moen.com/products/900-002); OEM engineering drawings [900-001](https://assets.moen.com/shared/docs/product-specifications/900-001sp.pdf), [900-006](https://assets.moen.com/shared/docs/product-specifications/900-006sp.pdf), [900-002](https://assets.moen.com/shared/docs/product-specifications/900-002sp.pdf); [OEM instruction sheet](https://assets.moen.com/shared/docs/instruction-sheets/ins11955c.pdf) identifies polymer vs brass unions. Native HA [sensor source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/flo/sensor.py) and [switch source](https://github.com/home-assistant/core/blob/dev/homeassistant/components/flo/switch.py). Synthetic native-state browser tests and OEM art references only; no physical hardware was operated or verified.
