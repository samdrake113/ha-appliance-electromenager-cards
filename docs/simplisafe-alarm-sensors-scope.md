# SimpliSafe read-only alarm and safety device fronts

Eighteen exact generation/model/finish selections, original straight-on artwork. Native HA state and availability only; no new commands to arm, disarm, test, hush, silence, activate a panic button, operate a lock or trigger a siren. No inferred presence, occupancy, physical LED, siren sound, keypad screen, monitoring dispatch or physical safety. The illustrated dashboard outline is a UI indicator, not device light feedback. Use actual detectors, system app, physical maintenance and manufacturer guidance independently.

| Model | OEM identity / finish | Existing card | Native entity mapping |
|---|---|---|---|
| `simplisafe_base_v2` | Original / V2 Base Station, white | alarm-device | `entity_alarm`: alarm_control_panel |
| `simplisafe_base_v3_cloud` | SSBS3 Gen 3 Base Station, Cloud white | alarm-device | same |
| `simplisafe_base_v3_obsidian` | SSBS3 Gen 3 Base Station, Obsidian black | alarm-device | same |
| `simplisafe_keypad_cloud` | SSKP3 keypad, Cloud white | alarm-device | `entity_battery`: native low-battery binary only |
| `simplisafe_keypad_obsidian` | SSKP3 keypad, Obsidian black | alarm-device | same |
| `simplisafe_sskf3` | SSKF3 key fob, black | alarm-device | native low-battery binary only |
| `simplisafe_sspb3` | SSPB3 panic button, white | alarm-device | native low-battery binary only |
| `simplisafe_ssws3` | SSWS3 Extra Siren, white | alarm-device | `entity_status`: safety binary, optional battery |
| `simplisafe_ca003` | CA003 Outdoor Alarm Bell Box, white | alarm-device | same |
| `simplisafe_ssfs3` | SSFS3 Freeze/Temperature Sensor, white | alarm-device | `entity_temperature`: reported temperature °F/°C, optional battery |
| `simplisafe_sses3` | SSES3 Entry Sensor and magnet, white | door-sensor | `entity`: door binary; optional battery |
| `simplisafe_ssms3` | SSMS3 Motion Sensor Gen 1 (Gen 3 system, not the Original system), white small PIR lens | motion-sensor | `entity`: motion binary; optional battery |
| `simplisafe_motion_gen2` | Motion Sensor Gen 2 (Gen 3 system), white large PIR lens, exact OEM marketed generation | motion-sensor | same |
| `simplisafe_ssgb3` | SSGB3 Glassbreak Sensor, white | motion-sensor | `entity`: glass_break binary; optional battery |
| `simplisafe_sssd3` | SSSD3/SSSD3-0 smoke detector, white | smoke-detector | `entity_smoke`: smoke binary; optional battery |
| `simplisafe_ssco3` | SSCO3-0 dedicated CO detector, white | smoke-detector | `entity_co`: native SimpliSafe GAS-class binary; optional battery |
| `simplisafe_ca002` | CA002 combined smoke and CO detector, white | smoke-detector | `entity_smoke`: combined native smoke-class triggered binary; optional battery |
| `simplisafe_sswt3` | SSWT3 Water Sensor, white | leak-detector | `entity_leak`: moisture binary; optional battery |

All optional battery inputs here are the integration's actual low-battery binary (class battery), not a percentage. Do not assign an unrelated generic battery sensor. A low-battery alert is not a percentage or proof that the entire device is safe or operational. Base stations display only their alarm panel state, not an inferred backup battery charge or lamp condition. Keypads, key fobs and panic buttons are battery diagnostics only; no keypad LCD or button-press state is reported by HA. They are not armed/disarmed based on system state. A siren or bell's native safety-class trigger merely reports the API's alert condition, not acoustic verification. The temperature sensor reports its measured values, without inventing freeze alarms. The entry magnet movement is schematic, not a measured separation. Native input states are strict: typed binary on/off or unavailable/unknown. Invalid typed inputs are unavailable, not clear.

The dedicated CO sensor uses the integration's `gas` device_class, not `carbon_monoxide`. Manually map its own actual CO detector entity, not another gas or combustible-gas sensor. CA002 reports one combined triggered binary (class smoke); HA does **not** separate smoke and CO for this device. The card therefore shows a generic Alarm, never claims which hazard triggered it or estimates a ppm value. The smoke/CO cards have no test/valve/siren or silence actions. Optional battery data is independent of the actual alarm state; reported hazard wins over low battery. A known wet probe wins over unavailable probes; a partly unavailable set cannot display dry.

## Compatibility gates

- Official [Home Assistant SimpliSafe integration](https://www.home-assistant.io/integrations/simplisafe/) supports V2 and V3 system alarm status, but individual sensor states are **only exposed for V3**, polled every 30 seconds. Secret alerts may accelerate reporting when triggered, not clear updates. Reporting may lag; not a real-time safety system. V2 base supports panel status only; other V2 accessories held, including the keypad. V2 availability is less certain than V3.
- [Pinned HA Core 2026.12.4 binary sensor source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/simplisafe/binary_sensor.py) confirms exact device-type mapping, low battery support for SSKP3/SSKF3/SSPB3 and other sensors, native CO GAS class, and combined alarm fallback smoke class. [Temperature sensor](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/simplisafe/sensor.py) publishes measured Fahrenheit only for native V3 temperature device. [Alarm panel](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/simplisafe/alarm_control_panel.py) maps V2/V3 alarm/arming/pending/home/away/disarmed statuses, including test mapped to disarmed and secret alerts mapped to triggered, so the UI is only the **reported panel state**, not confirmation of physical behavior or a control.
- A previous HA bug ([#188489](https://github.com/home-assistant/core/issues/188489), fixed by [#190501](https://github.com/home-assistant/core/pull/190501)) could show an offline entry sensor closed. Require **2026.12.4 or a version confirmed to include the fix**: [pinned entity availability source](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/simplisafe/entity.py) checks the V3 sensor's offline flag as well as system availability. Earlier releases may report stale closed data; a dashboard cannot repair hidden upstream flags or verify actual physical state. No live hardware/account tests performed.
- Manufacturer [Original versus Gen 3 comparison](https://support.simplisafe.com/articles/original-simplisafe/which-version-of-the-simplisafe-system-do-i-have/63447f02eb3c8e382dd025ff) supplies exact generation fronts and dimensions; Original base is taller and has a separate bottom indent. [SimpliSafe-authored 2018 release](https://www.globenewswire.com/news-release/2018/01/10/1286708/0/en/Introducing-the-All-New-SimpliSafe-Home-Security-System-A-Total-Home-Protection-Platform-Built-for-the-Unexpected.html) confirms Cloud white and Obsidian black base/keypad. [Manufacturer press room](https://press.simplisafe.com/) front product renders and physical dimensions support base, keypad, entry, glassbreak, water, temperature, panic, siren and combined CA002; [Gen 3 device overview](https://support.simplisafe.com/en_GB/articles/base-station/gen-3-simplisafe-overview) shows exact setup and black key fob. [Manufacturer UK setup guide](https://assets.ctfassets.net/v6awd0kabi65/OlUOdVum5H41utNjGOvxh/0417e53f8f91ce35d7bad09522054a66/ss3_UK_manual_060624.pdf), physical diagrams and model numbers on page 19, includes CA003 bell box. All art is original vector with no embedded OEM photos.
- [OEM motion generation comparison](https://support.simplisafe.com/en_GB/articles/motion-sensors/which-version-of-the-motion-sensor-do-i-have) explicitly distinguishes Gen 1 1-inch vs Gen 2 1½-inch dome. Gen 2 is a separately marketed model name and HA DeviceTypes.MOTION_V2; no invented SKU. [SSSD3 manufacturer manual](https://assets.ctfassets.net/v6awd0kabi65/5clGkoEiPuzmim9Epu4Bnw/42d22a035631904590b9995652db9a6a/SSSD3_Manual_US_version.pdf), [SSCO3-0 manufacturer manual, distributor-hosted copy](https://www.manuallib.com/download/2023-10-18/SimpliSafe%20CO%20Detector%20v3-0%20Owners%20Manual.pdf) and [CA002 exact model manual](https://assets.ctfassets.net/v6awd0kabi65/2uS9y4UXLgkczdsdWSyu1F/92c1d8c06afa8a1e28872b06830d17b1/Smoke_CO_Detector_Manual.pdf) establish distinct faces and exact safety models.
- Held: original V2 individual sensors/keypad (no native HA device-level reporting), new acoustic alarm listener (distinct detector category, not a confirmed separate native HA entity in the inspected source), and cameras/doorbells/smart locks (separate access/AV category, exact generation-specific event mappings not assessed here). No guessed finish variants.

## Example

```yaml
type: custom:appliance-alarm-device-card
model: simplisafe_base_v3_cloud
entity_alarm: alarm_control_panel.simplisafe
```

```yaml
type: custom:appliance-alarm-device-card
model: simplisafe_keypad_cloud
entity_battery: binary_sensor.simplisafe_keypad_battery
```

```yaml
type: custom:appliance-smoke-detector-card
model: simplisafe_ca002
entity_smoke: binary_sensor.simplisafe_combination_triggered
entity_battery: binary_sensor.simplisafe_combination_battery
```

Substitute your actual entity IDs. Use `custom:appliance-door-sensor-card`, `custom:appliance-motion-sensor-card`, `custom:appliance-leak-detector-card`, and `custom:appliance-alarm-device-card` as shown above for the applicable model. All controls remain absent by design.

## Browser previews

Actual generated screenshots with mocked HA entities, including normal, compact, reduced-motion, unavailable and low-battery states. [Base stations](roadmap-simplisafe-01-normal.gif), [keypads and remotes](roadmap-simplisafe-02-normal.gif), [sirens and temperature sensor](roadmap-simplisafe-03-normal.gif), [entry and motion/glassbreak](roadmap-simplisafe-04-normal.gif), [smoke/CO and water](roadmap-simplisafe-05-normal.gif), [25fps actual dashboard outline](roadmap-simplisafe-motion.gif). Compact previews use the corresponding `-compact.gif` files. These are not physical alarm or safety tests.
