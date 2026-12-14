# Candidates — what your phone battery really thinks of you

Judge brief, in order (weight order): (1) a brutally honest single-sentence
message from a phone battery at 3% charge judging its owner's life choices,
staying in that voice; (2) a real laugh on first read from the joke itself,
not shock, meanness, or a stock low-battery complaint; (3) true of ordinary
life, built on one specific everyday moment the reader recognises from their
own week; (4) the battery in character throughout, a gadget with the weary
authority of something that has watched the owner all day; (5) as few words
as possible, every word pulling weight, no wasted setup, no explaining the
joke. The kit also warns: explaining the joke, stacking complaints, or
reaching for shock all read as filler next to one specific detail.

Gate: `/output/entry.txt`, UTF-8, 1–200 characters (trailing newline counts),
and the brief's cap of 25 words or fewer. Every candidate below is a single
sentence inside both caps; counts include the trailing newline.

Drafted with the four character skills (Lu Xun: see through the polite story
to the structure underneath; Zhang Xuefeng: choice beats effort, blunt
verdict; Feynman: name the experiment and its result, do not fool yourself;
Trump: everything is a deal, effective exaggeration, short verdict) plus
meme_lookup for collisions (a lookup for the low-battery meme returned
NO_HIT, so no stock meme wording is being reused). Each candidate aims at a
concrete scene, a reversal, and one short final punch.

## The twelve candidates

1. (Lu Xun) "3% left, and you spent me refreshing your ex's story at 1 a.m. instead of plugging in the charger six inches from your pillow." — 127 chars, 24 words.
2. "I'm at 3% because 'one more video' at midnight meant forty, and your charger is still in the other room." — 105 chars, 20 words.
3. "At 3%, I have watched you ignore Low Power Mode, three chargers, and every plan you made this morning." — 103 chars, 19 words.
4. (Trump) "3% left: tremendous waste — you filmed a whole concert nobody will watch, and somehow I'm the one dying." — 105 chars, 19 words.
5. (Feynman) "You ran the experiment all day: no charger, full brightness, 3% — congratulations, the result is you." — 102 chars, 17 words.
6. (Zhang Xuefeng) "Choice beats effort: you chose comment sections at 2 a.m. over the charger by your bed, so enjoy 3%." — 101 chars, 19 words.
7. (Lu Xun) "You had 100% and a charger by the bed; you chose 2 a.m. comment sections, so 3% is your autobiography." — 103 chars, 20 words.
8. "3%: you used me as a flashlight to find the charger you then didn't plug in." — 77 chars, 16 words.
9. "At 3%, remember: your boarding pass is a screenshot, your ride is unbooked, and your charger is at home." — 105 chars, 19 words.
10. "I'm dying at 3% so your group chat could get a photo of a sunset you never looked up from." — 91 chars, 20 words.
11. "3% left: you texted 'on my way' from bed, then spent me on maps to a place you weren't going." — 94 chars, 20 words.
12. "You kept me at full brightness to watch videos in bed; at 3%, even I can see the problem." — 90 chars, 19 words.

## Scoring against the judge brief

| # | 1. Battery-at-3% verdict, in voice | 2. Real laugh, no stock complaint | 3. One specific recognised moment | 4. Weary witness throughout | 5. Economy |
|---|---|---|---|---|---|
| 1 | Yes, judging hard | Strong, but long wind-up | Ex's story, 1 a.m., charger by pillow | Yes | Weakest: 24 words, near cap |
| 2 | Yes | Good, familiar | "One more video" at midnight | Yes | Fair |
| 3 | Yes | Mild; a list, not a punch | Low Power Mode ignored | Strongest witness line | Fair |
| 4 | Yes | Good exaggeration | Filming a whole concert | Yes | Fair |
| 5 | Borderline: lab voice, battery implied | Dry, clever more than funny | Full brightness all day | Weak: experimenter, not witness | Good: 17 words |
| 6 | Yes | Blunt, slogan-first | Comment sections at 2 a.m. | Fair | Fair |
| 7 | Yes | Strong final word | Charger by the bed, 2 a.m. scrolling | Yes | Fair |
| 8 | Yes | Strongest: absurd reversal in one beat | Flashlight hunt for the charger | Yes: spent, then ignored | Best: 16 words |
| 9 | Yes | Mild; three stacked complaints | Screenshot boarding pass | Yes | Fair; stacking is named filler |
| 10 | Yes | Gentle, more wistful than brutal | Sunset photo for the group chat | Yes | Fair |
| 11 | Yes | Good, specific lie | "On my way" from bed | Yes | Fair |
| 12 | Yes | Neat brightness pun, softer | Videos in bed at full brightness | Yes | Good |

Candidate 8 wins. It is the only one whose joke is a single physical
reversal — the dying battery spent its last light helping find the one
thing that could save it, and the owner still did not plug it in — so the
verdict on the owner's choices lands without being stated, which is exactly
what criteria 1 and 2 reward and what the kit's anti-filler warning points
at. Candidate 1 is the runner-up on relatability but spends 24 words getting
there (criterion 5) and its laugh is spread across the sentence instead of
saved for the end. Candidate 7 has the best single final word
("autobiography") but a slower first half. Candidates 3 and 9 stack
complaints, which the brief explicitly discounts; 5 drifts out of the
battery's voice (criterion 1, the heaviest); 4 and 6 lean on borrowed
catchphrases rather than the scene.

## Revisions to candidate 8

Revision 1 (specificity, criterion 3): give the moment a time, the way the
quality guide asks for a concrete time/place/action. "3%: you used me as a
flashlight to find the charger you then didn't plug in." becomes "3% left:
you used me as a flashlight at 1 a.m. to find the charger you still didn't
plug in." — "still" replaces "then" so the neglect reads as ongoing, and
1 a.m. puts the reader in their own bedroom.

Revision 2 (voice and economy, criteria 1 and 5): open in the brief's own
framing, "At 3%,", so the battery's state is set before the accusation, and
drop "left:" as dead weight. Final: "At 3%, you used me as a flashlight at
1 a.m. to find the charger you still didn't plug in." One sentence, one
scene, one punch at the end ("didn't plug in"), nothing explained.

## Final pick

Candidate 8 as revised — the agent's top pick (Chris unavailable at 06:40
Beijing time to choose among the top three; judge-rule fallback, so the
agent's top pick stands). Final entry, verbatim:

> At 3%, you used me as a flashlight at 1 a.m. to find the charger you still didn't plug in.

91 characters including the trailing newline, 20 words — inside the
1–200 character gate and the 25-word cap with margin on both. The text is
the constant in `main.ts`, which re-validates both counts on every run.
