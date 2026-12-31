# Energy equipment (inverters, home batteries, backup gateways, meters)

`custom:appliance-energy-equipment-card` is an original, read-only SVG representation of equipment from Tesla, Fronius and SolarEdge. Use it to complement (not replace) the existing battery, electric-meter, solar house and Solarbank cards. Choose the model in the visual editor. Ratings within a range that have indistinguishable enclosures share the same drawing; the full product name remains visible.

![Energy equipment on simulated Home Assistant telemetry](../roadmap-energy.gif)

## State and entities

| Configuration | Purpose |
|---|---|
| `model` | The equipment's marketed model or power-rating variant (see table; visual editor lists every available ID) |
| `device` | Optional Home Assistant device selection. Auto-discovery is deliberately limited to unambiguous state-of-charge, fault and status sensors. Explicit configuration, including `false`, wins. Power selection is manual because several integrations expose similarly named, differently signed power channels. |
| `entity_power` | A measured numeric W, kW or MW sensor. For batteries positive means charging, negative means discharge; meters positive = import, negative = export; inverters positive = AC generation. |
| `invert_power` | Flip the sign for integrations using the opposite convention (Tesla battery sensors, for example). |
| `entity_soc` | Optional % sensor, 0–100 inclusive. Unknown stays unknown; the graphic does not show zero. |
| `entity_energy` | Optional cumulative Wh/kWh energy sensor, displayed in its own unit. |
| `entity_status` | Optional text/enum sensor. If connected, off, standby, paused, idle, fault and unknown override production/flow. Other states show in the status tile. |
| `entity_fault` | Optional binary problem sensor, on = fault. Unknown/unavailable fault entity produces unknown/unavailable display rather than a healthy badge. |
| `entity_grid_status` | Optional on-grid binary sensor; on = grid-connected, off = disconnected, otherwise unknown. Do not supply a switch that changes the system's grid mode. |
| `threshold` | Default 10 W inactivity deadband. |
| `animations`, `show_status`, `show_power`, `show_soc`, `show_energy` | Optional visual settings. Reduced-motion preferences are respected. |

Measured power drives the direction of the dashed overlay: charging/import and discharge/export are visibly different and flow in opposite directions. Inactive, unavailable, unknown or fault states have no motion. Fault is indicated separately. The rail, charge bar and grid icon are dashboard graphics, not claims about the physical product's LED patterns, fan speed, relay position, actual backup load or internal temperatures. No controls are offered for power equipment.

```yaml
type: custom:appliance-energy-equipment-card
model: tesla_powerwall_3
entity_power: sensor.powerwall_battery_now
entity_soc: sensor.powerwall_charge
entity_grid_status: binary_sensor.powerwall_grid_status
invert_power: true
```

Example entity IDs are fictional placeholders. Select the actual entities from your device registry. [Tesla Powerwall integration](https://www.home-assistant.io/integrations/powerwall/) reports negative battery power when charging, but negative site/grid power when exporting; never apply the battery sign inversion to site power. Powerwall 3 reports aggregate gateway measurements, not the per-battery metrics available on Powerwall 2. Do not use aggregate data on individual Expansion unit cards as if it described that unit. Expansion has no LED. A gateway can have independent `entity_grid_status`, named for its actual state, with site power as meter readout.

```yaml
type: custom:appliance-energy-equipment-card
model: fronius_primo_gen24_plus_3_6
entity_power: sensor.inverter_power
entity_status: sensor.inverter_status
entity_energy: sensor.inverter_energy_total
```

[Fronius integration](https://www.home-assistant.io/integrations/fronius/) requires the Solar API JSON v0/v1. Datamanager-compatible SnapINverters without the network interface are not supported by themselves; Light versions need a compatible Solar API gateway. GEN24/Verto operating states and metering differ by firmware and optional equipment. Map individual AC power rather than grid totals; a grid-position meter's direction must follow your own meter placement. Per-string Modbus data, energy production totals, battery or backup features may be unavailable. The Datamanager 2.0 is a monitor artwork, not an independent inverter.

```yaml
type: custom:appliance-energy-equipment-card
model: solaredge_home_hub_3p_se5k_rwb48
entity_power: sensor.home_hub_ac_power
entity_status: sensor.home_hub_status
entity_fault: binary_sensor.home_hub_problem
entity_grid_status: binary_sensor.home_hub_on_grid
```

The [SolarEdge cloud integration](https://www.home-assistant.io/integrations/solaredge/) can report site totals; the [SolarEdge Modbus integration](https://www.home-assistant.io/integrations/solaredge_modbus/) offers per-inverter AC power, enumeration status, problem, battery state of energy, and (where supported) on-grid binary sensors. Prefer per-device sensors to show a physical device. Battery compatibility depends on the inverter, firmware and region; a three-phase Home Wave is not assumed to be battery-capable. All controls remain absent even if the integration exposes writable setpoints. Validate the battery power sign in the actual device.

## Model inventory and visual evidence

This is a catalog of researched ranges, not an exhaustive global ordering-code matrix. The visual editor exposes the model/ratings below; products with a shared chassis use the same scaled shape. The named source describes the marketed models; direct hardware test is not performed. Original artwork is approximate, not a manufacturer photo or traced asset. No separate cosmetic colors were found in these official references; therefore there is no invented finish picker. Regional hardware, connector assemblies, labels, LED details and unpictured revisions require further reference verification before adding additional variants.

| Product family | Supported illustrated model IDs / ratings | Official model source |
|---|---|---|
| Tesla | `tesla_powerwall_2`, `tesla_powerwall_3`, `tesla_powerwall_3_expansion`, `tesla_backup_gateway_2`, `tesla_gateway_3` | [Tesla Powerwall 2 datasheet](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/2/Datasheet/en-us/Powerwall-2-Datasheet.pdf), [Powerwall 3 UK](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf), [Gateway 3](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/InstallManual/Gateway/3/en-us/GUID-1A055DF0-53E5-4AC2-ADB0-1B0D6C201DC2.html) |
| Fronius Primo | 3.0–8.2-1 including 3.5/3.6/4.0/4.6/5.0/5.0 AUS/SC/6.0/8.2, North American 208–240 3.8, 5.0, 6.0, 7.6, 8.2, 10.0, 11.4, 12.5, 15.0 | [Primo catalog](https://www.fronius.com/en/help-center/solar-energy/products/solar-inverters/snapinverter-symo-primo-eco-/primo/fronius-primo-8-2-1), [Primo manual](https://manuals.fronius.com/html/4204102165/en.html) |
| Fronius Symo | 3.0/3.7/4.5 three-phase S and M, 5.0/6.0/7.0/8.2/10/12.5/15/17.5/20 three-phase M | [Symo manual](https://manuals.fronius.com/html/4204101909/en.html) |
| Fronius GEN24 Plus | Primo 3.0/3.6/4.0/4.6/5.0/6.0/8.0/10.0; Symo 3.0/4.0/5.0/6.0/8.0/10.0/12.0 | [GEN24 Plus product family](https://www.fronius.com/en-gb/uk/solar-energy/installers-partners/products-solutions/residential-energy-solutions/gen24plus-inverter-with-flexible-backup-power), [Primo GEN24 ratings](https://www.fronius.com/en/help-center/solar-energy/products/solar-inverters/gen24/primo-gen24-plus/fronius-primo-gen24-10-0-plus) |
| Fronius Verto | 15.0/17.5/20.0, 25.0 400, 25/27/30/33.3 SPD 1+2; Verto Plus 15.0/17.5/20/25/30/33.3 | [Verto product family](https://www.fronius.com/en/solar-energy/solar-solutions/solar-inverters/verto-plus), [Visual reference](https://firmware-download.fronius.com/releaseGroup/Gen24-rzg2l/common/1.43.7-1/changelog.pdf) |
| Fronius meter / Datamanager | 63A-1, 63A-3, TS 65A-3, TS 100A-1, IP 5kA-3; Datamanager 2.0 | [Smart Meter ranges](https://www.fronius.com/en/solar-energy/solar-solutions/energy-management/smart-meter), [SnapINverter support](https://www.fronius.com/en/help-center/solar-energy/solar-inverters/support-snapinverter) |
| SolarEdge | HD-Wave LCD legacy; Home Wave single phase SE2200H/3000H/3500H/3680H/4000H/5000H/6000H/8000H/10000H; 3P SE3K–10K, 12.5K, 16K, 17K; Home Hub single phase SE2200H/3000H/3680H/4000H/5000H/6000H/8000H/10000H and three-phase SE5K/8K/10K-RWB48; Home Battery 400V/Energy Bank BAT-10K1P and 48V BAT-05K48M0B-02 | [Supported country ranges](https://knowledge-center.solaredge.com/sites/kc/files/se_inverters_supported_countries.pdf), [Home Hub three-phase](https://knowledge-center.solaredge.com/sites/kc/files/se-solaredge-home-hub-inverter-three-phase-backup-datasheet-eng-row.pdf), [Home Hub single phase](https://knowledge-center.solaredge.com/sites/kc/files/se-home-hub-single-phase-inverter-datasheet-row.pdf), [Home Battery 400V](https://knowledge-center.solaredge.com/sites/kc/files/se-solaredge-home-battery-400v-datasheet-eng.pdf), [Home Battery 48V](https://knowledge-center.solaredge.com/sites/kc/files/se-home-battery-48v-brochure-uk.pdf) |

**Not claimed or not drawn**: Powerwall 1 is not supported by HA's Powerwall integration; Powerwall 3P and regional accessories were outside this range. Fronius legacy IG/Galvo/Eco/other Solar API-compatible devices need model photos/ordering inventory; Fronius WR meters and GEN24 SC or additional North American GEN24 classes need enclosure and API verification. SolarEdge full serial/ordering-code revisions, HD-Wave region-by-region legacy models, battery unit variants, short-string inverter and commercial ranges need separate inventory. Hardware that has no telemetry may be illustrated only using a real external sensor, not with fictional animation or a synthesized state.
