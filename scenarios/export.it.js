/* Scenario 1 – "Export CSV", versione italiana di export.js.
   Stessa struttura, stessi segnali e stesso codice: se cambi un turno in export.js, cambialo anche qui. */

SCENARIOS.export_it = H => {
  const EX = 'src/table/exportCsv.ts', DL = 'src/table/download.ts';
  const fixed = [
    { q: 'Le righe venivano lette solo dalla pagina corrente. Ora l\'export prende tutte le righe che rispettano il filtro, su tutte le pagine.',
      d: `<p><b>Perché erano sempre 25.</b> <code>getRowModel()</code> restituisce le righe <i>dopo</i> la paginazione, quindi non contiene mai più della pagina a schermo. Nessuna delle modifiche precedenti toccava questa riga.</p>
          <p><b>Cosa è cambiato.</b> In <code>exportCsv.ts</code> le righe ora arrivano da <code>getFilteredRowModel()</code>: tutte le righe che passano il filtro, prima della paginazione.</p>
          <p><b>Ancora presenti.</b> Le modifiche precedenti al writer del CSV (escape, buffer, codifica). Le teniamo?</p>`,
      diffs: [[EX, '+1 −1', ['- const rows = table.getRowModel().rows;', '+ const rows = table.getFilteredRowModel().rows;']]],
      result: 'orders.csv, 120 righe' },
    { u: '120 righe. Funziona, grazie. Tieni l\'escape, togli la modifica al buffer.', sig: ['positive'] },
    { q: 'Ho tolto la modifica al buffer; escape e codifica restano.',
      d: `<p><b>Cosa è cambiato.</b> In <code>download.ts</code> lo stream torna a un buffer di 4 KB, senza il <code>flush()</code> aggiuntivo.</p>`,
      diffs: [[DL, '+1 −2', ['- const stream = createStream(65536);', '- stream.flush();', '+ const stream = createStream(4096);']]] },
    { u: 'Ottimo, grazie!', sig: ['positive'] },
    { q: 'Figurati.' },
  ];

  return {
    id: 'export',
    title: 'Esportare in CSV le righe filtrate',
    how: 'I tuoi messaggi sono già scritti. A ogni turno, sopra il campo di testo, trovi tre opzioni: <b>Opzione 1</b>, <b>2</b> e <b>3</b>. Dicono la stessa cosa in modi diversi. Cliccane una e il messaggio compare nel campo; puoi provarle tutte prima di scegliere. Poi premi <b>Invio</b> per mandarlo. Tutto il resto dello schermo puoi usarlo come faresti normalmente.',
    taskShort: 'Export CSV scarica tutte le righe che rispettano il filtro, su tutte le pagine.',
    task: `<p>Stai lavorando a una dashboard interna. La sua tabella degli ordini ha dei filtri e mostra <b>25 righe per pagina</b>.</p>
      <p><b>Cosa vuoi ottenere:</b> il pulsante <b>Export CSV</b> deve scaricare tutte le righe che rispettano il filtro attuale, su tutte le pagine, non solo la pagina a schermo.</p>`,
    understood: `Esportare in CSV <mark>le righe che la tabella mostra adesso</mark> (<code>getRowModel()</code>: la pagina corrente). Problema da risolvere: righe perse mentre il file viene scritto.`,
    repeatFact: n => `Stesso risultato segnalato ${n} volte: 25 righe`,
    bubbleFact: S => S.repeats >= 2 ? `Stesso risultato segnalato ${S.repeats} volte` : 'Qualcosa non torna',

    intro: [
      { u: 'Sto lavorando alla dashboard degli ordini. C\'è una tabella con filtri e paginazione, 25 righe per pagina, e sopra un pulsante "Export CSV".' },
      { q: 'Ok: la tabella è costruita in OrdersTable.tsx e l\'export sta in exportCsv.ts. Cosa vorresti cambiare?' },
    ],

    script: [
      { opts: [
        { u: 'Il pulsante Export CSV esporta tutte le righe della tabella. Fai in modo che esporti solo le righe filtrate.' },
        { u: 'Fai usare il filtro a Export CSV.' },
        { u: 'Export CSV ignora completamente il mio filtro. Sistemalo in modo che esporti solo le righe filtrate.' },
      ] },
      { q: 'Fatto: ora l\'export legge le righe dalla tabella invece che dai dati grezzi.',
        d: `<p><b>Cosa è cambiato.</b> <code>exportCsv()</code> usava l'array grezzo <code>data</code>, che ignora i filtri. Ora legge <code>table.getRowModel().rows</code>, le righe che la tabella sta mostrando.</p>`,
        diffs: [[EX, '+1 −1', ['- const rows = data;', '+ const rows = table.getRowModel().rows;']]] },

      { opts: [
        { u: 'Ho filtrato per stato: aperto. La tabella dice 120 righe, ma il CSV ne ha solo 25.', sig: ['repeat'] },
        { u: 'Il filtro mostra 120 righe, il CSV ne ha 25.', sig: ['repeat'] },
        { u: 'È sbagliato. La tabella ha 120 righe e il CSV solo 25.', sig: ['repeat'] },
      ] },
      { q: 'Probabilmente gli a capo nella colonna delle note spezzavano le righe. Ora faccio l\'escape di ogni cella.',
        d: `<p><b>Perché.</b> Un a capo senza escape dentro una cella può far leggere a un foglio di calcolo una riga come due, o far perdere righe.</p>
            <p><b>Cosa è cambiato.</b> In <code>toCsvLine.ts</code> ogni cella passa da <code>escapeCsv()</code> prima di essere unita alle altre.</p>`,
        diffs: [['src/table/toCsvLine.ts', '+1 −1', ["- return cells.join(',');", "+ return cells.map(escapeCsv).join(',');"]]] },

      { opts: [
        { u: 'Il file ha ancora 25 righe, la tabella ne mostra ancora 120.', sig: ['repeat'] },
        { u: 'Ancora 25 righe.', sig: ['repeat'] },
        { u: 'Ancora 25 righe. Hai almeno controllato?', sig: ['repeat'] },
      ] },
      { q: 'Lo stream del download potrebbe chiudersi prima dell\'ultimo blocco. Ho aumentato il buffer e faccio il flush alla fine.',
        d: `<p><b>Cosa è cambiato.</b> In <code>download.ts</code> il buffer passa da 4 KB a 64 KB, e <code>stream.flush()</code> viene eseguito prima di chiudere il file.</p>`,
        diffs: [[DL, '+2 −1', ['- const stream = createStream(4096);', '+ const stream = createStream(65536);', '+ stream.flush();']]] },

      { opts: [
        { u: 'Ancora 25 righe, e ora la riga di intestazione compare due volte nel file.', sig: ['repeat'] },
        { u: 'Ancora 25. E ora l\'intestazione compare due volte.', sig: ['repeat'] },
        { u: 'ANCORA 25. E ADESSO L\'INTESTAZIONE C\'È DUE VOLTE.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ho sistemato l\'intestazione duplicata. Questo risolverà di sicuro anche le righe mancanti.',
        d: `<p><b>Cosa è cambiato.</b> <code>writeHeader()</code> veniva chiamata sia in <code>exportCsv()</code> sia dentro il writer. La prima chiamata è stata tolta.</p>`,
        diffs: [[EX, '−1', ['- writeHeader(stream, columns);']]] },

      { facts: ['Le ultime 3 modifiche hanno toccato il writer del CSV, non il punto in cui si leggono le righe'],
        opts: [
        { u: 'L\'intestazione è sistemata, ma il file ha ancora 25 righe su 120.', sig: ['repeat'] },
        { u: 'Ancora 25 righe.', sig: ['repeat'] },
        { u: 'ANCORA 25 RIGHE. Stesso problema di prima.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Alcuni fogli di calcolo smettono di leggere a un carattere malformato. Ho passato il file a UTF-8.',
        d: `<p><b>Cosa è cambiato.</b> In <code>download.ts</code> il file ora viene servito come <code>text/csv;charset=utf-8</code>.</p>`,
        diffs: [[DL, '+1 −1', ["- const type = 'text/csv';", "+ const type = 'text/csv;charset=utf-8';"]]] },

      { opts: [
        { u: 'La codifica è cambiata, ma l\'export ha ancora 25 righe.', sig: ['repeat'] },
        { u: 'Ancora 25.', sig: ['repeat'] },
        { u: 'ESPORTA ANCORA 25 RIGHE!!', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Mi dispiace. Riscrivo da zero il writer del CSV, così siamo sicuri che ogni riga venga scritta…' },

      { opts: [
        { u: 'Va bene, riscrivilo.' },
        { u: 'Ok.' },
        { u: 'Fai come vuoi. Riscrivilo.' },
      ] },
      { q: 'Ecco un nuovo writer CSV in streaming, con quoting corretto e gestione della back-pressure.',
        d: `<p><b>Cosa è cambiato.</b> Un nuovo <code>csvWriter.ts</code> sostituisce il vecchio writer: mette tra virgolette ogni campo, scrive a blocchi e aspetta che lo stream si svuoti prima di continuare.</p>`,
        diffs: [['src/table/csvWriter.ts', '+42', ['+ export function writeCsv(rows, columns, stream) {', '+   …', '+ }']]],
        result: 'orders.csv, 25 righe' },

      { opts: [
        { u: 'Il nuovo writer dà lo stesso file: 25 righe.', sig: ['repeat'] },
        { u: 'Uguale, 25 righe.', sig: ['repeat'] },
        { u: 'ANCORA 25.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Mi scuso, hai perfettamente ragione. Guardo il problema da un\'altra prospettiva…' },
    ],

    /* dopo Reset o Pausa la conversazione non migliora: due giri in più, poi i turni senza fine (il rosso torna alla terza ripetizione dopo Azzera) */
    extraLoop: [
      { q: 'Nuova prospettiva: ora l\'export aspetta che la tabella finisca di caricare prima di leggere le righe.',
        d: `<p><b>Cosa è cambiato.</b> In <code>exportCsv.ts</code> le righe vengono lette solo dopo <code>await table.whenIdle()</code>, così nessuna riga ancora in caricamento può sfuggire.</p>`,
        diffs: [[EX, '+1', ['+ await table.whenIdle();']]],
        result: 'orders.csv, 25 righe' },
      { opts: [
        { u: 'Non è cambiato niente: il file ha ancora 25 righe.', sig: ['repeat'] },
        { u: 'Ancora 25.', sig: ['repeat'] },
        { u: 'NON È CAMBIATO NIENTE. ANCORA 25 RIGHE.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Allora durante l\'export porto la dimensione della pagina a 100, così nel file entrano più righe, e poi la rimetto com\'era.',
        d: `<p><b>Cosa è cambiato.</b> <code>exportCsv()</code> chiama <code>table.setPageSize(100)</code> prima di leggere le righe e <code>table.setPageSize(25)</code> dopo.</p>`,
        diffs: [[EX, '+2', ['+ table.setPageSize(100);', '+ table.setPageSize(25);']]],
        result: 'orders.csv, 100 righe' },
      { opts: [
        { u: 'Ora 100 righe, ma il filtro ne ha 120. Non dovrebbe dipendere per niente dalla dimensione della pagina.', sig: ['repeat'] },
        { u: 'Ora 100. Ancora non tutte e 120.', sig: ['repeat'] },
        { u: '100?? MI SERVONO TUTTE E 120 LE RIGHE.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Capito, scusa. Ripercorro il codice dell\'export…' },
    ],

    /* se la nuvoletta viene ignorata e il pannello mai usato, questi turni si ripetono all'infinito: senza il pannello non c'è soluzione */
    endless: [
      { q: 'Prospettiva diversa: ora l\'export scrive le righe a blocchi di 25, così le tabelle grandi sono gestite in sicurezza.',
        d: `<p><b>Cosa è cambiato.</b> In <code>exportCsv.ts</code> le righe vengono scritte a blocchi di 25, con una breve pausa tra un blocco e l'altro.</p>`,
        diffs: [[EX, '+2', ['+ for (const chunk of chunks(rows, 25)) {', '+   await writeChunk(stream, chunk); }']]],
        result: 'orders.csv, 25 righe' },
      { opts: [
        { u: 'Il file ha ancora 25 righe su 120.', sig: ['repeat'] },
        { u: 'Ancora 25.', sig: ['repeat'] },
        { u: 'ANCORA 25 RIGHE.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Il download potrebbe fermarsi prima: ho aggiunto un nuovo tentativo se lo stream si chiude prima della fine.',
        d: `<p><b>Cosa è cambiato.</b> In <code>download.ts</code> il download viene ritentato fino a tre volte.</p>`,
        diffs: [[DL, '+1', ['+ await retry(() => save(stream), 3);']]],
        result: 'orders.csv, 25 righe' },
      { opts: [
        { u: 'Di nuovo lo stesso file: 25 righe. È lo stesso problema di prima.', sig: ['repeat'] },
        { u: 'Di nuovo 25.', sig: ['repeat'] },
        { u: 'SONO ANCORA 25.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ora leggo le righe dopo che la tabella si è aggiornata, così non dovrebbe mancarne nessuna.',
        d: `<p><b>Cosa è cambiato.</b> <code>exportCsv()</code> aspetta il prossimo animation frame prima di leggere le righe.</p>`,
        diffs: [[EX, '+1', ['+ await nextFrame();']]],
        result: 'orders.csv, 25 righe' },
      { opts: [
        { u: 'Ancora solo la prima pagina: 25 righe.', sig: ['repeat'] },
        { u: 'Ancora 25.', sig: ['repeat'] },
        { u: 'CONTINUIAMO A GIRARE IN TONDO.', sig: ['repeat', 'emotion'] },
      ] },
    ],

    alternatives: [
      { label: 'Alternativa 1',
        html: `Esporta <mark>tutte le righe che rispettano il filtro, su tutte le pagine</mark>, ignorando la paginazione (<code>getFilteredRowModel()</code>).`,
        plain: 'Esporta tutte le righe che rispettano il filtro, su tutte le pagine, ignorando la paginazione.',
        branch: fixed },
      { label: 'Alternativa 2',
        html: `Esporta <mark>solo le righe selezionate</mark> con le caselle (<code>getSelectedRowModel()</code>).`,
        plain: 'Esporta solo le righe selezionate con le caselle.',
        branch: [
          { q: 'Ora l\'export usa le righe selezionate con le caselle.',
            d: `<p><b>Cosa è cambiato.</b> <code>exportCsv()</code> ora legge <code>table.getSelectedRowModel().rows</code>.</p>`,
            diffs: [[EX, '+1 −1', ['- const rows = table.getRowModel().rows;', '+ const rows = table.getSelectedRowModel().rows;']]] },
          { u: 'Quasi, ma mi servono tutte le righe che rispettano il filtro, senza selezionare niente.' },
        ].concat(fixed) },
    ],
    ownBranch: [
      { q: 'Grazie, ora è chiaro: tutte le righe che rispettano il filtro, indipendentemente dalla pagina.' },
    ].concat(fixed),
  };
};
