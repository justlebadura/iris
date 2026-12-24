import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/site';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <nav
      id="fullscreen-menu"
      aria-label="Navegación principal"
      aria-hidden={!open}
      className={`menu-overlay ${open ? 'is-open' : ''}`}
    >
      <div className="menu-overlay__links">
        <Link
          to="/info"
          className="type-h3 menu-overlay__link"
          tabIndex={open ? 0 : -1}
          onClick={onClose}
        >
          Info
        </Link>
        <Link
          to="/archivo"
          className="type-h3 menu-overlay__link"
          tabIndex={open ? 0 : -1}
          onClick={onClose}
        >
          Archivo
        </Link>
        <Link
          to="/contacto"
          className="type-h3 menu-overlay__link"
          tabIndex={open ? 0 : -1}
          onClick={onClose}
        >
          Contacto
        </Link>
      </div>

      <div className="menu-overlay__bottom">
        <a
          href={SITE.instagramArchiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="type-ui underline-link"
          tabIndex={open ? 0 : -1}
        >
          {SITE.instagramArchiveHandle}
        </a>

        <div className="menu-overlay__socials">
          <a
            href={SITE.instagramArchiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-ui underline-link"
            tabIndex={open ? 0 : -1}
          >
            Ig
          </a>
          <a
            href={SITE.instagramPersonalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-ui underline-link"
            tabIndex={open ? 0 : -1}
          >
            {SITE.instagramPersonalHandle}
          </a>
        </div>

        <a
          href={SITE.instagramDmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="type-ui underline-link"
          tabIndex={open ? 0 : -1}
        >
          Enviar DM
        </a>
      </div>
    </nav>
  );
}
