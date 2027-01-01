# Pet feeder

`custom:appliance-pet-feeder-card`

**Pet feeder** with a cut-out photo of the **Aqara Smart Pet Feeder C1** (`model: aqara_c1`, Zigbee2MQTT `ZNCWWSQ01LM`), or of the **PETKIT Fresh Element Solo** (`model: petkit_solo`, see below). All entities are optional.

Animations: kibbles fall from the hatch into the bowl while it feeds, the pile in the bowl grows with the portions of the day, the screen lights up, the screen blinks red on error, a padlock shows when the child lock is on. A feed is detected when you press the button or when the portions of the day increase.

Buttons: **Feed**, LED indicator, child lock. A click on the Mode tile switches between manual and schedule.

## Options

`device`: choose the device (or several) and the card finds the entities by itself: `entity_feeding`, `entity_level`, `entity_portions`, `entity_weight`, `entity_planned`, `entity_error`, `entity_desiccant`, `entity_last_feed`, `entity_child_lock`, `entity_led`. Never filled by itself, because it can switch, open or restart something: `entity_schedule`, `entity_desiccant_reset`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

- `entity_feed` (select, button or switch: the Zigbee2MQTT `feed` entity; or a `text` entity that takes an amount), `feed_option` (option sent to a select, default `start`), `feed_amount` (grams written in a `text` entity, default 10)
- `entity_feeding` (binary sensor: feeding in progress), `entity_planned` (grams planned today: the Weight tile shows dispensed / planned and the bowl fills accordingly), `entity_schedule` (switch: feeding schedule button), `entity_desiccant_reset` (button, asks for confirmation)
- `entity_portions` (`portions_per_day`), `entity_weight` (`weight_per_day`), `entity_serving` (`serving_size`, number), `entity_portion_weight` (`portion_weight`, number), `entity_source` (`feeding_source`)
- `entity_error`, `entity_led` (`led_indicator`, switch), `entity_child_lock` (switch), `entity_mode` (select)
- `entity_desiccant` (days left of the desiccant bag, red at `desiccant_low` days or less, default 5), `entity_last_feed` (time of the last meal: timestamp sensor or `input_datetime`), `show_desiccant`, `show_last_feed`
- `daily_goal` (portions of the day that fill the bowl, default 6)
- Food reserve (see below): `entity_level`, `hopper_capacity` (g, default 1500), `daily_consumption` (g per day, optional), `food_low` (alert threshold in %, default 25), `show_level`, `show_autonomy`
- `animations` (default true), `compact: true`, `transparent: true`, `illustration_size` (%)
- `show_status`, `show_controls`, `show_portions`, `show_weight`, `show_serving`, `show_source`, `show_mode`
- `language: fr|en|de|it|es|nb|nl|pl|ro|ru|sr|sr-Latn`

## Example

```yaml
type: custom:appliance-pet-feeder-card
model: aqara_c1
entity_feed: select.aqara_feeder_feed
entity_portions: sensor.aqara_feeder_portions_per_day
entity_weight: sensor.aqara_feeder_weight_per_day
entity_serving: number.aqara_feeder_serving_size
entity_portion_weight: number.aqara_feeder_portion_weight
entity_source: sensor.aqara_feeder_feeding_source
entity_error: binary_sensor.aqara_feeder_error
entity_led: switch.aqara_feeder_led_indicator
entity_child_lock: switch.aqara_feeder_child_lock
entity_mode: select.aqara_feeder_mode
```

## Food reserve (hopper level and autonomy)

Most feeders cannot measure the food left, so the card reads a **helper you keep up to date**: an `input_number` (grams left; or a `number` / `sensor`, in grams or in %).

- Below `food_low` (25 % by default) the card shows the message *Food running low* and the **Hopper** and **Autonomy** tiles turn red.
- Two tiles: **Hopper** (grams and %) and **Autonomy** (days left). The daily consumption is `daily_consumption` if set, otherwise `entity_weight` (weight of the day), otherwise portions of the day × `entity_portion_weight`. For an accurate autonomy, set `daily_consumption` (e.g. 5 × 10 g = `50`).
- A **Refill** button (when `entity_level` is an `input_number` or `number`) sets the level back to `hopper_capacity` (or 100 % if the entity is in %).

```yaml
type: custom:appliance-pet-feeder-card
entity_feed: select.aqara_feeder_feed
entity_level: input_number.feeder_hopper_grams
hopper_capacity: 1500
daily_consumption: 50
food_low: 25
```

To lower the level automatically after each meal, create the helper `input_number.feeder_hopper_grams` (min 0, max 1500, step 1, unit g) and this automation, which subtracts the grams served (increase of the weight of the day):

```yaml
alias: Feeder hopper level
triggers:
  - trigger: state
    entity_id: sensor.aqara_feeder_weight_per_day
conditions:
  - condition: template
    value_template: "{{ trigger.to_state.state | float(0) > trigger.from_state.state | float(0) }}"
actions:
  - action: input_number.set_value
    target:
      entity_id: input_number.feeder_hopper_grams
    data:
      value: >
        {{ [states('input_number.feeder_hopper_grams') | float(0)
           - (trigger.to_state.state | float(0) - trigger.from_state.state | float(0)), 0] | max }}
```

## PETKIT Fresh Element Solo

<p align="center"><img src="../1041-petkit-solo.gif" width="380" alt="PETKIT Fresh Element Solo: feeding, then low food and desiccant to replace"></p>

`model: petkit_solo` shows a cut-out photo of the **PETKIT Fresh Element Solo**: kibbles seen through the smoked hopper at the level of `entity_level`, kibbles falling from the chute during a feed, the pile in the bowl growing with what was dispensed today, and a light on the base (blue, red when food is low or on error).

Made for the [PetKit integration by Jezza34000](https://github.com/Jezza34000/homeassistant_petkit) (HACS). Added from the card picker, the card finds the entities of the feeder by itself, whatever the language of your entity ids.

```yaml
type: custom:appliance-pet-feeder-card
model: petkit_solo
entity_feed: text.petkit_solo_manual_feed
feed_amount: 10                                      # grams: 10, 20, 30, 40 or 50 on the Solo
entity_feeding: binary_sensor.petkit_solo_feeding
entity_level: binary_sensor.petkit_solo_food_level
entity_portions: sensor.petkit_solo_times_dispensed
entity_weight: sensor.petkit_solo_total_dispensed
entity_planned: sensor.petkit_solo_total_planned
entity_desiccant: sensor.petkit_solo_desiccant_left_days
entity_desiccant_reset: button.petkit_solo_reset_desiccant
entity_schedule: switch.petkit_solo_feeding_schedule
entity_child_lock: switch.petkit_solo_child_lock
entity_led: switch.petkit_solo_indicator_light
entity_error: sensor.petkit_solo_error_message
```

The entity names above are examples. The Solo only reports whether there is enough food or not, so the hopper level is approximate: well filled when OK, almost empty on a problem. `entity_level` also accepts a text sensor (`normal`, `low`, `empty`), grams or %. With other integrations, `entity_feed` can be a `button` or a `select`.
## Whisker Feeder-Robot

The [Whisker Feeder-Robot](https://www.litter-robot.com/feeder-robot-warranty-bundle.html) has four exact marketed finishes, each with an original front portrait: `whisker_feeder_robot_black_clear`, `whisker_feeder_robot_black_smoke`, `whisker_feeder_robot_white_clear`, `whisker_feeder_robot_white_smoke`. The dark circular control face, hopper, base, outlet and bowl follow the [OEM quick-start guide](https://www.litter-robot.com/manual_pdf/Feeder-Robot-Quick-Start-Guide.pdf); current units do not have the older chrome control-panel band.

Use the [native Whisker HA integration](https://www.home-assistant.io/integrations/litterrobot/), with its explicit device connectivity binary sensor (disabled by default; enable it), food-level percent sensor, dispensed-today sensor, and last/next feeding timestamp sensors. These are the exact reported [HA sensor](https://github.com/home-assistant/core/blob/dev/homeassistant/components/litterrobot/sensor.py) and [binary sensor](https://github.com/home-assistant/core/blob/dev/homeassistant/components/litterrobot/binary_sensor.py) entities:
- `entity_online`: Whisker online binary connectivity sensor, required for current telemetry. Off is offline; missing/invalid is unavailable.
- `entity_level`: native food level 0–100%, no conversion to grams or remaining days. The small gauge is a card overlay, not the actual hopper shape.
- `entity_dispensed_today`: exact total dispensed today as reported (unit only if provided).
- `entity_last_feed`, `entity_next_feed`: reported timestamps (optional).
- `show_dispensed`, `show_next_feed` hide these additional tiles; `show_last_feed`, `show_level` and `food_low` work as elsewhere.

The native version has **no remote feeding/control buttons or automatic commands**. It does not infer a feeding cycle or bowl fill from changes in daily counts. Only a genuinely newer reported last-feed timestamp on an already-connected device briefly animates the symbolic card cue; initial data and reconnect do not replay it. Online/offline, low-food, unknown and unavailable are visually distinct. No guessed food weight, portions, schedule mode, jam or physical LED status. Reduced motion and animation-off respected.

```yaml
type: custom:appliance-pet-feeder-card
model: whisker_feeder_robot_white_smoke
entity_online: binary_sensor.feeder_robot_online
entity_level: sensor.feeder_robot_food_level
entity_dispensed_today: sensor.feeder_robot_food_dispensed_today
entity_last_feed: sensor.feeder_robot_last_feeding
entity_next_feed: sensor.feeder_robot_next_feeding
```

[See actual card demo (simulated HA data)](../whisker-litter-feeder.gif). No live appliance operation or physical tests were performed.
