import { Link } from 'react-router-dom';
import { SITE } from '../data/site';
import { ArrowDiag } from './ArrowDiag';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <h2 className="type-h1">{SITE.brandDisplay}</h2>
        <Link
          to="/contacto"
          className="type-ui underline-link underline-link--active"
        >
          <span>Ponerse en contacto</span>
          <ArrowDiag />
        </Link>
      </div>

      <p className="type-subtitle site-footer__tagline">{SITE.tagline}</p>

      <div className="site-footer__bottom">
        <div className="site-footer__socials">
          <a
            href={SITE.instagramArchiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-ui underline-link"
          >
            {SITE.instagramArchiveHandle}
          </a>
          <a
            href={SITE.instagramPersonalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-ui underline-link"
          >
            {SITE.instagramPersonalHandle}
          </a>
        </div>

        <Link to="/legal/privacidad" className="type-ui underline-link">
          Privacidad
        </Link>

        <Link to="/legal/terminos" className="type-ui underline-link">
          Términos
        </Link>

        <span className="type-ui">© {SITE.copyrightYear}</span>
      </div>
    </footer>
  );
}
