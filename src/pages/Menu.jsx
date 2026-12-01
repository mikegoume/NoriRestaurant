import { useLang } from '../context/LangContext';
import { MENU } from '../data/content';
import { BRAND } from '../data/brand';
import { imageSrc, imageAlt } from '../lib/brand-utils';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Footer from '../components/Footer';

const { images } = BRAND;

export default function Menu() {
  const { t, lang } = useLang();
  const menu = MENU[lang];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-start' }}>
      <div className="sidebar-hero">
        <ImagePlaceholder caption={imageAlt(images.menuHero, lang)} src={imageSrc(images.menuHero, 1400)} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgb(var(--shade-rgb) / 0.85), rgb(var(--shade-rgb) / 0.05) 55%)' }} />
        <h1 style={{ position: 'absolute', left: 'clamp(24px, 3vw, 48px)', bottom: 'clamp(26px, 3vw, 48px)', margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(44px, 6vw, 92px)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{t.nav1}</h1>
      </div>
      <div className="sidebar-main" style={{ flex: '1 1 520px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ background: 'var(--surface-alt)', border: '1px solid rgb(var(--text-rgb) / 0.06)', borderRadius: 14, padding: 'clamp(30px, 4vw, 70px) clamp(20px, 4vw, 60px)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 7, marginBottom: 'clamp(40px, 5vw, 72px)' }}>
            {menu.map((sec) => (
              <a key={sec.id} href={`#menu-sec-${sec.id}`} style={{ padding: '9px 15px', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-nav)', border: '1px solid rgb(var(--text-rgb) / 0.14)', borderRadius: 6 }}>{sec.title}</a>
            ))}
          </div>

          {menu.map((sec) => {
            const thumbs = images.menuThumbs?.[sec.id] ?? [];
            return (
              <section key={sec.id} id={`menu-sec-${sec.id}`} style={{ paddingBottom: 'clamp(48px, 6vw, 88px)', scrollMarginTop: 90 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginBottom: 'clamp(28px, 3vw, 44px)' }}>
                  <span style={{ width: 40, height: 1, background: 'rgb(var(--text-rgb) / 0.2)' }} />
                  <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(24px, 2.6vw, 36px)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{sec.title}</h2>
                  <span style={{ width: 40, height: 1, background: 'rgb(var(--text-rgb) / 0.2)' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
                  {sec.items.map((item, i) => {
                    const thumb = thumbs.length ? imageSrc(thumbs[i % thumbs.length], 240) : undefined;
                    return (
                      <div key={item.name} style={{ display: 'flex', gap: 22, alignItems: 'flex-start' }}>
                        <div className="menu-item-thumb">{thumb && <img src={thumb} alt="" loading="lazy" />}</div>
                        <div style={{ flex: '1 1 auto', minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                            <h3 className="menu-item-name" style={{ margin: 0, minWidth: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: 19, letterSpacing: '0.07em', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</h3>
                            <span style={{ flex: '1 1 auto', minWidth: 20, borderBottom: '1px dotted rgb(var(--text-rgb) / 0.2)' }} />
                            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 19, whiteSpace: 'nowrap' }}>{item.price}</span>
                          </div>
                          <p style={{ margin: '8px 0 0', fontSize: 13, fontWeight: 300, lineHeight: 1.72, color: 'var(--text-desc)', maxWidth: '52ch', textWrap: 'pretty' }}>{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <p style={{ margin: 0, textAlign: 'center', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-note)' }}>{t.menuNote}</p>
        </div>
        <Footer />
      </div>
    </div>
  );
}
