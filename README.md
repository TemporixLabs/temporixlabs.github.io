# Temporix Labs website

[English](https://temporixlabs.github.io/?lang=en) · [Français](https://temporixlabs.github.io/?lang=fr) · [Signal lab](https://temporixlabs.github.io/#lab)

The site introduces Temporix OS, Studio and Emulator. It serves static files
from the repository root without a build step, external fonts or analytics.
The board artwork is illustrative. It is not a wiring reference.

## Local checks

From the repository root, run a local static server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/) in a browser.

1. Check both languages at phone and desktop widths. The language links keep
   the current section. An explicit `?lang=en` or `?lang=fr` takes priority
   over the saved preference and browser languages.
2. With Auto selected, switch the system theme while the page is open.
   Select Dark and Light manually, then reload to check persistence.
   The site stores only the language and theme settings in local storage.
3. Use the keyboard to open each project description, move both sliders and
   reset the experiment. Check the pulse timings against the table below.

## Signal lab

The plot covers 10 ms. For frequency `f` in hertz and duty cycle `d` in percent,
the period in milliseconds is `1000 / f`. High time is `period × d / 100`
and low time is the rest of the period. At either duty limit the output is
constant. The displayed period still refers to the configured generator.

| Frequency | Duty | Period | High time | Low time |
| ---: | ---: | ---: | ---: | ---: |
| 500 Hz | 50% | 2 ms | 1 ms | 1 ms |
| 500 Hz | 25% | 2 ms | 0.5 ms | 1.5 ms |
| 1,000 Hz | 0% | 1 ms | 0 ms | 1 ms |
| 2,000 Hz | 100% | 0.5 ms | 0.5 ms | 0 ms |

The example uses ideal pulses calculated in JavaScript. It does not run
firmware or model electrical effects. Simulation can differ from real hardware.
Board and product names belong to their respective owners. Use of these names
does not imply affiliation or endorsement.

## Editing the site

- `index.html` holds the English copy and French interface strings in `data-fr`.
- `preferences.js` selects the language and appearance.
- `style.css` defines the responsive layout and theme colors.
- `lab.js` computes the waveform and timings.
- `assets/` contains the original SVG illustrations.

See the [contribution guide](https://github.com/TemporixLabs/.github/blob/main/CONTRIBUTING.md)
for translations, corrections and experiment ideas.
