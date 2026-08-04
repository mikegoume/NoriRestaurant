import { useLang } from '../context/LangContext';
import { HOURS } from '../data/content';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Footer from '../components/Footer';
import menuPhoto from '../assets/menu.jpg';
import menu2Photo from '../assets/menu2.jpg';
import maincourse1Photo from '../assets/maincourse1.jpg';
import outlabelPhoto from '../assets/outlabel.jpg';

const rowStyle = { display: 'flex', flexWrap: 'wrap', gap: '8px 20px', justifyContent: 'space-between', alignItems: 'baseline' };
const rowLabelStyle = { fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#6E6A62' };

export default function Contact() {
  const { t, lang } = useLang();
  const hours = HOURS[lang];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 380px', position: 'sticky', top: 10, height: 'calc(100vh - 20px)', minHeight: 460, borderRadius: 14, overflow: 'hidden', background: '#101010' }}>
        <ImagePlaceholder caption="Signature roll, close up" src={menuPhoto} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgba(4,4,4,0.85), rgba(4,4,4,0.05) 55%)' }} />
        <h1 style={{ position: 'absolute', left: 'clamp(24px, 3vw, 48px)', bottom: 'clamp(26px, 3vw, 48px)', margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(40px, 5vw, 82px)', lineHeight: 1.02, letterSpacing: '0.03em', textTransform: 'uppercase', whiteSpace: 'pre-line' }}>{t.contactTitle}</h1>
      </div>
      <div style={{ flex: '1 1 520px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ flex: '1 1 320px', background: '#0F0F0F', border: '1px solid rgba(243,236,221,0.07)', borderRadius: 14, padding: 'clamp(28px, 3vw, 44px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 'clamp(34px, 5vw, 64px)' }}>
              <span style={{ width: 34, height: 1, background: 'rgba(243,236,221,0.2)' }} />
              <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(22px, 2.2vw, 30px)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{t.openingTitle}</h2>
              <span style={{ width: 34, height: 1, background: 'rgba(243,236,221,0.2)' }} />
            </div>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 17 }}>
              {hours.map((h) => (
                <div key={h.day} style={{ display: 'flex', alignItems: 'baseline', gap: 12, fontSize: '13.5px', fontWeight: 300 }}>
                  <span style={{ color: '#D6CFC0' }}>{h.day}</span>
                  <span style={{ flex: 1, borderBottom: '1px dotted rgba(243,236,221,0.18)' }} />
                  <span style={{ color: '#A9A296', letterSpacing: '0.04em' }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: '1 1 260px', display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoRows: '1fr', gap: 10, minHeight: 300 }}>
            <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', background: '#101010' }}><ImagePlaceholder caption="Dish" src={menu2Photo} /></div>
            <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', background: '#101010' }}><ImagePlaceholder caption="Dish" src={maincourse1Photo} /></div>
            <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', background: '#101010' }}><ImagePlaceholder caption="Chef at work" /></div>
            <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', background: '#101010' }}><ImagePlaceholder caption="Detail" src={outlabelPhoto} /></div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ flex: '1 1 320px', minHeight: 380, borderRadius: 14, overflow: 'hidden', background: '#101010', border: '1px solid rgba(243,236,221,0.07)' }}>
            <iframe
              title="Map"
              src="https://maps.google.com/maps?q=Korai%2010%2C%20Heraklion%20712%2002%2C%20Greece&z=15&output=embed"
              style={{ width: '100%', height: '100%', minHeight: 380, border: 0, filter: 'invert(0.92) hue-rotate(180deg) saturate(0.5) contrast(0.9)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div style={{ flex: '1 1 280px', background: '#0F0F0F', border: '1px solid rgba(243,236,221,0.07)', borderRadius: 14, padding: 'clamp(28px, 3vw, 44px)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 'clamp(34px, 5vw, 64px)' }}>
              <span style={{ width: 34, height: 1, background: 'rgba(243,236,221,0.2)' }} />
              <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(22px, 2.2vw, 30px)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{t.nav4}</h2>
              <span style={{ width: 34, height: 1, background: 'rgba(243,236,221,0.2)' }} />
            </div>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={rowStyle}>
                <span style={rowLabelStyle}>{t.cAddress}</span>
                <a href="https://maps.google.com/?q=Nori+Korai+10+Heraklion+Crete" target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, textAlign: 'right', lineHeight: 1.6 }}>Κοραή 10<br />712 02 Ηράκλειο</a>
              </div>
              <div style={rowStyle}>
                <span style={rowLabelStyle}>{t.cPhone}</span>
                <a href="tel:+302810333311" style={{ fontSize: 14 }}>+30 2810 333311</a>
              </div>
              <div style={rowStyle}>
                <span style={rowLabelStyle}>{t.cEmail}</span>
                <a href="mailto:hello@nori.gr" style={{ fontSize: 14 }}>hello@nori.gr</a>
              </div>
              <div style={rowStyle}>
                <span style={rowLabelStyle}>{t.cFollow}</span>
                <span style={{ display: 'flex', gap: 16, fontSize: 14 }}>
                  <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a href="https://www.tripadvisor.com.gr/Restaurant_Review-g189417-d17585896-Reviews-Nori-Heraklion_Crete.html" target="_blank" rel="noopener noreferrer">TripAdvisor</a>
                </span>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
