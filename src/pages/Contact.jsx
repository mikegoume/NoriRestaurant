import { useLang } from '../context/LangContext';
import { HOURS } from '../data/content';
import { BRAND } from '../data/brand';
import { imageSrc, imageAlt, mapsLink, mapsEmbed, activeSocials } from '../lib/brand-utils';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Footer from '../components/Footer';

const { images } = BRAND;
const rowStyle = { display: 'flex', flexWrap: 'wrap', gap: '8px 20px', justifyContent: 'space-between', alignItems: 'baseline' };
const rowLabelStyle = { fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--text-label)' };
const cardStyle = { background: 'var(--surface)', border: '1px solid rgb(var(--text-rgb) / 0.07)', borderRadius: 14, padding: 'clamp(28px, 3vw, 44px)', display: 'flex', flexDirection: 'column' };
const tileStyle = { position: 'relative', borderRadius: 14, overflow: 'hidden', background: 'var(--media)' };

function CardTitle({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 'clamp(34px, 5vw, 64px)' }}>
      <span style={{ width: 34, height: 1, background: 'rgb(var(--text-rgb) / 0.2)' }} />
      <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(22px, 2.2vw, 30px)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{children}</h2>
      <span style={{ width: 34, height: 1, background: 'rgb(var(--text-rgb) / 0.2)' }} />
    </div>
  );
}

export default function Contact() {
  const { t, lang } = useLang();
  const hours = HOURS[lang];
  const socials = activeSocials(BRAND.social);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-start' }}>
      <div className="sidebar-hero">
        <ImagePlaceholder caption={imageAlt(images.contactHero, lang)} src={imageSrc(images.contactHero, 1400)} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgb(var(--shade-rgb) / 0.85), rgb(var(--shade-rgb) / 0.05) 55%)' }} />
        <h1 style={{ position: 'absolute', left: 'clamp(24px, 3vw, 48px)', bottom: 'clamp(26px, 3vw, 48px)', margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(40px, 5vw, 82px)', lineHeight: 1.02, letterSpacing: '0.03em', textTransform: 'uppercase', whiteSpace: 'pre-line' }}>{t.contactTitle}</h1>
      </div>
      <div className="sidebar-main" style={{ flex: '1 1 520px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ ...cardStyle, flex: '1 1 320px' }}>
            <CardTitle>{t.openingTitle}</CardTitle>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 17 }}>
              {hours.map((h) => (
                <div key={h.day} style={{ display: 'flex', alignItems: 'baseline', gap: 12, fontSize: '13.5px', fontWeight: 300 }}>
                  <span style={{ color: 'var(--text-soft)' }}>{h.day}</span>
                  <span style={{ flex: 1, borderBottom: '1px dotted rgb(var(--text-rgb) / 0.18)' }} />
                  <span style={{ color: 'var(--text-body)', letterSpacing: '0.04em' }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: '1 1 260px', display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr', gap: 10, minHeight: 300 }}>
            {images.contactGrid.slice(0, 4).map((img, i) => (
              <div key={i} style={tileStyle}>
                <ImagePlaceholder caption={imageAlt(img, lang)} src={imageSrc(img, 600)} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ flex: '1 1 320px', minHeight: 380, borderRadius: 14, overflow: 'hidden', background: 'var(--media)', border: '1px solid rgb(var(--text-rgb) / 0.07)' }}>
            <iframe
              title="Map"
              src={mapsEmbed(BRAND.mapsQuery, BRAND.mapZoom)}
              style={{ width: '100%', height: '100%', minHeight: 380, border: 0, filter: 'invert(0.92) hue-rotate(180deg) saturate(0.5) contrast(0.9)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div style={{ ...cardStyle, flex: '1 1 280px' }}>
            <CardTitle>{t.nav4}</CardTitle>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={rowStyle}>
                <span style={rowLabelStyle}>{t.cAddress}</span>
                <a href={mapsLink(BRAND.mapsQuery)} target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, textAlign: 'right', lineHeight: 1.6 }}>{BRAND.address[lang]}</a>
              </div>
              <div style={rowStyle}>
                <span style={rowLabelStyle}>{t.cPhone}</span>
                <a href={BRAND.phoneHref} style={{ fontSize: 14 }}>{BRAND.phone}</a>
              </div>
              <div style={rowStyle}>
                <span style={rowLabelStyle}>{t.cEmail}</span>
                <a href={`mailto:${BRAND.email}`} style={{ fontSize: 14 }}>{BRAND.email}</a>
              </div>
              {socials.length > 0 && (
                <div style={rowStyle}>
                  <span style={rowLabelStyle}>{t.cFollow}</span>
                  <span style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 14 }}>
                    {socials.map((s) => (
                      <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
                    ))}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
