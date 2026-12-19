# Apex Rider

A retro pseudo-3D motorbike racer built from Wedge Runner. It runs in the browser as a single HTML file with no install needed.

**Play:** open `index.html` in a browser (or turn on GitHub Pages for this repo and serve it from the root).

![Apex Rider title](screenshots/title-poster.jpg)

## Features

- Five original stages: Harbour Dawn, Tulip Fields, Volcano Isle, Rainforest (rain) and Aurora Night.
- Four bikes, each with its own handling:
  - **Street Racer**: fastest on tarmac, sharp handling, good brakes.
  - **Scrambler**: quick off the line, laughs at grass, easy wheelies.
  - **Chopper**: heavy, stable and tough, slow to accelerate, weakest brakes.
  - **Super T**: the all-rounder, a black scrambler ridden by the man in the tan suit.
- Wheelies score points when you land them, but hold one at the top too long and you loop out.
- Brake too hard at high speed and the back wheel locks: the tail steps out and smokes, and braking gets worse. Brake in shorter dabs.
- New FM-synth soundtrack with per-stage variations.

## Controls

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Steer / throttle / brake | Arrows or WASD | Stick and buttons |
| Wheelie | X | LB or X |
| Start | Enter | |
| Scanlines / music / pause / fullscreen | C / M / P / F | |

Touch controls appear on phones and tablets.

## Building

`index.html` is generated. The game is a patch over the original Wedge Runner source:

```
python3 build/patch.py
```

This reads `build/wedge.html`, splices in the new code from `build/src/` (bike models, stage art, music, bike select, logo and splash) and the splash picture from `build/assets/`, and writes `index.html`.

`build/shot.sh` takes headless Chrome screenshots, for example `index.html?shot=play&stage=3&wh=0.8`.

## Screenshots

| | |
| --- | --- |
| ![](screenshots/choose-your-bike-super-t.jpg) | ![](screenshots/super-t-wheelie-hands-on-bars.jpg) |
| ![](screenshots/5-tulip-fields.jpg) | ![](screenshots/6-volcano-isle-leaning.jpg) |
| ![](screenshots/7-rainforest-rain.jpg) | ![](screenshots/8-aurora-night.jpg) |
