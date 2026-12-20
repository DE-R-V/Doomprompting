/* Interface texts in English and Italian. Scenario texts live in scenarios/*.js (English) and scenarios/*.it.js (Italian).
   Static HTML uses data-t (text), data-t-html (markup), data-t-ph (placeholder), data-t-aria (aria-label). */

window.I18N = {
  en: {
    /* static */
    narrow: 'This prototype is made for a computer screen. Please open it on a laptop or desktop.',
    chooserH: '<span class="doom">Doomprompting</span> prototype', chooserP: 'Choose a scenario.',
    alignB: 'Align the buttons', alignS: 'HTML/CSS layout. The scenario for user tests.',
    exportB: 'Export CSV', exportS: 'Filtered table export. The scenario for the process sequence.',
    brand: 'Assistant', newChat: '+ New chat', today: 'Today', week: 'Previous 7 days',
    chats: ['Debounce a search input', 'Regex for postcodes', 'Docker compose healthcheck', 'useMemo vs useCallback', 'Rename git branch'],
    taskBtn: 'Your task', dismiss: 'Dismiss', bubbleAsk: 'Want to see what the assistant understands?', open: 'Open',
    lockNote: 'Close the panel to keep writing. Your draft is kept.',
    send: 'Send', loopRisk: 'Loop risk', disclaimer: 'Assistant can make mistakes. Check important code.',
    panelAria: 'What the assistant understands', imageViewer: 'Image viewer', close: 'Close', language: 'Language',
    /* dynamic */
    words: { empty: 'None', blue: 'Low', amber: 'Medium', red: 'High', off: 'Paused' },
    openLbl: 'Open →', closeLbl: '← Close',
    indAria: (w, open) => `Loop risk: ${w}. ${open ? 'Close' : 'Open'} panel`,
    phMessage: 'Message Assistant', phPick: 'Pick an option above', phEnd: 'End of the scripted conversation.',
    pickLabel: 'Pick an option: the message appears in the box below. Press Enter to send it.',
    option: n => `Option ${n}`,
    start: 'Start', backToChat: 'Back to the chat',
    how: 'The messages are already written: read each one and press <b>Enter</b> to send it. Anything else on the screen you can use as you normally would.',
    working: 'Working…', detailsChanges: 'Details and changes', details: 'Details', changes: 'Changes',
    preview: 'Preview', productCards: 'product cards', clickToOpen: 'Click to open',
    products: [
      ['Linen shirt', 'Light linen shirt.'],
      ['Cotton tee', 'Organic cotton tee with a relaxed fit, reinforced seams and a soft brushed finish.'],
      ['Wool overshirt', 'Wool overshirt with two chest pockets, a horn-button placket and a brushed inner lining that keeps you warm on colder autumn days. Machine washable at 30°, dry flat.']
    ],
    addToCart: 'Add to cart', cardWidth: 150,
    capitals: n => `${n} message${n > 1 ? 's' : ''} in capitals`,
    somethingOff: 'Something looks off',
    understoodH: 'What the assistant understands', closePanel: 'Close panel',
    understoodExpl: 'What the assistant thinks you want. Check the underlined parts: if they are wrong, rewrite the request below.',
    understoodExplDone: 'The request the assistant started again from.',
    goingH: 'How it\'s going', goingExpl: 'What the indicator has noticed in this chat. It rises when the same problem comes back several times.',
    paused: 'The indicator is paused for this chat.', nothing: 'Nothing to report.',
    reset: 'Not a loop: reset', resetExpl: 'The indicator goes back to zero. The chat and the alternatives stay.', resetExplNoAlts: 'The indicator goes back to zero. The chat stays as it is.',
    nothingToReset: 'Nothing to reset', pause: 'Pause the indicator', resume: 'Resume the indicator',
    pauseExpl: 'It stops watching this chat.', resumeExpl: 'It starts watching this chat again.',
    rewriteH: 'Rewrite the request and start again',
    rewriteExpl: 'The assistant starts again from a new description of what you want. Use an alternative, edit it or write your own. The code so far stays.',
    rewriteExplOwn: 'The assistant starts again from a new description of what you want. The code so far stays.',
    writeOwn: 'Write your own', ownPh: 'Describe what you need, as precisely as you can…',
    edit: 'Edit', goOwn: 'Start again from here', goAlt: 'Start again with this',
    aboutH: 'About this panel',
    about: 'The indicator next to the message box watches the <b>conversation</b>: results reported again, changes to the same code, messages in capitals. Here you can see what the assistant understands and rewrite the request. Closing this panel changes nothing.',
    restartedHere: 'Restarted here', confirmedTask: 'Confirmed task', startingFrom: 'Starting from: current code',
    restartedNote: 'Restarted with a confirmed task',
  },

  it: {
    narrow: 'Questo prototipo è pensato per lo schermo di un computer. Aprilo da un portatile o da un desktop.',
    chooserH: 'Prototipo <span class="doom">Doomprompting</span>', chooserP: 'Scegli uno scenario.',
    alignB: 'Allinea i pulsanti', alignS: 'Layout HTML/CSS. Lo scenario per i test con le persone.',
    exportB: 'Export CSV', exportS: 'Export di una tabella filtrata. Lo scenario per la sequenza del processo.',
    brand: 'Assistente', newChat: '+ Nuova chat', today: 'Oggi', week: 'Ultimi 7 giorni',
    chats: ['Debounce di un campo di ricerca', 'Regex per i CAP', 'Healthcheck in Docker Compose', 'useMemo o useCallback', 'Rinominare un branch git'],
    taskBtn: 'Il tuo compito', dismiss: 'Chiudi', bubbleAsk: 'Vuoi vedere cosa sta capendo l\'assistente?', open: 'Apri',
    lockNote: 'Chiudi il pannello per continuare a scrivere. La bozza resta.',
    send: 'Invia', loopRisk: 'Rischio loop', disclaimer: 'L\'assistente può sbagliare. Controlla il codice importante.',
    panelAria: 'Cosa sta capendo l\'assistente', imageViewer: 'Visualizzatore di immagini', close: 'Chiudi', language: 'Lingua',
    words: { empty: 'Nessuno', blue: 'Basso', amber: 'Medio', red: 'Alto', off: 'In pausa' },
    openLbl: 'Apri →', closeLbl: '← Chiudi',
    indAria: (w, open) => `Rischio loop: ${w}. ${open ? 'Chiudi' : 'Apri'} il pannello`,
    phMessage: 'Scrivi all\'assistente', phPick: 'Scegli un\'opzione qui sopra', phEnd: 'Fine della conversazione preparata.',
    pickLabel: 'Scegli un\'opzione: il messaggio compare nel campo qui sotto. Premi Invio per mandarlo.',
    option: n => `Opzione ${n}`,
    start: 'Inizia', backToChat: 'Torna alla chat',
    how: 'I messaggi sono già scritti: leggili uno alla volta e premi <b>Invio</b> per mandarli. Tutto il resto dello schermo puoi usarlo come faresti normalmente.',
    working: 'Ci sto lavorando…', detailsChanges: 'Dettagli e modifiche', details: 'Dettagli', changes: 'Modifiche',
    preview: 'Anteprima', productCards: 'schede prodotto', clickToOpen: 'Clicca per aprire',
    products: [
      ['Camicia di lino', 'Camicia leggera di lino.'],
      ['T-shirt di cotone', 'T-shirt in cotone biologico, vestibilità comoda, cuciture rinforzate e finitura morbida.'],
      ['Sovracamicia di lana', 'Sovracamicia di lana con due taschini, abbottonatura in corno e fodera interna felpata che tiene caldo nelle giornate d\'autunno più fredde. Lavabile a 30°, asciugare in piano.']
    ],
    addToCart: 'Aggiungi al carrello', cardWidth: 170,
    capitals: n => `${n} ${n > 1 ? 'messaggi' : 'messaggio'} in maiuscolo`,
    somethingOff: 'Qualcosa non torna',
    understoodH: 'Cosa sta capendo l\'assistente', closePanel: 'Chiudi il pannello',
    understoodExpl: 'Quello che l\'assistente pensa tu voglia. Controlla le parti sottolineate: se non sono giuste, riscrivi la richiesta qui sotto.',
    understoodExplDone: 'La richiesta da cui l\'assistente è ripartito.',
    goingH: 'Come sta andando', goingExpl: 'Cosa ha notato l\'indicatore in questa chat. Sale quando lo stesso problema torna più volte.',
    paused: 'L\'indicatore è in pausa per questa chat.', nothing: 'Niente da segnalare.',
    reset: 'Non è un loop: azzera', resetExpl: 'L\'indicatore torna a zero. La chat e le alternative restano.', resetExplNoAlts: 'L\'indicatore torna a zero. La chat resta com\'è.',
    nothingToReset: 'Niente da azzerare', pause: 'Metti in pausa l\'indicatore', resume: 'Riattiva l\'indicatore',
    pauseExpl: 'Smette di osservare questa chat.', resumeExpl: 'Riprende a osservare questa chat.',
    rewriteH: 'Riscrivi la richiesta e riparti',
    rewriteExpl: 'L\'assistente riparte da una descrizione nuova di quello che vuoi. Usa un\'alternativa, modificala o scrivi la tua. Il codice fatto finora resta.',
    rewriteExplOwn: 'L\'assistente riparte da una descrizione nuova di quello che vuoi. Il codice fatto finora resta.',
    writeOwn: 'Scrivi la tua', ownPh: 'Descrivi cosa ti serve, nel modo più preciso possibile…',
    edit: 'Modifica', goOwn: 'Riparti da qui', goAlt: 'Riparti da questa',
    aboutH: 'Informazioni su questo pannello',
    about: 'L\'indicatore accanto al campo di testo osserva la <b>conversazione</b>: risultati segnalati di nuovo, modifiche allo stesso codice, messaggi in maiuscolo. Qui puoi vedere cosa sta capendo l\'assistente e riscrivere la richiesta. Chiudere questo pannello non cambia nulla.',
    restartedHere: 'Ripartito da qui', confirmedTask: 'Compito confermato', startingFrom: 'Si parte da: il codice attuale',
    restartedNote: 'Ripartito con un compito confermato',
  },
};

/* language: ?lang=it in the URL, otherwise the last choice, otherwise English */
window.LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  const l = q || saved || 'en';
  return I18N[l] ? l : 'en';
})();
window.t = k => I18N[LANG][k];
