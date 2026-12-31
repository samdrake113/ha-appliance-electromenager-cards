# Peripheral model range — evidence ledger

Original SVGs represent the physical front in approximate OEM finishes; indications and motion are dashboard visualizations, not exact firmware LED/LCD behavior. Users choose the model manually; existing selections and explicit entity overrides are retained. No live devices were contacted.

## UPS (15 new model choices)

[Animated representative UPS gallery](../roadmap-ups.gif) (generated card distribution with simulated sensor states).

Map a real [Home Assistant NUT](https://www.home-assistant.io/integrations/nut/) status sensor and optional measured charge/load/runtime/voltage. [NUT compatibility list (2.8.5)](https://networkupstools.org/historic/v2.8.5/stable-hcl.html) establishes listed units or protocol families, not an assurance that every regional suffix/firmware supplies every sensor. Unknown state with no voltage measurement stays unavailable, and charge alone is not proof of mains. Animated paths are conceptual, not power measurements. Original models preserve their legacy behavior.

| Range/model key(s) | Physical OEM source and compatibility evidence |
|---|---|
| `apc_bx1200mi`, `apc_br1500gi`, `apc_be850g2_uk` | Schneider/APC [BX1200MI](https://www.se.com/uk/en/product/BX1200MI/), [BR1500GI](https://www.se.com/uk/en/product/BR1500GI/), [BE850G2-UK](https://www.se.com/uk/en/product/BE850G2-UK/); black tower, LCD tower, UK strip; NUT BX…MI, Back-UPS Pro USB, ES850G2 respectively. |
| `apc_smt1500i`, `apc_smt1500rmi2u`, `apc_smx1500rmi2u` | APC [SMT1500I](https://www.se.com/sg/en/product/SMT1500I/), [SMT1500RMI2U](https://www.se.com/uk/en/product/SMT1500RMI2U/), [SMX1500RMI2U](https://www.se.com/uk/en/product/SMX1500RMI2U/); black LCD tower/rack, NUT SMT/SMX driver families (regional rack units conditional). |
| `cyberpower_cp850pfclcd`, `cyberpower_cp1000pfclcd`, `cyberpower_cp1350pfclcd`, `cyberpower_cp1500pfclcd` | [OEM PFC range](https://www.cyberpowersystems.com/news/cyberpower-upgrades-its-pfc-sinewave-mini-tower-ups-series/), black LCD mini towers, NUT exact CP PFC suffixes. |
| `cyberpower_vp1200elcd`, `cyberpower_pr1500rt2u` | OEM [VP1200ELCD](https://www.cyberpower.com/eu/en/product/sku/vp1200elcd), [PR1500RT2U](https://www.cyberpowersystems.com/product/ups/smart-app-sinewave/pr1500rt2u/), black tower/rack, USB NUT listings. |
| `eaton_5e650iusb`, `eaton_5px1500irt`, `eaton_9px1500irt2u` | Eaton [5E regional USB variant](https://www.eaton.com/nz/en-gb/skuPage.5E650IUSB-SEA.html), [5PX1500IRT](https://www.eaton.com/gb/en-gb/skuPage.5PX1500IRT.html), [9PX1500IRT2U](https://www.eaton.com/ua/en-gb/skuPage.9PX1500IRT2U.html), black/black-silver per product; NUT exact 5E and 5PX/9PX family. Existing Eaton 3S and 5SC models preserved. |

Deferred: APC SRT tower/rack (SRT2200XLI, SRT2200RMXLI physically verified, no SRT-specific driver match established in stable HCL); other capacity, socket, finish and regional suffix combinations from these broad series require individual model and protocol verification.

## Printers (21 new choices)

[Animated representative office printer gallery](../roadmap-printer.gif) (generated card distribution with simulated sensor states).

[IPP](https://www.home-assistant.io/integrations/ipp/) supplies printer status and optional consumables; [Brother integration](https://www.home-assistant.io/integrations/brother/) supplies normalized SNMP printer states/optional consumables. The OEM product pages establish AirPrint/Mopria/IPP or SNMP support, not a guarantee of every HA feature. With new drawings, explicit printing/processing drives the paper motion; scanning only animates a scanner-capable model when a real scan status is explicitly provided. Standard IPP and Brother integration do **not** promise a scanning state. Paused/warming/idle stays still, stopped/jam is failed, unknown unavailable; power alone never infers scanning or printing. Ink/toner comes only from mapped entities. Print-only models have no scanner. Retain generic and photo model behavior.

| Exact UK model/finish | OEM evidence |
|---|---|
| Brother HL-L2400DW, HL-L2865DW, DCP-L2620DW, MFC-L2800DW (dark); MFC-L3740CDW (light grey/dark panel) | [2400](https://store.brother.co.uk/devices/laser/hl/hll2400dw), [2865](https://store.brother.co.uk/devices/laser/hl/hll2865dw), [2620](https://store.brother.co.uk/devices/laser/dcp/dcpl2620dw), [2800](https://store.brother.co.uk/devices/laser/mfc/mfcl2800dw), [3740](https://store.brother.co.uk/devices/laser/mfc/mfcl3740cdw). |
| Epson ET-2850 black, ET-2870, ET-2871, ET-3850, ET-4850, ET-5850 (black) | [2850](https://www.epson.co.uk/en_GB/products/p/30588), [2870](https://www.epson.co.uk/en_GB/products/p/41755), [2871](https://www.epson.co.uk/en_GB/products/p/41764), [3850](https://www.epson.co.uk/en_GB/products/p/30166), [4850](https://www.epson.co.uk/en_GB/products/p/30164), [5850](https://www.epson.co.uk/en_GB/products/p/29286). Existing white ET-2850 key preserved. |
| HP LaserJet Pro 4002dw, MFP 4102fdw, OfficeJet Pro 9135e, 9730e (light grey/dark panel) | [4002dw](https://www.hp.com/gb-en/shop/products/printers/hp-laserjet-pro-4002dw-printer-2z606f-b19), [4102fdw](https://www.hp.com/gb-en/shop/products/printers/hp-laserjet-pro-mfp-4102fdw-printer-2z624f-b19), [9135e](https://support.hp.com/emea_middle_east-en/product/product-specs/hp-officejet-pro-9130e-all-in-one-series/model/2101420736), [9730e](https://www.hp.com/gb-en/shop/product.aspx?id=537p6b&opt=687&sel=prn). |
| Canon PIXMA TS5350 (black), TS5351 (white), TS5352 (pink), TR4650 (black), TR4651 (white), MAXIFY GX7050 (light) | [TS5350](https://www.canon.co.uk/store/canon-pixma-ts5350-multifunctional-inkjet-printer-black/3773C008/), [TS5351](https://www.canon.co.uk/store/canon-pixma-ts5351-wireless-colour-all-in-one-inkjet-photo-printer-white/3773C028/), [TS5352](https://www.canon.co.uk/store/canon-pixma-ts5352-multifunctional-inkjet-printer-pink/3773C048/), [TR4650](https://www.canon.co.uk/store/canon-pixma-tr4650-wireless-colour-all-in-one-inkjet-photo-printer-black/5072C008/), [TR4651](https://www.canon.co.uk/store/canon-pixma-tr4651-wireless-colour-all-in-one-inkjet-photo-printer-white/5072C028/), [GX7050](https://www.canon.co.uk/store/canon-maxify-gx7050-wireless-colour-all-in-one-refillable-megatank-inkjet-printer/4471C008/). |

Deferred: ET-2860 (OEM does not list AirPrint, IPP verification required), additional regional suffixes/finishes or variants across all printer series until individually verified. Series-level names are not treated as precise hardware models.

## Mobile phones and tablets

[Animated representative mobile finish gallery](../roadmap-mobile.gif) (generated card distribution with simulated Companion App states).

Use custom:appliance-phone-charger-card with a model-specific rear-view drawing: a separate telemetry gauge shows the battery level and the charging bolt animates only when the actual mapped entity reports charging. Explicit Full is green and still, discharging/unplugged is neutral and still, unknown/missing charging state is unavailable. Android's binary is_charging off does not establish full, even when the percentage is 100. No guessed battery level, wireless charging dock, physical screen illumination, live notifications or activity: any optional activity/focus/presence tile needs its own explicitly mapped entity. Companion sensors can be disabled, delayed or absent. See [battery sensor documentation](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors).

Example: type: custom:appliance-phone-charger-card; model: iphone_17_pro_cosmic_orange; entity: sensor.phone_battery_state; battery_level: sensor.phone_battery_level.

Original SVG rear views use approximate colors (not color-managed swatches), dimension classes and camera topology. OEM model/finish verification:

| Model range | OEM verification |
|---|---|
| iPhone 13/13 mini/13 Pro/13 Pro Max; 14/14 Plus/14 Pro/14 Pro Max; 15/15 Plus/15 Pro/15 Pro Max; 16/16 Plus/16 Pro/16 Pro Max/16e; 17/17 Pro/17 Pro Max/17e and Air | [Apple iPhone model guide](https://support.apple.com/en-gb/108044) provides exact model, finishes, camera placement and screen dimensions. |
| iPad mini A17 Pro; iPad Air M4 11/13; iPad Pro M4 11/13 | Apple [mini](https://support.apple.com/en-gb/121456), [Air 11](https://support.apple.com/en-gb/126471), [Air 13](https://support.apple.com/en-gb/126472), [Pro 11](https://support.apple.com/en-ie/119892), [Pro 13](https://support.apple.com/en-gb/119891). |
| Pixel 6, 7, 8, 9, 10 base models | Google [hardware specs](https://support.google.com/pixelphone/answer/7158570?hl=en-GB), [Pixel 6 colors](https://blog.google/products-and-platforms/devices/pixel/pixel-art-how-designers-created-new-pixel-6-colors/), [Pixel 8 colors](https://blog.google/products-and-platforms/devices/pixel/google-pixel-8-pro/), [Pixel 8 Mint](https://blog.google/products-and-platforms/devices/pixel/pixel-feature-drop-january-2024/). |
| Galaxy S22/S22+ through S26/S26+; Tab S11/S11 Ultra | Samsung [S22](https://news.samsung.com/uk/new-samsung-galaxy-s22-and-s22-deliver-revolutionary-camera-experiences-day-and-night), [S23](https://news.samsung.com/uk/take-your-passions-further-with-the-new-samsung-galaxy-s23-series-designed-for-a-premium-experience-today-and-beyond), [S24](https://news.samsung.com/uk/samsung-galaxy-s24-series-is-now-available), [S25](https://www.samsung.com/uk/smartphones/galaxy-s25/), [S26](https://www.samsung.com/uk/smartphones/galaxy-s26/), [Tab S11](https://www.samsung.com/uk/tablets/galaxy-tab-s11/buy/). |

Deferred: Pixel Pro/XL/a/Fold variants; Samsung Ultra/FE variants; regional-exclusive S22/S23 finishes; other Galaxy Tab generations; other generations of iPad mini/Air/Pro, pending specific physical/finish verification. No speculative dates or colors.

## 3D printers

[Animated representative FDM printer gallery](../roadmap-printer-3d.gif) (generated card distribution with simulated job states).

custom:appliance-printer-3d-card supports these additional model illustrations. All are standard dark/neutral OEM finishes; there is no configurable invented case color. State comes from the mapped live job-status entity; wattage alone is not a print, paused/fault/idle stays still, no remote print-start service is added. Optional progress, temperatures and remaining time use existing entity fields; movement illustrates the real reported state rather than claiming live axis positioning. An unknown progress value is not turned into a fabricated percentage.

| Model key | Verification |
|---|---|
| kobra2_svg, kobra2pro_svg, kobra2max_svg | OEM [Kobra 2](https://uk.anycubic.com/products/anycubic-kobra-2), [Kobra 2 Pro](https://uk.anycubic.com/products/kobra-2-pro), [Kobra 2 Max](https://uk.anycubic.com/products/kobra-2-max), [range specifications](https://uk.anycubic.com/blogs/news/unveiling-anycubic-kobra-2-series-discover-fast-printing-3d-printers); [third-party Anycubic Cloud integration](https://github.com/WaresWichall/hass-anycubic_cloud) explicitly lists these models, status/progress/temp sensors. Cloud token access may change, no live guarantee. |
| kobra3_svg | [Kobra 3 printer/Combo OEM](https://www.anycubic.com/en/kobra-3-combo), [manual](https://help.anycubic.com/en/fdm-3d-printer/kobra-3-combo/quick-start-guide) specifies 250×250×260; third-party Anycubic Cloud integration explicitly tested Combo. Draws printer, not optional ACE accessory (manual entity mapping; standalone support conditional to same firmware/integration). |
| kobras1_svg | [Anycubic Kobra S1 OEM](https://uk.anycubic.com/collections/fdm-3d-printer/products/kobra-s1) enclosed CoreXY; [third-party S1 MQTT monitor bridge](https://github.com/metheos/anycubic-s1-mqtt-bridge) explicit S1 support. Map read-only status/progress sensors; no command service added. |
| neptune4max_svg | [Elegoo Neptune 4 Max UK](https://uk.elegoo.com/collections/fdm-printers/products/neptune-4-max-fdm-3d-printer), [official FAQ](https://wiki.elegoo.com/en/faq/neptune-4-max-faq) 420×420×480, customized Klipper, dual lead screws/brace rods, rear fan bank; [Moonraker HA integration](https://github.com/MTrab/moonraker) conditional to reachable compatible stock firmware API. Do not install alternative firmware to use artwork. |

Existing Neptune 4 Plus and Centauri Carbon drawings were already present (neptune4plus_svg, centauricarbon_svg and existing Canvas variants); they were not replaced. Deferred Kobra 2 Neo/Plus, Kobra 3 other versions and ACE accessory variants, S1 Max/other combinations: exact compatibility or appearance not fully confirmed. No modification of physical devices or firmware performed.
