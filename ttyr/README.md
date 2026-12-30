# The Things You Remember

A first-person psychological horror game. Headphones on, lights off.

## Play
    node server.js        # then open http://localhost:8080
Opening `index.html` directly also works. No install is needed to play: `dist/game.js` is prebuilt.
Use a desktop browser with a keyboard and mouse (Chrome, Edge or Firefox).

## Map 2: St. Brigid's
Reach any ending in the house to unlock the night ward from the main menu. It is much larger, something patrols it,
and it can hear you run and see your torch. Steel cabinets are safe if you hold your breath. It saves separately.

## Low-end PCs
Main menu or pause menu > **Potato PC mode**. It lowers the render resolution and switches off shadows, mirrors,
the TV picture and most effects. Settings also has a 30 fps cap, which can feel steadier on weak machines.

## Controls
WASD move · Shift run · Ctrl or C crouch · Space jump · E use · F flashlight
Tab belongings · J journal · Esc pause · drag to rotate an examined item
While hiding: E gets out, hold Space to hold your breath.

The game gets suddenly loud. Set your volume first; Settings has a separate Jumpscare loudness slider.

**Ctrl+W closes a browser tab.** Crouch with C, or use Settings > Toggle fullscreen (Chrome/Edge then captures Ctrl+W).

## Edit and rebuild
    npm install && npm run build

Tuning lives in `src/config.js` (speeds, anomaly frequency, sighting spacing, default settings).

| File | Module |
|---|---|
| main.js | Game engine, input, camera setup |
| player.js | Player controller and camera motion |
| environment.js | House, doors, props |
| interaction.js | Interaction manager and item inspection |
| inventory.js | Inventory and evidence journal |
| distortion.js | Reality distortion manager (41 anomalies) |
| director.js | Psychological horror director |
| entity.js | Entity AI |
| audio.js / lighting.js | Audio and lighting managers |
| story.js / content.js | Story manager and all written text |
| extras.js | Shed, attic, bells, hiding, power cuts, storm, window figure |
| save.js / ui.js | Save and UI managers |
| ward.js | Second map, its puzzles and the hunter |
| monster.js | The monster's body and animation |
| ambience.js / optimize.js | Background motion / draw-call merging and potato materials |

## Tests
`test/play.js` drives a full playthrough and all endings in headless Chrome (`node test/play.js`).
`test/ward.js` plays the second map, `test/input.js` checks real input and `test/perf.js` counts draw calls.
The path to Chrome is set in `test/shot.js`.
