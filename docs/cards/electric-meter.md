# Electric meter

`custom:appliance-electric-meter-card`: a generic disc electricity meter (for the French Linky, see the [Linky card](linky.md)). The red disc spins faster with the power, the pulse LED blinks and the odometer shows the index in kWh. Animations can be turned off with `animations: false`.

Every sensor is optional:

`device`: choose the device (or several) and the card finds the entities by itself: `entity_cost`, `entity_power`, `entity_index`, `entity_today`, `entity_tariff`, `entity_peak`, `entity_avg`, `entity_import_t1`, `entity_import_t2`, `entity_export_t1`, `entity_export_t2`, `entity_export`, `entity_voltage`, `entity_current`, `entity_battery`, `entity_power_l1` to `entity_power_l3`, `entity_voltage_l1` to `entity_voltage_l3`, `entity_current_l1` to `entity_current_l3`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

| Option | What it does |
|---|---|
| `entity_power` | power; `W`, `kW`, `MW` are converted. **Without it, the power is derived from the index changes** |
| `entity_index` | total energy index; `Wh`, `kWh`, `MWh` are converted |
| `entity_today` | today's consumption (kWh) |
| `entity_cost` | cost sensor (any currency) |
| `entity_tariff` | current tariff (text sensor, `select`, `input_select`) |
| `entity_power_l1`, `entity_power_l2`, `entity_power_l3` | power per phase (three tiles) |
| `subscribed_power` | subscribed power in kVA: above it the state becomes **Overload** (red alert). `0` = off |
| `power_threshold` | power below this counts as zero (5 W) |
| `illustration_position` | `center` (default), `left` or `right`: the meter sits on one side and all the tiles on the other, in two compact columns |
| `show_status`, `show_power`, `show_today`, `show_index`, `show_cost`, `show_tariff`, `show_phases`, `animations`, `labels`, `language` | |

States: **No consumption**, consuming (the badge shows the power), **Overload**.

```yaml
type: custom:appliance-electric-meter-card
entity_power: sensor.house_power
entity_index: sensor.house_energy_total
entity_tariff: sensor.current_tariff       # optional
entity_power_l1: sensor.power_l1           # optional
subscribed_power: 9                        # optional, kVA
```


## Belgian P1 meter (Landis+Gyr E360-3P)

`model: landis_gyr_e360_3p` shows the Landis+Gyr E360-3P (three-phase) smart meter as a cut-out photo, read through its P1 port. Same options and the same scrolling LCD as the Sagemcom XS212 below, plus:

- the **P+ / P-** indicators of the screen light up with the flow (P+ importing, P- exporting, from the sign of `entity_power`);
- **L1 / L2 / L3** light up for each phase that draws power (`entity_power_l1` to `l3`, otherwise all three while power flows);
- the **sun / moon** of the screen and the printed **active tariff** (1.8.1 / 1.8.2 import, 2.8.1 / 2.8.2 export when exporting) follow `entity_tariff` (`day` / `night`, `1` / `2`, `T1` / `T2`, `high` / `low`...).

```yaml
type: custom:appliance-electric-meter-card
model: landis_gyr_e360_3p
entity_power: sensor.p1_power
entity_index: sensor.p1_energy_import
entity_tariff: sensor.p1_tariff
```

## Belgian P1 meter (Sagemcom XS212)

`model: sagemcom_xs212` shows the Sagemcom / Siconia XS212 smart meter (P1 port) as a cut-out photo. Its LCD scrolls through the available values (OBIS code + value: `1.8.0` total import, `1.8.1` / `1.8.2` import tariff 1 / 2, `2.8.x` export, `1.7.0` power, `32.7` voltage, `31.7` current) and the pulse LED blinks while power flows. Feed it with the sensors of a P1 reader (e.g. HomeWizard):

| Option | Sensor |
|---|---|
| `entity_index` | total import (`1.8.0`) |
| `entity_import_t1`, `entity_import_t2` | import tariff 1 (full) / 2 (reduced) |
| `entity_export`, `entity_export_t1`, `entity_export_t2` | total export / export tariff 1 / 2 |
| `entity_peak`, `entity_avg` | monthly peak demand, average demand |
| `entity_voltage`, `entity_current` | voltage, current |
| `entity_voltage_l1` to `l3`, `entity_current_l1` to `l3` | voltage / current per phase (LCD screens `32.7` / `52.7` / `72.7` and `31.7` / `51.7` / `71.7`; a missing phase, e.g. L2 on a network without neutral, is skipped) |
| `entity_battery` | battery group power |
| `entity_power`, `entity_power_l1` to `l3` | power, power per phase |

`show_tariffs`, `show_peak`, `show_electrics`, `show_battery` hide each group of tiles.

```yaml
type: custom:appliance-electric-meter-card
model: sagemcom_xs212
entity_power: sensor.p1_power
entity_index: sensor.p1_energy_import
entity_import_t1: sensor.p1_energy_import_tariff_1
entity_import_t2: sensor.p1_energy_import_tariff_2
entity_export: sensor.p1_energy_export
entity_peak: sensor.p1_monthly_peak
entity_voltage: sensor.p1_voltage_phase_1
entity_current: sensor.p1_current
```

[← All cards](../../README.md#the-cards)

### Shelly Pro DIN meters

| Profile | Meter | Measurement point |
|---|---|---|
| `shelly_pro_em_50` | [Pro EM-50](https://kb.shelly.cloud/knowledge-base/shelly-pro-em-50) | One of two single-phase CT channels |
| `shelly_pro_3em` | [Pro 3EM](https://kb.shelly.cloud/knowledge-base/shelly-pro-3em) including [v2](https://www.shelly.com/products/shelly-pro-3em-v2) | Explicit phase, independent channel or reported total |
| `shelly_pro_3em_400` | [Pro 3EM-400](https://kb.shelly.cloud/knowledge-base/shelly-pro-3em-400) | Same mapping with the 400 A kit |
| `shelly_pro_3em_3ct_63` | [Pro 3EM-3CT63](https://kb.shelly.cloud/knowledge-base/shelly-pro-3em-3ct63) | Same mapping with the 63 A assembly |

The front shows the meter. Set `view: side` for an angled view. All three Pro 3EM kits share the meter housing. External transformers are omitted. Kit names do not scale readings. The earlier `shelly_pro_em` and `shelly_pro_3em_v2` keys select EM-50 and 3EM respectively.

```yaml
type: custom:appliance-electric-meter-card
model: shelly_pro_3em_400
entity_power: sensor.phase_a_active_power
entity_index: sensor.phase_a_energy
entity_voltage: sensor.phase_a_voltage
entity_current: sensor.phase_a_current
```

Use real [Home Assistant Shelly](https://www.home-assistant.io/integrations/shelly/) sensor IDs for one measurement point. Available entities depend on the firmware, device profile and enabled diagnostics. Only map reported readings. Omit missing channels. Power accepts W or kW, energy Wh or kWh, voltage V and current A or mA. Use exact unit case. Negative power retains its sign. Zero watts does not imply a disconnected device. A dashboard highlight follows nonzero measured power. Enclosure indicators remain static. No energy deltas, phase totals or relay states are calculated. This view has no built-in contactor, add-on or reset commands.

### Shelly Pro runtime examples

These recordings use the rendered card with simulated Home Assistant reports.

Shelly Pro EM-50 default front view. Power changes from 0 to 49 W, becomes unavailable and returns to 0 W.

![Shelly Pro EM-50 default front view. Power changes from 0 to 49 W, becomes unavailable and returns to 0 W.](../shelly-pro-em-50.gif)

Shelly Pro 3EM compact angled view with `view: side`. The same mapped power readings drive the highlight.

![Shelly Pro 3EM compact angled view with view: side. The same mapped power readings drive the highlight.](../shelly-pro-3em-side.gif)
