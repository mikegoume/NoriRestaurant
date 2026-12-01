import { useLang } from '../context/LangContext';
import { ACCOLADES } from '../data/content';
import { BRAND } from '../data/brand';
import { imageSrc, imageAlt } from '../lib/brand-utils';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Footer from '../components/Footer';

const { images } = BRAND;
const cardStyle = { background: 'var(--surface)', border: '1px solid rgb(var(--text-rgb) / 0.07)', borderRadius: 14 };
const bodyText = { fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: 'var(--text-body)', maxWidth: '60ch', textWrap: 'pretty' };

export default function About() {
  const { t, lang } = useLang();
  const accolades = ACCOLADES[lang];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-start' }}>
      <div className="sidebar-hero">
        <ImagePlaceholder caption={imageAlt(images.aboutHero, lang)} src={imageSrc(images.aboutHero, 1400)} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgb(var(--shade-rgb) / 0.85), rgb(var(--shade-rgb) / 0.05) 55%)' }} />
        <h1 style={{ position: 'absolute', left: 'clamp(24px, 3vw, 48px)', bottom: 'clamp(26px, 3vw, 48px)', margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(44px, 6vw, 92px)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{t.nav2}</h1>
      </div>
      <div className="sidebar-main" style={{ flex: '1 1 520px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ ...cardStyle, padding: 'clamp(32px, 4vw, 66px)' }}>
          <h2 style={{ margin: '0 0 26px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(28px, 3.2vw, 48px)', lineHeight: 1.12, letterSpacing: '0.02em' }}>{t.aboutTitle}</h2>
          <p style={{ margin: '0 0 20px', ...bodyText }}>{t.aboutP1}</p>
          <p style={{ margin: 0, ...bodyText }}>{t.aboutP2}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
          {accolades.map((a) => (
            <div key={a.title} style={{ ...cardStyle, padding: '32px 20px', textAlign: 'center' }}>
              <div aria-hidden="true" style={{ fontSize: 9, letterSpacing: '0.6em', color: 'var(--accent)', marginBottom: 16 }}>◆</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 9 }}>{a.title}</div>
              <div style={{ fontSize: '10.5px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-label)' }}>{a.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ flex: '1 1 240px', minHeight: 320, position: 'relative', borderRadius: 14, overflow: 'hidden', background: 'var(--media)' }}>
            <ImagePlaceholder caption={imageAlt(images.aboutDetail, lang)} src={imageSrc(images.aboutDetail, 1000)} />
          </div>
          <div style={{ ...cardStyle, flex: '1 1 300px', padding: 'clamp(28px, 3vw, 48px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ flex: 1, height: 1, background: 'rgb(var(--text-rgb) / 0.18)' }} />
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, letterSpacing: '0.16em', textTransform: 'uppercase' }}>{t.storyLabel}</span>
              <span style={{ flex: 1, height: 1, background: 'rgb(var(--text-rgb) / 0.18)' }} />
            </div>
            <p style={{ margin: 0, fontSize: '14.5px', fontWeight: 300, lineHeight: 1.9, color: 'var(--text-body)', textWrap: 'pretty' }}>{t.storyBody}</p>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
