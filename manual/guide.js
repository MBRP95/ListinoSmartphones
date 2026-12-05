(function () {
  const PDF = "./Manuale_ListiniSmartphones.pdf";
  const SHOT = "./manual/shots/";

  const sections = [
    { id: "start", num: "01", title: "Per iniziare" },
    { id: "client", num: "02", title: "Cliente" },
    { id: "store", num: "03", title: "Negozio" },
    { id: "admin", num: "04", title: "Amministratore" },
    { id: "help", num: "05", title: "Supporto" }
  ];

  const topics = [
    {
      id: "home",
      section: null,
      title: "Introduzione",
      kind: "home"
    },
    {
      id: "profiles",
      section: "start",
      title: "Tre tipologie di profilo",
      lead: "La stessa applicazione apre aree diverse in base a chi la usa.",
      kind: "profiles",
      cards: [
        { name: "Cliente", does: "Sceglie un percorso, risponde alle domande, confronta i modelli e riceve la proposta.", access: "QR del negozio + PIN", note: "Non usa il pulsante Accedi" },
        { name: "Negozio", does: "Attiva o disattiva i modelli del proprio catalogo, gestisce promozioni visibili, QR, PIN e password.", access: "Accedi con store.codice", note: "Non modifica prezzi generali né quantità" },
        { name: "Amministratore", does: "Crea negozi e account, aggiorna il catalogo generale, prezzi, promozioni, abilitazioni.", access: "Accedi con username e password", note: "Le modifiche possono valere per più negozi" }
      ]
    },
    {
      id: "path",
      section: "start",
      title: "Il percorso tipico in negozio",
      lead: "Dalla preparazione del catalogo alla proposta finale: chi fa cosa e in quale ordine.",
      kind: "path",
      steps: [
        { who: "Amministratore", text: "Prepara il catalogo generale, completa le schede tecniche, configura prezzi e promozioni e abilita i modelli nei negozi." },
        { who: "Negozio", text: "Controlla i dispositivi attivi e le promozioni visibili; configura QR e PIN per l'accesso dei clienti." },
        { who: "Cliente", text: "Inquadra il QR, inserisce il PIN e sceglie il quiz guidato oppure la ricerca diretta." },
        { who: "Scelta", text: "Consulta i risultati, apre la scheda del dispositivo e verifica variante, promozione e modalità di pagamento." },
        { who: "Conclusione", text: "Conferma la proposta e apre il documento da stampare o salvare in PDF." }
      ],
      note: { kind: "DA RICORDARE", text: "L'amministratore prepara i dati generali; il negozio decide cosa rendere disponibile nel proprio punto vendita; il cliente consulta i modelli attivi con almeno una promozione visibile." }
    },
    {
      id: "login",
      section: "start",
      title: "Accesso di addetto e amministratore",
      kind: "guide",
      mode: "steps",
      shot: "login",
      items: [
        "Apri la pagina iniziale e premi Accedi.",
        "Inserisci username e password assegnati.",
        "Per un negozio lo username è store.codice (es. store.mb021)."
      ],
      note: { kind: "CONSIGLIO", text: "Accesso non riuscito? Controlla maiuscole e minuscole e verifica il codice con l'amministratore." }
    },
    {
      id: "map",
      section: "start",
      title: "Mappa delle funzioni",
      lead: "Tutte le funzioni del tool e chi può usarle. Apri una riga per andare alla spiegazione.",
      kind: "map",
      rows: [
        ["Accesso con QR e PIN", 1, 0, 0, "pin"],
        ["Accesso con username e password", 0, 1, 1, "login"],
        ["Quiz guidato e ricerca diretta", 1, 0, 0, "quiz"],
        ["Scheda smartphone e proposta da stampare", 1, 0, 0, "detail"],
        ["Attivare / disattivare modelli nel negozio", 0, 1, 0, "store"],
        ["Promozioni visibili nel negozio", 0, 1, 1, "promo"],
        ["Cercare un modello in altri negozi", 0, 1, 0, "others"],
        ["QR, PIN e cartello del negozio", 0, 1, 0, "qr"],
        ["Cambiare la propria password", 0, 1, 0, "password"],
        ["Account e negozi (crea, reset password, elimina)", 0, 0, 1, "users"],
        ["Catalogo generale, schede tecniche e varianti", 0, 0, 1, "specs"],
        ["Prezzi, pagamenti e promozioni", 0, 0, 1, "offers"],
        ["Abilitare un modello nei negozi", 0, 0, 1, "shops"],
        ["Importare l'Excel del gestionale", 0, 0, 1, "excel"],
        ["Esportare il listino in PDF", 0, 0, 1, "exportpdf"]
      ]
    },
    {
      id: "pin",
      section: "client",
      title: "Entrare con QR e PIN",
      lead: "Il QR identifica il negozio, il PIN protegge l'accesso al catalogo.",
      kind: "guide",
      mode: "steps",
      shot: "pin",
      items: [
        "Il cliente inquadra il QR esposto in negozio: si apre la pagina di quel punto vendita.",
        "Inserisce il PIN a 6 cifre comunicato dall'addetto.",
        "Preme Accedi al catalogo."
      ],
      note: { kind: "ATTENZIONE", text: "Il PIN non è contenuto nel QR: non stamparlo mai sul cartello." }
    },
    {
      id: "route",
      section: "client",
      title: "Linea fissa e scelta del percorso",
      kind: "guide",
      mode: "steps",
      shot: "start",
      items: [
        "Il cliente indica se ha già una linea fissa Fastweb a casa.",
        "Con No, le offerte riservate alla convergenza vengono escluse.",
        "Sceglie il quiz guidato oppure la ricerca diretta del modello."
      ]
    },
    {
      id: "quiz",
      section: "client",
      title: "Il quiz guidato",
      lead: "Si parte dal budget; le domande successive restringono la scelta.",
      kind: "guide",
      mode: "bullets",
      shot: "quiz",
      items: [
        "Budget: è sempre la prima domanda.",
        "Utilizzo principale del telefono.",
        "Fotocamera, schermo e batteria, se presenti nelle schede prodotto.",
        "Sistema operativo e memoria."
      ],
      note: { kind: "DA SAPERE", text: "Non c'è una domanda sulla RAM: il valore si trova nella scheda tecnica." }
    },
    {
      id: "results",
      section: "client",
      title: "Leggere i risultati",
      lead: "I modelli sono ordinati in base a quanto rispettano le risposte date.",
      kind: "guide",
      mode: "bullets",
      shot: "results",
      items: [
        "Vengono proposti fino a 6 smartphone.",
        "Ogni scheda mostra la % di compatibilità e il prezzo «a partire da».",
        "Criteri gialli = rispettati; criteri rossi = non rispettati."
      ],
      note: { kind: "DA SAPERE", text: "Compaiono solo i modelli attivi nel negozio e con almeno una promozione visibile." }
    },
    {
      id: "detail",
      section: "client",
      title: "Dalla scheda alla proposta",
      lead: "Dai risultati si passa ai dettagli del modello e alle condizioni.",
      kind: "guide",
      mode: "steps",
      shot: "detail",
      items: [
        "Premi Scopri il dispositivo.",
        "Consulta caratteristiche, varianti e promozioni.",
        "Scegli la promozione e la modalità di pagamento.",
        "Premi Conferma: si apre il documento da stampare o salvare in PDF."
      ]
    },
    {
      id: "direct",
      section: "client",
      title: "Ricerca diretta del modello",
      lead: "Se il cliente sa già cosa vuole, salta il quiz.",
      kind: "guide",
      mode: "steps",
      shot: "direct",
      items: [
        "Scegli No, so già cosa cerco.",
        "Cerca per marca o modello.",
        "Apri il modello desiderato.",
        "Prosegui dalla stessa scheda prodotto del quiz."
      ]
    },
    {
      id: "store",
      section: "store",
      title: "L'area negozio",
      lead: "L'account del negozio entra direttamente nel punto vendita assegnato.",
      kind: "guide",
      mode: "bullets",
      shot: "store",
      items: [
        "Catalogo: i modelli attivi, con ricerca e filtri.",
        "Aggiungi dispositivo al negozio: il modello compare al cliente.",
        "Disattiva: il modello non compare più al cliente.",
        "QR Quiz clienti e Profilo: accesso clienti e password."
      ]
    },
    {
      id: "filter",
      section: "store",
      title: "Cercare e filtrare i dispositivi",
      lead: "I filtri aiutano a trovare un modello senza modificare il catalogo.",
      kind: "guide",
      mode: "bullets",
      shot: "filter",
      items: [
        "Cerca per marca o modello: i risultati si aggiornano mentre scrivi.",
        "Usa il filtro marca per restringere l'elenco.",
        "Usa il filtro stato: attivi, disattivati o tutti.",
        "Rimuovi i filtri per tornare all'elenco completo."
      ]
    },
    {
      id: "promo",
      section: "store",
      title: "Promozioni visibili nel negozio",
      lead: "Scegli quali promozioni già esistenti vedono i tuoi clienti.",
      kind: "guide",
      mode: "steps",
      shot: "promo",
      items: [
        "Premi sul nome del modello per aprire il dettaglio.",
        "Individua la promozione da gestire.",
        "Premi Abilita per negozio o Disabilita per negozio.",
        "Premi Chiudi per tornare al catalogo."
      ]
    },
    {
      id: "others",
      section: "store",
      title: "In quali altri negozi è abilitato?",
      lead: "Mostra dove un modello è attivo, non quanti pezzi ci sono.",
      kind: "guide",
      mode: "steps",
      shot: "others",
      items: [
        "Apri Cerca in altri store.",
        "Scrivi marca o modello e premi Cerca.",
        "Consulta l'elenco dei negozi in cui il modello è abilitato."
      ],
      note: { kind: "DA SAPERE", text: "La funzione non mostra le quantità di magazzino degli altri negozi." }
    },
    {
      id: "qr",
      section: "store",
      title: "Gestire QR e PIN del negozio",
      lead: "Il negozio controlla l'accesso dei clienti al proprio catalogo.",
      kind: "guide",
      mode: "steps",
      shot: "qr",
      items: [
        "Apri QR Quiz clienti.",
        "Imposta o cambia il PIN a 6 cifre.",
        "Se serve, disabilita l'accesso con PIN."
      ],
      note: { kind: "ATTENZIONE", text: "Cambiando il PIN si chiudono le sessioni dei clienti già aperte." }
    },
    {
      id: "poster",
      section: "store",
      title: "Mostrare e stampare il cartello QR",
      lead: "Il cartello porta il cliente direttamente al quiz del negozio.",
      kind: "guide",
      mode: "steps",
      shot: "qr",
      items: [
        "Premi Mostra QR code per vedere il cartello.",
        "Premi Stampa QR per stamparlo.",
        "Il cliente scansiona il QR.",
        "Comunica il PIN a voce, separatamente."
      ],
      note: { kind: "ATTENZIONE", text: "Il cartello contiene solo il QR, mai il PIN." }
    },
    {
      id: "password",
      section: "store",
      title: "Cambiare la password del negozio",
      lead: "L'addetto può aggiornare in autonomia la password del proprio account.",
      kind: "guide",
      mode: "steps",
      shot: "password",
      items: [
        "Apri Profilo e cambio password.",
        "Inserisci la password attuale.",
        "Scrivi la nuova password (almeno 8 caratteri) e ripetila."
      ],
      note: { kind: "CONSIGLIO", text: "Password dimenticata? Chiedi il reset all'amministratore." }
    },
    {
      id: "admin",
      section: "admin",
      title: "Il pannello amministratore",
      lead: "Impostazioni comuni e dati di tutti i punti vendita in un'unica area.",
      kind: "guide",
      mode: "bullets",
      shot: "admin",
      items: [
        "Catalogo e abilitazioni: catalogo generale, schede, varianti, prezzi e promozioni.",
        "Gestione utenze: negozi e account.",
        "Esporta listini (PDF): documento da stampare o salvare."
      ],
      note: { kind: "ATTENZIONE", text: "Le modifiche dell'amministratore possono valere per più negozi contemporaneamente." }
    },
    {
      id: "users",
      section: "admin",
      title: "Gestire account e negozi",
      lead: "Gestione utenze raccoglie gli account dei negozi e degli amministratori.",
      kind: "guide",
      mode: "bullets",
      shot: "users",
      items: [
        "Consulta ruolo, negozio e stato di ogni account.",
        "Resetta password genera una password temporanea da comunicare in modo riservato.",
        "Elimina negozio."
      ],
      note: { kind: "ATTENZIONE", text: "L'eliminazione è definitiva e non può essere annullata." }
    },
    {
      id: "newshop",
      section: "admin",
      title: "Creare un nuovo negozio",
      lead: "Creando il negozio si crea anche il suo account.",
      kind: "guide",
      mode: "steps",
      shot: "newshop",
      items: [
        "Apri Gestione utenze.",
        "Inserisci il codice negozio (2 lettere + 3 numeri) e il nome.",
        "Premi Crea negozio.",
        "Consegna username e password iniziale al responsabile, in modo riservato."
      ],
      note: { kind: "ATTENZIONE", text: "Le credenziali compaiono una sola volta: copiale prima di chiudere." }
    },
    {
      id: "specs",
      section: "admin",
      title: "Schede tecniche e varianti",
      lead: "La scheda raccoglie le caratteristiche comuni del modello e le sue varianti.",
      kind: "guide",
      mode: "bullets",
      shot: "specs",
      items: [
        "Le specifiche condivise descrivono il modello.",
        "Le varianti distinguono colore, RAM e memoria.",
        "Una nuova combinazione è una variante, non un nuovo modello.",
        "Salva la scheda dopo ogni modifica."
      ]
    },
    {
      id: "newdevice",
      section: "admin",
      title: "Aggiungere un nuovo dispositivo",
      lead: "Il modello entra nel catalogo generale e poi va completato.",
      kind: "guide",
      mode: "steps",
      shot: "newdevice",
      items: [
        "Apri Aggiungi nuovo device.",
        "Inserisci nome del modello e fascia.",
        "Conferma la creazione.",
        "Aggiungi le varianti e completa la scheda tecnica."
      ]
    },
    {
      id: "offers",
      section: "admin",
      title: "Prezzi, pagamenti e promozioni",
      lead: "Le condizioni commerciali di ogni modello sono definite qui.",
      kind: "guide",
      mode: "bullets",
      shot: "offers",
      items: [
        "Imposta nome della promozione e prezzo.",
        "Scegli il pagamento: unico, finanziamento o rate con anticipo.",
        "Indica se l'offerta è riservata alla convergenza.",
        "Abilita o disabilita la promozione per i negozi."
      ]
    },
    {
      id: "shops",
      section: "admin",
      title: "In quali negozi compare un modello",
      lead: "Decidi in quali punti vendita il dispositivo è nel catalogo cliente.",
      kind: "guide",
      mode: "steps",
      shot: "shops",
      items: [
        "Apri Negozi abilitati sul dispositivo.",
        "Seleziona i negozi (anche con Seleziona tutti / Deseleziona tutti).",
        "Premi Salva abilitazioni."
      ]
    },
    {
      id: "excel",
      section: "admin",
      title: "Importare l'Excel del gestionale",
      lead: "Sincronizza quali dispositivi sono abilitati in ogni negozio.",
      kind: "guide",
      mode: "steps",
      shot: "excel",
      items: [
        "Apri Carica tramite Excel e scegli il file (.xls o .xlsx).",
        "Servono le colonne Codice Prodotto, Descrizione, Negozio.",
        "Premi Analizza Excel e controlla le corrispondenze.",
        "Poi premi Conferma sincronizzazione."
      ],
      note: { kind: "DA SAPERE", text: "Le quantità nel file, se presenti, vengono ignorate." }
    },
    {
      id: "exportpdf",
      section: "admin",
      title: "Esportare il listino in PDF",
      lead: "Prepara un listino stampabile direttamente dal browser.",
      kind: "guide",
      mode: "steps",
      shot: "export",
      items: [
        "Premi Esporta listini (PDF).",
        "Attendi il messaggio di documento pronto.",
        "Nella finestra di stampa scegli Salva come PDF o una stampante."
      ],
      note: { kind: "ATTENZIONE", text: "La finestra di stampa non compare? Consenti i popup per il sito." }
    },
    {
      id: "problems",
      section: "help",
      title: "Problemi frequenti",
      lead: "Prima di ripetere l'operazione, controlla questi punti.",
      kind: "problems",
      rows: [
        ["Accesso non riuscito", "Lo username non è un indirizzo email. Controlla password, maiuscole e minuscole."],
        ["Il cliente non vede un modello", "Verifica che sia attivo nel negozio, con almeno una promozione visibile."],
        ["Proposta o PDF non si aprono", "Consenti i popup per il sito nelle impostazioni del browser."]
      ]
    },
    {
      id: "limits",
      section: "help",
      title: "Limiti attuali",
      lead: "Alcune funzioni hanno comportamenti specifici da conoscere prima di utilizzare il tool.",
      kind: "limits",
      cards: [
        ["Quiz guidato", "Non è prevista una domanda dedicata alla RAM: il dato è consultabile nella scheda tecnica."],
        ["Risultati cliente", "Vengono mostrati fino a 6 smartphone. Compaiono soltanto i modelli attivi nel negozio e con almeno una promozione visibile."],
        ["Ricerca altri negozi", "La ricerca indica in quali negozi un modello è abilitato, ma non mostra le quantità disponibili a magazzino."],
        ["Importazione Excel", "Le colonne richieste sono Codice Prodotto, Descrizione e Negozio. Le quantità eventualmente presenti nel file vengono ignorate."],
        ["QR e PIN", "Il PIN è di 6 cifre e non è contenuto nel QR. Se viene cambiato, le sessioni cliente già aperte vengono chiuse."],
        ["Stampa e PDF", "La proposta e l'esportazione del listino utilizzano la finestra di stampa del browser: i popup devono essere consentiti."]
      ],
      foot: "I punti riportano i comportamenti descritti nel manuale; non costituiscono un audit tecnico di eventuali limiti non documentati."
    },
    {
      id: "checklist",
      section: "help",
      title: "Checklist prima dell'apertura",
      lead: "Controlli rapidi per verificare che catalogo, negozio e percorso cliente siano pronti.",
      kind: "checklist",
      columns: [
        ["Amministratore", [
          "I dispositivi presenti nel catalogo sono corretti e le schede tecniche sono complete.",
          "Varianti, prezzi, modalità di pagamento e promozioni sono aggiornati.",
          "Le promozioni sono abilitate per i negozi previsti.",
          "Le abilitazioni dei dispositivi nei punti vendita sono state salvate.",
          "Dopo un'importazione Excel, le corrispondenze sono state controllate prima della conferma."
        ]],
        ["Negozio", [
          "I modelli che si vogliono proporre risultano attivi nel catalogo del negozio.",
          "È presente almeno una promozione visibile per ciascun modello da proporre.",
          "Il QR apre il punto vendita corretto e il PIN di 6 cifre è disponibile.",
          "Il cartello QR è stampato senza riportare il PIN.",
          "È stata provata la procedura cliente fino all'apertura della proposta PDF."
        ]]
      ],
      note: { kind: "DA RICORDARE", text: "Se un controllo non è superato, correggi la configurazione prima di utilizzare il percorso con un cliente." }
    }
  ];

  const byId = Object.fromEntries(topics.map(function (topic) { return [topic.id, topic]; }));
  const order = topics.map(function (topic) { return topic.id; });

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function haystack(topic) {
    const bits = [topic.title, topic.lead];
    (topic.items || []).forEach(function (item) { bits.push(item); });
    (topic.steps || []).forEach(function (step) { bits.push(step.who, step.text); });
    (topic.cards || []).forEach(function (card) {
      if (Array.isArray(card)) bits.push(card[0], card[1]);
      else bits.push(card.name, card.does, card.access, card.note);
    });
    (topic.rows || []).forEach(function (row) { bits.push(row[0], row[1]); });
    (topic.columns || []).forEach(function (col) { bits.push(col[0]); col[1].forEach(function (line) { bits.push(line); }); });
    if (topic.note) bits.push(topic.note.kind, topic.note.text);
    if (topic.foot) bits.push(topic.foot);
    return bits.filter(Boolean).join(" ").toLowerCase();
  }

  topics.forEach(function (topic) { topic._q = haystack(topic); });

  function shot(name, title, onOpen) {
    const frame = el("button", "op-shot");
    frame.type = "button";
    frame.setAttribute("aria-label", "Ingrandisci la schermata: " + title);
    const img = el("img");
    img.src = SHOT + name + ".webp";
    img.alt = title;
    img.addEventListener("error", function () {
      frame.replaceWith(el("p", "op-shot-miss", "Schermata non disponibile."));
    });
    frame.append(img, el("span", "op-shot-hint", "Ingrandisci"));
    frame.addEventListener("click", function () { onOpen(img.src, title); });
    return frame;
  }

  function noteBox(note) {
    const box = el("aside", "op-note" + (note.kind === "ATTENZIONE" ? " is-alert" : ""));
    box.append(el("b", null, note.kind), el("p", null, note.text));
    return box;
  }

  function listBlock(topic) {
    const list = el(topic.mode === "steps" ? "ol" : "ul", topic.mode === "steps" ? "op-steps" : "op-bullets");
    topic.items.forEach(function (item, index) {
      const li = el("li");
      if (topic.mode === "steps") li.append(el("span", "op-num", String(index + 1)));
      li.append(el("span", null, item));
      list.append(li);
    });
    return list;
  }

  let light;
  function lightbox() {
    if (light) return light;
    light = el("div", "op-light");
    light.hidden = true;
    light.setAttribute("role", "dialog");
    light.setAttribute("aria-modal", "true");
    light.setAttribute("aria-label", "Schermata ingrandita");
    const img = el("img");
    const close = el("button", "op-light-x", "Chiudi");
    close.type = "button";
    function hide() { light.hidden = true; img.removeAttribute("src"); }
    close.addEventListener("click", hide);
    light.addEventListener("click", function (event) { if (event.target === light) hide(); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !light.hidden) hide();
    });
    light.append(close, img);
    document.body.append(light);
    light._img = img;
    return light;
  }

  function openShot(src, title) {
    const box = lightbox();
    box._img.src = src;
    box._img.alt = title;
    box.hidden = false;
    box.querySelector("button").focus();
  }

  function renderArticle(topic, role, go, index) {
    const article = el("article", "op-article");
    article.id = "op-article";
    const section = sections.find(function (item) { return item.id === topic.section; });
    if (section) article.append(el("p", "op-kicker", "Sezione " + section.num + "  ·  " + section.title));
    article.append(el("h2", null, topic.kind === "home" ? "Manuale operativo" : topic.title));

    if (topic.kind === "home") {
      article.append(el("p", "op-lead", "Tutte le funzioni del tool, dalla scelta dello smartphone alla gestione di catalogo, promozioni e negozi. Scegli una sezione oppure cerca una funzione."));
      const mine = role === "admin"
        ? { id: "admin", label: "Vai alle funzioni amministratore", text: "Sei nell'area amministratore. Catalogo generale, utenze, prezzi ed Excel sono nella sezione 04." }
        : { id: "store", label: "Vai alle funzioni del negozio", text: "Sei nell'area negozio. Catalogo del punto vendita, QR, PIN e password sono nella sezione 03." };
      const banner = el("div", "op-role");
      banner.append(el("p", null, mine.text));
      const jump = el("button", "op-go", mine.label);
      jump.type = "button";
      jump.addEventListener("click", function () { go(mine.id); });
      banner.append(jump);
      article.append(banner);
      const grid = el("div", "op-sections");
      sections.forEach(function (item) {
        const first = topics.find(function (entry) { return entry.section === item.id; });
        const card = el("button", "op-section");
        card.type = "button";
        card.append(el("span", "op-badge", item.num), el("strong", null, item.title));
        card.addEventListener("click", function () { go(first.id); });
        grid.append(card);
      });
      article.append(grid);
      const mapBtn = el("button", "op-textlink", "Apri la mappa di tutte le funzioni");
      mapBtn.type = "button";
      mapBtn.addEventListener("click", function () { go("map"); });
      article.append(mapBtn);
    } else if (topic.kind === "profiles") {
      article.append(el("p", "op-lead", topic.lead));
      const grid = el("div", "op-profiles");
      topic.cards.forEach(function (card) {
        const box = el("section", "op-profile");
        box.append(el("h3", null, card.name), el("p", "op-mini", "Cosa fa"), el("p", null, card.does), el("p", "op-mini", "Come accede"), el("p", "op-access", card.access), el("p", "op-quiet", card.note));
        grid.append(box);
      });
      article.append(grid);
    } else if (topic.kind === "path") {
      article.append(el("p", "op-lead", topic.lead));
      const list = el("ol", "op-path");
      topic.steps.forEach(function (step, i) {
        const li = el("li");
        li.append(el("span", "op-num", String(i + 1)), el("strong", null, step.who), el("p", null, step.text));
        list.append(li);
      });
      article.append(list, noteBox(topic.note));
    } else if (topic.kind === "guide") {
      if (topic.lead) article.append(el("p", "op-lead", topic.lead));
      const split = el("div", "op-split");
      const copy = el("div");
      copy.append(listBlock(topic));
      split.append(copy);
      if (topic.shot) split.append(shot(topic.shot, topic.title, openShot));
      article.append(split);
      if (topic.note) article.append(noteBox(topic.note));
    } else if (topic.kind === "map") {
      article.append(el("p", "op-lead", topic.lead));
      const wrap = el("div", "op-tablewrap");
      const table = el("table");
      const head = el("thead");
      const hr = el("tr");
      ["Funzione", "Cliente", "Negozio", "Ammin."].forEach(function (label) { hr.append(el("th", null, label)); });
      head.append(hr);
      const body = el("tbody");
      topic.rows.forEach(function (row) {
        const tr = el("tr", "op-row");
        tr.tabIndex = 0;
        tr.setAttribute("role", "link");
        tr.setAttribute("aria-label", row[0]);
        const name = el("td", null, row[0]);
        tr.append(name);
        for (let i = 1; i <= 3; i++) {
          const cell = el("td", "op-who");
          cell.append(el("span", row[i] ? "op-yes" : "op-no", row[i] ? "" : "–"));
          if (row[i]) cell.setAttribute("aria-label", "sì");
          tr.append(cell);
        }
        function open() { go(row[4]); }
        tr.addEventListener("click", open);
        tr.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
        });
        body.append(tr);
      });
      table.append(head, body);
      wrap.append(table);
      article.append(wrap);
    } else if (topic.kind === "problems") {
      article.append(el("p", "op-lead", topic.lead));
      const list = el("div", "op-problems");
      topic.rows.forEach(function (row) {
        const box = el("section");
        box.append(el("h3", null, row[0]), el("p", null, row[1]));
        list.append(box);
      });
      article.append(list);
    } else if (topic.kind === "limits") {
      article.append(el("p", "op-lead", topic.lead));
      const grid = el("div", "op-limits");
      topic.cards.forEach(function (card) {
        const box = el("section");
        box.append(el("h3", null, card[0]), el("p", null, card[1]));
        grid.append(box);
      });
      article.append(grid, el("p", "op-foot", topic.foot));
    } else if (topic.kind === "checklist") {
      article.append(el("p", "op-lead", topic.lead));
      const grid = el("div", "op-checks");
      topic.columns.forEach(function (col) {
        const box = el("section");
        box.append(el("h3", null, col[0]));
        const ul = el("ul");
        col[1].forEach(function (line) { ul.append(el("li", null, line)); });
        box.append(ul);
        grid.append(box);
      });
      article.append(grid, noteBox(topic.note));
    }

    const at = index;
    const pager = el("nav", "op-pager");
    pager.setAttribute("aria-label", "Argomenti precedente e successivo");
    const prev = el("button", null, at > 0 ? "←  " + byId[order[at - 1]].title : "Inizio");
    prev.type = "button";
    prev.disabled = at === 0;
    if (at > 0) prev.addEventListener("click", function () { go(order[at - 1]); });
    const next = el("button", null, at < order.length - 1 ? byId[order[at + 1]].title + "  →" : "Fine");
    next.type = "button";
    next.disabled = at === order.length - 1;
    if (at < order.length - 1) next.addEventListener("click", function () { go(order[at + 1]); });
    pager.append(prev, el("span", null, (at + 1) + " / " + order.length), next);
    article.append(pager);
    return article;
  }

  function mountManual(root, role) {
    if (!root || root.dataset.ready === "1") return;
    root.dataset.ready = "1";
    root.classList.add("op-guide");
    const state = { id: "home", query: "" };

    const top = el("div", "op-top");
    const titles = el("div");
    titles.append(el("p", "op-kicker", "Guida per il punto vendita"), el("p", "op-top-title", "ListiniSmartphones"));
    const pdf = el("a", "op-pdf", "Scarica il PDF");
    pdf.href = PDF;
    pdf.download = "Manuale_ListiniSmartphones.pdf";
    top.append(titles, pdf);

    const body = el("div", "op-body");
    const nav = el("nav", "op-nav");
    nav.setAttribute("aria-label", "Indice del manuale");
    const search = el("input", "op-search");
    search.type = "search";
    search.placeholder = "Cerca una funzione";
    search.setAttribute("aria-label", "Cerca nel manuale");
    const navList = el("div", "op-nav-list");
    nav.append(search, navList);

    const stage = el("div", "op-stage");
    body.append(nav, stage);
    root.append(top, body);

    function visible(topic) {
      const q = state.query.trim().toLowerCase();
      if (!q) return true;
      const blob = topic._q + (topic.kind === "home" ? " introduzione manuale guida indice" : "");
      return q.split(/\s+/).every(function (word) { return blob.indexOf(word) !== -1; });
    }

    function go(id) {
      if (!byId[id]) return;
      state.id = id;
      paint();
      const article = stage.querySelector(".op-article");
      if (article) article.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    function paintNav() {
      navList.replaceChildren();
      let shown = 0;
      topics.forEach(function (topic) {
        if (!visible(topic)) return;
        shown += 1;
        if (topic.kind === "home") {
          const btn = el("button", "op-nav-home" + (state.id === "home" ? " is-on" : ""), "Introduzione");
          btn.type = "button";
          if (state.id === "home") btn.setAttribute("aria-current", "true");
          btn.addEventListener("click", function () { go("home"); });
          navList.append(btn);
          return;
        }
        const prev = navList.lastElementChild;
        const needsHead = !prev || !prev.dataset || prev.dataset.section !== topic.section;
        if (needsHead) {
          const section = sections.find(function (item) { return item.id === topic.section; });
          const head = el("p", "op-nav-section", section.num + "  " + section.title);
          head.dataset.section = topic.section;
          navList.append(head);
        }
        const btn = el("button", "op-nav-item" + (state.id === topic.id ? " is-on" : ""), topic.title);
        btn.type = "button";
        btn.dataset.section = topic.section;
        if (state.id === topic.id) btn.setAttribute("aria-current", "true");
        btn.addEventListener("click", function () { go(topic.id); });
        navList.append(btn);
      });
      if (!shown) navList.append(el("p", "op-empty", "Nessun argomento con queste parole."));
    }

    function paint() {
      paintNav();
      const topic = byId[state.id];
      stage.replaceChildren(renderArticle(topic, role, go, order.indexOf(topic.id)));
    }

    search.addEventListener("input", function () {
      state.query = search.value;
      paintNav();
    });
    search.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") return;
      const first = topics.find(visible);
      if (first) go(first.id);
    });
    root.addEventListener("keydown", function (event) {
      if (event.target === search || light && !light.hidden) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const at = order.indexOf(state.id);
      const next = event.key === "ArrowRight" ? order[at + 1] : order[at - 1];
      if (!next) return;
      event.preventDefault();
      go(next);
    });

    paint();
  }

  window.mountManual = mountManual;
})();
