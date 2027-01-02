# LIFX Beam six-piece kit

Pair the controller with the local [LIFX integration](https://www.home-assistant.io/integrations/lifx/). Choose **LIFX Beam · 6** in the LED strip card and assign the controller's individual light.

| Regional product | Model | Front |
| --- | --- | --- |
| [US Magnetic Beam](https://www.lifx.com/products/lifx-beam-6pc-kit) | L3BEAMKITUS | Six translucent diffusers and one corner |
| [Australian Beam](https://www.lifx.com.au/products/lifx-beam) | L3BEAMKITIN | Same six-bar front and corner |

Both kits use one selector. The [US gallery](https://www.lifx.com/cdn/shop/files/00_LIFX_Beam_6Kit_Off.png?v=1762921127) shows a right-angle installation. The drawing rotates that arrangement to fit four bars across and two down. The Australian specification gives 300 × 35 × 20 mm per bar. The pale diffuser in the illustration is a neutral background for telemetry. The drawing does not detect installed orientation, extensions, regional plug or a particular finish from the controller.

```yaml
type: custom:appliance-led-strip-card
model: lifx_beam_6
entity: light.your_beam
```

## Reading the card

[Home Assistant Core 2026.12.4](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/manifest.json) pins lifx-async 8.0.1. The [device registry](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/entity.py#L71-L80) supplies the product ID as a string. The card requires the `lifx` platform and a [Beam product ID](https://github.com/LIFX/products/blob/6bf0f423f4a79b9f58d5be127a179ee00d123191/products.json) of 38, 56, 119 or 120. Check kit size manually. Groups, Matter entities, missing IDs and unrelated LIFX models are excluded.

The [local entity](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/light.py#L237-L269) provides power, brightness and effect. [Multizone lights](https://github.com/home-assistant/core/blob/2026.12.4/homeassistant/components/lifx/light.py#L468-L554) report HS or Kelvin. The drawing repeats **one controller sample** across the bars and corner. Zone commands provide no live zone map here. The sample cannot confirm uniformity or reproduce a gradient. Whites approximate the reported Kelvin value within the entity's own limits.

The card sends no commands. A reported effect appears as text with neutral bars. Missing colour, missing brightness, unexpected zone arrays, restored or unavailable states clear the tint. The on badge pauses offscreen. Reduced motion or `animations: false` stops the pulse.

![Synthetic LIFX Beam reports on the built card](../lifx-beam.gif)

[160 px compact](../lifx-beam-160.png) · [320 px normal](../lifx-beam-320.png). Each example is a separate simulated controller. From left to right the stills show two HS samples and 2750 K.
