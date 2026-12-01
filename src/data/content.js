// Κείμενα του site σε δύο γλώσσες (el / en). Για νέο πελάτη αλλάζεις αυτό το
// αρχείο και το src/data/brand.js (όνομα, επικοινωνία, χρώματα, φωτογραφίες).

export const COPY = {
  en: {
    nav1: 'Menu', nav2: 'About', nav3: 'Book a table', nav3b: 'Reservation', nav4: 'Contact',
    contactTitle: 'Get in\ntouch', openingTitle: 'Opening',
    cAddress: 'Address', cPhone: 'Phone', cEmail: 'Email', cFollow: 'Follow',
    hoursSummary: 'Tue–Sun 13:00 — 00:00',
    heroKicker: 'Cretan taverna — Heraklion',
    heroTitle: 'Simple food,\ndone right',
    aboutTitle: 'Cretan cooking, the way it’s done at home.',
    aboutP1: 'We are a family-run taverna in Heraklion. We cook the way we learned at home: with olive oil from the area, cheese from small producers and greens in season.',
    aboutP2: 'The charcoal grill is lit every day. The slow-cooked dishes are made in the morning and served until they run out, and the wine comes from Cretan vineyards, by the carafe or by the bottle.',
    storyLabel: 'Our story',
    storyBody: 'It started with one table in the courtyard and a grill for friends. The friends brought others, and at some point the table became a taverna. The recipe hasn’t changed: good ingredients, a short menu and time to talk.',
    menuNote: 'Prices in euro, VAT included · Allergen information on request',
    bookTitle: 'Reserve a table', bookSub: 'We keep your table for fifteen minutes. For parties of more than 8, please call us.',
    fDate: 'Date', fTime: 'Time', fGuests: 'Guests', fName: 'Name', fPhone: 'Phone', fNotes: 'Notes',
    phName: 'Full name', phNotes: 'Allergies, occasion, courtyard or indoors',
    fSubmit: 'Request a table',
    bookFine: 'You will receive a confirmation by phone. Same-day bookings —',
    sentTitle: 'Request received.',
    sentBody: 'Thank you. We will call you shortly to confirm your table. If you don’t hear from us within the hour, please give us a ring.',
    sentDemo: '(Demo: this booking is not sent)',
    sentAgain: 'Book another table',
    demoBadge: 'Demo site · design by MG.DEV Studio',
  },
  el: {
    nav1: 'Μενού', nav2: 'Η ταβέρνα', nav3: 'Κράτηση', nav3b: 'Κράτηση', nav4: 'Επικοινωνία',
    contactTitle: 'Ελάτε σε\nεπαφή', openingTitle: 'Ωράριο',
    cAddress: 'Διεύθυνση', cPhone: 'Τηλέφωνο', cEmail: 'Email', cFollow: 'Ακολουθήστε',
    hoursSummary: 'Τρ–Κυ 13:00 — 00:00',
    heroKicker: 'Κρητική ταβέρνα — Ηράκλειο',
    heroTitle: 'Απλό φαγητό,\nσωστά φτιαγμένο',
    aboutTitle: 'Κρητική κουζίνα, όπως γίνεται στο σπίτι.',
    aboutP1: 'Είμαστε μια οικογενειακή ταβέρνα στο Ηράκλειο. Μαγειρεύουμε όπως μάθαμε στο σπίτι: με ελαιόλαδο από την περιοχή, τυριά από μικρούς παραγωγούς και χόρτα της εποχής.',
    aboutP2: 'Η ψησταριά ανάβει με κάρβουνο κάθε μέρα. Τα μαγειρευτά γίνονται από το πρωί και σερβίρονται μέχρι να τελειώσουν, και το κρασί έρχεται από κρητικά αμπέλια, σε καράφα ή σε μπουκάλι.',
    storyLabel: 'Η ιστορία μας',
    storyBody: 'Όλα ξεκίνησαν από ένα τραπέζι στην αυλή και μια σχάρα για τους φίλους. Οι φίλοι έφεραν κι άλλους, και κάποια στιγμή το τραπέζι έγινε ταβέρνα. Η συνταγή δεν άλλαξε: καλά υλικά, λίγα πιάτα και χρόνος για κουβέντα.',
    menuNote: 'Τιμές σε ευρώ, με ΦΠΑ · Πληροφορίες αλλεργιογόνων κατόπιν αιτήματος',
    bookTitle: 'Κράτηση τραπεζιού', bookSub: 'Κρατάμε το τραπέζι για δεκαπέντε λεπτά. Για παρέες άνω των 8, τηλεφωνήστε μας.',
    fDate: 'Ημερομηνία', fTime: 'Ώρα', fGuests: 'Άτομα', fName: 'Όνομα', fPhone: 'Τηλέφωνο', fNotes: 'Σημειώσεις',
    phName: 'Ονοματεπώνυμο', phNotes: 'Αλλεργίες, περίσταση, αυλή ή μέσα',
    fSubmit: 'Αίτημα κράτησης',
    bookFine: 'Θα λάβετε επιβεβαίωση τηλεφωνικά. Για αυθημερόν κρατήσεις —',
    sentTitle: 'Το αίτημα στάλθηκε.',
    sentBody: 'Σας ευχαριστούμε. Θα σας καλέσουμε σύντομα για να επιβεβαιώσουμε το τραπέζι. Αν δεν σας πάρουμε μέσα σε μία ώρα, τηλεφωνήστε μας.',
    sentDemo: '(Demo: η κράτηση δεν αποστέλλεται)',
    sentAgain: 'Νέα κράτηση',
    demoBadge: 'Demo site · σχεδιασμός MG.DEV Studio',
  }
};

// Τα id των κατηγοριών αντιστοιχούν στα images.menuThumbs του brand.js.
// \u00AD = «μαλακό» ενωτικό: σημείο όπου μια μεγάλη λέξη μπορεί να κοπεί με παύλα στο κινητό.
export const MENU = {
  en: [
    { id: 'starters', title: 'Starters', items: [
      { name: 'Dakos', price: '€6.50', desc: 'Barley rusk, grated tomato, myzithra cheese.' },
      { name: 'Chochlioi boumbou\u00ADristi', price: '€8.00', desc: 'Cretan snails, pan-fried with vinegar and rosemary.' },
      { name: 'Kalitsounia', price: '€5.50', desc: 'Little pies with myzithra cheese and honey.' },
      { name: 'Graviera saganaki', price: '€7.00', desc: 'Pan-fried graviera cheese with thyme honey.' }
    ] },
    { id: 'salads', title: 'Salads', items: [
      { name: 'Choriatiki', price: '€8.50', desc: 'Greek salad: tomato, cucumber, feta, olives.' },
      { name: 'Stamnagathi', price: '€6.00', desc: 'Boiled wild greens with lemon and olive oil.' }
    ] },
    { id: 'mains', title: 'Mains', items: [
      { name: 'Apaki', price: '€8.50', desc: 'Smoked pork, finished on the grill.' },
      { name: 'Arni me stamna\u00ADgathi', price: '€14.50', desc: 'Slow-cooked lamb with wild greens and lemon.' },
      { name: 'Gamopilafo', price: '€12.00', desc: 'Traditional Cretan pilaf, with boiled meat.' },
      { name: 'Moussakas', price: '€11.00', desc: 'With aubergines and potatoes.' }
    ] },
    { id: 'desserts', title: 'Desserts', items: [
      { name: 'Sfakiani pita', price: '€5.00', desc: 'Thin cheese pie with honey.' },
      { name: 'Galakto\u00ADboureko', price: '€5.50', desc: 'Homemade custard pie in filo.' }
    ] }
  ],
  el: [
    { id: 'starters', title: 'Ορεκτικά', items: [
      { name: 'Ντάκος', price: '€6,50', desc: 'Κριθαροκουλούρα, ντομάτα, μυζήθρα.' },
      { name: 'Χοχλιοί μπουμπου\u00ADριστοί', price: '€8,00', desc: 'Με ξύδι και δεντρολίβανο.' },
      { name: 'Καλιτσούνια', price: '€5,50', desc: 'Με μυζήθρα και μέλι.' },
      { name: 'Γραβιέρα σαγανάκι', price: '€7,00', desc: 'Με θυμαρίσιο μέλι.' }
    ] },
    { id: 'salads', title: 'Σαλάτες', items: [
      { name: 'Χωριάτικη', price: '€8,50', desc: 'Ντομάτα, αγγούρι, φέτα, ελιές.' },
      { name: 'Σταμναγκάθι', price: '€6,00', desc: 'Βραστό, με λεμόνι και ελαιόλαδο.' }
    ] },
    { id: 'mains', title: 'Κυρίως', items: [
      { name: 'Απάκι', price: '€8,50', desc: 'Καπνιστό χοιρινό στη σχάρα.' },
      { name: 'Αρνί με σταμνα\u00ADγκάθι', price: '€14,50', desc: 'Λεμονάτο, σιγοψημένο.' },
      { name: 'Γαμοπίλαφο', price: '€12,00', desc: 'Παραδοσιακό, με βραστό κρέας.' },
      { name: 'Μουσακάς', price: '€11,00', desc: 'Με μελιτζάνες και πατάτες.' }
    ] },
    { id: 'desserts', title: 'Γλυκά', items: [
      { name: 'Σφακιανή πίτα', price: '€5,00', desc: 'Με μέλι.' },
      { name: 'Γαλακτο\u00ADμπούρεκο', price: '€5,50', desc: 'Σπιτικό.' }
    ] }
  ]
};

export const HOURS = {
  en: [
    { day: 'Monday', time: 'Closed' }, { day: 'Tuesday', time: '13:00 — 00:00' },
    { day: 'Wednesday', time: '13:00 — 00:00' }, { day: 'Thursday', time: '13:00 — 00:00' },
    { day: 'Friday', time: '13:00 — 00:00' }, { day: 'Saturday', time: '13:00 — 00:00' },
    { day: 'Sunday', time: '13:00 — 00:00' }
  ],
  el: [
    { day: 'Δευτέρα', time: 'Κλειστά' }, { day: 'Τρίτη', time: '13:00 — 00:00' },
    { day: 'Τετάρτη', time: '13:00 — 00:00' }, { day: 'Πέμπτη', time: '13:00 — 00:00' },
    { day: 'Παρασκευή', time: '13:00 — 00:00' }, { day: 'Σάββατο', time: '13:00 — 00:00' },
    { day: 'Κυριακή', time: '13:00 — 00:00' }
  ]
};

export const ACCOLADES = {
  en: [
    { title: 'Cretan produce', sub: 'From local producers' },
    { title: 'Charcoal grill', sub: 'Lit every day' },
    { title: 'Courtyard', sub: 'Tables outside all summer' }
  ],
  el: [
    { title: 'Κρητικά προϊόντα', sub: 'Από τοπικούς παραγωγούς' },
    { title: 'Ψησταριά', sub: 'Κάρβουνο κάθε μέρα' },
    { title: 'Αυλή', sub: 'Τραπέζια έξω όλο το καλοκαίρι' }
  ]
};
