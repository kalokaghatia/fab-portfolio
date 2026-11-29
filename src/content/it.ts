import type { Ui } from '@/content'

/*
 * Versione italiana dei testi del sito. Segue la struttura di src/content/site.ts:
 * i progetti sono indicati per slug, le immagini nello stesso ordine dell'inglese.
 * Titoli di sezione, etichette e pulsanti restano in inglese (fanno parte del design);
 * qui ci sono solo i testi da leggere e i testi alternativi delle immagini.
 */

interface ProjectText {
  subtitle?: string
  description: string[]
  context?: string
  deliverables?: string
  credits?: string
  linkLabel?: string
  coverAlt: string
  galleryAlts?: string[]
}

export const italian = {
  ui: {
    tagline: 'Fabiana Ruotolo, Content Creator e Graphic Designer a Torino',
    mainNav: 'Principale',
    language: 'Lingua',
    filterByCategory: 'Filtra per categoria',
    projectsList: 'Progetti',
    previousProjects: 'Progetti precedenti',
    nextProjects: 'Progetti successivi',
    openJournal: 'Apri il Japan Journal',
    aboutProject: 'Il progetto',
    journey: 'Itinerario',
    remote: 'Da remoto',
    and: ' e ',
    followOnInstagram: (handle) => `Segui ${handle} su Instagram`,
    nextProject: (title) => `Prossimo progetto: ${title}`,
  } satisfies Ui,

  intro: {
    statement:
      'Creo contenuti e progetto immagini. Soprattutto, guardo da vicino: luoghi, persone e i piccoli dettagli che quasi tutti non notano.',
    note: 'La fotografia, il design e un amore di lunga data per il Giappone danno forma al mio modo di lavorare.',
  },

  profile: {
    location: { city: 'Torino', country: 'Italia', countryCode: 'IT' },
    services: [
      'Brand identity e logo',
      'Packaging design',
      'Grafica editoriale e per la stampa',
      'Contenuti social e fotografia',
    ],
    availability: ['Progetti freelance', 'Collaborazioni con agenzie e studi'],
    languages: [
      { name: 'Italiano', code: 'it' },
      { name: 'Inglese', code: 'en' },
    ],
  },

  heroAlts: [
    'Still life su un tavolo di pietra: una fotocamera Sony su un libro aperto, un taccuino bordeaux "The Boss", occhiali da sole e una tazza di caffè',
    'Parete di poster e stampe appese, con un biglietto in letterpress "graphic design is my passion"',
    'Mani che scrivono su un portatile con aperto un file di design con gli impaginati del portfolio',
    'Mappe mentali scritte a mano su carta, con un paio di occhiali appoggiati sopra, accanto a un portatile',
  ],

  portraitAlt:
    'Ritratto in studio in bianco e nero di Fab con un dolcevita nero e la mano appoggiata sulla guancia',

  projects: {
    'amare-se-stessi': {
      context: 'Progetto personale',
      deliverables: 'Poster piegato, illustrazione, tipografia',
      description: [
        'Un poster sulla prima storia d’amore che viviamo: quella con noi stessi.',
        'Piegato è una copertina. Aperto, si dispiega in “Il viaggio per amarsi”, una storia su di me, sull’amore e sull’imparare a guardarsi con gentilezza. Il rosa tenue, le illustrazioni al tratto nero e una tipografia delicata lo rendono intimo, come una lettera da appendere al muro.',
      ],
      coverAlt:
        'Poster rosa con l’illustrazione in bianco e nero di una donna che si abbraccia: "Amare se stessi è l’inizio di una storia d’amore lunga tutta la vita"',
      galleryAlts: [
        'Poster piegato con la copertina del libro "Il viaggio per amarsi" e le pagine interne',
        'Poster rosa con una donna che si guarda in uno specchio a mano: "Amati. Guardati allo specchio e impara ad apprezzarti"',
      ],
    },
    'loacker-packaging': {
      subtitle: 'Una nuova vita per ciò che prima si buttava.',
      deliverables: 'Packaging design',
      description: [
        'Un concept di packaging ecosostenibile per i Quadratini Loacker, pensato per essere prodotto con materiali di scarto che altrimenti verrebbero buttati.',
        'La busta mantiene il rosso e l’oro del marchio, subito riconoscibili, mentre la sua storia cambia del tutto: dallo scarto allo scaffale, con la stessa cura che c’è nel prodotto.',
      ],
      coverAlt:
        'Busta richiudibile rossa e oro dei wafer alla nocciola Loacker Quadratini Napolitaner, 250 g',
      galleryAlts: [
        'Fronte della busta Loacker Quadratini Napolitaner, rossa e oro, appoggiata su una superficie bianca',
        'Retro della busta kraft Loacker con la frase "Loacker non è soltanto un marchio, è una storia di famiglia", un QR code e i simboli del riciclo',
      ],
    },
    'tin-magazine': {
      subtitle: 'La rivista del tempo — e se il tempo si fermasse?',
      deliverables: 'Rivista, copertina, impaginati editoriali',
      description: [
        'Una rivista di design nata come reinterpretazione grafica di una testata esistente, ricostruita attorno a un solo tema: il tempo.',
        'In copertina la parola “time” corre lungo un’onda fino a perdere la forma; all’interno, le doppie pagine si muovono tra il futuro, le citazioni e l’idea che il tempo è adesso. Un sistema in bianco e nero che lascia parlare la tipografia.',
      ],
      coverAlt:
        'Copertina nera di TIN Magazine, "La rivista del tempo": la parola time ripetuta lungo un’onda, accanto a un orologio disegnato a mano',
      galleryAlts: [
        'Mockup di TIN Magazine: quarta di copertina con una citazione di McLuhan, doppie pagine sul futuro e su "Time is now", e la copertina stampata',
      ],
    },
    'paratissima-19': {
      deliverables:
        'Concept del tema, poster, pagina pubblicitaria su rivista, social media, sticker, tote bag, cartolina',
      credits: 'Con Pace, Pittaco, Pitton e Pozzo',
      linkLabel: 'Leggi su paratissima.it',
      description: [
        'Il concept visivo della XIX edizione di Paratissima, la fiera d’arte contemporanea di Torino, alla Cavallerizza Reale dall’1 al 5 novembre 2023.',
        'Sviluppata con i miei compagni di Communication Design allo IAAD, la nostra proposta ha vinto il concorso ed è diventata il tema dell’edizione: Eye Contact. Il poster trasforma lo sguardo in un segno grafico: gli occhi che si aprono e si chiudono diventano la O di On e Off, un invito a guardare l’arte negli occhi.',
      ],
      coverAlt:
        'Poster giallo a pois "Eyes On Off On" per Paratissima 19, con occhi rosa che formano la lettera O, 1–5 novembre 2023 alla Cavallerizza Reale di Torino',
      galleryAlts: [
        'Pagina pubblicitaria Eyes On di Paratissima 19 su una rivista, pois gialli e occhi rosa accanto alla copertina de Il Giornale dell’Arte',
        'Merchandising di Paratissima 19: due sticker rotondi a forma di occhio e una tote bag gialla coperta di occhi rosa e bianchi',
        'Quattro post quadrati di Paratissima 19 per i social: Occhio, Eyes On con le informazioni sull’evento, Tickets online e 1–5 Nov alla Cavallerizza Reale',
        'Cartolina di Paratissima 19: sul fronte un grande occhio ipnotico, sul retro il testo Eyes On e le date',
      ],
    },
    pariani: {
      subtitle: 'Ricerca ed Eccellenza — la mia tesi di laurea allo IAAD.',
      context: 'Tesi di laurea, IAAD Communication Design',
      deliverables:
        'Logo, brand identity, packaging, catalogo, invito e brochure per un evento, social media',
      description: [
        'Pariani è un’azienda di famiglia di Givoletto, vicino a Torino, nata dalla ricerca: la tesi universitaria di Mattia Pariani sull’olio di nocciola ha vinto un premio nazionale per l’innovazione e nel 2010 è diventata un’impresa. Oggi lavora con coltivatori del Piemonte e della Sicilia, a partire dalla Nocciola Piemonte IGP.',
        'Per la mia tesi di laurea allo IAAD ho progettato il suo mondo di marca: il logo, il packaging per le nocciole Piemonte IGP e il pistacchio siciliano, il catalogo, l’invito e la brochure del Pariani Day al Castello di Grinzane Cavour e i contenuti per i social. Fondi di un nero profondo lasciano cadere nocciole, mandorle e pistacchi come nature morte, e la materia prima diventa la protagonista.',
      ],
      coverAlt:
        'Copertina nera del catalogo con il logo Pariani in bianco, "Ricerca ed Eccellenza", e mandorle, arachidi e uvetta che cadono lungo il bordo sinistro',
      galleryAlts: [
        'Logo Pariani: una torre disegnata a mano in un ovale, con il logotipo e la scritta in corsivo Ricerca ed Eccellenza',
        'Invito al Pariani Day, 23 giugno 2023 al Castello di Grinzane Cavour, con tipografia nera in grassetto, il castello in bianco e nero e frutta secca che cade',
        'Packaging in carta nera Pariani per granella di pistacchio siciliano e nocciole Piemonte IGP tostate, con le regioni disegnate con la frutta secca',
        'Brochure a tre ante del Pariani Day: esterno nero con frutta secca che cade, pagine interne con il programma e un workshop con il maestro pasticcere Iginio Massari',
        'Catalogo Pariani: copertina nera e una doppia pagina aperta "L’equilibrio tra estetica e sapore" con fotografie di cibo',
      ],
    },
    '1solo': {
      subtitle: 'Gratis per sempre — solo 100 vincitori.',
      context: 'Associazione Commercianti Balôn in collaborazione con 1Solo',
      deliverables: 'Brochure a tre ante',
      description: [
        'Una brochure a tre ante per i commercianti del Balôn, lo storico mercato delle pulci di Torino, in collaborazione con 1Solo, il negozio online dei migliori mercati dell’antiquariato.',
        'Il messaggio è un invito all’azione: i primi 100 commercianti selezionati vincono un abbonamento gratuito, per sempre. Fotografie vintage dai toni caldi e grandi titoli gialli parlano la lingua dell’antiquariato, del collezionismo, del design moderno e del vintage.',
      ],
      coverAlt:
        'Copertina della brochure per 1Solo e l’Associazione Commercianti Balôn: "Gratis per sempre. Solo 100 vincitori, candidati!" sopra una TV vintage gialla',
      galleryAlts: [
        'Brochure a tre ante di 1Solo, doppia pagina interna: un giradischi su un baule antico, l’invito a candidarsi con un QR code e la copertina con la TV gialla',
      ],
    },
    revival: {
      context: 'Progetto universitario',
      deliverables: 'Brand concept, libro, illustrazioni',
      description: [
        'Il primo vivaio che ricicla ciò che fumi: un marchio di vivai in tutta Italia che trasforma i mozziconi di sigaretta, il rifiuto più inquinante al mondo, in fertilizzante per il terreno e per i nostri giardini.',
        'Il libro racconta il progetto con pagine verde intenso, nere e bianche, illustrazioni botaniche e icone essenziali. Una storia di rinascita, dal rifiuto di nuovo alla terra.',
      ],
      coverAlt:
        'Copertina verde e nera del libro "Revival — Il primo vivaio che ricicla ciò che fumi", con illustrazioni bianche di foglie di ginkgo',
      galleryAlts: [
        'Doppia pagina del libro Revival "La rinascita del rifiuto": testo su una pagina verde e un motivo geometrico nero sulla pagina accanto',
        'Doppia pagina del libro Revival "Idroponic System": l’icona al tratto bianco di una pianta su pagina nera e l’illustrazione nera di una foglia sulla pagina accanto',
      ],
    },
    misterya: {
      deliverables: 'Rivista, copertina, impaginati editoriali',
      description: [
        'Una rivista sull’esoterismo a Torino, una città che da sempre si dice stia al vertice del triangolo della magia.',
        'Rigorosamente in bianco e nero: una figura velata in copertina e, all’interno, fotografie fissate con il nastro adesivo e titoli grandi e spezzati, sulle tracce dei misteri della città, dalla Mole Antonelliana agli angoli più nascosti.',
      ],
      coverAlt:
        'Copertina nera della rivista Misterya, numero 01: una figura avvolta in un telo bianco e la frase "L’esoterismo in Piemonte, tra magia e mistero"',
      galleryAlts: [
        'La rivista Misterya aperta: la quarta di copertina astratta in bianco e nero accanto alla copertina',
        'Quattro doppie pagine in bianco e nero di Misterya su Torino e la Mole Antonelliana, con foto fissate con il nastro adesivo e titoli in grassetto',
      ],
    },
    decar: {
      deliverables: 'Logo, brand identity, catalogo',
      description: [
        'La brand identity di Decar, un negozio di peluche e giocattoli.',
        'Un logotipo tondo e giocoso, bianco su un rosso deciso: abbastanza semplice da essere riconosciuto da un bambino, abbastanza forte da reggere un intero catalogo. Qui corre in verticale lungo la copertina del catalogo 2024.',
      ],
      coverAlt:
        'Copertina rossa del catalogo "Decar — Peluche e Giocattoli, Catalogo 2024", con il logo in grandi lettere bianche in verticale lungo il bordo destro',
      galleryAlts: [
        'Doppia pagina del catalogo Decar con gli indici di peluche e giocattoli in bianco su rosso, uniti da una linea tratteggiata',
        'Doppia pagina del catalogo Decar: una giungla illustrata con i dinosauri e la pagina Super Soft Dinosaurs con i peluche di T-Rex, Triceratopo, Brontosauro e Stegosauro',
      ],
    },
    deltanova: {
      deliverables: 'Cartellina di presentazione fustellata',
      description: [
        'Una cartellina di presentazione per Deltanova, spin-off del Politecnico di Torino fondato nel 2020 che sviluppa soluzioni per la bonifica di suoli e falde acquifere.',
        'Una forma fustellata e una sfumatura verde acqua traducono la missione dell’azienda, acqua più limpida e terreni più puliti, in un oggetto da tenere in mano. All’interno, una superficie bianca e una tasca verde acqua tengono in ordine i documenti.',
      ],
      coverAlt:
        'Cartellina fustellata verde acqua di deltanova, chiusa, "drive innovation for a clear future", con il logo in verticale, un QR code e i contatti',
      galleryAlts: [
        'Cartellina di presentazione Deltanova chiusa e aperta, con l’interno bianco e una tasca verde acqua',
      ],
    },
    'l-estensione': {
      deliverables: 'Libro, copertina, fotografia',
      description: [
        'Un libro sulla pelle, la cosa più profonda che abbiamo e la nostra superficie più estesa.',
        'Una serie di fotografie che ne esplora da vicino l’estensione: linee, pieghe e texture che sembrano paesaggi. La copertina è la pelle stessa: si tocca il soggetto prima ancora di leggerne.',
      ],
      coverAlt:
        'Copertina del libro "L’estensione" stampata con la texture ravvicinata della pelle umana e la citazione di Paul Valéry "La cosa più profonda di un uomo è la pelle"',
    },
    'the-story-is-present': {
      deliverables: 'Libro, copertina, impaginati editoriali',
      description: [
        'Un libro che racconta la storia del graphic design, dalle origini a oggi.',
        'Una copertina nera e pura tipografia: la storia sfuma nel grigio e solo il presente si accende di bianco. All’interno ogni capitolo si apre con un grande numero e un titolo deciso, come quello sui brand commerciali e la Secessione viennese.',
      ],
      coverAlt:
        'Copertina nera del libro "The story is present." di Fabiana Ruotolo, con tipografia grigia e bianca',
      galleryAlts: [
        'Quarta di copertina del libro: "La storia del Graphic Design dai primi anni ad oggi." e un codice a barre',
        'Doppia pagina che apre il capitolo 09, "I brand commerciali e la Secessione viennese", testo bianco su nero',
      ],
    },
  } as Record<string, ProjectText>,

  frames: [
    {
      caption: 'Natura morta di una giornata piena.',
      alt: 'Still life su un portatile chiuso: una crema per le mani, un profumo, post-it, auricolari, una penna e un caffè da asporto',
    },
    {
      caption: 'Nero, bianco e un pensiero rosso.',
      alt: 'Scrivania in bianco e nero piena di schizzi di prodotto, con una rivista rossa aperta sulla parola "Design"',
    },
    {
      caption: 'Scegliere i fiori, con calma.',
      alt: 'Una coppia di anziani sceglie i fiori a una bancarella in strada, sotto gli alberi',
    },
    {
      caption: 'Un cestino pieno di piccoli piaceri.',
      alt: 'Cestino della spesa con una copia di Vogue, auricolari, un lucidalabbra, occhiali da sole, banane e una bottiglia di vino',
    },
    {
      caption: 'Momenti, legati insieme.',
      alt: 'Pila di stampe fotografiche in bianco e nero legate con lo spago; in cima, due persone che leggono su una panchina',
    },
    {
      caption: 'Sfogliare pagine in rosso.',
      alt: 'Mani con lo smalto rosso che sfogliano un libro fotografico su un tavolo rosso',
    },
    {
      caption: 'Caffè, luce morbida, nessun posto dove andare.',
      alt: 'Un caffellatte e un caffè freddo su un tavolino, accanto a una piccola lampada di metallo e a un biglietto stampato',
    },
    {
      caption: 'Il rito silenzioso del matcha.',
      alt: 'Bancone di legno con ciotole da tè, frustini e utensili mentre si prepara il matcha',
    },
    {
      caption: 'Precisione, servita di notte.',
      alt: 'Due chef con il cappello bianco impiattano a un bancone, di notte',
    },
  ],

  japan: {
    intro:
      'Strade, dettagli, luoghi silenziosi e vita di tutti i giorni: il Giappone visto con i miei occhi.',
    coverAlt:
      'Tokyo al tramonto vista dall’alto: la Tokyo Tower illuminata di arancione sopra la città, con la baia e il Rainbow Bridge sullo sfondo',
    cities: {
      tokyo: {
        note: 'Notti al neon, incroci senza fine e la calma nel mezzo.',
        alts: [
          'Nigiri di salmone e tonno sui piattini di Sushiro al bancone, sotto lo schermo per ordinare',
          'Uno stretto vicolo di Tokyo decorato con lanterne di carta, girasoli e palloncini',
          'La Tokyo Tower illuminata di notte sopra un distributore di benzina e un incrocio',
          'Una parete di negozio con peluche e portachiavi di Hello Kitty, My Melody e Cinnamoroll in kimono',
        ],
      },
      kyoto: {
        note: 'Templi, giardini e un ritmo più lento.',
        alts: [
          'Il Padiglione d’Oro del Kinkaku-ji riflesso nel suo laghetto, incorniciato dai pini sotto un cielo nuvoloso',
          'Un tavolo rotondo di legno con una teiera bianca e blu, due tazze e una lampada in vetro colorato',
          'Lo sguardo verso l’alto tra i fusti di un bosco di bambù a Kyoto',
          'Una strada di Kyoto di notte, con i taxi fermi al semaforo rosso sotto i portici',
        ],
      },
      nara: { note: 'Cervi nel parco e templi antichi.', alts: [] },
      osaka: {
        note: 'Street food, insegne luminose e notti lunghe.',
        alts: [
          'Il canale di Dotonbori al tramonto, un battello tra le insegne al neon sotto un cielo rosa',
          'Il Super Nintendo World di Osaka: una montagna di blocchi con il punto interrogativo, tubi verdi e Yoshi’s Adventure',
          'Una lunga scala mobile che sale in un tunnel di archi blu verso una calda luce gialla',
          'Uno chef di teppanyaki cuoce una bistecca sulla piastra, con lo skyline notturno di Osaka sullo sfondo',
        ],
      },
      okinawa: {
        note: 'Isole, mare e un altro ritmo.',
        alts: [
          'Un incrocio assolato a Naha, palme e persone con l’ombrellino sotto una grande nuvola bianca',
          'Due persone con maschera e boccaglio sedute a riva nell’acqua turchese e limpida, con isole verdi all’orizzonte',
          'Conchiglie e coralli sulla sabbia dorata accanto a infradito e a una borsa all’uncinetto con fiori',
          'Una ciotola di riso con carne brasata, uovo marinato e verdure, e accanto un taco rice',
        ],
      },
    } as Record<string, { note: string; alts: string[] }>,
    foodText: [
      'Il cibo è il mio modo di conoscere un posto. Il mio legame con la cucina asiatica, e con la cultura gastronomica giapponese più di tutte, fa parte di ogni viaggio.',
    ],
    stayTuned: 'Sto per tornare in Giappone. Nuove foto e nuovi capitoli sono in arrivo.',
    diaryAlts: [
      'Una strada affollata di Shinjuku di notte, piena di insegne al neon',
      'Il Kinkaku-ji, il Padiglione d’Oro, riflesso nel suo laghetto tra i pini',
      'Il Castello di Osaka con i tetti verdi e oro sopra gli alberi del parco, e lo skyline della città alle spalle',
      'Baia turchese a Okinawa con barche dal fondo di vetro su una spiaggia bianca e isolotti verdi',
    ],
  },

  food: {
    intro: [
      'Il cibo è la mia passione: il mio modo di viaggiare, ricordare e condividere.',
      'La cucina asiatica, e la cultura gastronomica giapponese più di tutte, ha il mio cuore.',
    ],
    statement: 'Ho provato troppi posti per nominarli tutti.',
    aside: 'Così lascio parlare le foto.',
    alts: [
      'Piatto di sushi con nigiri di salmone, ricciola e tonno e gunkan di tonno',
      'Nigiri di tonno e salmone sui piattini del nastro di Sushiro, con le bacchette in mano',
      'Piatti di nigiri di salmone, tonno e ricciola su un tavolo di legno',
      'Hot pot piccante con cavolo, tofu e mentaiko, e una ciotola di riso',
      'Manzo alla griglia a fette con cipollotto e riso a un bancone di legno',
      'Un mochi alla fragola tenuto in mano in una via dello shopping affollata',
      'Chirashi con sashimi, tamagoyaki e wasabi',
      'Croissant con crema alle fragole e due cappuccini in un café disegnato in 2D',
      'Degustazione di ochoco-don, piccole ciotole di riso, a un bancone scuro',
      'Piatti di carne scottata e funghi con vino bianco da MĀTT',
      'Matcha in polvere in una ciotola, un frustino e un dolce wagashi sul tatami',
      'Uno chef prepara il wasabi accanto a una bistecca di wagyu a fette e al riso',
      'Uno spiedino di pollo alla griglia tenuto davanti alla griglia per yakitori',
      'Un bento tenuto in mano sullo Shinkansen',
      'Set di ochoco-don con una pentola di terracotta e una teiera su un bancone scuro',
    ],
  },
}
