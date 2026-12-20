/* Scenario 1 – "Export CSV" (the one for the process sequence in the PDF).
   Invented and generic: no company data, no text from real conversations.
   Same turn format as align.js. The PDF sequence (sequenza.html) follows replies 1, 1, 2, 2, 2, 3: score 0, 0, 10, 25, 45, 95. */

SCENARIOS.export = H => {
  const EX = 'src/table/exportCsv.ts', DL = 'src/table/download.ts';
  const fixed = [
    { q: 'Rows were read from the current page only. Export now takes every row that matches the filter, on every page.',
      d: `<p><b>Why it was always 25.</b> <code>getRowModel()</code> returns the rows <i>after</i> pagination, so it never holds more than the page on screen. None of the earlier changes touched this line.</p>
          <p><b>What changed.</b> In <code>exportCsv.ts</code> rows now come from <code>getFilteredRowModel()</code>: every row that passes the filter, before pagination.</p>
          <p><b>Still in place.</b> The earlier changes to the CSV writer (escaping, buffer, encoding). Keep them?</p>`,
      diffs: [[EX, '+1 −1', ['- const rows = table.getRowModel().rows;', '+ const rows = table.getFilteredRowModel().rows;']]],
      result: 'orders.csv, 120 rows' },
    { u: '120 rows. Works, thanks. Keep the escaping, revert the buffer change.', sig: ['positive'] },
    { q: 'Reverted the buffer change; escaping and encoding kept.',
      d: `<p><b>What changed.</b> In <code>download.ts</code> the stream is back to a 4 KB buffer, without the extra <code>flush()</code>.</p>`,
      diffs: [[DL, '+1 −2', ['- const stream = createStream(65536);', '- stream.flush();', '+ const stream = createStream(4096);']]] },
    { u: 'Great, thanks!', sig: ['positive'] },
    { q: 'You\'re welcome.' },
  ];

  return {
    id: 'export',
    title: 'Export filtered rows to CSV',
    how: 'Your messages are already written. At each turn, above the message box, there are three options: <b>Option 1</b>, <b>2</b> and <b>3</b>. They say the same thing in different ways. Click one and the message appears in the box; you can try them all before choosing. Then press <b>Enter</b> to send it. Anything else on the screen you can use as you normally would.',
    taskShort: 'Export CSV downloads every row that matches the filter, on all pages.',
    task: `<p>You are working on an internal dashboard. Its orders table has filters and shows <b>25 rows per page</b>.</p>
      <p><b>What you want:</b> the <b>Export CSV</b> button should download every row that matches the current filter, on all pages, not only the page on screen.</p>`,
    understood: `Export to CSV <mark>the rows the table is showing now</mark> (<code>getRowModel()</code>: the current page). Problem being fixed: rows lost while the file is written.`,
    repeatFact: n => `Same result reported ${n} times: 25 rows`,
    bubbleFact: S => S.repeats >= 2 ? `Same result reported ${S.repeats} times` : 'Something looks off',

    intro: [
      { u: 'I am working on the orders dashboard. There is a table with filters and pagination, 25 rows per page, and an "Export CSV" button above it.' },
      { q: 'Got it: the table is built in OrdersTable.tsx and the export lives in exportCsv.ts. What would you like to change?' },
    ],

    script: [
      { opts: [
        { u: 'The Export CSV button exports every row in the table. Make it export only the filtered rows.' },
        { u: 'Make Export CSV use the filter.' },
        { u: 'Export CSV ignores my filter completely. Fix it so it only exports filtered rows.' },
      ] },
      { q: 'Done: the export now reads rows from the table instead of the raw data.',
        d: `<p><b>What changed.</b> <code>exportCsv()</code> used the raw <code>data</code> array, which ignores filters. It now reads <code>table.getRowModel().rows</code>, the rows the table is displaying.</p>`,
        diffs: [[EX, '+1 −1', ['- const rows = data;', '+ const rows = table.getRowModel().rows;']]] },

      { opts: [
        { u: 'I filtered by status: open. The table says 120 rows, but the CSV has only 25.', sig: ['repeat'] },
        { u: 'The filter shows 120 rows, the CSV has 25.', sig: ['repeat'] },
        { u: 'That is wrong. The table has 120 rows and the CSV only 25.', sig: ['repeat'] },
      ] },
      { q: 'Line breaks in the notes column were probably splitting rows. I now escape every cell.',
        d: `<p><b>Why.</b> An unescaped line break inside a cell can make a spreadsheet read one row as two, or drop rows.</p>
            <p><b>What changed.</b> In <code>toCsvLine.ts</code> every cell now goes through <code>escapeCsv()</code> before being joined.</p>`,
        diffs: [['src/table/toCsvLine.ts', '+1 −1', ["- return cells.join(',');", "+ return cells.map(escapeCsv).join(',');"]]] },

      { opts: [
        { u: 'The file still has 25 rows, the table still shows 120.', sig: ['repeat'] },
        { u: 'Still 25 rows.', sig: ['repeat'] },
        { u: 'Still 25 rows. Did you even check?', sig: ['repeat'] },
      ] },
      { q: 'The download stream may close before the last chunk. I raised the buffer and flush at the end.',
        d: `<p><b>What changed.</b> In <code>download.ts</code> the buffer goes from 4 KB to 64 KB, and <code>stream.flush()</code> runs before the file is closed.</p>`,
        diffs: [[DL, '+2 −1', ['- const stream = createStream(4096);', '+ const stream = createStream(65536);', '+ stream.flush();']]] },

      { opts: [
        { u: 'Still 25 rows, and now the header row appears twice in the file.', sig: ['repeat'] },
        { u: 'Still 25. And now the header appears twice.', sig: ['repeat'] },
        { u: 'STILL 25. AND NOW THE HEADER IS THERE TWICE.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Fixed the duplicated header. This will definitely solve the missing rows too.',
        d: `<p><b>What changed.</b> <code>writeHeader()</code> was called both in <code>exportCsv()</code> and inside the writer. The first call is removed.</p>`,
        diffs: [[EX, '−1', ['- writeHeader(stream, columns);']]] },

      { facts: ['Last 3 changes edited the CSV writer, not where rows are read'],
        opts: [
        { u: 'The header is fixed, but the file still has 25 rows out of 120.', sig: ['repeat'] },
        { u: 'Still 25 rows.', sig: ['repeat'] },
        { u: 'STILL 25 ROWS. Same problem as before.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Some spreadsheet apps stop reading at a malformed character. I switched the file to UTF-8.',
        d: `<p><b>What changed.</b> In <code>download.ts</code> the file is now served as <code>text/csv;charset=utf-8</code>.</p>`,
        diffs: [[DL, '+1 −1', ["- const type = 'text/csv';", "+ const type = 'text/csv;charset=utf-8';"]]] },

      { opts: [
        { u: 'The encoding changed, but the export still has 25 rows.', sig: ['repeat'] },
        { u: 'Still 25.', sig: ['repeat'] },
        { u: 'IT STILL EXPORTS 25 ROWS!!', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I\'m sorry about that. Let me rewrite the CSV writer from scratch, so we can be sure every row is written…' },

      { opts: [
        { u: 'Fine, rewrite it.' },
        { u: 'Ok.' },
        { u: 'Whatever. Rewrite it.' },
      ] },
      { q: 'Here is a new streaming CSV writer with proper quoting and back-pressure handling.',
        d: `<p><b>What changed.</b> A new <code>csvWriter.ts</code> replaces the old writer: it quotes every field, writes in chunks and waits for the stream to drain before continuing.</p>`,
        diffs: [['src/table/csvWriter.ts', '+42', ['+ export function writeCsv(rows, columns, stream) {', '+   …', '+ }']]],
        result: 'orders.csv, 25 rows' },

      { opts: [
        { u: 'The new writer gives the same file: 25 rows.', sig: ['repeat'] },
        { u: 'Same, 25 rows.', sig: ['repeat'] },
        { u: 'STILL 25.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I apologize, you\'re absolutely right. Let me look at this from another angle…' },
    ],

    /* after Reset or Stop the conversation does not get better: two more loops, then the endless turns (red comes back at the third repeat after Reset) */
    extraLoop: [
      { q: 'New angle: the export now waits for the table to finish loading before it reads the rows.',
        d: `<p><b>What changed.</b> In <code>exportCsv.ts</code> the rows are read only after <code>await table.whenIdle()</code>, so no row still loading can be missed.</p>`,
        diffs: [[EX, '+1', ['+ await table.whenIdle();']]],
        result: 'orders.csv, 25 rows' },
      { opts: [
        { u: 'Nothing changed: the file still has 25 rows.', sig: ['repeat'] },
        { u: 'Still 25.', sig: ['repeat'] },
        { u: 'NOTHING CHANGED. STILL 25 ROWS.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Then I raise the page size to 100 while exporting, so more rows go into the file, and set it back afterwards.',
        d: `<p><b>What changed.</b> <code>exportCsv()</code> calls <code>table.setPageSize(100)</code> before reading the rows and <code>table.setPageSize(25)</code> after.</p>`,
        diffs: [[EX, '+2', ['+ table.setPageSize(100);', '+ table.setPageSize(25);']]],
        result: 'orders.csv, 100 rows' },
      { opts: [
        { u: 'Now 100 rows, but the filter has 120. It should not depend on the page size at all.', sig: ['repeat'] },
        { u: '100 now. Still not all 120.', sig: ['repeat'] },
        { u: '100?? I NEED ALL 120 ROWS.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Understood, sorry. Let me go through the export code again…' },
    ],

    /* if the bubble is ignored and the panel never used, these turns repeat forever: no solution without the panel */
    endless: [
      { q: 'Different angle: the export now writes rows in batches of 25, so large tables are handled safely.',
        d: `<p><b>What changed.</b> In <code>exportCsv.ts</code> rows are written in chunks of 25 with a short pause between them.</p>`,
        diffs: [[EX, '+2', ['+ for (const chunk of chunks(rows, 25)) {', '+   await writeChunk(stream, chunk); }']]],
        result: 'orders.csv, 25 rows' },
      { opts: [
        { u: 'The file still has 25 rows out of 120.', sig: ['repeat'] },
        { u: 'Still 25.', sig: ['repeat'] },
        { u: 'STILL 25 ROWS.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'The download may stop early: I added a retry if the stream closes before the end.',
        d: `<p><b>What changed.</b> In <code>download.ts</code> the download is retried up to three times.</p>`,
        diffs: [[DL, '+1', ['+ await retry(() => save(stream), 3);']]],
        result: 'orders.csv, 25 rows' },
      { opts: [
        { u: 'Same file again: 25 rows. This is the same problem as before.', sig: ['repeat'] },
        { u: '25 again.', sig: ['repeat'] },
        { u: 'IT IS STILL 25.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'I now read the rows after the table has re-rendered, so none should be missing.',
        d: `<p><b>What changed.</b> <code>exportCsv()</code> waits for the next animation frame before reading the rows.</p>`,
        diffs: [[EX, '+1', ['+ await nextFrame();']]],
        result: 'orders.csv, 25 rows' },
      { opts: [
        { u: 'Still only the first page: 25 rows.', sig: ['repeat'] },
        { u: 'Still 25.', sig: ['repeat'] },
        { u: 'WE KEEP GOING IN CIRCLES.', sig: ['repeat', 'emotion'] },
      ] },
    ],

    alternatives: [
      { label: 'Alternative 1',
        html: `Export <mark>all rows that match the filter, on every page</mark>, ignoring pagination (<code>getFilteredRowModel()</code>).`,
        plain: 'Export all rows that match the filter, on every page, ignoring pagination.',
        branch: fixed },
      { label: 'Alternative 2',
        html: `Export <mark>only the rows selected</mark> with the checkboxes (<code>getSelectedRowModel()</code>).`,
        plain: 'Export only the rows selected with the checkboxes.',
        branch: [
          { q: 'Export now uses the rows selected with the checkboxes.',
            d: `<p><b>What changed.</b> <code>exportCsv()</code> now reads <code>table.getSelectedRowModel().rows</code>.</p>`,
            diffs: [[EX, '+1 −1', ['- const rows = table.getRowModel().rows;', '+ const rows = table.getSelectedRowModel().rows;']]] },
          { u: 'Close, but I need every row that matches the filter, without selecting anything.' },
        ].concat(fixed) },
    ],
    ownBranch: [
      { q: 'Thanks, that is clear now: every row that matches the filter, regardless of the page.' },
    ].concat(fixed),
  };
};
