export const COPY = {
  en: {
    nav1: 'Menu', nav2: 'About', nav3: 'Book a table', nav3b: 'Reservation', nav4: 'Contact',
    contactTitle: 'Get in\ntouch', openingTitle: 'Opening',
    cAddress: 'Address', cPhone: 'Phone', cEmail: 'Email', cFollow: 'Follow',
    heroKicker: 'Sushi & wine — Heraklion, Crete',
    heroTitle: 'Quiet\nprecision',
    aboutTitle: 'Cretan fish, Japanese hands.',
    aboutP1: 'Nori opened on Korai street with a simple idea: sushi made close to the source. Heraklion sits between two seas, and the boats come in before dawn — sea bass, amberjack, red mullet, whatever the day gives.',
    aboutP2: 'The kitchen is small on purpose. Rice is seasoned twice a service; fish is portioned as orders come. We keep a short Greek and Japanese wine list, and we pour by the glass so you can follow the plate.',
    storyLabel: 'Our story',
    storyBody: 'What began as a five-seat counter has grown slowly, without ever leaving the same corner. Regulars sit where they always sat; visitors find us by word of mouth. That suits us.',
    menuNote: 'Prices in euro, VAT included · Allergen information on request',
    bookTitle: 'Reserve a table', bookSub: 'We hold reservations for fifteen minutes. For parties over six, please call us.',
    fDate: 'Date', fTime: 'Time', fGuests: 'Guests', fName: 'Name', fPhone: 'Phone', fNotes: 'Notes',
    phName: 'Full name', phNotes: 'Allergies, occasion, seating preference',
    fSubmit: 'Request a table',
    bookFine: 'You will receive a confirmation by phone. Same-day bookings —',
    sentTitle: 'Request received.',
    sentBody: 'Thank you. We will call to confirm your table shortly. If you do not hear from us within the hour, please ring the restaurant.',
    sentAgain: 'Book another table'
  },
  el: {
    nav1: 'Μενού', nav2: 'Το εστιατόριο', nav3: 'Κράτηση', nav3b: 'Κράτηση', nav4: 'Επικοινωνία',
    contactTitle: 'Ελάτε σε\nεπαφή', openingTitle: 'Ωράριο',
    cAddress: 'Διεύθυνση', cPhone: 'Τηλέφωνο', cEmail: 'Email', cFollow: 'Ακολουθήστε',
    heroKicker: 'Sushi & κρασί — Ηράκλειο, Κρήτη',
    heroTitle: 'Ήσυχη\nακρίβεια',
    aboutTitle: 'Κρητικό ψάρι, ιαπωνική τεχνική.',
    aboutP1: 'Το Nori άνοιξε στην Κοραή με μια απλή ιδέα: sushi φτιαγμένο κοντά στην πηγή. Το Ηράκλειο βρίσκεται ανάμεσα σε δύο θάλασσες και οι βάρκες γυρνούν πριν ξημερώσει — λαβράκι, μαγιάτικο, μπαρμπούνι, ό,τι δώσει η μέρα.',
    aboutP2: 'Η κουζίνα είναι μικρή επίτηδες. Το ρύζι καρυκεύεται δύο φορές τη βάρδια, το ψάρι μερίζεται με την παραγγελία. Κρατάμε σύντομη ελληνική και ιαπωνική λίστα κρασιών, σερβιρισμένη σε ποτήρι για να ακολουθεί το πιάτο.',
    storyLabel: 'Η ιστορία μας',
    storyBody: 'Ξεκινήσαμε με πέντε θέσεις σε έναν πάγκο και μεγαλώσαμε αργά, χωρίς ποτέ να φύγουμε από την ίδια γωνιά. Οι τακτικοί κάθονται όπου πάντα· οι επισκέπτες μας βρίσκουν από στόμα σε στόμα. Μας ταιριάζει.',
    menuNote: 'Τιμές σε ευρώ, με ΦΠΑ · Πληροφορίες αλλεργιογόνων κατόπιν αιτήματος',
    bookTitle: 'Κράτηση τραπεζιού', bookSub: 'Κρατάμε το τραπέζι για δεκαπέντε λεπτά. Για παρέες άνω των έξι, τηλεφωνήστε μας.',
    fDate: 'Ημερομηνία', fTime: 'Ώρα', fGuests: 'Άτομα', fName: 'Όνομα', fPhone: 'Τηλέφωνο', fNotes: 'Σημειώσεις',
    phName: 'Ονοματεπώνυμο', phNotes: 'Αλλεργίες, περίσταση, προτίμηση θέσης',
    fSubmit: 'Αίτημα κράτησης',
    bookFine: 'Θα λάβετε επιβεβαίωση τηλεφωνικά. Για αυθημερόν κρατήσεις —',
    sentTitle: 'Το αίτημα στάλθηκε.',
    sentBody: 'Σας ευχαριστούμε. Θα σας καλέσουμε σύντομα για να επιβεβαιώσουμε το τραπέζι. Αν δεν ακούσετε από εμάς μέσα σε μία ώρα, τηλεφωνήστε στο εστιατόριο.',
    sentAgain: 'Νέα κράτηση'
  }
};

export const MENU = {
  en: [
    { id: 'starters', title: 'Starters', items: [
      { name: 'Edamame', price: '€5.5', desc: 'Steamed young soybeans, Cretan sea salt.' },
      { name: 'Gyoza · 5 pc', price: '€8.5', desc: 'Pan-fried pork and cabbage dumplings, ponzu.' },
      { name: 'Tuna Tataki', price: '€13.5', desc: 'Seared tuna, sesame crust, citrus soy, spring onion.' },
      { name: 'Salmon Tartare', price: '€12', desc: 'Avocado, chives, yuzu, crisp nori.' },
      { name: 'Miso Soup', price: '€4.5', desc: 'Dashi, silken tofu, wakame.' }
    ] },
    { id: 'maki', title: 'Maki', items: [
      { name: 'Salmon Maki', price: '€6', desc: 'Six pieces, seasoned rice, nori.' },
      { name: 'Tuna Maki', price: '€6.5', desc: 'Six pieces, lean bluefin, wasabi.' },
      { name: 'Cucumber Maki', price: '€4.5', desc: 'Six pieces, sesame. Vegetarian.' },
      { name: 'Avocado Maki', price: '€5', desc: 'Six pieces, shiso. Vegetarian.' }
    ] },
    { id: 'uramaki', title: 'Uramaki', items: [
      { name: 'California', price: '€9.5', desc: 'Crab, avocado, cucumber, tobiko outside.' },
      { name: 'Spicy Tuna', price: '€11', desc: 'Tuna, chilli mayo, cucumber, sesame.' },
      { name: 'Dragon', price: '€13.5', desc: 'Grilled eel, avocado, unagi glaze.' },
      { name: 'Rainbow', price: '€14', desc: 'Tuna, salmon, sea bass and avocado over crab.' },
      { name: 'Garden', price: '€9', desc: 'Shiitake, asparagus, cucumber, tempura crumb. Vegetarian.' }
    ] },
    { id: 'signature', title: 'Signature', items: [
      { name: 'Nori Boat · 18 pc', price: '€42', desc: 'Chef’s selection of nigiri, maki and sashimi for two.' },
      { name: 'Crete Roll', price: '€17', desc: 'Line-caught sea bass, olive oil, lemon zest, capers.' },
      { name: 'Black Truffle Roll', price: '€19', desc: 'Wagyu, microgreens, truffle oil, gold leaf.' },
      { name: 'Wagyu Nigiri · 2 pc', price: '€16', desc: 'Seared A5 wagyu, ponzu, smoked salt.' }
    ] },
    { id: 'nigiri', title: 'Nigiri & Sashimi', items: [
      { name: 'Salmon Nigiri', price: '€4', desc: 'Per piece.' },
      { name: 'Sea Bass Nigiri', price: '€4.5', desc: 'Per piece, yuzu kosho.' },
      { name: 'Tuna Sashimi · 5 pc', price: '€15', desc: 'Cut to order, wasabi, pickled ginger.' }
    ] },
    { id: 'desserts', title: 'Desserts', items: [
      { name: 'Matcha Cheesecake', price: '€7.5', desc: 'Baked matcha, white chocolate, sesame crumb.' },
      { name: 'Mochi · 3 pc', price: '€7', desc: 'Yuzu, black sesame, mango.' },
      { name: 'Yuzu Sorbet', price: '€6', desc: 'With Cretan honey and shiso.' }
    ] }
  ],
  el: [
    { id: 'starters', title: 'Ορεκτικά', items: [
      { name: 'Edamame', price: '€5,5', desc: 'Φρέσκα σόγια στον ατμό, κρητικό θαλασσινό αλάτι.' },
      { name: 'Gyoza · 5 τεμ.', price: '€8,5', desc: 'Ζυμαράκια χοιρινού και λάχανου στο τηγάνι, ponzu.' },
      { name: 'Tataki τόνου', price: '€13,5', desc: 'Τόνος σοταρισμένος, κρούστα σουσαμιού, σόγια με εσπεριδοειδή.' },
      { name: 'Ταρτάρ σολομού', price: '€12', desc: 'Αβοκάντο, σχοινόπρασο, yuzu, τραγανό nori.' },
      { name: 'Σούπα miso', price: '€4,5', desc: 'Dashi, τόφου, wakame.' }
    ] },
    { id: 'maki', title: 'Maki', items: [
      { name: 'Maki σολομού', price: '€6', desc: 'Έξι τεμάχια, ρύζι sushi, nori.' },
      { name: 'Maki τόνου', price: '€6,5', desc: 'Έξι τεμάχια, τόνος, wasabi.' },
      { name: 'Maki αγγουριού', price: '€4,5', desc: 'Έξι τεμάχια, σουσάμι. Χορτοφαγικό.' },
      { name: 'Maki αβοκάντο', price: '€5', desc: 'Έξι τεμάχια, shiso. Χορτοφαγικό.' }
    ] },
    { id: 'uramaki', title: 'Uramaki', items: [
      { name: 'California', price: '€9,5', desc: 'Καβούρι, αβοκάντο, αγγούρι, tobiko.' },
      { name: 'Spicy τόνου', price: '€11', desc: 'Τόνος, πικάντικη μαγιονέζα, αγγούρι, σουσάμι.' },
      { name: 'Dragon', price: '€13,5', desc: 'Ψητό unagi, αβοκάντο, γλάσο unagi.' },
      { name: 'Rainbow', price: '€14', desc: 'Τόνος, σολομός, λαβράκι και αβοκάντο πάνω σε καβούρι.' },
      { name: 'Garden', price: '€9', desc: 'Shiitake, σπαράγγι, αγγούρι, τραγανό tempura. Χορτοφαγικό.' }
    ] },
    { id: 'signature', title: 'Υπογραφές', items: [
      { name: 'Nori Boat · 18 τεμ.', price: '€42', desc: 'Επιλογή του σεφ σε nigiri, maki και sashimi για δύο.' },
      { name: 'Crete Roll', price: '€17', desc: 'Λαβράκι, ελαιόλαδο, ξύσμα λεμονιού, κάπαρη.' },
      { name: 'Roll μαύρης τρούφας', price: '€19', desc: 'Wagyu, μικρόφυλλα, λάδι τρούφας, φύλλο χρυσού.' },
      { name: 'Nigiri wagyu · 2 τεμ.', price: '€16', desc: 'Wagyu A5 σοταρισμένο, ponzu, καπνιστό αλάτι.' }
    ] },
    { id: 'nigiri', title: 'Nigiri & Sashimi', items: [
      { name: 'Nigiri σολομού', price: '€4', desc: 'Ανά τεμάχιο.' },
      { name: 'Nigiri λαβρακιού', price: '€4,5', desc: 'Ανά τεμάχιο, yuzu kosho.' },
      { name: 'Sashimi τόνου · 5 τεμ.', price: '€15', desc: 'Κόβεται στην παραγγελία, wasabi, πίκλα τζίντζερ.' }
    ] },
    { id: 'desserts', title: 'Επιδόρπια', items: [
      { name: 'Cheesecake matcha', price: '€7,5', desc: 'Ψητό matcha, λευκή σοκολάτα, θρύμμα σουσαμιού.' },
      { name: 'Mochi · 3 τεμ.', price: '€7', desc: 'Yuzu, μαύρο σουσάμι, μάνγκο.' },
      { name: 'Σορμπέ yuzu', price: '€6', desc: 'Με κρητικό μέλι και shiso.' }
    ] }
  ]
};

export const HOURS = {
  en: [
    { day: 'Monday', time: '12:00 — 00:00' }, { day: 'Tuesday', time: '12:00 — 00:00' },
    { day: 'Wednesday', time: '12:00 — 00:00' }, { day: 'Thursday', time: '12:00 — 00:00' },
    { day: 'Friday', time: '12:00 — 01:00' }, { day: 'Saturday', time: '12:00 — 01:00' },
    { day: 'Sunday', time: '12:00 — 00:00' }
  ],
  el: [
    { day: 'Δευτέρα', time: '12:00 — 00:00' }, { day: 'Τρίτη', time: '12:00 — 00:00' },
    { day: 'Τετάρτη', time: '12:00 — 00:00' }, { day: 'Πέμπτη', time: '12:00 — 00:00' },
    { day: 'Παρασκευή', time: '12:00 — 01:00' }, { day: 'Σάββατο', time: '12:00 — 01:00' },
    { day: 'Κυριακή', time: '12:00 — 00:00' }
  ]
};

export const ACCOLADES = {
  en: [
    { title: 'TripAdvisor', sub: '4.0 · 93 reviews' },
    { title: 'Cretan boats', sub: 'Fish landed daily' },
    { title: 'Twelve seats', sub: 'Counter dining' }
  ],
  el: [
    { title: 'TripAdvisor', sub: '4,0 · 93 κριτικές' },
    { title: 'Κρητικές βάρκες', sub: 'Ψάρι κάθε μέρα' },
    { title: 'Δώδεκα θέσεις', sub: 'Φαγητό στον πάγκο' }
  ]
};
