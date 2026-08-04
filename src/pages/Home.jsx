import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import ImagePlaceholder from '../components/ImagePlaceholder';
import heroVideo from '../assets/herovideo.mp4';
import innerplacePhoto from '../assets/innerplace.jpg';
import bookatable from '../assets/bookatable2.jpg';
import sushi1Photo from '../assets/sushi1.jpg';

export default function Home() {
  const { t } = useLang();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(180px, 32%)', gap: 10, height: 'calc(100vh - 20px)', minHeight: 0, overflow: 'hidden' }}>
        <div style={{ position: 'relative', minHeight: 0, minWidth: 0, borderRadius: 14, overflow: 'hidden', background: '#101010' }}>
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgba(4,4,4,0.86) 0%, rgba(4,4,4,0.28) 42%, rgba(4,4,4,0.12) 100%)' }} />
          <div style={{ position: 'absolute', left: 'clamp(24px, 4vw, 56px)', bottom: 'clamp(28px, 5vw, 60px)', pointerEvents: 'none' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#B9B2A4', marginBottom: 18 }}>{t.heroKicker}</div>
            <h1 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(56px, 9.5vw, 158px)', lineHeight: 0.94, letterSpacing: '0.01em', whiteSpace: 'pre-line' }}>{t.heroTitle}</h1>
          </div>
          <div style={{ position: 'absolute', right: 'clamp(20px, 3vw, 40px)', bottom: 'clamp(24px, 3vw, 40px)', display: 'flex', gap: 8 }}>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(243,236,221,0.22)', borderRadius: '50%', fontSize: 11, letterSpacing: '0.04em' }}>IG</a>
            <a href="https://www.tripadvisor.com.gr/Restaurant_Review-g189417-d17585896-Reviews-Nori-Heraklion_Crete.html" target="_blank" rel="noopener noreferrer" style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(243,236,221,0.22)', borderRadius: '50%', fontSize: 11, letterSpacing: '0.04em' }}>TA</a>
          </div>
        </div>

        <div style={{ minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <HomePanel to="/menu" caption="Plated roll, close up" src={sushi1Photo} label={t.nav1} />
          <HomePanel to="/book" caption="Guest at the table, wine glasses" src={bookatable} label={t.nav3} />
          <HomePanel to="/about" caption="The room — bar and counter" src={innerplacePhoto} label={t.nav2} />
        </div>
      </div>
    </div>
  );
}

function HomePanel({ to, caption, src, label }) {
  return (
    <Link to={to} style={{ position: 'relative', flex: '1 1 0', minHeight: 0, borderRadius: 14, overflow: 'hidden', background: '#101010', display: 'block' }}>
      <ImagePlaceholder caption={caption} src={src} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgba(4,4,4,0.7), rgba(4,4,4,0) 60%)' }} />
      <span style={{ position: 'absolute', right: 20, bottom: 18, display: 'flex', alignItems: 'center', gap: 12, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase' }}>
        {label}
        <span style={{ width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(243,236,221,0.28)', borderRadius: '50%' }}>→</span>
      </span>
    </Link>
  );
}
