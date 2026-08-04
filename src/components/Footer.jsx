export default function Footer() {
  return (
    <footer
      style={{
        marginTop: 10, padding: '40px clamp(20px, 3vw, 44px)', background: '#0C0C0C',
        border: '1px solid rgba(243,236,221,0.06)', borderRadius: 14,
        display: 'flex', flexWrap: 'wrap', gap: '26px 40px', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, letterSpacing: '0.14em' }}>NORI</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 34px', fontSize: '10.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#6E6A62' }}>
        <a href="https://maps.google.com/?q=Nori+Korai+10+Heraklion+Crete" target="_blank" rel="noopener noreferrer">Κοραή 10, Ηράκλειο 712 02</a>
        <a href="tel:+302810333311">+30 2810 333311</a>
        <span>12:00 — 00:00</span>
      </div>
      <span style={{ fontSize: '10.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#48453F' }}>© 2026 Nori</span>
    </footer>
  );
}
