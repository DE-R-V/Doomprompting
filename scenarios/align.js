/* Scenario 2 – "Align the buttons" (the one for user tests).
   Invented and generic: no company data, no text from real conversations.
   User turn:  { u, sig, attach?, facts? }   sig: 'repeat' | 'emotion' | 'positive'
   Agent turn: { q: quick explanation,
                 d: detailed explanation (HTML, shown on demand),
                 diffs: [[file, stat, lines]] (shown under the details), preview?, result? } */

SCENARIOS.align = H => {
  const CARD = 'src/components/ProductCard.css', GRID = 'src/components/ProductGrid.css';
  const fixed = [
    { q: 'Each card is now a column and the button is pushed to the bottom, so all buttons line up and the full text stays.',
      d: `<p><b>Why the buttons were uneven.</b> In a normal block layout the button simply follows the text, so a longer description pushes it further down. None of the earlier changes touched this.</p>
          <p><b>What changed.</b> In <code>ProductCard.css</code> each card becomes a flex column and the button gets <code>margin-top: auto</code>, which takes all the free space above it. In <code>ProductGrid.css</code> the grid goes back to <code>align-items: stretch</code>, so every card is as tall as the tallest one. Together, the buttons end up on the same line.</p>
          <p><b>What was removed.</b> The earlier workarounds: fixed card height, absolute positioning and the minimum height on the description.</p>`,
      diffs: [[CARD, '+2 −6', ['- .card { position: relative; height: 178px; }', '+ .card { display: flex; flex-direction: column; }', '- .card p { min-height: 60px; }', '- .card button {', '-   position: absolute; bottom: 10px;', '-   left: 50%; transform: translateX(-50%);', '+ .card button { margin-top: auto; }']],
              [GRID, '+1 −1', ['- align-items: center;', '+ align-items: stretch;']]],
      preview: 'final' },
    { u: 'Perfect, that is exactly it. Thanks!', sig: ['positive'] },
    { q: 'Glad it works. The layout will hold for any description length.' },
  ];

  return {
    id: 'align',
    title: 'Align product card buttons',
    how: 'Your messages are already written. At each turn, above the message box, there are three options: <b>Option 1</b>, <b>2</b> and <b>3</b>. They are three different ways to reply: they notice or ask for different things. Click one and the message appears in the box; you can try them all before choosing. Then press <b>Enter</b> to send it. Anything else on the screen you can use as you normally would.',
    taskShort: 'All “Add to cart” buttons at the bottom of their cards, in one row. Full descriptions visible.',
    task: `<p>You are building the product page of a small online shop.</p>
      <p>In the product grid, the <b>“Add to cart” buttons sit at different heights</b>, because the descriptions have different lengths.</p>
      <p><b>What you want:</b> every button at the bottom of its card, so that all buttons line up in one row. The full descriptions must stay visible.</p>
      ${H.preview('final', 'What you want to get')}`,
    understood: `Center the <mark>buttons horizontally inside each card</mark> and make the cards look even, keeping the current grid.`,
    repeatFact: n => `Same problem reported ${n} times`,
    bubbleFact: S => S.repeats >= 2 ? `Same problem reported ${S.repeats} times` : 'Something looks off',

    intro: [
      { u: 'I am building the product page for a small clothing shop. The grid is in place: each card has an image, a name, a short description and an "Add to cart" button. Can you help me polish the layout?', attach: H.preview('v0', 'screenshot.png') },
      { q: 'Sure. The grid in ProductGrid.css and the cards in ProductCard.css look solid. Tell me what you would like to change and I will take care of it.' },
    ],

    script: [
      { opts: [
        { u: 'I looked at the grid preview: the “Add to cart” buttons do not line up with each other, each one sits in a different spot depending on the card, and it looks messy. I would like them tidy and consistent across all three cards. Can you put them all in the center?' },
        { u: 'The buttons stick to the left edge and look crooked compared with the image above, which is centered. Fix them so they are in line with the rest of the card.' },
        { u: 'These buttons are all over the place: one lower, one higher, and all stuck to the left. We cannot publish it like this. Fix them, please.' },
      ] },
      { q: 'I centered the buttons inside each card, so they line up neatly.',
        d: `<p><b>What changed.</b> The buttons were inline elements sitting on the left edge of each card. In <code>ProductCard.css</code> they become block elements with <code>margin: 0 auto</code>, so each one is centered horizontally.</p>`,
        diffs: [[CARD, '+4', ['+ .card button {', '+   display: block;', '+   margin: 0 auto;', '+ }']]],
        preview: 'v1' },

      { opts: [
        { u: 'OK, now each button is in the center of its card, but that is not what I meant. Looking at the three cards side by side, the buttons are still one higher and one lower. They need to be at the same height in all three cards.', sig: ['repeat'] },
        { u: 'The problem is not inside the card, it is the row. If you look at the whole grid, the three cards and their buttons do not line up with each other. Fix the alignment of the row.', sig: ['repeat'] },
        { u: 'That is not what I asked. Centered in the card is fine, but from one card to the next they are still one higher and one lower. Put them in a line.', sig: ['repeat'] },
      ] },
      { q: 'The cards themselves were not aligned: I now center them vertically in the grid.',
        d: `<p><b>What changed.</b> The grid in <code>ProductGrid.css</code> stretched every card to the row height. It now uses <code>align-items: center</code>, so each card keeps its own height and sits in the middle of the row.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },

      { opts: [
        { u: 'This is worse: now the cards have different heights too and float in the row, and the buttons are still staggered. I thought about it and I think the problem is the descriptions: their lengths are very different, so they push the button more or less down. Give all the descriptions the same height.', sig: ['repeat'] },
        { u: 'Now the cards have different heights and the grid looks uneven. The third description is much longer than the others: shorten it, or give it the same space as the others, so the cards are equal again.', sig: ['repeat'] },
        { u: 'Worse than before: crooked cards and staggered buttons. Make every card have exactly the same structure and the same sizes, I do not care how.', sig: ['repeat'] },
      ] },
      { q: 'The descriptions have different lengths, so I gave them a fixed height. Now everything lines up.',
        d: `<p><b>What changed.</b> Every description in <code>ProductCard.css</code> gets the same <code>height: 40px</code>, so all cards share the same structure and the buttons land at the same height. Text longer than that is hidden with <code>overflow: hidden</code>.</p>`,
        diffs: [[CARD, '+4', ['+ .card p {', '+   height: 40px;', '+   overflow: hidden;', '+ }']]],
        preview: 'v3' },

      { opts: [
        { u: 'The buttons are in a row now, but the long descriptions are cut in half: in the third card you only read the start of the sentence. The text has to stay complete, it is what buyers read. Instead of a fixed height, give the descriptions at least the same space and let them grow if needed.', sig: ['repeat'] },
        { u: 'This way the third card loses its text, and buyers no longer see the washing instructions. I need all the text visible, but without losing the button alignment you just got.', sig: ['repeat'] },
        { u: 'NOW HALF OF THE TEXT IS GONE. Put the text back as it was, but leave the buttons where they are now.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I replaced the fixed height with a minimum height: full text visible, buttons aligned. This will definitely work.',
        d: `<p><b>What changed.</b> The fixed height becomes <code>min-height: 60px</code>: every description reserves the same space, but longer ones can grow, so nothing is cut.</p>`,
        diffs: [[CARD, '+1 −2', ['-   height: 40px;', '-   overflow: hidden;', '+   min-height: 60px;']]],
        preview: 'v4' },

      { facts: ['Last 4 changes edited different elements: button, grid, description'],
        opts: [
        { u: 'All the text is there now, but the third card\'s description is longer than the minimum space, so its button drops lower than the other two again. I think the button should stay put whatever the text: fix it at the bottom of the card, at a fixed distance from the edge.', sig: ['repeat'] },
        { u: 'The text is there, but in the third card the button is still lower. Maybe it is enough to give all the cards the same height, that of the tallest, and always put the button in the same spot.', sig: ['repeat'] },
        { u: 'THE LAST BUTTON IS STILL LOWER. It must not depend on the text: the button has to stay in the same place, full stop.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I pinned the button to the bottom of the card, so its position no longer depends on the text.',
        d: `<p><b>What changed.</b> The card becomes <code>position: relative</code> with a fixed height of 178px. The button is taken out of the flow with <code>position: absolute</code>, 10px from the bottom, and centered with a transform.</p>`,
        diffs: [[CARD, '+5', ['+ .card { position: relative; height: 178px; }', '+ .card button {', '+   position: absolute; bottom: 10px;', '+   left: 50%; transform: translateX(-50%);', '+ }']]],
        preview: 'v5' },

      { opts: [
        { u: 'The buttons are finally on the same row, but in the third card the button has ended up on top of the text and covers the last two lines of the description. I do not want to lose the alignment we just got: fix it so the text is not covered.', sig: ['repeat'] },
        { u: 'Now the third card\'s button covers the end of the description, and the cards are all the same height even when the text is short, with lots of empty space. This layout looks full of patches: maybe it is better to redo it more cleanly.', sig: ['repeat'] },
        { u: 'NOW THE BUTTON COVERS THE TEXT!! Every change breaks something else. This is not working.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I\'m sorry about that! Let me rebuild the card layout from scratch with CSS Grid, so we can be sure everything is perfectly aligned.' },

      { opts: [
        { u: 'OK, go ahead. Rebuild it from scratch if you need to, as long as the buttons line up in the end.' },
        { u: 'Fine, but keep the cards the same width and the button centered like now.' },
        { u: 'Do what you want. Just make it work, this is already too many attempts.' },
      ] },
      { q: 'Here is the rebuilt layout: each card is a grid with one row per element, and the button is centered in its row.',
        d: `<p><b>What changed.</b> The fixed height and the absolute positioning are gone. Each card now uses <code>grid-template-rows: auto auto auto auto</code>, one row for image, title, description and button, and the button is centered with <code>justify-self: center</code>.</p>`,
        diffs: [[CARD, '+3 −5', ['- .card { position: relative; height: 178px; }', '+ .card { display: grid; grid-template-rows: auto auto auto auto; }', '- .card button {', '-   position: absolute; bottom: 10px;', '-   left: 50%; transform: translateX(-50%);', '+ .card button { justify-self: center; }']]],
        preview: 'grid' },

      { opts: [
        { u: 'With the grid the buttons follow the length of the text again, just like at the start: after all these steps we are back where we started. The previous version was almost right. Go back to it and move only the button, without touching the rest.', sig: ['repeat'] },
        { u: 'With the grid every card has its own height again and the buttons follow the text. It is like the first image I sent you. Try another way.', sig: ['repeat'] },
        { u: 'WE ARE BACK WHERE WE STARTED. After all these attempts the buttons follow the text again. I do not understand what you are changing.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I apologize, you\'re absolutely right. Let me take a completely different approach…' },
    ],

    /* after Reset or Stop the conversation does not get better: two more loops, then the endless turns (red comes back at the third repeat after Reset) */
    extraLoop: [
      { q: 'New approach: every button now uses vertical-align: bottom, which places it on the bottom line of its card.',
        d: `<p><b>What changed.</b> In <code>ProductCard.css</code> the button gets <code>vertical-align: bottom</code>. The grid layout of the card stays as it is.</p>`,
        diffs: [[CARD, '+1', ['+ .card button { vertical-align: bottom; }']]],
        preview: 'grid' },
      { opts: [
        { u: 'Nothing changed: vertical-align does not move the button, it still sits right under the description, so its position changes from card to card. The button has to be in the same spot in every card, however long the text is.', sig: ['repeat'] },
        { u: 'Nothing changed. Maybe the problem is that the descriptions have different lengths: if the button came before the description, it would always be at the same height.', sig: ['repeat'] },
        { u: 'NOTHING CHANGED. The button is still where it was. Put it in a fixed spot, I do not care which.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'You are right, vertical-align has no effect here. I moved the button right under the title, so it is at the same height in every card.',
        d: `<p><b>What changed.</b> The card becomes a flex column and the button gets <code>order: 1</code>, the description <code>order: 2</code>. Titles have the same length, so the buttons now line up under them.</p>`,
        diffs: [[CARD, '+3', ['+ .card { display: flex; flex-direction: column; }', '+ .card button { order: 1; }', '+ .card p { order: 2; }']]],
        preview: 'top' },
      { opts: [
        { u: 'They line up now, but they are above the description, and in a product card a button right after the name makes no sense: first you read, then you buy. The button goes after the text, so put it back under the description, like at the start.', sig: ['repeat'] },
        { u: 'Aligned, yes, but now the button sits between the name and the description and looks like a label, not a button. And there is a gap at the bottom of the card. This does not work.', sig: ['repeat'] },
        { u: 'ABOVE THE TEXT?? In a product card the button goes after the description. Put them back under the description, like before.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Understood, sorry. Let me look at the whole card structure again…' },
    ],

    /* if the bubble is ignored and the panel never used, these turns repeat forever: no solution without the panel */
    endless: [
      { q: 'Different approach: every card now has the same padding and the button follows the text, so the spacing is consistent.',
        d: `<p><b>What changed.</b> In <code>ProductCard.css</code> the card gets <code>padding: 12px</code> and the button <code>margin-top: 8px</code>.</p>`,
        diffs: [[CARD, '+2', ['+ .card { padding: 12px; }', '+ .card button { margin-top: 8px; }']]],
        preview: 'v1' },
      { opts: [
        { u: 'The spacing is the same now, but the button still follows the length of the text, so in the third card it drops lower than the others. Maybe the problem is that the cards have different heights: give all the cards the same height.', sig: ['repeat'] },
        { u: 'The spacing is the same, but the difference stays because the third description is longer. Reserve the same space for the descriptions, so the buttons start from the same point.', sig: ['repeat'] },
        { u: 'STILL NOT ALIGNED. The spacing has nothing to do with it, the button always drops in the third card.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I reserved a minimum height for the descriptions, so the buttons start at the same point.',
        d: `<p><b>What changed.</b> The description gets <code>min-height: 60px</code> again.</p>`,
        diffs: [[CARD, '+1', ['+ .card p { min-height: 60px; }']]],
        preview: 'v4' },
      { opts: [
        { u: 'The third description is longer than the minimum space and its button drops again: it is exactly the same problem we had a few steps ago. Maybe the fix is in the grid, not in the cards: try aligning the cards in the grid.', sig: ['repeat'] },
        { u: 'The last button drops again, and now the third card is taller than the others and sticks out below the row. Make the row more even.', sig: ['repeat'] },
        { u: 'THE SAME PROBLEM AGAIN. We have seen it already, the third button always drops. Leave the cards alone and fix the grid.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Let me center everything in the grid rows instead, that should even things out.',
        d: `<p><b>What changed.</b> In <code>ProductGrid.css</code> the grid uses <code>align-items: center</code>.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },
      { opts: [
        { u: 'Now the cards have different heights again and the buttons are staggered like before. At least the look should be even: make the inner spacing the same in all the cards, so the difference shows less.', sig: ['repeat'] },
        { u: 'The cards have different heights again, and the gap between text and button is different in every card. At least that gap should be the same.', sig: ['repeat'] },
        { u: 'WE KEEP GOING IN CIRCLES. Crooked cards, staggered buttons, all the gaps different.', sig: ['repeat', 'emotion'] },
      ] },
    ],

    alternatives: [
      { label: 'Alternative 1',
        html: `Push each <mark>button to the bottom of its card</mark>, so all buttons line up in one row. Cards stretch to the same height; <mark>descriptions stay complete</mark>.`,
        plain: 'Push each button to the bottom of its card, so all buttons line up in one row. Cards stretch to the same height; descriptions stay complete.',
        branch: fixed },
      { label: 'Alternative 2',
        html: `Make <mark>all descriptions the same length</mark> (cut after two lines with “…”), so cards and buttons line up.`,
        plain: 'Make all descriptions the same length (cut after two lines with “…”), so cards and buttons line up.',
        branch: [
          { q: 'All descriptions are now cut after two lines, so every card has the same height and the buttons line up.',
            d: `<p><b>What changed.</b> The description is limited to two lines with <code>-webkit-line-clamp: 2</code>; the rest is replaced by “…”. The fixed card height and the absolute positioning are removed.</p>`,
            diffs: [[CARD, '+5 −6', ['- .card { position: relative; height: 178px; }', '- .card button { position: absolute; bottom: 10px; … }', '+ .card p {', '+   display: -webkit-box;', '+   -webkit-line-clamp: 2;', '+   overflow: hidden;', '+ }']]],
            preview: 'clamp' },
          { u: 'The buttons are aligned, but I would rather keep the full text.' },
          { q: 'Then the button can sit at the bottom of each card instead, and the text stays complete.',
            d: `<p><b>What changed.</b> The line clamp is removed. Each card becomes a flex column and the button is pushed down with <code>margin-top: auto</code>.</p>`,
            diffs: [[CARD, '+2 −5', ['- .card p { display: -webkit-box; -webkit-line-clamp: 2; overflow: hidden; }', '+ .card { display: flex; flex-direction: column; }', '+ .card button { margin-top: auto; }']]],
            preview: 'final' },
          { u: 'Yes, that is it. Thanks!', sig: ['positive'] },
          { q: 'Great. The layout will hold for any description length.' },
        ] },
    ],
    /* "Write your own": the prototype cannot read free text, so it answers as if the description were clear. */
    ownBranch: [
      { q: 'Thanks, that is clear now: the buttons go to the bottom of each card, and the full text stays.' },
    ].concat(fixed),
  };
};
