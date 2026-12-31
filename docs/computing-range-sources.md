# Computing and network range – evidence, model and finish ledger

The drawings are original vector illustrations, not OEM photographs. Only the chassis and connector arrangement are derived from visual/specification references. The Home Assistant device picker and existing explicit entity overrides still work; no automatic service calls are needed.

These are model-specific illustrations, not a claim of hardware-specific Home Assistant integration testing. Glances, DSM, QNAP, ASUSWRT etc. must be installed/configured separately. Available entities, hardware revisions and regional SKUs vary. Physical LEDs, fan RPM, read/write activity and port throughput are not inferred from unrelated metrics.

## Animated render evidence

The following compact GIF galleries were captured from the built distribution in Chromium using explicit simulated Home Assistant state entities. Each shows representative models/finishes and four transitions, not real hardware measurements. Idle/online views are static without measured activity, while active/fault animations follow supplied telemetry; unknown device status remains distinct.

- [Mini PC – HP, Dell, Lenovo and Apple](roadmap-computing-mini.gif): idle, busy with traffic, reported overtemperature, unknown.
- [NAS – Synology and QNAP](roadmap-computing-nas.gif): idle, busy with traffic, explicit failing disk, unknown.
- [Network – ASUS black/white, FRITZ!Box and Omada](roadmap-computing-network.gif): zero throughput, measured traffic/WLAN and port link/PoE, explicit offline, unknown.
- [Coordinators – Home Assistant, SONOFF and SMLIGHT](roadmap-computing-coordinator.gif): online, reported firmware update available, explicit offline, unknown; no inferred radio activity.

## Mini PC

The [Glances integration](https://www.home-assistant.io/integrations/glances/) reports host telemetry (CPU/memory/storage/temperature where supported and actual network data rates). It does not directly report case LEDs, fan motion or vendor firmware diagnostic codes. For the new model drawings, on/idle/running/busy/hot/off/unavailable are illustrated via the system-status halo; network dots only flow in the direction of measured nonzero throughput. No case indicator is animated.

| Model key | OEM reference | Case / scope |
|---|---|---|
| hp_elitedesk_800_g3 | [Maintenance and service guide](https://h10032.www1.hp.com/ctg/Manual/c05381695.pdf#page=9) | Dark graphite, front USB-C/A, dual audio, rectangular power |
| hp_elitedesk_800_g4 | [QuickSpecs](https://www8.hp.com/h20195/v2/getpdf.aspx/c06040430.pdf#page=1) | Dark graphite, front USB-C/A and audio |
| hp_elitedesk_800_g5 | [Maintenance and service guide](https://h10032.www1.hp.com/ctg/Manual/c06439994.pdf#page=9) | Dark graphite, USB-C/A, dual audio, rectangular power |
| hp_elitedesk_800_g6 | [HP product specification](https://support.hp.com/gb-en/product/product-specs/hp-elitedesk-800-g6-desktop-mini-pc/34658463) | Dark graphite, USB-C/A, combined audio |
| hp_elitedesk_800_g8 | [QuickSpecs](https://h20195.www2.hp.com/v2/GetPDF.aspx/c07048012.pdf) | Dark graphite, front USB-C/A, combined audio |
| hp_prodesk_400_g3 | [Maintenance and service guide](https://h10032.www1.hp.com/ctg/Manual/c05381695.pdf) | Dark graphite, front USB-A, audio |
| hp_prodesk_600_g3 (already present) | Same guide; retained existing photo | No duplicate |
| dell_optiplex_3050_micro | [Dell quick-start guide](https://dl.dell.com/manuals/all-products/esuprt_desktop/esuprt_optiplex_desktop/optiplex-3050-desktop_Setup_Guide5_en-us.pdf#page=2) | Black Micro case, USB-A and audio |
| dell_optiplex_3060_micro | [Dell setup/specifications](https://downloads.dell.com/topicspdf/optiplex-3060-desktop_Specifications3_en-us.pdf) | Black Micro, USB-A/audio |
| dell_optiplex_3070_micro | [Dell setup/specifications](https://dl.dell.com/topicspdf/optiplex-3070-desktop_owners-manual5_en-us.pdf#page=7) | Black Micro, circular power, HDD light, two USB-A |
| dell_optiplex_3080_micro | [Dell visual guide](https://www.dell.com/support/kbdoc/en-sb/000180604/dell-optiplex-3080-visual-guide) | Black Micro, USB-A/audio |
| dell_optiplex_3090_micro | [Dell product sheet](https://i.dell.com/sites/csdocuments/App-Merchandizing_Documents/ja/jp/08_jp_optiplex-3090-towers-spec-sheet_220111.pdf#page=1) | Black vented Micro, not Ultra |
| dell_optiplex_7000_micro | [Dell product info](https://www.dell.com/en-uk/lp/dt/thin-client-solution-optiplex-micro) | Black Micro, USB-C/A |
| lenovo_m710q | [PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M710_Tiny/ThinkCentre_M710_Tiny_Spec.pdf) | Black Tiny, dual USB-A and audio |
| lenovo_m720q | [PSREF](https://psref.lenovo.com/product/ThinkCentre/ThinkCentre_M720_Tiny?tab=spec) | Black Tiny, front USB-C/A |
| lenovo_m75q | [PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Tiny/ThinkCentre_M75q_Tiny_Spec.html) | Black 1st-generation Tiny reference |
| lenovo_m90q | [PSREF](https://psref.lenovo.com/product/ThinkCentre/ThinkCentre_M90q?tab=spec) | Black first-generation Tiny reference |
| mac_mini_intel_2018 | [Apple specs](https://support.apple.com/en-us/111912) | Space Gray, 2018 Intel case |
| mac_mini_m1 | [Apple specs](https://support.apple.com/en-gb/111894) | Silver, 2020 front |
| mac_mini_m2 | [Apple specs](https://support.apple.com/en-gb/111837) | Silver, 2023 front |
| mac_mini_m4 | [Apple specs](https://support.apple.com/en-gb/121555) | Compact silver 2024 case, front USB-C and audio |
| mac_studio | [Apple specs](https://www.apple.com/uk/mac-studio/specs/) | Taller silver case, USB-C/SDXC, based on physical front not CPU generation |

Further Intel Mac mini generations, ProDesk 400/600 other generations, and later ThinkCentre M75q/M90q generations need individual chassis/reference verification before adding more keys. The original Mac mini and ProDesk 600 G3 keys remain unchanged.

## NAS

[Synology DSM](https://www.home-assistant.io/integrations/synology_dsm/) and [QNAP](https://www.home-assistant.io/integrations/qnap/) provide system and volume/drive telemetry, not physical disk indicator/blink timings. QNAP API compatibility depends on installed QTS/QTS hero version, permissions and model support; no real-device test. A dark per-bay LED means unavailable health data, not a failed drive. A steady health marker derives from the explicit per-drive entity; there are no simulated read sweeps. Actual network rates drive directional packet animation and contribute to the activity halo; case LAN indicators remain neutral without explicit health data.

| Model key | OEM reference | Front-panel scope |
|---|---|---|
| synology_ds220_plus | [DS220+ datasheet](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/20-year/DS220%2B/enu/Synology_DS220_Plus_Data_Sheet_enu.pdf) | Black, two internal bays, right indicator strip |
| synology_ds720_plus | [DS720+ datasheet](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/20-year/DS720%2B/enu/Synology_DS720_Plus_Data_Sheet_enu.pdf) | Black, two visible bays, right indicators |
| synology_ds920_plus | [DS920+ datasheet](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/20-year/DS920%2B/ptb/Synology_DS920_Plus_Data_Sheet_ptb.pdf) | Black, four visible bays, right indicators |
| synology_ds923_plus | [DS923+ datasheet](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/23-year/DS923%2B/enu/Synology_DS923_Plus_Data_Sheet_enu.pdf) | Black, four visible bays |
| synology_ds1621_plus | [DS1621+ datasheet](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/21-year/DS1621%2B/enu/Synology_DS1621_Plus_Data_Sheet_enu.pdf) | Black, six visible bays with top indicators |
| synology_ds1821_plus | [DS1821+ hardware installation guide](https://global.download.synology.com/download/Document/Hardware/HIG/DiskStation/21-year/DS1821%2B/enu/Syno_HIG_DS1821%2B_enu.pdf) | Black, eight visible bays with top indicators |
| qnap_ts264 / qnap_ts464 / qnap_ts664 | [OEM comparison](https://www.qnap.com/en-uk/product/compare?products=ts-264%2Cts-464%2Cts-664), [front design](https://www.qnap.com/s3/qutube/slides/eKNtsBuunlk.pdf#page=9) | Black covered bays and gold/beige trim, 2/4/6 bays |
| qnap_ts873a | [TS-x73A guide](https://download.qnap.com/TechnicalDocument/Storage/SMB%20NAS/tvs-x73a/ts-x73a-ug-01-en-us.pdf#page=13) | Black 8 visible bays |

## Network equipment

[ASUSWRT](https://www.home-assistant.io/integrations/asuswrt/) supports traffic sensors and device tracking where router/firmware exposes them. [FRITZ!Box Tools](https://www.home-assistant.io/integrations/fritz/) exposes supported router data, switches and device tracking. [TP-Link Omada](https://www.home-assistant.io/integrations/tplink_omada/) supplies SDN-controller-backed devices and firmware-dependent entities; not all switch ports, PoE data, WLAN status or throughput are guaranteed. Manual `entity` must represent the actual device. Explicit `port_entities`, if available, map reported link and PoE to individual socket indicators. For APs, switches and controllers the internet-path drawing is hidden. Do not assume LAN activity equals internet access.

| Models | OEM references | Finish / scope |
|---|---|---|
| ZenWiFi XT8 black and white | [ASUS](https://www.asus.com/uk/networking-iot-servers/whole-home-mesh-systems/all-series/asus-zenwifi-ax-xt8/) | Both official finishes |
| ZenWiFi Pro XT12 / ET12 | [XT12](https://www.asus.com/nz/news/cvkofan9gxjae6dm/), [ET12](https://www.asus.com/uk/networking-iot-servers/whole-home-mesh-systems/asus-zenwifi/asus-zenwifi-pro-et12/techspec/) | Black ribbed towers; same industrial design |
| ZenWiFi BQ16 | [Manual](https://dlcdnets.asus.com/pub/ASUS/wireless/ZenWiFi_BQ16/E23764_ZenWiFi_BQ16_UM_0423.pdf) | White tower |
| RT-AX58U / RT-AX86U / RT-AX88U | [AX58U](https://www.asus.com/microsite/better-WiFi-for-SMB/ASUS-RT-AX58U_datasheet.pdf), [AX86U](https://dlcdnimgs.asus.com/websites/sg/staticwebpage/ASUS-Networking-6pp_20Q3.pdf), [AX88U](https://www.asus.com/us/site/assets/commercial/datasheet/RT-AX88U_E-datasheet_v1.pdf) | Black; 86U upright/red trim, 88U gold trim |
| FRITZ!Box 7590 AX / 7530 AX / 6690 Cable / 5690 Pro / 4060 | [7590](https://fritz.com/products/fritz-box-7590-ax-20002998), [7530](https://fritz.com/en/products/fritz-box-7530-ax-20002930), [6690](https://fritz.com/en/products/fritz-box-6690-cable-20002965), [5690](https://fritz.com/products/fritz-box-5690-pro-20003043/), [4060](https://fritz.com/de-fr/products/fritz-box-4060-20002952) | White/red, upright case 6690 (85 × 209 × 273 mm), 5690/4060 |
| EAP610 V1 / EAP650 / EAP670 / EAP773 | [610 V1](https://www.tp-link.com/uk/business-networking/ceiling-mount-ap/eap610/v1/), [610/650/670 comparison](https://www.tp-link.com/us/compare/?productIds=54276%2C54907%2C53967&type=smb&typeId=5793), [773](https://www.tp-link.com/uk/business-networking/omada-wifi-wifi7/eap773/v1/) | White ceiling disks, approximate relative diameter; further EAP610 revisions deferred |
| ER605 V2 / ER7206 / ER8411 | [ER605](https://static.tp-link.com/upload/product-overview/2026/202611/20261106/ER605%28UN%292.30_Datasheet.pdf), [ER7206](https://static.tp-link.com/upload/product-overview/2025/202509/20250907/ER7206%28UN%292.30_Datasheet.pdf), [ER8411](https://www.tp-link.com/uk/business-networking/omada-sdn-router/er8411/v1/) | Black; 5 RJ45 / 5 RJ45 + 1 SFP / 8 RJ45 + 3 optical cages |
| SG2008P / SG2210P / SG2428P / SG3428 | [Omada catalogue](https://static.tp-link.com/upload/manual/2026/202611/20261120/Omada%20Q4_24%20Pagine_WEB.pdf#page=11) | Black; 8/8/24/24 copper, 0/2/4/4 SFP, 4/8/24/0 PoE |
| OC200 / OC300 | [OC200](https://www.tp-link.com/uk/business-networking/omada-controller-hardware/oc200/v1.2/), [OC300](https://static.tp-link.com/upload/product-overview/2026/202612/20261217/OC300%28UN%291.20_Datasheet.pdf) | Dark compact versus rack controller, 2 RJ45 |

## Coordinators

[ZHA](https://www.home-assistant.io/integrations/zha/), [Z-Wave JS](https://www.home-assistant.io/integrations/zwave_js/), [Thread](https://www.home-assistant.io/integrations/thread/) and [SMLIGHT](https://www.home-assistant.io/integrations/smlight/) support different coordinator/radio paths. These new gateway variants require an explicit status entity tied to the actual radio or host diagnostic; availability of another Zigbee/Z-Wave device does not imply this particular coordinator is online. No automatic radio activity, LED or default device count. Explicit integration-wide counting remains supported, with no inferred availability or radio activity; use a mapped count entity for device-specific counts. A mapped update entity can animate a separate availability glyph; firmware updates are not initiated by the card. An explicitly mapped restart remains optional.

| Models | OEM references | Finish / scope |
|---|---|---|
| HA Connect ZBT-1 | [Product](https://www.home-assistant.io/connectzbt1/), [rebrand](https://www.home-assistant.io/blog/2024/06/13/zbt1-annoucement) | Blue USB stick |
| HA Connect ZBT-2 / ZWA-2 | [ZBT-2](https://www.home-assistant.io/connect/zbt-2/), [ZWA-2](https://www.home-assistant.io/connect/zwa-2/) | White/semitransparent, short and tall optimised antennas |
| SONOFF ZBDongle-P / ZBDongle-E | [P](https://sonoff.tech/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-p), [E](https://sonoff.tech/en-uk/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-e) | Metal USB adapters, antenna |
| SMLIGHT SLZB-06M / 06P7 / 07 | [06M](https://smlight.tech/product/slzb-06m), [06P7](https://smlight.tech/product/slzb-06p7), [07](https://smlight.tech/product/slzb-07) | 06M/P7 network PoE/USB slim chassis, 07 compact USB |
| SONOFF ZBBridge Pro (deferred) | [Vendor original ZBBridge-P](https://sonoff.tech/en-us/products/sonoff-zigbee-bridge-pro), [vendor HA guide](https://sonoff.tech/en-eu/blogs/news/sonoff-device-integration-with-home-assistant-complete-guide) | Exact original stock-firmware HA integration not established; do not confuse with Ultra, original ZBBridge, or Gen2, nor promise unapproved flashing. |
