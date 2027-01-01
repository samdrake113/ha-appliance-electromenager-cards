# Abode security devices

Four optional read-only exact product fronts are provided for the [official Abode integration](https://www.home-assistant.io/integrations/abode/). The hardware is drawn from OEM front photos and published dimensions. Model selection is explicit: the native HA alarm panel is named generically and accessory records use generic Abode device types, not exact hardware SKU IDs.

| Model selector | Existing card | Verified physical front |
|---|---|---|
| `abode_gateway_gen2` | `custom:appliance-alarm-device-card` | Smart Security Hub / Gen 2 Gateway, 195.58 × 144.78 × 43.18 mm, narrow front 43.18 × 195.58 mm, black upper / white lower |
| `abode_iota` | `custom:appliance-alarm-device-card` | iota Hub, 77.72 × 178.05 mm front and 77.72 mm depth, black upper / white speaker grille |
| `abode_keypad_2` | `custom:appliance-alarm-device-card` | Keypad 2, 145 × 80 × 21 mm, white keys, black side panel |
| `abode_mini_door_window` | `custom:appliance-door-sensor-card` | White Mini Door/Window Sensor base 27.94 × 53.09 × 10.16 mm, separate 17.78 × 25.4 × 7.62 mm magnet |

<img src="../abode-security-states.gif" alt="Four Abode devices with independent native panel, keypad and contact states" width="1120">

## Read-only integration mappings

Using a working official cloud Abode integration, manually map the exact entity corresponding to your physical device. No separate access to the vendor API or credentials is needed by the card. The vendor installation and security systems remain independent; the card shows only data received from Home Assistant.

```yaml
type: custom:appliance-alarm-device-card
model: abode_gateway_gen2
entity_alarm: alarm_control_panel.abode_alarm
```

The same panel mapping is used for `abode_iota` if that is your actual hub. Native HA maps only `disarmed`, `armed_home`, and `armed_away`. The card does not invent a triggered alarm state, siren activity, exact LED colour, entry/exit delay, physical detection, camera activity, network status, or protection guarantee. `battery_backup` is displayed as the native boolean indicating battery-backup operation, not an estimated capacity or battery health. Use the actual physical model, not the system's generic alarm entity as product identification.

```yaml
type: custom:appliance-alarm-device-card
model: abode_keypad_2
entity_status: binary_sensor.your_abode_keypad
```

The official integration exposes keypads as **connectivity** binary sensors. This card uses the native `device_type: Keypad`, `device_class: connectivity`, `no_response` and `battery_low` fields. It does not mirror the system alarm status, infer keypad illumination, proximity, pressed keys, PINs or user activity. All physical buttons are static and decorative.

```yaml
type: custom:appliance-door-sensor-card
model: abode_mini_door_window
entity: binary_sensor.your_abode_contact
```

The official native contact has device type `Door Contact`, device class `door` or `window`. The separate magnet and sensor remain fixed in the artwork: the raw reported contact state is not a measurement of an actual opening angle or magnet movement. The native `battery_low` flag, not percentage, is displayed. Keypad and contact states require `no_response: false` explicitly; an unavailable, unknown, malformed or unresponsive state remains unavailable and does not animate or claim the sensor is physically secure. The Abode SDK maps sensor status conservatively, so the UI represents the integration's reported state, not proof of physical conditions.

Device selection can auto-fill only the native Abode contact or keypad connectivity sensor. A hub alarm panel is **explicitly mapped** and read-only. If registry information is present, entities from another integration or selected device are rejected. No automatic actuator, arm/disarm, panic, unlock, siren, automation, alarm control, tap/hold/title action or other state-changing action is included. Old generic extra controls and unrelated entities are ignored when using these model selectors. The abstract status dot pulses only for reported armed/open state; an independent amber dot pulses only for the native low-battery flag. Actual hardware and LEDs remain unchanged. Reduced motion and `animations: false` keep the abstract indicators static.

## Deliberate exclusions

The older Gen 1 Gateway and distinct entry-level Security Hub are not introduced as exact current-compatible variants here. The PIR Motion Sensor is also held: the official HA fixture reports an ordinary `Motion Sensor` with raw status `Online`, while the dependency's generic binary sensor maps that string to On; its separate Occupancy type has a different mapping. A card depicting actual movement based on that ambiguous On state would be misleading. No unsupported motion or occupancy rendering is added.

Verified OEM source: [Gen 2 Gateway announcement](https://goabode.com/blog/introducing-the-abode-gen-2-gateway/), [Smart Security Kit](https://goabode.com/product/smart-security-kit/?v2=), [iota Kit](https://goabode.com/product/iota-all-in-one-security-kit/), [Keypad 2 product and dimensions](https://help.goabode.com/en/articles/8897883-keypad-2), [Mini Door/Window Sensor](https://goabode.com/product/mini-door-window-sensor/). Native data source: [Home Assistant alarm panel](https://github.com/home-assistant/core/blob/dev/homeassistant/components/abode/alarm_control_panel.py), [binary sensor](https://github.com/home-assistant/core/blob/dev/homeassistant/components/abode/binary_sensor.py), [entity attributes](https://github.com/home-assistant/core/blob/dev/homeassistant/components/abode/entity.py), [fixture](https://github.com/home-assistant/core/blob/dev/tests/components/abode/fixtures/devices.json), and [SDK binary sensor semantics](https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/devices/binary_sensor.py). The state rendering was verified against these published sources and synthetic actual-card tests; no physical hardware operation was performed.
