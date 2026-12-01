import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { BRAND } from '../data/brand';
import { imageSrc, imageAlt, activeSocials } from '../lib/brand-utils';
import useFitText from '../lib/useFitText';
import ImagePlaceholder from '../components/ImagePlaceholder';

const { images } = BRAND;

export default function Home() {
  const { t, lang } = useLang();
  const socials = activeSocials(BRAND.social);
  const titleRef = useRef(null);
  useFitText(titleRef, t.heroTitle);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="home-hero-row">
        <div className="home-hero-main" style={{ position: 'relative', minHeight: 0, minWidth: 0, borderRadius: 14, overflow: 'hidden', background: 'var(--media)' }}>
          <ImagePlaceholder
            className="hero-kenburns"
            caption={imageAlt(images.hero, lang)}
            src={imageSrc(images.hero, 2000)}
          />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgb(var(--shade-rgb) / 0.86) 0%, rgb(var(--shade-rgb) / 0.28) 42%, rgb(var(--shade-rgb) / 0.12) 100%)' }} />
          <div style={{ position: 'absolute', left: 'clamp(24px, 4vw, 56px)', right: socials.length ? `calc(clamp(20px, 3vw, 40px) + ${socials.length * 42 + 6}px)` : 'clamp(24px, 4vw, 56px)', bottom: 'clamp(28px, 5vw, 60px)', pointerEvents: 'none' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--text-kicker)', marginBottom: 18 }}>{t.heroKicker}</div>
            <h1 ref={titleRef} className="hero-title" style={{ margin: 0, width: 'max-content', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, lineHeight: 0.94, letterSpacing: '0.01em', whiteSpace: 'pre' }}>{t.heroTitle}</h1>
          </div>
          {socials.length > 0 && (
            <div style={{ position: 'absolute', right: 'clamp(20px, 3vw, 40px)', bottom: 'clamp(24px, 3vw, 40px)', display: 'flex', gap: 8 }}>
              {socials.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgb(var(--text-rgb) / 0.22)', borderRadius: '50%', fontSize: 11, letterSpacing: '0.04em' }}>{s.short}</a>
              ))}
            </div>
          )}
        </div>

        <div className="home-panels-col">
          <HomePanel to="/menu" image={images.homeMenu} lang={lang} label={t.nav1} />
          <HomePanel to="/book" image={images.homeBook} lang={lang} label={t.nav3} />
          <HomePanel to="/about" image={images.homeAbout} lang={lang} label={t.nav2} />
        </div>
      </div>
    </div>
  );
}

function HomePanel({ to, image, lang, label }) {
  return (
    <Link to={to} className="home-panel" style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', background: 'var(--media)', display: 'block' }}>
      <ImagePlaceholder caption={imageAlt(image, lang)} src={imageSrc(image, 1000)} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgb(var(--shade-rgb) / 0.7), rgb(var(--shade-rgb) / 0) 60%)' }} />
      <span style={{ position: 'absolute', right: 20, bottom: 18, display: 'flex', alignItems: 'center', gap: 12, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase' }}>
        {label}
        <span style={{ width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgb(var(--text-rgb) / 0.28)', borderRadius: '50%' }}>→</span>
      </span>
    </Link>
  );
}
