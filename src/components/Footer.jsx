import { useLang } from '../context/LangContext';
import { BRAND } from '../data/brand';
import { mapsLink } from '../lib/brand-utils';

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer
      style={{
        marginTop: 10, padding: '40px clamp(20px, 3vw, 44px)', background: 'var(--surface-alt)',
        border: '1px solid rgb(var(--text-rgb) / 0.06)', borderRadius: 14,
        display: 'flex', flexWrap: 'wrap', gap: '26px 40px', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, letterSpacing: '0.14em' }}>{BRAND.logo}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 34px', fontSize: '10.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-label)' }}>
        <a href={mapsLink(BRAND.mapsQuery)} target="_blank" rel="noopener noreferrer">{BRAND.address[lang]}</a>
        <a href={BRAND.phoneHref}>{BRAND.phone}</a>
        <span>{t.hoursSummary}</span>
      </div>
      <span style={{ fontSize: '10.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>© {new Date().getFullYear()} {BRAND.name[lang]}</span>
    </footer>
  );
}
