# Additional AV models

These are optional, original SVG drawings on the existing TV, AV receiver, smart speaker and TV-box cards. The supported older model values, manually assigned entities, device selector and default illustrations are unchanged. They are drawings of representative chassis, normalized to the card's picture area, not exact-to-scale product photos or an exhaustive country/size/production-revision catalogue. The model field selects the drawing; the configured entities supply the state. Colour is an optional physical finish, not a status or a service control. An unsupported or omitted finish falls back to the first finish in the following tables.

## Animated demonstrations (simulated entities)

The GIFs below are screen captures of the actual built cards, not mock-ups or recordings of physical devices. Each gallery covers all its new model keys and representative finishes, with the Home Assistant state labelled at the top. Playback metadata, power states and optional battery readings are simulated for the demonstrations. No physical device was controlled or measured.

| Range | Animated demo | Model keys |
|---|---|---:|
| Samsung, Sony, TCL televisions | [Television gallery (4 pages)](../roadmap-av-televisions.gif) | 19 |
| Epson projectors | [Projector gallery](../roadmap-av-projectors.gif) | 4 |
| Denon, Yamaha, Onkyo receivers | [Receiver gallery (3 pages)](../roadmap-av-receivers.gif) | 16 |
| Sonos, Denon, Yamaha speakers | [Speaker gallery (3 pages)](../roadmap-av-speakers.gif) | 16 |
| Roku streaming players | [Roku gallery](../roadmap-av-roku.gif) | 6 |

The `roadmap-av-*.gif` filenames are provisional because the contribution has not been assigned a PR or issue number; use the repository's numbered filename convention when that number is known, and refer to a commit SHA rather than the moving main branch when sharing links publicly.

## Televisions and projectors

`type: custom:appliance-tv-card`

| Model | `model` | `finish` | Reference / variant scope |
|---|---|---|---|
| Samsung The Frame | `samsung_frame` | black, brown, teak, white, sand_gold | [Samsung Frame](https://www.samsung.com/uk/lifestyle-tvs/the-frame/design/) lists interchangeable bezels. Actual sizes/accessory compatibility vary. |
| Samsung The Frame Pro | `samsung_frame_pro` | black, brown, teak, white, sand_gold | [Frame Pro](https://www.samsung.com/uk/lifestyle-tvs/the-frame/design/), with illustrative external One Connect box. |
| Samsung The Serif | `samsung_serif` | white, ivy_green | [Samsung lifestyle range](https://www.samsung.com/ie/lifestyle-tvs/), Cloud White/Ivy Green representative case. |
| Samsung The Terrace | `samsung_terrace` | black | [Samsung lifestyle range](https://www.samsung.com/uk/lifestyle-tvs/the-terrace/), Titan Black. |
| Samsung The Sero | `samsung_sero` | navy_blue | [Samsung lifestyle range](https://www.samsung.com/ie/lifestyle-tvs/), shown in landscape, base illustrated. |
| Samsung QN90F / QN80F (2025) | `samsung_qn90f`, `samsung_qn80f` | black (QN90F); silver, black (QN80F) | [QN90F UK 55"](https://www.samsung.com/uk/tvs/qled-tv/qn90f-55-inch-neo-qled-4k-mini-led-smart-tv-qe55qn90fatxxu/), [QN80F UK 55" Carbon Silver](https://www.samsung.com/uk/business/tvs/qled-tv/qn80f-55-inch-neo-qled-4k-mini-led-smart-tv-qe55qn80fauxxu/), [Canadian Titan Black](https://www.samsung.com/ca/business/tvs/qled-tv/qn80f-55-inch-neo-qled-4k-mini-led-smart-tv-qn55qn80fafxzc/). |
| Samsung S90F / S95F (2025) | `samsung_s90f`, `samsung_s95f` | black | [S90F](https://www.samsung.com/uk/tvs/oled-tv/s90f-55-inch-oled-4k-smart-tv-qe55s90faexxu/) Graphite Black; [S95F](https://www.samsung.com/uk/tvs/oled-tv/s95f-55-inch-oled-4k-smart-tv-qe55s95fatxxu/) Titan Black. |
| Sony A80L / A95L (2023) | `sony_bravia_a80l`, `sony_bravia_a95l` | black | [A80L 55"](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-55a80l/specifications), [Sony A95L family](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/xr-77a95l/articles/00176297); A95L finish availability by exact SKU still to verify. |
| Sony BRAVIA 3 / 7 / 8 / 9 (2024) | `sony_bravia_3`, `sony_bravia_7`, `sony_bravia_8`, `sony_bravia_9` | black (3, 8), dark_silver (7, 9) | [3](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-55s3/specifications), [7](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-65xr70/specifications), [8](https://www.sony.co.uk/electronics/support/televisions-projectors-oled-tvs-android-/k-65xr80/specifications), [9](https://www.sony.co.uk/electronics/support/televisions-projectors-lcd-tvs-android-/k-65xr90/specifications). 7/9 Dark Silver; exact 8 variants to verify. |
| TCL C6K / C7K / C855K | `tcl_c6k`, `tcl_c7k`, `tcl_c855k` | black | [TCL UK Google TV](https://www.tcl.com/uk/en/tvs), [TCL C855K](https://www.tcl.com/uk/en/tvs/4k-tv). Representative cabinet, stand and finish; model-size specifics vary. |
| TCL R613 / R617 | `tcl_roku_6_2018` | black | [North American 6-Series Roku specification](https://www.tcl.com/usca/content/dam/tcl/product/home-theater/6-series/download/613_617_SpecSheet_0.pdf). Brushed-metal bezel represented in dark finish. |
| Epson EH-LS800B/W | `projector_epson_ls800` | black, white | [LS800B](https://www.epson.co.uk/en_GB/products/projector/home-cinema/eh-ls800b/p/36911), [LS800W](https://www.epson.co.uk/en_GB/products/projector/home-cinema/eh-ls800w/p/36908). Ultra-short-throw body with upward light. |
| Epson EH-LS12000B | `projector_epson_ls12000b` | black | [LS12000B](https://www.epson.co.uk/en_GB/products/projector/home-cinema/eh-ls12000b/p/33201). The separate white LS11000W is a different model; not claimed as an LS12000 finish. |
| Epson EH-TW7000 / EH-TW7100 | `projector_epson_tw7000`, `projector_epson_tw7100` | white | [TW7000](https://www.epson.co.uk/en_GB/products/projector/home-cinema/eh-tw7000/p/28495), [TW7100](https://www.epson.co.uk/en_GB/products/projector/home-cinema/eh-tw7100/p/28496). Lamp projector model family. |

Integration routes: [Samsung TV](https://www.home-assistant.io/integrations/samsungtv/), [Sony BRAVIA](https://www.home-assistant.io/integrations/braviatv/), [Android TV Remote](https://www.home-assistant.io/integrations/androidtv_remote/), [Roku](https://www.home-assistant.io/integrations/roku/), [Epson](https://www.home-assistant.io/integrations/epson/). Use a real compatible `media_player` entity on the device or a manually supplied state/power entity where direct network support isn't available, particularly Epson projectors without supported network control and firmware. Android TV Remote/Google Cast do not expose every playing/power attribute. The projector drawing itself does not prove a particular regional SKU supports Epson network control.

The TV presents a stylized playback picture, stationary paused/home/idle scene, buffering spinner, dark standby/off picture and a muted icon only if `is_volume_muted` is provided. The picture is illustrative, not a live TV frame. No Art Mode or Sero rotation is inferred from power, and no projector temperature, fan speed, optical warm-up or cool-down is inferred or fabricated. On the projector an illuminating lens/beam follows the reported screen-on state with a brief visual fade at onset (not a measured warm-up). Optional `screen_switch` suppresses the display when explicitly off. `style: wall|stand|feet` still overrides the illustration's default stand option. Unknown/unavailable shows a neutral still illustration. Identical panel shapes share the drawing rather than invent geometry for size variants.

Example:

```yaml
type: custom:appliance-tv-card
entity: media_player.living_room
model: samsung_frame
finish: teak
style: wall
screen: source
show_controls: true
```

## AV receivers

`type: custom:appliance-av-receiver-card`

| Models | Keys | Finishes |
|---|---|---|
| Denon AVR / AVC-X4800H, X6800H | `denon_avr_x4800h`, `denon_avr_x6800h` | X4800H black/silver (UK [AVC](https://www.denon.com/en-gb/product/av-receivers/avc-x4800h/AVCX4800HGB.html)); X6800H black ([AVC](https://www.denon.com/en-gb/product/av-receivers/avc-x6800h/AVCX6800HGB.html)). US AVR title and UK AVC distinguish tuner variant, not separate front drawing. |
| Denon S670H / S770H / S970H | `denon_avr_s670h`, `denon_avr_s770h`, `denon_avr_s970h` | black ([S670H](https://www.denon.com/en-gb/product/av-receivers/avr-s670h/AVRS670HGB.html), [S770H](https://www.denon.com/en-gb/product/av-receivers/avr-s770h/AVRS770HGB.html), [S970H](https://www.denon.com/en-gb/product/av-receivers/avr-s970h/AVRS970HGB.html)) |
| Yamaha RX-V4A/V6A, RX-A2A/A4A/A6A/A8A | `yamaha_rx_v4a`, `yamaha_rx_v6a`, `yamaha_rx_a2a`, `yamaha_rx_a4a`, `yamaha_rx_a6a`, `yamaha_rx_a8a` | black; [MusicCast OEM model list](https://faq.yamaha.com/uk/s/article/000001618), [A8A details](https://uk.yamaha.com/en/audio/home-audio/products/av-receivers-amps/rx-a8a/) |
| Onkyo TX-NR5100/6100/7100, TX-RZ50/RZ70 | `onkyo_tx_nr5100`, `onkyo_tx_nr6100`, `onkyo_tx_nr7100`, `onkyo_tx_rz50`, `onkyo_tx_rz70` | black reference; [OEM NR/RZ list](https://onkyo.com/receivers/av-receivers), [NR6100 specs](https://onkyo.com/emea/home-cinema-2/tx-nr6100). Any additional regional silver variants require an OEM check. |

Use [Denon AVR](https://www.home-assistant.io/integrations/denonavr/), [MusicCast](https://www.home-assistant.io/integrations/yamaha_musiccast/), [Onkyo](https://www.home-assistant.io/integrations/onkyo/). A separate [HEOS](https://www.home-assistant.io/integrations/heos/) media player can represent playback but does not expose all AVR power/zone controls. The Denon X1800H/X2800H/X3800H models remain available and unmodified. Use the receiver's own entity where supported. The display is based on HA's source/volume/state; bars are illustrative activity, NOT per-channel acoustic readings. For these models, a powered but idle receiver does not animate; buffering is a loading cue, unavailable is neutral, and a power-only setup cannot infer audio playback.

## Speakers, bars, amplifiers

`type: custom:appliance-smart-speaker-card`

| Models | Keys | Finishes |
|---|---|---|
| Sonos Arc / Arc Ultra | `sonos_arc`, `sonos_arc_ultra` | black, white ([Arc Ultra](https://www.sonos.com/en-gb/shop/arc-ultra-black)) |
| Sonos Beam Gen 2, Ray | `sonos_beam_gen2`, `sonos_ray` | black, white ([Beam](https://www.sonos.com/en-gb/shop/beam), [Ray](https://www.sonos.com/en-gb/shop/ray)); existing `sonos_beam` is retained for the original Beam and legacy Arc selection |
| Sonos Move / Move 2 | `sonos_move`, `sonos_move_2` | black, white; Move 2 also olive ([Move 2](https://www.sonos.com/en-gb/shop/move-2)). Legacy Move colour/production revisions not fully enumerated. |
| Sonos Roam 2 | `sonos_roam_2` | black, white, olive, sunset, wave ([Roam 2](https://www.sonos.com/en-gb/shop/roam-2-wave)); existing `sonos_roam` is retained for the original |
| Sonos Sub 4 | `sonos_sub_4` | black, white ([Sub 4](https://www.sonos.com/en-gb/shop/sub-4/)); use the bonded speaker or group entity if the Sub is not an independent media player |
| Sonos Amp / Port | `sonos_amp`, `sonos_port` | black ([Sonos range](https://www.sonos.com/en-gb/shop)) |
| Denon Home 150 / 250 / 350 | `denon_home_150`, `denon_home_250`, `denon_home_350` | black, white ([150](https://www.denon.com/en-gb/product/wireless-speakers/denon-home-150/DENONHOME150GB.html), [250](https://www.denon.com/en-gb/product/archive-wireless-speakers/denon-home-250/DENONHOME250GB.html), [350](https://www.denon.com/en-gb/product/archive-wireless-speakers/denon-home-350/DENONHOME350BKE2GB.html)) |
| Yamaha MusicCast 20 / 50 | `yamaha_musiccast_20`, `yamaha_musiccast_50` | black, white ([20](https://uk.yamaha.com/en/audio/home-audio/products/wireless-speakers/musiccast-20/specs.html), [50](https://uk.yamaha.com/en/audio/home-audio/products/wireless-speakers/musiccast-50/specs.html)) |
| Yamaha MusicCast BAR 400 | `yamaha_musiccast_bar400` | black; bar and separate wireless subwoofer illustrated; [OEM compatible list](https://faq.yamaha.com/uk/s/article/000001618) |

Use [Sonos](https://www.home-assistant.io/integrations/sonos/), [HEOS](https://www.home-assistant.io/integrations/heos/), [Yamaha MusicCast](https://www.home-assistant.io/integrations/yamaha_musiccast/). Speaker wave motion represents confirmed playback but isn't a real waveform or live bass measurement. The small status marker is illustrative, not read back from the physical LED. Paused, buffering, muted, idle, standby and unavailable are distinct and rest states have no loops. For portable speakers, optional `battery_level` sensor and `battery_charging` binary sensor are manually selected (charging does not imply playback). No fake percentage or charging status is created. An unavailable speaker remains neutral. For grouped speakers/subwoofers, the illustration is driven by the chosen actual media entity, not invented group-member telemetry.

## Roku streaming boxes and soundbar

`type: custom:appliance-tv-box-card`

| Model | Key | Scope |
|---|---|---|
| Express | `roku_express` | Legacy set-top body; [OEM compares Express and sticks](https://www.roku.com/products/players/roku-streaming-stick) |
| Premiere | `roku_premiere_3920` | [3920R](https://support.roku.com/article/set-up-premiere), shares front box geometry with Express; original distinct model choice |
| 4K Streaming Stick / 4K+ | `roku_stick_4k_3820`, `roku_stick_4k_plus_3821` | [3820 / 3821](https://support.roku.com/article/getting-to-know-your-roku-streaming-stick-4k-or-streaming-stick-4kplus), same stick chassis with different remote bundles |
| Ultra | `roku_ultra` | [4850](https://support.roku.com/article/learn-about-ultra), representative rounded premium box |
| Streambar | `roku_streambar` | 9102 representative [OEM supported list](https://support.roku.com/article/roku-voice-requirements) |

These representative Roku bodies are black. Do not infer other colours or hardware editions from these model choices. Use the [Roku integration](https://www.home-assistant.io/integrations/roku/), not a generic remote assumed to support every command. The screen uses existing real media metadata; box halo is illustrative, with stationary on/idle and paused, loading when buffering, signal waves during explicit playback and a neutral unavailable box. Existing TV-box photo models and alias keys remain unchanged.

## Coverage limits and future checks

- Older/newer years within the Samsung QN90/QN80/S90/S95 lines, TV inch-specific stands, all BRAVIA A80/A95 generation/revision suffixes, TCL C6/C7/C8 regional SKUs and other Roku TV series require exact OEM chassis, colour and integration research before adding them. The representative keys deliberately specify the verified generation or locale.
- Epson model-specific network control should be verified on actual firmware/network hardware; the projector card can use reported entity state and existing controls only. No claim of real-device firmware or physical validation.
- Additional Sonos finishes for old editions and accessory/bundle distinctions, Denon/Yamaha/Onkyo regional chassis variants, Roku Ultra/Streambar/Express hardware revisions and remote bundles require precise model-year confirmation. The existing cards and manual overrides are not replaced.
- No new Home Assistant integration is created by this change. Entity capability flags govern existing commands; no new automatic actions or writes to HA. The source is generated by `node build.js`, and the browser tests use the public distribution.
