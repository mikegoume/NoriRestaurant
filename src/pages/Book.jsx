import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { BRAND } from '../data/brand';
import { imageSrc, imageAlt } from '../lib/brand-utils';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Footer from '../components/Footer';

const { booking } = BRAND;

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const TIMES = (() => {
  const times = [];
  for (let m = toMinutes(booking.firstSlot); m <= toMinutes(booking.lastSlot); m += booking.slotMinutes) {
    times.push(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`);
  }
  return times;
})();

const PARTY_SIZES = [
  ...Array.from({ length: booking.maxGuests }, (_, i) => String(i + 1)),
  `${booking.maxGuests}+`,
];

const inputStyle = {
  padding: '14px 14px', fontSize: 14, color: 'var(--text)', background: 'var(--input)',
  border: '1px solid rgb(var(--text-rgb) / 0.13)', borderRadius: 8, colorScheme: 'dark',
};

const labelSpanStyle = { fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--text-label)' };

export default function Book() {
  const { t, lang } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ date: '', time: booking.defaultTime, guests: '2', name: '', phone: '', notes: '' });

  const field = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setForm((f) => ({ ...f, name: '', phone: '', notes: '' }));
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'stretch' }}>
      <div style={{ flex: '1 1 360px', position: 'relative', minHeight: '60vh', borderRadius: 14, overflow: 'hidden', background: 'var(--media)' }}>
        <ImagePlaceholder caption={imageAlt(BRAND.images.bookHero, lang)} src={imageSrc(BRAND.images.bookHero, 1400)} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgb(var(--shade-rgb) / 0.85), rgb(var(--shade-rgb) / 0.05) 55%)' }} />
        <h1 style={{ position: 'absolute', left: 'clamp(24px, 3vw, 48px)', bottom: 'clamp(26px, 3vw, 48px)', margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(40px, 5vw, 80px)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{t.nav3}</h1>
      </div>
      <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ flex: '1 1 auto', background: 'var(--surface)', border: '1px solid rgb(var(--text-rgb) / 0.07)', borderRadius: 14, padding: '110px clamp(32px, 4vw, 66px) clamp(32px, 4vw, 66px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 'calc(100vh - 20px)' }}>
          {sent ? (
            <div style={{ textAlign: 'center', animation: 'riseIn .5s ease both' }}>
              <h2 style={{ margin: '0 0 20px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(30px, 3.4vw, 52px)', letterSpacing: '0.02em' }}>{t.sentTitle}</h2>
              <p style={{ margin: '0 auto 34px', maxWidth: '44ch', fontSize: 15, fontWeight: 300, lineHeight: 1.85, color: 'var(--text-body)' }}>
                {t.sentBody}
                {BRAND.demo?.enabled && (
                  <>
                    <br />
                    <span style={{ display: 'inline-block', marginTop: 12, fontSize: 13, color: 'var(--text-label)' }}>{t.sentDemo}</span>
                  </>
                )}
              </p>
              <button onClick={reset} style={{ padding: '15px 34px', fontSize: '10.5px', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--text)', background: 'transparent', border: '1px solid rgb(var(--text-rgb) / 0.3)', borderRadius: 8, cursor: 'pointer' }}>{t.sentAgain}</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h2 style={{ margin: '0 0 12px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(28px, 3.2vw, 46px)', letterSpacing: '0.02em' }}>{t.bookTitle}</h2>
              <p style={{ margin: '0 0 40px', fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: 'var(--text-desc)', maxWidth: '48ch' }}>{t.bookSub}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
                <label style={{ flex: '1 1 150px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <span style={labelSpanStyle}>{t.fDate}</span>
                  <input type="date" value={form.date} onChange={field('date')} style={inputStyle} />
                </label>
                <label style={{ flex: '1 1 130px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <span style={labelSpanStyle}>{t.fTime}</span>
                  <select value={form.time} onChange={field('time')} style={inputStyle}>
                    {TIMES.map((tm) => <option key={tm} value={tm}>{tm}</option>)}
                  </select>
                </label>
                <label style={{ flex: '1 1 130px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <span style={labelSpanStyle}>{t.fGuests}</span>
                  <select value={form.guests} onChange={field('guests')} style={inputStyle}>
                    {PARTY_SIZES.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </label>
                <label style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <span style={labelSpanStyle}>{t.fName}</span>
                  <input type="text" value={form.name} onChange={field('name')} placeholder={t.phName} style={inputStyle} />
                </label>
                <label style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <span style={labelSpanStyle}>{t.fPhone}</span>
                  <input type="tel" value={form.phone} onChange={field('phone')} placeholder="+30" style={inputStyle} />
                </label>
                <label style={{ flex: '1 1 100%', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <span style={labelSpanStyle}>{t.fNotes}</span>
                  <textarea rows={3} value={form.notes} onChange={field('notes')} placeholder={t.phNotes} style={{ ...inputStyle, resize: 'vertical' }} />
                </label>
              </div>
              <button type="submit" style={{ marginTop: 30, width: '100%', padding: 18, fontSize: 11, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'var(--overlay)', background: 'var(--text)', border: 'none', borderRadius: 8, cursor: 'pointer' }}>{t.fSubmit}</button>
              <p style={{ margin: '26px 0 0', fontSize: 12, fontWeight: 300, lineHeight: 1.8, color: 'var(--text-label)' }}>
                {t.bookFine} <a href={BRAND.phoneHref} style={{ borderBottom: '1px solid rgb(var(--text-rgb) / 0.3)', whiteSpace: 'nowrap' }}>{BRAND.phone}</a>
              </p>
            </form>
          )}
        </div>
        <Footer />
      </div>
    </div>
  );
}
