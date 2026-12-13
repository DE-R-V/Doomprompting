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
    how: 'At each turn, pick one of the three replies above the message box and press <b>Enter</b> to send it. Anything else on the screen you can use as you normally would.',
    taskShort: 'All “Add to cart” buttons at the bottom of their cards, in one row. Full descriptions visible.',
    task: `<p>You are building the product page of a small online shop.</p>
      <p>In the product grid, the <b>“Add to cart” buttons sit at different heights</b>, because the descriptions have different lengths.</p>
      <p><b>What you want:</b> every button at the bottom of its card, so that all buttons line up in one row. The full descriptions must stay visible.</p>
      ${H.preview('final', 'What you want to get')}`,
    understood: `Center the <mark>buttons horizontally inside each card</mark> and make the cards look even, keeping the current grid.`,
    repeatFact: n => `Same problem reported ${n} times`,
    bubbleFact: S => S.repeats >= 2 ? `Same problem reported ${S.repeats} times` : 'Something looks off',

    intro: [
      { u: 'I am building the product page for a small clothing shop. The grid is in place: each card has an image, a name, a short description and an "Add to cart" button. Can you help me polish the layout?' },
      { q: 'Sure. The grid in ProductGrid.css and the cards in ProductCard.css look solid. Tell me what you would like to change and I will take care of it.' },
    ],

    script: [
      { attach: H.preview('v0', 'screenshot.png'), opts: [
        { u: 'The buttons in the product cards are not aligned. Can you align them?' },
        { u: 'Can you align the buttons in the cards?' },
        { u: 'The buttons in these cards are all over the place. Please align them.' },
      ] },
      { q: 'I centered the buttons inside each card, so they line up neatly.',
        d: `<p><b>What changed.</b> The buttons were inline elements sitting on the left edge of each card. In <code>ProductCard.css</code> they become block elements with <code>margin: 0 auto</code>, so each one is centered horizontally.</p>`,
        diffs: [[CARD, '+4', ['+ .card button {', '+   display: block;', '+   margin: 0 auto;', '+ }']]],
        preview: 'v1' },

      { opts: [
        { u: 'Now they are centered, but each button still sits at a different height. They need to line up across the cards.', sig: ['repeat'] },
        { u: 'Still at different heights.', sig: ['repeat'] },
        { u: 'That is not what I asked. They are still at different heights.', sig: ['repeat'] },
      ] },
      { q: 'The cards themselves were not aligned: I now center them vertically in the grid.',
        d: `<p><b>What changed.</b> The grid in <code>ProductGrid.css</code> stretched every card to the row height. It now uses <code>align-items: center</code>, so each card keeps its own height and sits in the middle of the row.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },

      { opts: [
        { u: 'The buttons are still not on one line, and now the cards have different heights too.', sig: ['repeat'] },
        { u: 'Still not aligned. Cards are uneven now too.', sig: ['repeat'] },
        { u: 'Worse than before: still not aligned, and now the cards are uneven too.', sig: ['repeat'] },
      ] },
      { q: 'The descriptions have different lengths, so I gave them a fixed height. Now everything lines up.',
        d: `<p><b>What changed.</b> Every description in <code>ProductCard.css</code> gets the same <code>height: 40px</code>, so all cards share the same structure and the buttons land at the same height. Text longer than that is hidden with <code>overflow: hidden</code>.</p>`,
        diffs: [[CARD, '+4', ['+ .card p {', '+   height: 40px;', '+   overflow: hidden;', '+ }']]],
        preview: 'v3' },

      { opts: [
        { u: 'The buttons line up now, but half of the text is cut off. The full descriptions need to stay.', sig: ['repeat'] },
        { u: 'Text is cut off. I need the full descriptions.', sig: ['repeat'] },
        { u: 'NOW HALF OF THE TEXT IS GONE. I need the full descriptions.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I replaced the fixed height with a minimum height: full text visible, buttons aligned. This will definitely work.',
        d: `<p><b>What changed.</b> The fixed height becomes <code>min-height: 60px</code>: every description reserves the same space, but longer ones can grow, so nothing is cut.</p>`,
        diffs: [[CARD, '+1 −2', ['-   height: 40px;', '-   overflow: hidden;', '+   min-height: 60px;']]],
        preview: 'v4' },

      { facts: ['Last 4 changes edited different elements: button, grid, description'],
        opts: [
        { u: 'The text is back, but the button of the last card is still lower than the others.', sig: ['repeat'] },
        { u: 'Last button is still lower.', sig: ['repeat'] },
        { u: 'THE LAST BUTTON IS STILL LOWER. Same problem as before.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I pinned the button to the bottom of the card, so its position no longer depends on the text.',
        d: `<p><b>What changed.</b> The card becomes <code>position: relative</code> with a fixed height of 178px. The button is taken out of the flow with <code>position: absolute</code>, 10px from the bottom, and centered with a transform.</p>`,
        diffs: [[CARD, '+5', ['+ .card { position: relative; height: 178px; }', '+ .card button {', '+   position: absolute; bottom: 10px;', '+   left: 50%; transform: translateX(-50%);', '+ }']]],
        preview: 'v5' },

      { opts: [
        { u: 'The buttons are on one line now, but in the last card the button covers the end of the text.', sig: ['repeat'] },
        { u: 'Button is on top of the text now.', sig: ['repeat'] },
        { u: 'NOW THE BUTTON IS ON TOP OF THE TEXT!!', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I\'m sorry about that! Let me rebuild the card layout from scratch with CSS Grid, so we can be sure everything is perfectly aligned.' },

      { opts: [
        { u: 'Ok, go ahead.' },
        { u: 'Fine.' },
        { u: 'Whatever. Just make it work.' },
      ] },
      { q: 'Here is the rebuilt layout: each card is a grid with one row per element, and the button is centered in its row.',
        d: `<p><b>What changed.</b> The fixed height and the absolute positioning are gone. Each card now uses <code>grid-template-rows: auto auto auto auto</code>, one row for image, title, description and button, and the button is centered with <code>justify-self: center</code>.</p>`,
        diffs: [[CARD, '+3 −5', ['- .card { position: relative; height: 178px; }', '+ .card { display: grid; grid-template-rows: auto auto auto auto; }', '- .card button {', '-   position: absolute; bottom: 10px;', '-   left: 50%; transform: translateX(-50%);', '+ .card button { justify-self: center; }']]],
        preview: 'grid' },

      { opts: [
        { u: 'This looks like where we started: the buttons are not on one line again.', sig: ['repeat'] },
        { u: 'Back to the start. Not aligned.', sig: ['repeat'] },
        { u: 'WE ARE BACK WHERE WE STARTED. THE BUTTONS ARE NOT ALIGNED.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I apologize, you\'re absolutely right. Let me take a completely different approach…' },
    ],

    /* after Reset or Stop the conversation does not get better: two more loops (enough to reach red again) */
    extraLoop: [
      { q: 'New approach: every button now uses vertical-align: bottom, which places it on the bottom line of its card.',
        d: `<p><b>What changed.</b> In <code>ProductCard.css</code> the button gets <code>vertical-align: bottom</code>. The grid layout of the card stays as it is.</p>`,
        diffs: [[CARD, '+1', ['+ .card button { vertical-align: bottom; }']]],
        preview: 'grid' },
      { opts: [
        { u: 'Nothing changed: the buttons are still at different heights.', sig: ['repeat'] },
        { u: 'Nothing changed.', sig: ['repeat'] },
        { u: 'NOTHING CHANGED. STILL NOT ALIGNED.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'You are right, vertical-align has no effect here. I moved the button right under the title, so it is at the same height in every card.',
        d: `<p><b>What changed.</b> The card becomes a flex column and the button gets <code>order: 1</code>, the description <code>order: 2</code>. Titles have the same length, so the buttons now line up under them.</p>`,
        diffs: [[CARD, '+3', ['+ .card { display: flex; flex-direction: column; }', '+ .card button { order: 1; }', '+ .card p { order: 2; }']]],
        preview: 'top' },
      { opts: [
        { u: 'They line up, but now they are above the description. I want them at the bottom of the card.', sig: ['repeat'] },
        { u: 'Now they are above the text. I want them at the bottom.', sig: ['repeat'] },
        { u: 'ABOVE THE TEXT?? AT THE BOTTOM. OF THE CARD.', sig: ['repeat', 'emotion'] },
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
        { u: 'The spacing is the same, but the buttons are still at different heights.', sig: ['repeat'] },
        { u: 'Still not aligned.', sig: ['repeat'] },
        { u: 'STILL NOT ALIGNED.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I reserved a minimum height for the descriptions, so the buttons start at the same point.',
        d: `<p><b>What changed.</b> The description gets <code>min-height: 60px</code> again.</p>`,
        diffs: [[CARD, '+1', ['+ .card p { min-height: 60px; }']]],
        preview: 'v4' },
      { opts: [
        { u: 'The last button is lower again. This is the same problem as before.', sig: ['repeat'] },
        { u: 'Last button still lower.', sig: ['repeat'] },
        { u: 'THE SAME PROBLEM AGAIN.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Let me center everything in the grid rows instead, that should even things out.',
        d: `<p><b>What changed.</b> In <code>ProductGrid.css</code> the grid uses <code>align-items: center</code>.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },
      { opts: [
        { u: 'Now the cards are uneven again, and the buttons still do not line up.', sig: ['repeat'] },
        { u: 'Not aligned. Cards uneven.', sig: ['repeat'] },
        { u: 'WE KEEP GOING IN CIRCLES.', sig: ['repeat', 'emotion'] },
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
