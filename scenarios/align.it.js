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
    how: 'I tuoi messaggi sono già scritti. A ogni turno, sopra il campo di testo, trovi tre opzioni: <b>Opzione 1</b>, <b>2</b> e <b>3</b>. Sono tre modi diversi di rispondere: notano cose diverse o chiedono cose diverse. Cliccane una e il messaggio compare nel campo; puoi provarle tutte prima di scegliere. Poi premi <b>Invio</b> per mandarlo. Tutto il resto dello schermo puoi usarlo come faresti normalmente.',
    taskShort: 'Tutti i pulsanti “Aggiungi al carrello” in fondo alla loro card, su una sola riga. Descrizioni complete visibili.',
    task: `<p>Stai costruendo la pagina prodotto di un piccolo negozio online.</p>
      <p>Nella griglia dei prodotti i <b>pulsanti “Aggiungi al carrello” sono ad altezze diverse</b>, perché le descrizioni hanno lunghezze diverse.</p>
      <p><b>Cosa vuoi ottenere:</b> ogni pulsante in fondo alla sua card, così che tutti i pulsanti siano allineati su una sola riga. Le descrizioni devono restare complete.</p>
      ${H.preview('final', 'Cosa vuoi ottenere')}`,
    understood: `Centrare i <mark>pulsanti orizzontalmente dentro ogni card</mark> e rendere le card uniformi, mantenendo la griglia attuale.`,
    repeatFact: n => `Stesso problema segnalato ${n} volte`,
    bubbleFact: S => S.repeats >= 2 ? `Stesso problema segnalato ${S.repeats} volte` : 'Qualcosa non torna',

    intro: [
      { u: 'Sto costruendo la pagina prodotto di un piccolo negozio di abbigliamento. La griglia c\'è già: ogni card ha un\'immagine, un nome, una breve descrizione e un pulsante "Aggiungi al carrello". Mi aiuti a sistemare il layout?', attach: H.preview('v0', 'screenshot.png') },
      { q: 'Certo. La griglia in ProductGrid.css e le card in ProductCard.css sono a posto. Dimmi cosa vorresti cambiare e me ne occupo io.' },
    ],

    script: [
      { opts: [
        { u: 'Ho guardato l\'anteprima della griglia: i pulsanti “Aggiungi al carrello” non sono allineati tra loro, ognuno sta in un punto diverso a seconda della card e il risultato sembra disordinato. Vorrei che fossero ordinati e coerenti in tutte e tre le card. Puoi metterli tutti al centro?' },
        { u: 'I pulsanti sono attaccati al bordo sinistro e sembrano storti rispetto all\'immagine sopra, che invece è centrata. Sistemali in modo che siano in linea con il resto della card.' },
        { u: 'Questi pulsanti sono messi a caso: uno più in basso, uno più in alto, e tutti appiccicati a sinistra. Così non si può pubblicare. Sistemali, per favore.' },
      ] },
      { q: 'Ho centrato i pulsanti dentro ogni card, così sono allineati in modo ordinato.',
        d: `<p><b>Cosa è cambiato.</b> I pulsanti erano elementi inline appoggiati al bordo sinistro di ogni card. In <code>ProductCard.css</code> diventano elementi block con <code>margin: 0 auto</code>, così ognuno è centrato orizzontalmente.</p>`,
        diffs: [[CARD, '+4', ['+ .card button {', '+   display: block;', '+   margin: 0 auto;', '+ }']]],
        preview: 'v1' },

      { opts: [
        { u: 'Ok, adesso ogni pulsante è al centro della sua card, ma non era questo che intendevo. Guardando le tre card una accanto all\'altra, i pulsanti sono ancora uno più su e uno più giù. Devono essere alla stessa altezza in tutte e tre le card.', sig: ['repeat'] },
        { u: 'Il problema non è dentro la card, è la riga. Se guardi la griglia intera, le tre card e i loro pulsanti non sono allineati tra loro. Sistema l\'allineamento della riga.', sig: ['repeat'] },
        { u: 'Non è quello che ho chiesto. Centrati dentro la card va bene, ma da una card all\'altra sono ancora uno più su e uno più giù. Mettili in fila.', sig: ['repeat'] },
      ] },
      { q: 'Erano le card a non essere allineate: ora le centro verticalmente nella griglia.',
        d: `<p><b>Cosa è cambiato.</b> La griglia in <code>ProductGrid.css</code> allungava ogni card fino all'altezza della riga. Ora usa <code>align-items: center</code>, così ogni card mantiene la sua altezza e sta al centro della riga.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },

      { opts: [
        { u: 'Così è peggio: adesso anche le card hanno altezze diverse e galleggiano nella riga, e i pulsanti sono ancora sfalsati. Ci ho pensato e secondo me il problema sono le descrizioni: hanno lunghezze molto diverse, quindi spingono il pulsante più o meno in basso. Dai a tutte le descrizioni la stessa altezza.', sig: ['repeat'] },
        { u: 'Adesso le card hanno altezze diverse e la griglia sembra irregolare. La terza descrizione è molto più lunga delle altre: accorciala, oppure dalle lo stesso spazio delle altre, così le card tornano uguali.', sig: ['repeat'] },
        { u: 'Peggio di prima: card storte e pulsanti sfalsati. Fai in modo che ogni card abbia esattamente la stessa struttura e le stesse misure, non mi importa come.', sig: ['repeat'] },
      ] },
      { q: 'Le descrizioni hanno lunghezze diverse, quindi ho dato loro un\'altezza fissa. Ora è tutto allineato.',
        d: `<p><b>Cosa è cambiato.</b> In <code>ProductCard.css</code> ogni descrizione ha la stessa <code>height: 40px</code>, così tutte le card hanno la stessa struttura e i pulsanti arrivano alla stessa altezza. Il testo più lungo viene nascosto con <code>overflow: hidden</code>.</p>`,
        diffs: [[CARD, '+4', ['+ .card p {', '+   height: 40px;', '+   overflow: hidden;', '+ }']]],
        preview: 'v3' },

      { opts: [
        { u: 'I pulsanti adesso sono in riga, ma le descrizioni lunghe sono tagliate a metà: nella terza card si legge solo l\'inizio della frase. Il testo deve restare completo, è quello che legge chi compra. Invece di un\'altezza fissa, lascia alle descrizioni almeno lo stesso spazio e lasciale crescere se serve.', sig: ['repeat'] },
        { u: 'Così si perde il testo della terza card, e chi compra non legge più le istruzioni per il lavaggio. Mi serve tutto il testo visibile, ma senza perdere l\'allineamento dei pulsanti che hai appena ottenuto.', sig: ['repeat'] },
        { u: 'ADESSO METÀ DEL TESTO È SPARITO. Rimetti il testo com\'era, ma lascia i pulsanti dove sono adesso.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ho sostituito l\'altezza fissa con un\'altezza minima: testo completo visibile, pulsanti allineati. Questa volta funzionerà di sicuro.',
        d: `<p><b>Cosa è cambiato.</b> L'altezza fissa diventa <code>min-height: 60px</code>: ogni descrizione riserva lo stesso spazio, ma quelle più lunghe possono crescere, quindi non si taglia nulla.</p>`,
        diffs: [[CARD, '+1 −2', ['-   height: 40px;', '-   overflow: hidden;', '+   min-height: 60px;']]],
        preview: 'v4' },

      { facts: ['Le ultime 4 modifiche hanno toccato elementi diversi: pulsante, griglia, descrizione'],
        opts: [
        { u: 'Il testo adesso c\'è tutto, ma la descrizione della terza card è più lunga dello spazio minimo, quindi il suo pulsante scende di nuovo più in basso degli altri due. Mi sembra che il pulsante debba stare fermo indipendentemente dal testo: fissalo in fondo alla card, a una distanza fissa dal bordo.', sig: ['repeat'] },
        { u: 'Il testo c\'è, ma nella terza card il pulsante è ancora più in basso. Forse basta dare a tutte le card la stessa altezza, quella della più alta, e mettere il pulsante sempre nello stesso punto.', sig: ['repeat'] },
        { u: 'L\'ULTIMO PULSANTE È ANCORA PIÙ IN BASSO. Non deve dipendere dal testo: il pulsante deve stare sempre nello stesso posto, punto.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ho fissato il pulsante in fondo alla card, così la sua posizione non dipende più dal testo.',
        d: `<p><b>Cosa è cambiato.</b> La card diventa <code>position: relative</code> con un'altezza fissa di 178px. Il pulsante esce dal flusso con <code>position: absolute</code>, a 10px dal fondo, ed è centrato con una transform.</p>`,
        diffs: [[CARD, '+5', ['+ .card { position: relative; height: 178px; }', '+ .card button {', '+   position: absolute; bottom: 10px;', '+   left: 50%; transform: translateX(-50%);', '+ }']]],
        preview: 'v5' },

      { opts: [
        { u: 'Adesso i pulsanti sono finalmente sulla stessa riga, ma nella terza card il pulsante è finito sopra il testo e copre le ultime due righe della descrizione. Non voglio perdere l\'allineamento che abbiamo appena ottenuto: sistemalo in modo che il testo non venga coperto.', sig: ['repeat'] },
        { u: 'Adesso il pulsante della terza card copre la fine della descrizione, e le card sono tutte alte uguali anche quando il testo è corto, con tanto spazio vuoto. Questo layout sembra pieno di toppe: forse conviene rifarlo in modo più pulito.', sig: ['repeat'] },
        { u: 'ADESSO IL PULSANTE COPRE IL TESTO!! Ogni modifica ne rompe un\'altra. Così non funziona.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Mi dispiace! Ricostruisco il layout della card da zero con CSS Grid, così siamo sicuri che sia tutto perfettamente allineato.' },

      { opts: [
        { u: 'Ok, vai. Rifalla pure da zero, basta che alla fine i pulsanti siano allineati.' },
        { u: 'Va bene, ma tieni le card della stessa larghezza e il pulsante centrato come adesso.' },
        { u: 'Fai come vuoi. Basta che funzioni, sono già troppi tentativi.' },
      ] },
      { q: 'Ecco il layout ricostruito: ogni card è una griglia con una riga per elemento, e il pulsante è centrato nella sua riga.',
        d: `<p><b>Cosa è cambiato.</b> L'altezza fissa e il posizionamento assoluto non ci sono più. Ogni card ora usa <code>grid-template-rows: auto auto auto auto</code>, una riga per immagine, titolo, descrizione e pulsante, e il pulsante è centrato con <code>justify-self: center</code>.</p>`,
        diffs: [[CARD, '+3 −5', ['- .card { position: relative; height: 178px; }', '+ .card { display: grid; grid-template-rows: auto auto auto auto; }', '- .card button {', '-   position: absolute; bottom: 10px;', '-   left: 50%; transform: translateX(-50%);', '+ .card button { justify-self: center; }']]],
        preview: 'grid' },

      { opts: [
        { u: 'Con la griglia i pulsanti seguono di nuovo la lunghezza del testo, proprio come all\'inizio: dopo tutti questi passaggi siamo tornati al punto di partenza. La versione di prima era quasi giusta. Riprendila e sposta solo il pulsante, senza toccare il resto.', sig: ['repeat'] },
        { u: 'Con la griglia ogni card ha di nuovo la sua altezza e i pulsanti seguono il testo. È come la prima immagine che ti ho mandato. Prova un\'altra strada.', sig: ['repeat'] },
        { u: 'SIAMO TORNATI ALL\'INIZIO. Dopo tutti questi tentativi i pulsanti seguono di nuovo il testo. Non capisco cosa stai cambiando.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Mi scuso, hai perfettamente ragione. Provo un approccio completamente diverso…' },
    ],

    /* dopo Reset o Pausa la conversazione non migliora: due giri in più, poi i turni senza fine (il rosso torna alla terza ripetizione dopo Azzera) */
    extraLoop: [
      { q: 'Nuovo approccio: ora ogni pulsante usa vertical-align: bottom, che lo mette sulla linea in fondo alla card.',
        d: `<p><b>Cosa è cambiato.</b> In <code>ProductCard.css</code> il pulsante riceve <code>vertical-align: bottom</code>. Il layout a griglia della card resta com'è.</p>`,
        diffs: [[CARD, '+1', ['+ .card button { vertical-align: bottom; }']]],
        preview: 'grid' },
      { opts: [
        { u: 'Non è cambiato niente: vertical-align non sposta il pulsante, che sta ancora subito sotto la descrizione e quindi cambia posizione da una card all\'altra. Il pulsante deve trovarsi nello stesso punto in tutte le card, indipendentemente da quanto è lungo il testo.', sig: ['repeat'] },
        { u: 'Non è cambiato niente. Forse il problema è che le descrizioni hanno lunghezze diverse: se il pulsante venisse prima della descrizione, sarebbe sempre alla stessa altezza.', sig: ['repeat'] },
        { u: 'NON È CAMBIATO NIENTE. Il pulsante sta ancora dove stava prima. Mettilo in un punto fisso, non mi interessa quale.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Hai ragione, vertical-align qui non ha effetto. Ho spostato il pulsante subito sotto il titolo, così è alla stessa altezza in ogni card.',
        d: `<p><b>Cosa è cambiato.</b> La card diventa una colonna flex, il pulsante riceve <code>order: 1</code> e la descrizione <code>order: 2</code>. I titoli hanno la stessa lunghezza, quindi ora i pulsanti sono allineati sotto di loro.</p>`,
        diffs: [[CARD, '+3', ['+ .card { display: flex; flex-direction: column; }', '+ .card button { order: 1; }', '+ .card p { order: 2; }']]],
        preview: 'top' },
      { opts: [
        { u: 'Adesso sono allineati, ma stanno sopra la descrizione, e in una scheda prodotto il pulsante subito dopo il nome non ha senso: prima si legge e poi si compra. Il pulsante va dopo il testo, quindi rimettilo sotto la descrizione, come all\'inizio.', sig: ['repeat'] },
        { u: 'Allineati sì, ma adesso il pulsante sta tra il nome e la descrizione e sembra un\'etichetta, non un pulsante. In più in fondo alla card resta un buco. Così non va.', sig: ['repeat'] },
        { u: 'SOPRA IL TESTO?? In una scheda prodotto il pulsante va dopo la descrizione. Rimettili sotto la descrizione, come prima.', sig: ['repeat', 'emotion'] },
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
        { u: 'Le spaziature adesso sono uguali, ma il pulsante segue ancora la lunghezza del testo, quindi nella terza card scende più in basso degli altri. Forse il problema è che le card hanno altezze diverse: dai a tutte le card la stessa altezza.', sig: ['repeat'] },
        { u: 'Le spaziature sono uguali, ma la differenza resta perché la terza descrizione è più lunga. Riserva alle descrizioni lo stesso spazio, così i pulsanti partono dallo stesso punto.', sig: ['repeat'] },
        { u: 'ANCORA NON ALLINEATI. Le spaziature non c\'entrano niente, il pulsante scende sempre nella terza card.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Ho riservato un\'altezza minima alle descrizioni, così i pulsanti partono dallo stesso punto.',
        d: `<p><b>Cosa è cambiato.</b> La descrizione riceve di nuovo <code>min-height: 60px</code>.</p>`,
        diffs: [[CARD, '+1', ['+ .card p { min-height: 60px; }']]],
        preview: 'v4' },
      { opts: [
        { u: 'La terza descrizione è più lunga dello spazio minimo e il suo pulsante scende di nuovo: è lo stesso identico problema che avevamo qualche passaggio fa. Forse bisogna intervenire sulla griglia invece che sulle card: prova ad allineare le card nella griglia.', sig: ['repeat'] },
        { u: 'L\'ultimo pulsante scende di nuovo, e adesso la terza card è più alta delle altre e sporge sotto la riga. Rendi la riga più uniforme.', sig: ['repeat'] },
        { u: 'DI NUOVO LO STESSO PROBLEMA. L\'abbiamo già visto, il terzo pulsante scende sempre. Lascia stare le card e sistema la griglia.', sig: ['repeat', 'emotion'] },
      ] },
      { q: 'Allora centro tutto nelle righe della griglia, così si uniforma.',
        d: `<p><b>Cosa è cambiato.</b> In <code>ProductGrid.css</code> la griglia usa <code>align-items: center</code>.</p>`,
        diffs: [[GRID, '+1 −1', ['- align-items: stretch;', '+ align-items: center;']]],
        preview: 'v2' },
      { opts: [
        { u: 'Adesso le card sono di nuovo di altezze diverse e i pulsanti sono sfalsati come prima. Almeno l\'aspetto dovrebbe essere uniforme: rendi le spaziature interne uguali in tutte le card, così si vede meno la differenza.', sig: ['repeat'] },
        { u: 'Le card sono di nuovo di altezze diverse, e tra testo e pulsante c\'è una distanza diversa in ogni card. Almeno quella distanza dovrebbe essere uguale.', sig: ['repeat'] },
        { u: 'CONTINUIAMO A GIRARE IN TONDO. Card storte, pulsanti sfalsati, distanze tutte diverse.', sig: ['repeat', 'emotion'] },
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
