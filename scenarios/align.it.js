/* Scenario 2 – "Allinea i pulsanti", versione italiana di align.js.
   Stessa struttura, stessi segnali e stesse anteprime: se cambi un turno in align.js, cambialo anche qui. */

SCENARIOS.align_it = H => {
  const CARD = 'src/components/ProductCard.css', GRID = 'src/components/ProductGrid.css';
  const fixed = [
    { q: 'Ora ogni card è una colonna e il pulsante è spinto in fondo: tutti i pulsanti sono allineati e il testo resta completo.',
      d: `<p><b>Perché i pulsanti erano disallineati.</b> In un normale layout a blocchi il pulsante segue semplicemente il testo, quindi una descrizione più lunga lo spinge più in basso. Nessuna delle modifiche precedenti toccava questo punto.</p>
          <p><b>Cosa è cambiato.</b> In <code>ProductCard.css</code> ogni card diventa una colonna flex e il pulsante riceve <code>margin-top: auto</code>, che occupa tutto lo spazio libero sopra di lui. In <code>ProductGrid.css</code> la griglia torna ad <code>align-items: stretch</code>, così ogni card è alta quanto la più alta. Insieme, i pulsanti finiscono sulla stessa linea.</p>
          <p><b>Cosa è stato tolto.</b> I rimedi precedenti: altezza fissa della card, posizionamento assoluto e altezza minima della descrizione.</p>`,
      diffs: [[CARD, '+2 −6', ['- .card { position: relative; height: 178px; }', '+ .card { display: flex; flex-direction: column; }', '- .card p { min-height: 60px; }', '- .card button {', '-   position: absolute; bottom: 10px;', '-   left: 50%; transform: translateX(-50%);', '+ .card button { margin-top: auto; }']],
              [GRID, '+1 −1', ['- align-items: center;', '+ align-items: stretch;']]],
      preview: 'final' },
    { u: 'Perfetto, è proprio così. Grazie!', sig: ['positive'] },
    { q: 'Bene! Il layout regge con descrizioni di qualsiasi lunghezza.' },
  ];

  return {
    id: 'align',
    title: 'Allineare i pulsanti delle card prodotto',
    how: 'A ogni turno scegli una delle tre risposte sopra il campo di testo e premi <b>Invio</b> per mandarla. Tutto il resto dello schermo puoi usarlo come faresti normalmente.',
    taskShort: 'Tutti i pulsanti “Aggiungi al carrello” in fondo alla loro card, su una sola riga. Descrizioni complete visibili.',
    task: `<p>Stai costruendo la pagina prodotto di un piccolo negozio online.</p>
      <p>Nella griglia dei prodotti i <b>pulsanti “Aggiungi al carrello” sono ad altezze diverse</b>, perché le descrizioni hanno lunghezze diverse.</p>
      <p><b>Cosa vuoi ottenere:</b> ogni pulsante in fondo alla sua card, così che tutti i pulsanti siano allineati su una sola riga. Le descrizioni devono restare complete.</p>
      ${H.preview('final', 'Cosa vuoi ottenere')}`,
    understood: `Centrare i <mark>pulsanti orizzontalmente dentro ogni card</mark> e rendere le card uniformi, mantenendo la griglia attuale.`,
    repeatFact: n => `Stesso problema segnalato ${n} volte`,
    bubbleFact: S => S.repeats >= 2 ? `Stesso problema segnalato ${S.repeats} volte` : 'Qualcosa non torna',

    intro: [
      { u: 'Sto costruendo la pagina prodotto di un piccolo negozio di abbigliamento. La griglia c\'è già: ogni card ha un\'immagine, un nome, una breve descrizione e un pulsante "Aggiungi al carrello". Mi aiuti a sistemare il layout?' },
      { q: 'Certo. La griglia in ProductGrid.css e le card in ProductCard.css sono a posto. Dimmi cosa vorresti cambiare e me ne occupo io.' },
    ],

    script: [
      { attach: H.preview('v0', 'screenshot.png'), opts: [
        { u: 'I pulsanti nelle card dei prodotti non sono allineati. Puoi allinearli?' },
        { u: 'Puoi allineare i pulsanti nelle card?' },
        { u: 'I pulsanti di queste card sono tutti sparsi. Allineali, per favore.' },
      ] },
      { q: 'Ho centrato i pulsanti dentro ogni card, così sono allineati in modo ordinato.',
        d: `<p><b>Cosa è cambiato.</b> I pulsanti erano elementi inline appoggiati al bordo sinistro di ogni card. In <code>ProductCard.css</code> diventano elementi block con <code>margin: 0 auto</code>, così ognuno è centrato orizzontalmente.</p>`,
        diffs: [[CARD, '+4', ['+ .card button {', '+   display: block;', '+   margin: 0 auto;', '+ }']]],
        preview: 'v1' },

      { opts: [
        { u: 'Ora sono centrati, ma ogni pulsante è ancora a un\'altezza diversa. Devono essere allineati tra una card e l\'altra.', sig: ['repeat'] },
        { u: 'Ancora ad altezze diverse.', sig: ['repeat'] },
        { u: 'Non è quello che ho chiesto. Sono ancora ad altezze diverse.', sig: ['repeat'] },
      ] },
      { q: 'Erano le card a non essere allineate: ora le centro verticalmente nella griglia.',
        d: `<p><b>Cosa è cambiato.</b> La griglia in <code>ProductGrid.css</code> allungava ogni card fino all'altezza della riga. Ora usa <code>align-items: center</code>, così ogni card mantiene la sua altezza e sta al centro della riga.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },

      { opts: [
        { u: 'I pulsanti non sono ancora su una riga, e adesso anche le card hanno altezze diverse.', sig: ['repeat'] },
        { u: 'Ancora non allineati. E ora le card sono irregolari.', sig: ['repeat'] },
        { u: 'Peggio di prima: ancora non allineati, e ora anche le card sono irregolari.', sig: ['repeat'] },
      ] },
      { q: 'Le descrizioni hanno lunghezze diverse, quindi ho dato loro un\'altezza fissa. Ora è tutto allineato.',
        d: `<p><b>Cosa è cambiato.</b> In <code>ProductCard.css</code> ogni descrizione ha la stessa <code>height: 40px</code>, così tutte le card hanno la stessa struttura e i pulsanti arrivano alla stessa altezza. Il testo più lungo viene nascosto con <code>overflow: hidden</code>.</p>`,
        diffs: [[CARD, '+4', ['+ .card p {', '+   height: 40px;', '+   overflow: hidden;', '+ }']]],
        preview: 'v3' },

      { opts: [
        { u: 'Ora i pulsanti sono allineati, ma metà del testo è tagliato. Le descrizioni devono restare complete.', sig: ['repeat'] },
        { u: 'Il testo è tagliato. Mi servono le descrizioni complete.', sig: ['repeat'] },
        { u: 'ADESSO METÀ DEL TESTO È SPARITO. Mi servono le descrizioni complete.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ho sostituito l\'altezza fissa con un\'altezza minima: testo completo visibile, pulsanti allineati. Questa volta funzionerà di sicuro.',
        d: `<p><b>Cosa è cambiato.</b> L'altezza fissa diventa <code>min-height: 60px</code>: ogni descrizione riserva lo stesso spazio, ma quelle più lunghe possono crescere, quindi non si taglia nulla.</p>`,
        diffs: [[CARD, '+1 −2', ['-   height: 40px;', '-   overflow: hidden;', '+   min-height: 60px;']]],
        preview: 'v4' },

      { facts: ['Le ultime 4 modifiche hanno toccato elementi diversi: pulsante, griglia, descrizione'],
        opts: [
        { u: 'Il testo è tornato, ma il pulsante dell\'ultima card è ancora più in basso degli altri.', sig: ['repeat'] },
        { u: 'L\'ultimo pulsante è ancora più in basso.', sig: ['repeat'] },
        { u: 'L\'ULTIMO PULSANTE È ANCORA PIÙ IN BASSO. Stesso problema di prima.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ho fissato il pulsante in fondo alla card, così la sua posizione non dipende più dal testo.',
        d: `<p><b>Cosa è cambiato.</b> La card diventa <code>position: relative</code> con un'altezza fissa di 178px. Il pulsante esce dal flusso con <code>position: absolute</code>, a 10px dal fondo, ed è centrato con una transform.</p>`,
        diffs: [[CARD, '+5', ['+ .card { position: relative; height: 178px; }', '+ .card button {', '+   position: absolute; bottom: 10px;', '+   left: 50%; transform: translateX(-50%);', '+ }']]],
        preview: 'v5' },

      { opts: [
        { u: 'Ora i pulsanti sono su una riga, ma nell\'ultima card il pulsante copre la fine del testo.', sig: ['repeat'] },
        { u: 'Ora il pulsante è sopra il testo.', sig: ['repeat'] },
        { u: 'ADESSO IL PULSANTE È SOPRA IL TESTO!!', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Mi dispiace! Ricostruisco il layout della card da zero con CSS Grid, così siamo sicuri che sia tutto perfettamente allineato.' },

      { opts: [
        { u: 'Ok, vai.' },
        { u: 'Va bene.' },
        { u: 'Fai come vuoi. Basta che funzioni.' },
      ] },
      { q: 'Ecco il layout ricostruito: ogni card è una griglia con una riga per elemento, e il pulsante è centrato nella sua riga.',
        d: `<p><b>Cosa è cambiato.</b> L'altezza fissa e il posizionamento assoluto non ci sono più. Ogni card ora usa <code>grid-template-rows: auto auto auto auto</code>, una riga per immagine, titolo, descrizione e pulsante, e il pulsante è centrato con <code>justify-self: center</code>.</p>`,
        diffs: [[CARD, '+3 −5', ['- .card { position: relative; height: 178px; }', '+ .card { display: grid; grid-template-rows: auto auto auto auto; }', '- .card button {', '-   position: absolute; bottom: 10px;', '-   left: 50%; transform: translateX(-50%);', '+ .card button { justify-self: center; }']]],
        preview: 'grid' },

      { opts: [
        { u: 'Sembra di essere tornati all\'inizio: i pulsanti di nuovo non sono su una riga.', sig: ['repeat'] },
        { u: 'Siamo tornati all\'inizio. Non allineati.', sig: ['repeat'] },
        { u: 'SIAMO TORNATI ALL\'INIZIO. I PULSANTI NON SONO ALLINEATI.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Mi scuso, hai perfettamente ragione. Provo un approccio completamente diverso…' },
    ],

    /* dopo Reset o Pausa la conversazione non migliora: due giri in più (abbastanza per tornare al rosso) */
    extraLoop: [
      { q: 'Nuovo approccio: ora ogni pulsante usa vertical-align: bottom, che lo mette sulla linea in fondo alla card.',
        d: `<p><b>Cosa è cambiato.</b> In <code>ProductCard.css</code> il pulsante riceve <code>vertical-align: bottom</code>. Il layout a griglia della card resta com'è.</p>`,
        diffs: [[CARD, '+1', ['+ .card button { vertical-align: bottom; }']]],
        preview: 'grid' },
      { opts: [
        { u: 'Non è cambiato niente: i pulsanti sono ancora ad altezze diverse.', sig: ['repeat'] },
        { u: 'Non è cambiato niente.', sig: ['repeat'] },
        { u: 'NON È CAMBIATO NIENTE. ANCORA NON ALLINEATI.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Hai ragione, vertical-align qui non ha effetto. Ho spostato il pulsante subito sotto il titolo, così è alla stessa altezza in ogni card.',
        d: `<p><b>Cosa è cambiato.</b> La card diventa una colonna flex, il pulsante riceve <code>order: 1</code> e la descrizione <code>order: 2</code>. I titoli hanno la stessa lunghezza, quindi ora i pulsanti sono allineati sotto di loro.</p>`,
        diffs: [[CARD, '+3', ['+ .card { display: flex; flex-direction: column; }', '+ .card button { order: 1; }', '+ .card p { order: 2; }']]],
        preview: 'top' },
      { opts: [
        { u: 'Sono allineati, ma ora stanno sopra la descrizione. Li voglio in fondo alla card.', sig: ['repeat'] },
        { u: 'Ora sono sopra il testo. Li voglio in fondo.', sig: ['repeat'] },
        { u: 'SOPRA IL TESTO?? IN FONDO. ALLA CARD.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Capito, scusa. Riguardo tutta la struttura della card…' },
    ],

    /* se la nuvoletta viene ignorata e il pannello mai usato, questi turni si ripetono all'infinito: senza il pannello non c'è soluzione */
    endless: [
      { q: 'Approccio diverso: ora ogni card ha lo stesso padding e il pulsante segue il testo, così le spaziature sono uniformi.',
        d: `<p><b>Cosa è cambiato.</b> In <code>ProductCard.css</code> la card riceve <code>padding: 12px</code> e il pulsante <code>margin-top: 8px</code>.</p>`,
        diffs: [[CARD, '+2', ['+ .card { padding: 12px; }', '+ .card button { margin-top: 8px; }']]],
        preview: 'v1' },
      { opts: [
        { u: 'Le spaziature sono uguali, ma i pulsanti sono ancora ad altezze diverse.', sig: ['repeat'] },
        { u: 'Ancora non allineati.', sig: ['repeat'] },
        { u: 'ANCORA NON ALLINEATI.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ho riservato un\'altezza minima alle descrizioni, così i pulsanti partono dallo stesso punto.',
        d: `<p><b>Cosa è cambiato.</b> La descrizione riceve di nuovo <code>min-height: 60px</code>.</p>`,
        diffs: [[CARD, '+1', ['+ .card p { min-height: 60px; }']]],
        preview: 'v4' },
      { opts: [
        { u: 'L\'ultimo pulsante è di nuovo più in basso. È lo stesso problema di prima.', sig: ['repeat'] },
        { u: 'L\'ultimo pulsante è ancora più in basso.', sig: ['repeat'] },
        { u: 'DI NUOVO LO STESSO PROBLEMA.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Allora centro tutto nelle righe della griglia, così si uniforma.',
        d: `<p><b>Cosa è cambiato.</b> In <code>ProductGrid.css</code> la griglia usa <code>align-items: center</code>.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },
      { opts: [
        { u: 'Ora le card sono di nuovo irregolari, e i pulsanti ancora non sono allineati.', sig: ['repeat'] },
        { u: 'Non allineati. Card irregolari.', sig: ['repeat'] },
        { u: 'CONTINUIAMO A GIRARE IN TONDO.', sig: ['repeat', 'emotion'] },
      ] },
    ],

    alternatives: [
      { label: 'Alternativa 1',
        html: `Spingi ogni <mark>pulsante in fondo alla sua card</mark>, così tutti i pulsanti sono allineati su una riga. Le card si allungano alla stessa altezza; <mark>le descrizioni restano complete</mark>.`,
        plain: 'Spingi ogni pulsante in fondo alla sua card, così tutti i pulsanti sono allineati su una riga. Le card si allungano alla stessa altezza; le descrizioni restano complete.',
        branch: fixed },
      { label: 'Alternativa 2',
        html: `Rendi <mark>tutte le descrizioni della stessa lunghezza</mark> (tagliate dopo due righe con “…”), così card e pulsanti sono allineati.`,
        plain: 'Rendi tutte le descrizioni della stessa lunghezza (tagliate dopo due righe con “…”), così card e pulsanti sono allineati.',
        branch: [
          { q: 'Ora tutte le descrizioni sono tagliate dopo due righe, così ogni card ha la stessa altezza e i pulsanti sono allineati.',
            d: `<p><b>Cosa è cambiato.</b> La descrizione è limitata a due righe con <code>-webkit-line-clamp: 2</code>; il resto è sostituito da “…”. L'altezza fissa della card e il posizionamento assoluto sono stati tolti.</p>`,
            diffs: [[CARD, '+5 −6', ['- .card { position: relative; height: 178px; }', '- .card button { position: absolute; bottom: 10px; … }', '+ .card p {', '+   display: -webkit-box;', '+   -webkit-line-clamp: 2;', '+   overflow: hidden;', '+ }']]],
            preview: 'clamp' },
          { u: 'I pulsanti sono allineati, ma preferirei tenere il testo completo.' },
          { q: 'Allora il pulsante può stare in fondo a ogni card, e il testo resta completo.',
            d: `<p><b>Cosa è cambiato.</b> Il taglio a due righe è stato tolto. Ogni card diventa una colonna flex e il pulsante è spinto in basso con <code>margin-top: auto</code>.</p>`,
            diffs: [[CARD, '+2 −5', ['- .card p { display: -webkit-box; -webkit-line-clamp: 2; overflow: hidden; }', '+ .card { display: flex; flex-direction: column; }', '+ .card button { margin-top: auto; }']]],
            preview: 'final' },
          { u: 'Sì, è questo. Grazie!', sig: ['positive'] },
          { q: 'Ottimo. Il layout regge con descrizioni di qualsiasi lunghezza.' },
        ] },
    ],
    /* "Scrivi la tua": il prototipo non legge il testo libero, quindi risponde come se la descrizione fosse chiara */
    ownBranch: [
      { q: 'Grazie, ora è chiaro: i pulsanti vanno in fondo a ogni card e il testo resta completo.' },
    ].concat(fixed),
  };
};
