// ─────────────────────────────────────────────────────────────────────────────
// Ρυθμίσεις πελάτη (brand). Για νέο demo αλλάζεις ΜΟΝΟ αυτό το αρχείο και το
// src/data/content.js. Δες README → «Νέο demo για πελάτη».
// ─────────────────────────────────────────────────────────────────────────────

export const BRAND = {
  // ── Ταυτότητα ──────────────────────────────────────────────────────────────
  name: { el: 'Αλάτι & Ρίγανη', en: 'Alati & Rigani' },
  logo: 'ΑΛΑΤΙ & ΡΙΓΑΝΗ', // σύντομο όνομα για τη μπάρα και το footer
  initials: 'Α&Ρ', // για το favicon
  tagline: { el: 'Κρητική ταβέρνα — Ηράκλειο', en: 'Cretan taverna — Heraklion' },

  // ── <head>: τίτλος σελίδας & περιγραφή ─────────────────────────────────────
  meta: {
    title: {
      el: 'Αλάτι & Ρίγανη — Κρητική ταβέρνα στο Ηράκλειο',
      en: 'Alati & Rigani — Cretan taverna in Heraklion',
    },
    description: {
      el: 'Κρητική ταβέρνα στο Ηράκλειο: μεζέδες, ψητά στα κάρβουνα, τοπικά προϊόντα και κρασί. Κλείστε τραπέζι online.',
      en: 'A Cretan taverna in Heraklion: meze, charcoal grill, local produce and Cretan wine. Book a table online.',
    },
  },

  // ── Επικοινωνία ────────────────────────────────────────────────────────────
  address: { el: 'Ηράκλειο, Κρήτη', en: 'Heraklion, Crete' },
  mapsQuery: 'Heraklion Crete', // τι ανοίγει το Google Maps (link + χάρτης)
  mapZoom: 13,
  phone: '2810 000 000', // όπως εμφανίζεται
  phoneHref: 'tel:+302810000000', // για το κλικ
  email: 'hello@example.com',

  // Όλα προαιρετικά. Βάλε url: '' (ή σβήσε τη γραμμή) για να μη φαίνεται.
  // short = το κείμενο στο στρογγυλό κουμπί πάνω στη φωτογραφία της αρχικής.
  social: [
    { label: 'Instagram', short: 'IG', url: 'https://www.instagram.com/' },
    // { label: 'Facebook', short: 'FB', url: 'https://www.facebook.com/' },
  ],

  // ── Κρατήσεις (φόρμα) ──────────────────────────────────────────────────────
  booking: {
    firstSlot: '13:00', // πρώτη ώρα στη λίστα
    lastSlot: '23:00', // τελευταία ώρα στη λίστα
    slotMinutes: 30,
    defaultTime: '20:00',
    maxGuests: 8, // πάνω από αυτό εμφανίζεται «8+» (το κείμενο στο content.js)
  },

  // ── Χρώματα θέματος ────────────────────────────────────────────────────────
  // Γίνονται CSS variables (π.χ. textBody → --text-body και --text-body-rgb)
  // και τα διαβάζουν όλα τα components.
  colors: {
    background: '#080808', // φόντο σελίδας
    surface: '#0F0F0F', // κάρτες
    surfaceAlt: '#0C0C0C', // footer, κάρτα μενού
    media: '#101010', // φόντο πίσω από φωτογραφίες / placeholders
    input: '#131313', // πεδία φόρμας
    control: '#151311', // κουμπιά της μπάρας
    overlay: '#0A0A0A', // μενού κινητού, μπάρα
    shade: '#040404', // σκίαση πάνω στις φωτογραφίες
    text: '#F3ECDD', // κύριο κείμενο (κρεμ), γραμμές, κουμπί υποβολής
    textStrong: '#FFFFFF', // hover
    textSoft: '#D6CFC0',
    textNav: '#C9C2B4',
    textKicker: '#B9B2A4',
    textBody: '#A9A296',
    textDesc: '#8B8478',
    textLabel: '#6E6A62',
    textNote: '#5E5A54',
    textFaint: '#48453F',
    accent: '#C9A227', // διακοσμητικό χρώμα (σελίδα «Η ταβέρνα»)
    scrollbar: '#24211D',
  },

  // ── Φωτογραφίες ────────────────────────────────────────────────────────────
  // id = Unsplash id (το κομμάτι μετά το "photo-" στο images.unsplash.com)
  //   ή src = δικό σου αρχείο στο public/ (π.χ. '/photos/hero.jpg') ή πλήρες URL.
  // Αν λείπουν και τα δύο, εμφανίζεται placeholder με το alt κείμενο.
  // Πηγές & links: CREDITS.md
  images: {
    hero: { id: '1542528180-0c79567c66de', alt: { el: 'Μεζέδες και ψωμί στο τραπέζι', en: 'Meze and bread on the table' } },
    homeMenu: { id: '1769481614068-47cfb4d1f125', alt: { el: 'Χωριάτικη με φέτα και ρίγανη', en: 'Greek salad with feta and oregano' } },
    homeBook: { id: '1668971543577-6a9234cadfae', alt: { el: 'Πιάτο και ποτήρι κόκκινο κρασί', en: 'A plate and a glass of red wine' } },
    homeAbout: { id: '1508615263227-c5d58c1e5821', alt: { el: 'Κρέας στη σχάρα με κάρβουνα', en: 'Meat on the charcoal grill' } },
    menuHero: { id: '1555939594-58d7cb561ad1', alt: { el: 'Ψητά και μεζέδες', en: 'Grilled meats and meze' } },
    aboutHero: { id: '1561583285-33f3fcf8c760', alt: { el: 'Τραπέζια με καρό τραπεζομάντιλα στη βεράντα', en: 'Tables with checked cloths on the terrace' } },
    aboutDetail: { id: '1558030089-02acba3c214e', alt: { el: 'Ψήσιμο στα κάρβουνα', en: 'Cooking over charcoal' } },
    bookHero: { id: '1595311229337-9b538bd7fdb4', alt: { el: 'Στρωμένο τραπέζι με ποτήρια', en: 'A table laid with glasses' } },
    contactHero: { id: '1474979266404-7eaacbcd87c5', alt: { el: 'Ελαιόλαδο και ελιές', en: 'Olive oil and olives' } },
    contactGrid: [
      { id: '1698775942613-3e9fc114b2a1', alt: { el: 'Ελιές', en: 'Olives' } },
      { id: '1766589152485-9aafd9812a19', alt: { el: 'Παϊδάκια στη σχάρα', en: 'Grilled lamb chops' } },
      { id: '1619941862585-cd4fa9a4c2cb', alt: { el: 'Μεζέδες', en: 'Meze' } },
      { id: '1779570303629-26bf572fc392', alt: { el: 'Γλυκό ταψιού', en: 'Syrup pastry' } },
    ],
    // Μικρές φωτογραφίες δίπλα στα πιάτα (tablet/κινητό), ανά κατηγορία μενού
    // (το κλειδί είναι το id της κατηγορίας στο content.js). Κάνουν κύκλο.
    menuThumbs: {
      starters: [
        { id: '1542528180-0c79567c66de' },
        { id: '1619941862585-cd4fa9a4c2cb' },
      ],
      salads: [
        { id: '1769481614068-47cfb4d1f125' },
        { id: '1778449532114-430396ada55b' },
      ],
      mains: [
        { id: '1766589152283-560b6d0d0fb6' },
        { id: '1771285119318-b342c3ecc51c' },
        { id: '1766589152485-9aafd9812a19' },
      ],
      desserts: [
        { id: '1779570303629-26bf572fc392' },
        { id: '1783199352933-1cbbc176eb0c' },
      ],
    },
  },

  // ── Ετικέτα «Demo» ─────────────────────────────────────────────────────────
  // enabled: false όταν το site γίνει πραγματικό (κρύβει την ετικέτα κάτω δεξιά
  // και τη σημείωση «Demo» στη φόρμα κράτησης). Τα κείμενα είναι στο content.js.
  demo: {
    enabled: true,
    url: 'https://www.instagram.com/mg.dev_studio/',
  },
};
