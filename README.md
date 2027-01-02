# Temporix Labs website

[English](https://temporixlabs.github.io/?lang=en) · [Français](https://temporixlabs.github.io/?lang=fr) · [Studio screenshots](https://temporixlabs.github.io/#studio)

The site introduces Temporix OS, Emulator and Studio. It serves static files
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
3. Use the keyboard to open each project description and to reach every
   screenshot link. Each gallery link opens the full-size image. The links
   under “Try it online” open the workshop.
4. In French, check that every screenshot has a French alternative text and
   caption. The screenshots themselves keep the English interface.
5. Check the browser console for errors and confirm that every image loads.

## Screenshots

`assets/screens/` holds WebP captures of a development build of Studio,
taken with the English interface in a 1440 × 900 window and scaled to at
most 1200 pixels wide. Keep each file under 300 KB. Before adding a capture,
check that it shows no file path, host name, port, date or personal data,
and crop out vendor lists that the caption does not need.

Each `img` needs `width`, `height`, an English `alt` and a French
`data-fr-alt`. Captions use `data-fr` like the rest of the page.

## Online workshops

Every published workshop has a card under “Try it online” and a link in the
Studio card of the home page. Add both with each new workshop.

`workshops/writing/index.html` is the handwriting workshop as one
self-contained page of about 11 MB. It embeds its models, WebAssembly and
licence notices and makes no network request. It contains only open or
generic machines: SO-101 (Apache-2.0), the generic R-101 and C-102 arms and a
generic XYZ gantry. Its “Trademarks and limits” section lists the names it
cites, in English and French. Its encrypted demo link carries the text in the
URL fragment, which browsers do not send to the server. Replace the file as a
whole with a new build. Do not edit it here.

`workshops/engraving/index.html` is the CNC text engraving workshop as one
self-contained page of about 3 MB. It embeds its WebAssembly, font and
licence notices and makes no network request. The mill and its V-bit are
generic teaching models. Its “Trademarks and limits” section lists the names
it cites, in English and French. Replace the file as a whole with a new build.
Do not edit it here.

`workshops/printing-text/index.html` is the relief text workshop for the
generic 3D printers, a gantry, a delta or a box, one self-contained page of
about 5 MB. It uses the generic
term FFF (fused filament fabrication). The standing
plate shows an overhang warning. Same rules as above.

`workshops/visit/index.html` is a first-person visit of a small fictional
building, one self-contained page of about 15 MB. A cabinet of curiosities opens it:
eight objects, drawn by the page, from rubbed amber to the filament lamp. Its
fifteen rooms make a sample message, or the message of an encrypted link. The page
only reads such links.
Each object of the cabinet links to its Wikipedia article, opened only on a click.
Each room offers a question to copy into the AI assistant of your choice; the page
names no service, sends nothing, and never puts the message or the link in it.
In the mathematics and English rooms, the visitor writes the year on a blackboard,
in chalk or with the keyboard, before the hall shows the whole message. The
handwriting is read in the browser by InkCommons Recognition (MIT).
A link opens the full visit or one of three shorter ones, and
`?visit=automation-robotics` opens the sample of one of them.
Its models are SO-101 (Apache-2.0) and generic machines, with three kinds of
3D printers, and a virtual board inspired by the DE2. The page can save the
visit as an MP4 file. The network room only plays frames on screen: it sends nothing. The
browser makes the file and sends nothing; anyone who
has the file can read the message. Same rules as above.

`workshops/analog/index.html` is the XY oscilloscope, the workshop of the analog
room, one self-contained page of about 330 kB with ideal generic components and
a complete circuit diagram. Same rules as above.

`workshops/safety-cell/index.html` is the machine safety cell, one
self-contained page of about 100 kB. It simulates a generic robot cell with a
light curtain, an interlocked door, emergency stops and zones at a 1 ms step,
with the generic R-101 arm and a demonstration scene. It opens scene files
from the file picker or by drag and drop only, never from an address, and
refuses teacher files. Its “Trademarks and limits” dialog lists the standards
it cites. Same rules as above.

- Each page follows the site settings. It reads the theme from
  `temporixlabs.theme` (Auto, Dark or Light) and the language from `?lang=`
  or `temporixlabs.lang`. Links marked `data-keep-lang` pass the current
  language.
- Its header links back to `#try`.
- The pages with an animation can copy an encrypted link that opens the animation and plays it
  in a loop. The settings are in the URL fragment, which a browser does not
  send to the server. The key is in the link, or comes from a passphrase.
- The “Try it online” section can take further entries. Add a `figure` to
  its gallery with a WebP capture under `assets/screens/`, as for the
  screenshots below. The link opens the workshop, not the image.

Check the page with the local server above, in both languages and both
themes, on a phone width. The browser console must stay free of errors and
the network panel must show only the page itself.

## Validation claims

The “Where things stand” section separates what is measured on boards, what
is only simulated and what is machine-checked. Update it whenever the status
changes. Do not claim certification, safety functions, physical validation
or any affiliation with a manufacturer. Simulation can differ from real
hardware. Product, board, protocol and project names belong to their
respective owners. Use of these names does not imply affiliation or
endorsement.

## Editing the site

- `index.html` holds the English copy and French strings in `data-fr` and
  `data-fr-alt`.
- `preferences.js` selects the language and appearance.
- `style.css` defines the responsive layout and theme colors.
- `assets/` contains the original SVG illustrations and the screenshots.

See the [contribution guide](https://github.com/TemporixLabs/.github/blob/main/CONTRIBUTING.md)
for translations, corrections and workshop ideas.
