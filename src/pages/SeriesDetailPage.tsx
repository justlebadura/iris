import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMoreSeries, getSeriesBySlug } from '../data/series';
import { Footer } from '../components/Footer';
import { Lightbox } from '../components/Lightbox';
import { ArrowDiag } from '../components/ArrowDiag';
import { useReveal } from '../components/useReveal';

function getTileClass(index: number, total: number): string {
  // Handle exact counts cleanly so rows stay visually balanced with no orphaned slots
  if (total === 3) {
    return index === 0 ? 'editorial-tile--full' : 'editorial-tile--half';
  }
  if (total === 4) {
    if (index === 0 || index === 3) return 'editorial-tile--full';
    return index === 1
      ? 'editorial-tile--half-short'
      : 'editorial-tile--half-tall';
  }
  // 7 images: exact Valerina cycle (full, half-short + half-tall, full, half-tall + half-short, full)
  const mod = index % 7;
  if (mod === 0 || mod === 3 || mod === 6) return 'editorial-tile--full';
  if (mod === 1 || mod === 5) return 'editorial-tile--half-short';
  return 'editorial-tile--half-tall';
}

export function SeriesDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const series = getSeriesBySlug(slug);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useReveal(slug);

  if (!series) {
    return (
      <>
        <main className="archive-main">
          <div className="archive-header">
            <h1 className="type-h2">Serie no encontrada</h1>
            <Link
              to="/archivo"
              className="type-ui underline-link underline-link--active"
            >
              Volver al archivo
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const moreSeries = getMoreSeries(series.slug, 2);

  return (
    <>
      <main>
        <section className="series-hero">
          <img
            src={series.coverImage}
            alt={series.images[0]?.alt ?? series.title}
            className="series-hero__img"
          />
          <div className="series-hero__overlay">
            <h1 className="type-h3">{series.title}</h1>
            <p className="type-h4">{series.leftLabel}</p>
          </div>
        </section>

        <section className="series-details">
          <div className="series-intro reveal">
            <h2 className="type-h4">{series.description}</h2>

            <div className="series-meta">
              <div className="series-meta__item">
                <span className="type-label">Disciplina</span>
                <span className="type-ui">{series.discipline}</span>
              </div>

              <div className="series-meta__item">
                <span className="type-label">Fecha</span>
                <span className="type-ui">{series.date}</span>
              </div>

              <div className="series-meta__item">
                <span className="type-label">Fotografías</span>
                <span className="type-ui">{series.images.length}</span>
              </div>

              <div className="series-meta__item">
                <span className="type-label">Publicación</span>
                <a
                  href={series.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-ui underline-link"
                >
                  <span>Ver en Instagram</span>
                  <ArrowDiag />
                </a>
              </div>
            </div>
          </div>

          <div
            className="editorial-grid"
            aria-label={`Fotografías de ${series.title}`}
          >
            {series.images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                className={`editorial-tile reveal ${getTileClass(i, series.images.length)}`}
                onClick={() => setLightboxIdx(i)}
                aria-label={`Ampliar fotografía ${i + 1} de ${series.images.length}`}
              >
                <img src={image.src} alt={image.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        <section className="more-works" aria-label="Más series">
          <div className="more-works__header">
            <span className="type-label">MÁS SERIES</span>
            <Link
              to="/archivo"
              className="type-ui underline-link underline-link--active"
            >
              Ver todo
            </Link>
          </div>

          <div className="more-works__grid">
            {moreSeries.map((item) => (
              <Link
                key={item.slug}
                to={`/archivo/${item.slug}`}
                className="work-card reveal"
              >
                <div className="work-card__media">
                  <img
                    src={item.coverImage}
                    alt={item.images[0]?.alt ?? item.title}
                    loading="lazy"
                  />
                </div>
                <div className="work-card__caption">
                  <span className="type-ui work-card__client">
                    {item.leftLabel}
                  </span>
                  <span className="type-ui work-card__title">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {lightboxIdx !== null && (
        <Lightbox
          images={series.images}
          index={lightboxIdx}
          title={series.title}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      )}
    </>
  );
}
