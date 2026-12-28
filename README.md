# The tapestry portfolio

Aya Laajoul's portfolio as one long embroidered cloth. Scrolling pulls a needle along it, and each project is sewn as a scene. It speaks English, French and Arabic, and can be sewn in four worlds: Normandy 1070, the Sahara 1352, Paris 1900 and the Moon 2400. Each language opens a world of its own, and any mix can be chosen or linked, as in `?lang=fr&world=moon`.

```
npm start               # http://localhost:8140
npm test                # the data, the chatbot, the pictures
npm run test:browser    # the real page in Chromium, whole and with parts broken
```

No build step, and the site itself has no dependencies. Any static host works: publish this folder as it is. Only the browser test needs something installed: `npm install --no-save playwright && npx playwright install chromium`.

## Everyday changes

- **Add a deployed link:** put its URL in `demo` in `js/projects.js`. The "Live demo" button appears by itself.
- **Add a project:** add it to `js/projects.js`, then add a scene with the same `id` to `STORY` in `js/scenes.js` and its French and Arabic text to `WORK` and `CAPTIONS` in `js/text.js`. A test fails if any of these is missing. Its banner in "All projects" appears by itself; for the thread at the bottom, add the `id` to `PARTS` in `js/scenes.js`. Add its line to the plain page in `index.html` too.
- **Change a chatbot answer:** edit `FACTS` in `js/bot.js`. Answers exist in English, French and Darija.
- **Choose the three highlighted projects:** set `lead: 1`, `2` and `3` in `js/projects.js`. They get large banners, gold stars on the thread and links on the opening.
- **Change a translation:** edit `js/text.js`. A test checks that every language has the same entries and that measured results keep the same numbers.
- **Add a world:** add it to `js/worlds.js` (colours, land, ride, font), a tune to `js/music.js`, its name to each language in `js/text.js`, its colours to `site.css`, and its trees, hats and gates to `js/scenes.js`.
- **Host it elsewhere:** change the `og:image` and `og:url` addresses in `index.html`.

## How it works

| File | Role |
|---|---|
| `js/stitch.js` | Turns shapes and letters into individual stitches on canvas tiles, a few milliseconds at a time |
| `js/scenes.js` | Every picture, as coordinates: people, horses, towers, titles |
| `js/worlds.js`, `js/rides.js` | The four worlds, and their horse, camel, bicycle and hover sled |
| `js/text.js` | All page text in English, French and Arabic |
| `js/music.js` | One original tune per world, played by the browser's own synthesiser |
| `js/loom.js` | WebGL2 cloth, light, chalk under-drawing, needle, thread and the jointed rider |
| `js/main.js` | Maps scroll to travel, places the text, runs the thread, the banner hall and the chat |
| `js/bot.js` | Matches a question to answers written in advance |
| `index.html` | Also holds a plain page with the introduction, email and projects, for when the rest can't run |

## Tradeoffs

- **Drawn in code, not images.** The art stays sharp and small to download, but the browser has to sew it. Nearby scenes are sewn first.
- **The chatbot is not an AI model.** It can't invent facts about a person or cost anything to run. It also can't answer what nobody wrote down, and says so.
- **Vertical scroll drives sideways travel.** Arrow keys, trackpads and swipes also work, stopping between two pictures finishes the trip, and any knot on the thread jumps straight there.
- **Text is real HTML** over the cloth, so it can be selected, read aloud and reached with Tab.
- Without WebGL2, or when the graphics card keeps failing, the same text appears as a plain page. Without JavaScript, or if a file fails to load, a shorter one from `index.html` does. With reduced motion, scenes change with a short fade.
- **Original music, not film songs.** Those are copyrighted. The first visit is silent: music starts when someone picks a language or a world, or presses the music button, and the choice is remembered.
- **Changing world sews the cloth again.** That takes a moment, but nothing extra is downloaded except a font.
- **Clicks add to the browser's history, scrolling doesn't.** Back returns from a project to "All projects" without replaying every scene.
- **In Arabic the cloth runs right to left,** so the pictures are mirrored and only the lettering is not.
- **Fonts are served from `fonts/`,** so a slow font service can't hold the page back and visitors' browsers contact nobody else. They are under the SIL Open Font License (`fonts/LICENSE.txt`).

## Measured

Frame times while scrolling fast, in headless Edge at 1440x860 on one Windows laptop:

| | Median | 95% | Worst |
|---|---|---|---|
| Normandy, still being sewn | 20.9 ms | 44.3 ms | 366.5 ms |
| Normandy, everything sewn | 16.7 ms | 25.0 ms | 25.2 ms |
| Sahara, still being sewn | 17.0 ms | 41.8 ms | 333.3 ms |
| Sahara, everything sewn | 16.7 ms | 25.1 ms | 25.5 ms |

The worst frame happens during start-up. The name and introduction are already on screen by then.

These were measured before the fonts moved into the site.

Not tested yet: real phones, Safari, Firefox, a real screen reader. There is no server, so there is nothing to load-test.
