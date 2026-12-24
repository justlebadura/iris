import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SERIES_LIST, type SeriesCategory } from '../data/series';
import { Footer } from '../components/Footer';
import { useReveal } from '../components/useReveal';

type FilterValue = 'all' | SeriesCategory;

export function ArchivePage() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const counts = useMemo(
    () => ({
      all: SERIES_LIST.length,
      color: SERIES_LIST.filter((s) => s.category === 'color').length,
      bn: SERIES_LIST.filter((s) => s.category === 'bn').length,
    }),
    [],
  );

  const visibleSeries = useMemo(
    () =>
      filter === 'all'
        ? SERIES_LIST
        : SERIES_LIST.filter((s) => s.category === filter),
    [filter],
  );

  useReveal(filter);

  return (
    <>
      <main className="archive-main">
        <header className="archive-header reveal">
          <h1 className="type-h2">Archivo seleccionado</h1>

          <div
            className="filter-row"
            role="tablist"
            aria-label="Filtrar series fotográficas"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`type-ui filter-btn ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Todas ({counts.all})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'color'}
              className={`type-ui filter-btn ${filter === 'color' ? 'is-active' : ''}`}
              onClick={() => setFilter('color')}
            >
              Color ({counts.color})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'bn'}
              className={`type-ui filter-btn ${filter === 'bn' ? 'is-active' : ''}`}
              onClick={() => setFilter('bn')}
            >
              Blanco y Negro ({counts.bn})
            </button>
          </div>
        </header>

        <section className="portfolio-grid" aria-label="Series del archivo">
          {visibleSeries.map((series) => (
            <Link
              key={series.slug}
              to={`/archivo/${series.slug}`}
              className="work-card reveal"
            >
              <div className="work-card__media">
                <img
                  src={series.coverImage}
                  alt={series.images[0]?.alt ?? series.title}
                  loading="lazy"
                />
              </div>
              <div className="work-card__caption">
                <span className="type-ui work-card__client">
                  {series.leftLabel}
                </span>
                <span className="type-ui work-card__title">
                  {series.title}
                </span>
              </div>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
