import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LangProvider } from './context/LangContext';
import { BRAND } from './data/brand';
import Nav from './components/Nav';
import DemoBadge from './components/DemoBadge';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Book from './pages/Book';
import Contact from './pages/Contact';

// Ελεύθερη λωρίδα στο κάτω μέρος για την ετικέτα «Demo» (0 όταν είναι κλειστή).
const DEMO_SPACE = BRAND.demo?.enabled ? 44 : 0;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LangProvider>
      <ScrollToTop />
      <div style={{ '--demo-space': `${DEMO_SPACE}px`, background: 'var(--background)', color: 'var(--text)', minHeight: '100vh', padding: `10px 10px ${10 + DEMO_SPACE}px`, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<Book />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <DemoBadge />
    </LangProvider>
  );
}
