import { useState } from 'react';
import { useLang } from '../context/LangContext';
import ImagePlaceholder from '../components/ImagePlaceholder';
import Footer from '../components/Footer';
import bookatablePhoto from '../assets/bookatable.jpg';

const TIMES = (() => {
  const times = [];
  for (let h = 12; h <= 23; h++) { times.push(`${h}:00`); times.push(`${h}:30`); }
  return times;
})();

const PARTY_SIZES = ['1', '2', '3', '4', '5', '6', '6+'];

const inputStyle = {
  padding: '14px 14px', fontSize: 14, color: '#F3ECDD', background: '#131313',
  border: '1px solid rgba(243,236,221,0.13)', borderRadius: 8, colorScheme: 'dark',
};

const labelSpanStyle = { fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#6E6A62' };

export default function Book() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ date: '', time: '20:00', guests: '2', name: '', phone: '', notes: '' });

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
      <div style={{ flex: '1 1 360px', position: 'relative', minHeight: '60vh', borderRadius: 14, overflow: 'hidden', background: '#101010' }}>
        <ImagePlaceholder caption="Table set for two, candlelight" src={bookatablePhoto} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to top, rgba(4,4,4,0.85), rgba(4,4,4,0.05) 55%)' }} />
        <h1 style={{ position: 'absolute', left: 'clamp(24px, 3vw, 48px)', bottom: 'clamp(26px, 3vw, 48px)', margin: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(40px, 5vw, 80px)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{t.nav3}</h1>
      </div>
      <div style={{ flex: '1 1 480px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ flex: '1 1 auto', background: '#0F0F0F', border: '1px solid rgba(243,236,221,0.07)', borderRadius: 14, padding: '110px clamp(32px, 4vw, 66px) clamp(32px, 4vw, 66px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 'calc(100vh - 20px)' }}>
          {sent ? (
            <div style={{ textAlign: 'center', animation: 'riseIn .5s ease both' }}>
              <h2 style={{ margin: '0 0 20px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(30px, 3.4vw, 52px)', letterSpacing: '0.02em' }}>{t.sentTitle}</h2>
              <p style={{ margin: '0 auto 34px', maxWidth: '44ch', fontSize: 15, fontWeight: 300, lineHeight: 1.85, color: '#A9A296' }}>{t.sentBody}</p>
              <button onClick={reset} style={{ padding: '15px 34px', fontSize: '10.5px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#F3ECDD', background: 'transparent', border: '1px solid rgba(243,236,221,0.3)', borderRadius: 8, cursor: 'pointer' }}>{t.sentAgain}</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h2 style={{ margin: '0 0 12px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: 'clamp(28px, 3.2vw, 46px)', letterSpacing: '0.02em' }}>{t.bookTitle}</h2>
              <p style={{ margin: '0 0 40px', fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: '#8B8478', maxWidth: '48ch' }}>{t.bookSub}</p>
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
              <button type="submit" style={{ marginTop: 30, width: '100%', padding: 18, fontSize: 11, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#0A0A0A', background: '#F3ECDD', border: 'none', borderRadius: 8, cursor: 'pointer' }}>{t.fSubmit}</button>
              <p style={{ margin: '26px 0 0', fontSize: 12, fontWeight: 300, lineHeight: 1.8, color: '#6E6A62' }}>
                {t.bookFine} <a href="tel:+302810333311" style={{ borderBottom: '1px solid rgba(243,236,221,0.3)' }}>+30 2810 333311</a>
              </p>
            </form>
          )}
        </div>
        <Footer />
      </div>
    </div>
  );
}
