# Doomprompting prototype

**Doomprompting**: when a conversation with a coding assistant keeps going in circles. The assistant tries one fix after another, the developer reports the same problem again, and both lose track of what was actually asked.

This prototype tests one idea. A small **Loop risk** indicator sits next to the message box and watches the conversation, not the person. When the conversation starts to loop, it suggests opening a side panel. There the developer can check how the request was understood and start again from a corrected task.

The chat is **scripted**: the assistant's replies are written in advance. The indicator, the bubble and the panel are real. The goal is to learn how people experience the idea, not to simulate an assistant.

## How to open it

- **`prototype.html`** is a single file with the CSS and JS inside. Open it with a double click. This is the file used in tests.
- **`index.html`** uses the separate files and is the one to work on. After every change, rebuild the single file:

```bash
python3 bundle.py
```

Pick a scenario on the first screen, or open `prototype.html#align` or `prototype.html#export` directly.

## Scenarios

| File | Scenario | Used for |
| --- | --- | --- |
| `scenarios/align.js` | Align the "Add to cart" buttons of product cards (HTML/CSS) | Tests with people |
| `scenarios/export.js` | Export the filtered rows of a table to CSV | Process sequence in the case study |

Both are invented and generic: no real company data, no text from real conversations.

Each script is a list of turns:
- `{ opts: [{ u, sig }, …], attach?, facts? }` is a user turn with three replies to choose from, shown as "Option 1, 2, 3": a click puts the message in the field. The three replies notice or ask for different things (since 20 Dec), but the assistant's next reply is the same, so each has to lead to it plausibly. In the scenario file reply 1 is the calmest and reply 3 the irritated one (capitals from the fourth turn); on screen the three come in a new random order at each turn, so "Option 1" is not always the calmest. The log records both: `picked reply 3 (shown as option 1)`. Presentation mode keeps the written order. Since 20 Dec each reply says what is wrong and what is wanted, but stays wrong in a realistic way: an ambiguous word ("in the center", "same height") or a fix asked for instead of the result;
- `{ q, d, diffs, preview?, result? }` is an assistant reply on two levels. `q` is the short explanation, always visible. `d` (detailed explanation) and `diffs` (code changes) open with "Details and changes";
- `intro` is the opening exchange, already sent and answered. It sets the context and is not scored;
- `extraLoop` is added once, the first time Reset or Pause is used: the conversation does not get better on its own;
- `endless` repeats forever after the script ends if the panel is never used: there is no solution without starting again;
- every alternative in the panel has its own `branch`, the conversation after starting again. "Write your own" uses `ownBranch`; the prototype does not read the free text.

## Design system

All design tokens (colours, type scale, radius, motion) are at the top of `app.css`. Type: 4 sizes (12, 14, 16, 20) and 2 weights. Spacing on a 4 px base. One radius (4 px) plus round. Animations are turned off when the system asks for reduced motion.

## Scoring

Signals are `'repeat'` (same problem reported again), `'emotion'` (capitals) and `'positive'`.

- The first repeat counts 0, then +10 × n: +20, +30, +40… Repeats are counted again from zero after "Not a loop: reset" or starting again (the facts in the panel keep the whole count).
- An emotional message counts +25.
- From the second positive message in a row, −10.
- Starting again sets the score to min(score, 15).

Bands: 0 **None**, 1–19 **Low**, 20–49 **Medium**, 50 and above **High**. Without capitals, Medium comes at the second repeat and High at the third.

On entering Medium the indicator shows an amber "!" and pulses once. On entering High the "!" turns red, the indicator pulses again and the bubble appears. Opening the panel clears both.

Changed after the user tests (19 Dec): before, the weights were +10, +15, +20… and Medium started at 30, so a user who never wrote in capitals reached High only at the fifth repeat. The alternatives in the panel are now always there until a restart (before, they appeared only from 30 points and were removed by Reset), and "Edit" copies one into "Write your own".

These values are examples, to be tuned with real data.

## For whoever runs a test

- **F2** opens an overlay with the score, the event log (with the time since the task window was closed) and links to start over. **copy log** copies the whole log, to paste into the test notes. The log records each picked reply, the score, when the bubble appears, where the panel was opened from (bubble or indicator) and what the restart used (alternative 1, alternative 2 or the text written in Write your own).
- **"Your task"** reopens the task window.
- The "Pick an option" box, the task window and F2 are test scaffolding, not part of the design.

## Languages

The prototype is in **English** and **Italian**. The selector is on the first screen and in the task window (before the test starts). `?lang=it` in the URL opens the Italian version directly, for example `prototype.html?lang=it#align`. The last choice is remembered by the browser.

- Interface texts are in `i18n.js`.
- Each scenario has an Italian copy: `scenarios/align.it.js` and `scenarios/export.it.js`. Same turns, signals and previews as the English file: a change to one needs the same change to the other.

## Presentation mode

Opens the chat at a given state, instantly and without the test scaffolding. Useful for screenshots and demos.

```
prototype.html?s=align&present&do=0,0,0,0,0,0,panel
```

- `s`: the scenario (`align` or `export`).
- `present`: hides the test scaffolding.
- `do`: steps, run in order, separated by commas:
  - `0` `1` `2` pick that reply and send it;
  - `d0` `d1` `d2` put that reply in the message box without sending it;
  - `panel`, `close`, `x` (dismiss the bubble), `t0` `t1` `t2` (panel tab), `go` (start again), `reset`, `pause`, `about`;
  - `more` (open the last details), `img` (open the last preview large), `task`, `up` (scroll to the top).
- `own=…`: fills "Write your own".
- `lang=it`: the Italian version.

Without `present`, `do` still works and the test scaffolding stays visible.
