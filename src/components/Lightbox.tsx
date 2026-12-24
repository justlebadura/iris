import { useEffect } from 'react';
import type { SeriesImage } from '../data/series';

interface LightboxProps {
  images: SeriesImage[];
  index: number;
  title: string;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function Lightbox({
  images,
  index,
  title,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const current = images[index];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % images.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((index - 1 + images.length) % images.length);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [images.length, index, onClose, onChangeIndex]);

  if (!current) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Visor de imágenes: ${title}`}
    >
      <div className="lightbox__top">
        <span className="type-ui">
          {pad(index + 1)} / {pad(images.length)}
        </span>
        <button
          type="button"
          className="type-ui underline-link"
          onClick={onClose}
        >
          Cerrar
        </button>
      </div>

      <div className="lightbox__stage" onClick={onClose}>
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          aria-label="Imagen anterior"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((index - 1 + images.length) % images.length);
          }}
        >
          ←
        </button>

        <img
          src={current.src}
          alt={current.alt}
          onClick={(e) => e.stopPropagation()}
        />

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          aria-label="Siguiente imagen"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((index + 1) % images.length);
          }}
        >
          →
        </button>
      </div>

      <p className="type-body lightbox__bottom">{current.alt}</p>
    </div>
  );
}
