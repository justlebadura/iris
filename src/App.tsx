import { useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { MenuOverlay } from './components/MenuOverlay';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { ArchivePage } from './pages/ArchivePage';
import { SeriesDetailPage } from './pages/SeriesDetailPage';
import { InfoPage } from './pages/InfoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <HashRouter>
      <ScrollToTop />
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/archivo" element={<ArchivePage />} />
        <Route path="/archivo/:slug" element={<SeriesDetailPage />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route
          path="/legal/privacidad"
          element={<LegalPage variant="privacidad" />}
        />
        <Route
          path="/legal/terminos"
          element={<LegalPage variant="terminos" />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
