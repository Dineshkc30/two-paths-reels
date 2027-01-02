# Glow reels: how to make them

Style Dinesh chose on 29 Dec 2026: glowing stick figures, night scene, top/bottom split. Same start, two paths. No voice.

## Shape of every reel (23.6 s, 1080x1920, 30 fps)
- 0-1.6 s: both halves identical. 1.6 s: labels appear and the two choices split.
- 1.6-12 s: slow, visible change with a counter (day, year, age, hit number). The weaker choice may look better at first.
- about 12.4 s: turning point. The bottom half turns to golden sunrise; the top half dims.
- 15.3 s: two-line lesson. 20 s: a question for the comments, then the Follow button. `go({... q:[line1,line2]})` draws this; never remove it.
- Label (top of each half): 38 px, up to about 26 characters. Question lines: up to about 19 characters each. Title: up to about 24 characters.
- One simple physical metaphor per reel. Very few words. Movement in every second.
- Stories must be original. Never remake another creator's reel. Never repeat a metaphor in the list below.

## Slots
07 = motivation, 12 = relationship, 19 = finance.

## Making a scene
1. Copy the closest `src/<scene>.js` and `.html`. Helpers are in `src/kit.js` (walk, SIT, CHAIR, cheer, pushP, mixP, face, ground, lab, boulder, umbrella, rain, hearts, burst, coinAt, gbp, go) and `src/glow.js` (fig, sky, txt, line, dot, at, S/P/lerp).
2. Poses are written facing right; use `face(pose,-1)` for left. `const` names must not clash with kit.js or glow.js.
3. `node render.mjs <scene> still 0.8,2.6,5.2,7.7,10.3,11.5,12.8,17,21` then `python3 sheet.py <scene> s.jpg 5`. LOOK at the sheet: no text overlapping or cut off, no figure outside its half, no limbs bent the wrong way, story clear without sound. Fix and repeat.
4. Add a sound function and a KEY entry in `mix_set.py`, matching sounds to the action times, then `python3 mix_set.py <scene>`.
5. `bash build.sh <scene> <out.mp4>`; look at `sheet_<scene>.jpg`.

## Finance rules
Realistic UK figures. Calculate them in the scene code AND check them again in separate Python. Growth reels show the rate and amount paid in. Always set `note:` with "Example ... Not financial advice." (add "Not guaranteed." when growth is shown). No named products, no promises.

## Captions
Story in one or two short lines, the same question as the reel + "Tell me in the comments 👇", for finance the example note, then "Follow @twopath.stories for one story, two paths, every day." and 5 hashtags ending #twopaths.

A name in mix_set.py must not clash with its helpers (e.g. a scene called steps; use stepfx there).

Check props at sunrise: brown or orange objects vanish against the dawn, so darken them (e.g. [92,38,18]) as k goes to 1.

## Metaphors already used
boat leak; cracking ice; snowball/snowman; rocks and pickaxe; umbrella in rain; debt pit filled with coins; New Year hill; boulder "problem"; savings jar and broken boiler; lantern on dark road; dinner table and phones; coin stacks by age; seed dug up vs watered (roots); seesaw taking turns; down escalator of card interest; sailboat waiting for wind vs paddling to an island; one birthday firework vs a string of fairy lights added one a day; employer matching coins into a pension pot; jumping at a high wall vs stacking one stone a day into steps; walking ahead vs walking at a partner's pace, hand in hand; fishing hook with "2% a day" coin bait (scam); jigsaw puzzle on an easel, one piece a day vs waiting for a free week; worry stones filling her backpack vs partner asking "how are you?" and taking each one; subscription strings pulling coins from a pocket, snipped with scissors. candle burning at both ends vs one steady flame; tin-can telephone, both talking until the string snaps vs taking turns to listen; drawer of old phones vs one phone kept and £1,000 stacks into a jar. Add yours here.
