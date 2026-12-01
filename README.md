# Restaurant demo site

Demo site για εστιατόριο / ταβέρνα, για παρουσίαση σε υποψήφιους πελάτες. React 18 + Vite + React Router, με δύο γλώσσες (EL / EN).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # παραγωγή στο dist/
npm run lint
```

Σελίδες: `/` (αρχική), `/menu`, `/about`, `/book` (κράτηση), `/contact`.

## Νέο demo για πελάτη

Για νέο πελάτη αλλάζεις **μόνο δύο αρχεία**:

| Αρχείο | Τι περιέχει |
|---|---|
| `src/data/brand.js` | Όνομα, logo, αρχικά για το favicon, tagline, `<title>` και meta description, διεύθυνση, query για το Google Maps, τηλέφωνο, email, social, ρυθμίσεις φόρμας κράτησης (ώρες, μέγιστη παρέα), χρώματα θέματος, φωτογραφίες, ετικέτα Demo |
| `src/data/content.js` | Όλα τα κείμενα σε ελληνικά και αγγλικά: hero, about, φόρμα κράτησης, μενού, ωράριο, τα τρία «χαρακτηριστικά» της σελίδας About |

### Βήματα

1. Νέο branch, π.χ. `git switch -c demo-<πελάτης>`.
2. **`brand.js`**: άλλαξε ταυτότητα και επικοινωνία (`name`, `logo`, `initials`, `tagline`, `meta`, `address`, `mapsQuery`, `phone`, `phoneHref`, `email`).
   - `social`: κράτα μόνο όσα έχει ο πελάτης. Αν ένα στοιχείο έχει κενό `url`, δεν εμφανίζεται. Αν η λίστα είναι άδεια, κρύβονται και τα κουμπιά της αρχικής και η γραμμή «Ακολουθήστε».
   - `colors`: η παλέτα του θέματος. Το vite.config.js τη μετατρέπει σε CSS variables (`--text`, `--text-rgb`, `--background`…) μέσα στο `index.html`, οπότε το site δεν αναβοσβήνει με λάθος χρώμα την ώρα που φορτώνει.
   - `booking`: πρώτη και τελευταία ώρα, βήμα σε λεπτά, μέγιστη παρέα. Το κείμενο «Για παρέες άνω των N» είναι στο `content.js` (`bookSub`).
3. **`content.js`**: γράψε τα κείμενα και το μενού και στις δύο γλώσσες. Τα `id` των κατηγοριών του μενού (`starters`, `mains`…) πρέπει να ταιριάζουν με τα κλειδιά του `images.menuThumbs` στο `brand.js`. Σε πολύ μεγάλες λέξεις βάλε `­` (μαλακό ενωτικό) στο σημείο όπου επιτρέπεται να κοπούν στο κινητό.
4. `npm run dev` και έλεγξε όλες τις σελίδες σε ελληνικά και αγγλικά, σε desktop και κινητό.

Το `<title>`, η περιγραφή, το favicon (SVG με τα `initials`) και τα χρώματα του `index.html` βγαίνουν αυτόματα από το `brand.js`. Μην τα αλλάζεις με το χέρι.

### Πού μπαίνουν οι φωτογραφίες

Όλες δηλώνονται στο `brand.js` → `images`. Κάθε θέση (`hero`, `homeMenu`, `homeBook`, `homeAbout`, `menuHero`, `aboutHero`, `aboutDetail`, `bookHero`, `contactHero`, `contactGrid` ×4, `menuThumbs` ανά κατηγορία) δέχεται ένα από τα παρακάτω:

- **Unsplash**: `{ id: '1542528180-0c79567c66de', alt: { el, en } }`. Το `id` είναι το κομμάτι μετά το `photo-` στο `https://images.unsplash.com/photo-…`. Το URL το φτιάχνει ο helper `unsplash(id, w)` στο `src/lib/brand-utils.js`, με το κατάλληλο πλάτος για κάθε θέση.
- **Δικές σου φωτογραφίες**: βάλε τα αρχεία στον φάκελο `public/photos/` και γράψε `{ src: '/photos/hero.jpg', alt: { el, en } }`. Το `src` δέχεται και πλήρες URL.
- **Χωρίς φωτογραφία**: αν δεν υπάρχει ούτε `id` ούτε `src`, εμφανίζεται placeholder με το κείμενο του `alt`.

Ενημέρωσε το `CREDITS.md` με την πηγή κάθε φωτογραφίας. Μην χρησιμοποιείς φωτογραφίες με αναγνωρίσιμα πρόσωπα ή ταμπέλες άλλων μαγαζιών.

### Όταν το site γίνει πραγματικό (αφαίρεση «Demo»)

1. `src/data/brand.js` → `demo.enabled: false`. Κρύβει την ετικέτα κάτω δεξιά, τη σημείωση «(Demo: η κράτηση δεν αποστέλλεται)» στη φόρμα και την κενή λωρίδα στο κάτω μέρος της σελίδας.
2. `index.html`: σβήσε τη γραμμή `<meta name="robots" content="noindex" />`, ώστε το site να εμφανίζεται στις μηχανές αναζήτησης.
3. Η φόρμα κράτησης **δεν στέλνει** τίποτα (μόνο δείχνει το μήνυμα επιτυχίας). Σύνδεσέ την με κάποια υπηρεσία (email, Formspree, backend κ.λπ.) στο `submit` του `src/pages/Book.jsx`.
4. Βάλε τα πραγματικά `phone`, `phoneHref`, `email`, `address` και `mapsQuery`. Το `mapsQuery` μπορεί να είναι πλήρης διεύθυνση, ώστε ο χάρτης να δείχνει το μαγαζί.

## Δομή

```
src/
  data/brand.js        ← ρυθμίσεις πελάτη
  data/content.js      ← κείμενα EL/EN, μενού, ωράριο
  lib/brand-utils.js   ← unsplash(), CSS variables, favicon, links χάρτη
  lib/useFitText.js    ← προσαρμόζει τον τίτλο του hero στο πλάτος
  components/          ← Nav, Footer, ImagePlaceholder, DemoBadge
  pages/               ← Home, Menu, About, Book, Contact
```
