import { Link } from 'react-router-dom';
import { SERIES_LIST } from '../data/series';
import { SITE } from '../data/site';
import { Footer } from '../components/Footer';
import { useReveal } from '../components/useReveal';

export function InfoPage() {
  useReveal();

  return (
    <>
      <main className="info-main">
        <section className="info-hero reveal">
          <div className="info-hero__photo">
            <img src={SITE.featuredInfoImage} alt={SITE.featuredInfoAlt} />
          </div>

          <div className="info-avatar-row">
            <img
              src={SITE.profileImage}
              alt="Foto de perfil de @irisdetusojos_"
              className="info-avatar"
              width={72}
              height={72}
            />
            <div>
              <p className="type-ui" style={{ margin: 0 }}>
                {SITE.instagramArchiveHandle}
              </p>
              <p className="type-body">Archivo de {SITE.instagramPersonalHandle}</p>
            </div>
          </div>
        </section>

        <section className="info-statement reveal">
          <h1 className="type-h3">
            Iris es el archivo fotográfico de @iris_salazr — una
            mirada editorial sobre la luz, la arquitectura, la naturaleza, el
            retrato y el blanco y negro.
          </h1>
          <p className="info-quote">“{SITE.poeticQuote}”</p>
        </section>

        <section className="info-details-grid" aria-label="Detalles del archivo">
          <div className="info-block reveal">
            <span className="type-label">Enfoque</span>
            <ul className="info-block__list">
              <li className="type-ui">Fotografía en color</li>
              <li className="type-ui">Estudios en blanco y negro</li>
              <li className="type-ui">Retrato con luz natural</li>
              <li className="type-ui">Arquitectura y botánica</li>
              <li className="type-ui">Escenas nocturnas con flash</li>
            </ul>
          </div>

          <div className="info-block reveal">
            <span className="type-label">Archivo</span>
            <ul className="info-block__list">
              {SERIES_LIST.map((series) => (
                <li key={series.slug}>
                  <Link
                    to={`/archivo/${series.slug}`}
                    className="type-ui underline-link"
                  >
                    {series.leftLabel} — {series.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="info-block reveal">
            <span className="type-label">Contacto</span>
            <ul className="info-block__list">
              <li>
                <a
                  href={SITE.instagramArchiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-ui underline-link underline-link--active"
                >
                  {SITE.instagramArchiveHandle}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-ui underline-link underline-link--active"
                >
                  Enviar mensaje directo (DM)
                </a>
              </li>
            </ul>
          </div>

          <div className="info-block reveal">
            <span className="type-label">Redes</span>
            <ul className="info-block__list">
              <li>
                <a
                  href={SITE.instagramArchiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-ui underline-link underline-link--active"
                >
                  Instagram Archivo ({SITE.instagramArchiveHandle})
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramPersonalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-ui underline-link underline-link--active"
                >
                  Instagram Personal ({SITE.instagramPersonalHandle})
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
