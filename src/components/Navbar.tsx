import { Link } from 'react-router-dom';
import { SITE } from '../data/site';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

export function Navbar({ menuOpen, onToggleMenu, onCloseMenu }: NavbarProps) {
  return (
    <header
      className={`site-nav ${menuOpen ? 'site-nav--menu-open' : ''}`}
      role="banner"
    >
      <Link
        to="/"
        className="type-ui underline-link"
        onClick={onCloseMenu}
      >
        {SITE.brandName}
      </Link>
      <button
        type="button"
        className="type-ui underline-link"
        aria-expanded={menuOpen}
        aria-controls="fullscreen-menu"
        onClick={onToggleMenu}
      >
        {menuOpen ? 'Cerrar' : 'Menu'}
      </button>
    </header>
  );
}
