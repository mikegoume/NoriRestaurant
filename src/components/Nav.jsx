import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { BRAND } from '../data/brand';

const navLinkStyle = { fontSize: '10.5px', letterSpacing: '0.20em', textTransform: 'uppercase', padding: '10px 12px', color: 'var(--text-nav)' };
const controlBorder = '1px solid rgb(var(--text-rgb) / 0.14)';

export default function Nav() {
  const { t, lang, langLabel, toggleLang } = useLang();
  const [navOpen, setNavOpen] = useState(false);
  const [closeHover, setCloseHover] = useState(false);

  const toggleNav = () => setNavOpen((v) => !v);
  const closeNav = () => setNavOpen(false);

  const xRot = closeHover ? 0 : 45;
  const xRot2 = closeHover ? 0 : -45;
  const xOp = closeHover ? 0 : 1;

  return (
    <>
      <nav
        className="site-nav"
        style={{
          position: 'fixed', top: 22, left: 22, zIndex: 60,
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 10px 8px 8px', background: 'rgb(var(--overlay-rgb) / 0.82)',
          backdropFilter: 'blur(14px)', border: '1px solid rgb(var(--text-rgb) / 0.12)',
          borderRadius: 10, boxShadow: '0 18px 50px rgba(0,0,0,0.6)',
          maxWidth: 'calc(100vw - 32px)',
        }}
      >
        <button
          onClick={toggleNav}
          aria-label="Menu"
          style={{
            width: 34, height: 34, flex: '0 0 auto', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 4,
            background: 'var(--control)', border: controlBorder,
            borderRadius: 7, cursor: 'pointer',
          }}
        >
          <span style={{ display: 'block', width: 14, height: 1, background: 'var(--text)' }} />
          <span style={{ display: 'block', width: 14, height: 1, background: 'var(--text)' }} />
          <span style={{ display: 'block', width: 14, height: 1, background: 'var(--text)' }} />
        </button>
        <Link
          to="/"
          onClick={closeNav}
          aria-label={BRAND.name[lang]}
          className="nav-logo"
          style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '0.10em', padding: '0 12px 0 4px', lineHeight: 1 }}
        >
          {BRAND.logo}
        </Link>
        <Link to="/menu" onClick={closeNav} className="nav-link-collapse" style={navLinkStyle}>{t.nav1}</Link>
        <Link to="/about" onClick={closeNav} className="nav-link-collapse" style={navLinkStyle}>{t.nav2}</Link>
        <Link to="/contact" onClick={closeNav} className="nav-link-collapse" style={navLinkStyle}>{t.nav4}</Link>
        <Link
          to="/book"
          onClick={closeNav}
          className="nav-book"
          style={{ fontSize: '10.5px', letterSpacing: '0.20em', textTransform: 'uppercase', padding: '10px 14px', whiteSpace: 'nowrap', background: 'var(--control)', border: controlBorder, borderRadius: 7 }}
        >
          {t.nav3}
        </Link>
        <button
          onClick={toggleLang}
          style={{
            marginLeft: 2, flex: '0 0 auto', fontSize: '10.5px', letterSpacing: '0.16em', padding: '10px 11px',
            color: 'var(--text-desc)', background: 'transparent', border: '1px solid rgb(var(--text-rgb) / 0.10)',
            borderRadius: 7, cursor: 'pointer',
          }}
        >
          {langLabel}
        </button>
      </nav>

      {navOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 65, background: 'var(--overlay)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '60px 24px', perspective: 900, animation: 'fadeIn .32s ease both',
          }}
        >
          <button
            onClick={toggleNav}
            onMouseEnter={() => setCloseHover(true)}
            onMouseLeave={() => setCloseHover(false)}
            aria-label="Close"
            style={{
              position: 'absolute', top: 22, left: 22, width: 40, height: 40,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'var(--control)', border: controlBorder, borderRadius: 8, cursor: 'pointer',
            }}
          >
            <span style={{ position: 'relative', width: 16, height: 16, display: 'block' }}>
              <span style={{ position: 'absolute', top: '50%', left: 0, width: 16, height: 1, background: 'var(--text)', transition: 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)', transform: `rotate(${xRot}deg)` }} />
              <span style={{ position: 'absolute', top: '50%', left: 0, width: 16, height: 1, background: 'var(--text)', transition: 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s ease', transform: `rotate(${xRot2}deg)`, opacity: xOp }} />
            </span>
          </button>

          <Divider style={{ marginBottom: 26 }} />

          <MobileLink to="/menu" onClick={closeNav}>{t.nav1}</MobileLink>
          <MobileLink to="/book" onClick={closeNav}>{t.nav3b}</MobileLink>
          <MobileLink to="/about" onClick={closeNav}>{t.nav2}</MobileLink>
          <MobileLink to="/contact" onClick={closeNav}>{t.nav4}</MobileLink>

          <Divider style={{ marginTop: 26 }} />

          <div style={{ position: 'absolute', bottom: 34, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px 40px', fontSize: 11, letterSpacing: '0.18em', color: 'var(--text-label)', textTransform: 'uppercase' }}>
            <span>{BRAND.address[lang]}</span>
            <span>{BRAND.phone}</span>
            <span>{t.hoursSummary}</span>
          </div>
        </div>
      )}
    </>
  );
}

function Divider({ style }) {
  return (
    <div style={style}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <span style={{ width: 6, height: 6, border: '1px solid rgb(var(--text-rgb) / 0.4)', transform: 'rotate(45deg)' }} />
        <span style={{ width: 46, height: 1, background: 'rgb(var(--text-rgb) / 0.28)' }} />
        <span style={{ width: 6, height: 6, border: '1px solid rgb(var(--text-rgb) / 0.4)', transform: 'rotate(45deg)' }} />
      </span>
    </div>
  );
}

function MobileLink({ to, onClick, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="nav-link-mobile"
      style={{
        fontFamily: "'Cormorant Garamond', serif", fontWeight: 300,
        fontSize: 'clamp(34px, 5.2vw, 68px)', lineHeight: 1.28, letterSpacing: '0.04em',
        textTransform: 'uppercase', transformOrigin: '50% 50%', willChange: 'transform',
      }}
    >
      {children}
    </Link>
  );
}
