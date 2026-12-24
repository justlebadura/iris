import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FLOATING_HOME_CARDS } from '../data/series';
import { SITE } from '../data/site';
import { ArrowDiag } from '../components/ArrowDiag';

interface Tile {
  src: string;
  alt: string;
  label: string;
  slug: string;
  x: number; // position inside the infinite tile
  y: number;
  size: number;
  depth: number; // parallax factor
}

const COLS = 6;
const ROWS = 4;
const CELL_W = 340;
const CELL_H = 300;
const WORLD_W = COLS * CELL_W;
const WORLD_H = ROWS * CELL_H;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function buildTiles(): Tile[] {
  const r = rng(7);
  const tiles: Tile[] = [];
  let i = 0;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const c = FLOATING_HOME_CARDS[i % FLOATING_HOME_CARDS.length];
      const size = 100 + Math.round(r() * 130);
      tiles.push({
        src: c.src,
        alt: c.alt,
        label: c.label,
        slug: c.seriesSlug,
        x: col * CELL_W + r() * (CELL_W - size),
        y: row * CELL_H + r() * (CELL_H - size),
        size,
        depth: 0.75 + r() * 0.6,
      });
      i += 1;
    }
  }
  return tiles;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

export function HomePage() {
  const layerRef = useRef<HTMLDivElement>(null);
  const tiles = useMemo(buildTiles, []);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const els = Array.from(layer.querySelectorAll<HTMLElement>('.floating-card'));

    // camera position + velocity (free navigation through an endless canvas)
    let camX = WORLD_W / 2;
    let camY = WORLD_H / 2;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;

    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('.home-foreground a')) return;
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      vx = 0;
      vy = 0;
      layer.setPointerCapture(e.pointerId);
      layer.classList.add('is-dragging');
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      camX -= dx;
      camY -= dy;
      vx = (-dx / dt) * 16;
      vy = (-dy / dt) * 16;
      moved += Math.abs(dx) + Math.abs(dy);
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      layer.classList.remove('is-dragging');
      if (layer.hasPointerCapture(e.pointerId)) layer.releasePointerCapture(e.pointerId);
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
        moved = 0;
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camX += e.deltaX;
      camY += e.deltaY;
      vx = 0;
      vy = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      const step = 90;
      if (e.key === 'ArrowLeft') camX -= step;
      if (e.key === 'ArrowRight') camX += step;
      if (e.key === 'ArrowUp') camY -= step;
      if (e.key === 'ArrowDown') camY += step;
    };

    layer.addEventListener('pointerdown', onDown);
    layer.addEventListener('pointermove', onMove);
    layer.addEventListener('pointerup', onUp);
    layer.addEventListener('pointercancel', onUp);
    layer.addEventListener('click', onClickCapture, true);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);

    let raf = 0;
    const frame = () => {
      if (!dragging) {
        camX += vx;
        camY += vy;
        vx *= 0.94;
        vy *= 0.94;
        if (Math.abs(vx) < 0.01) vx = 0;
        if (Math.abs(vy) < 0.01) vy = 0;
      }
      const w = layer.clientWidth;
      const h = layer.clientHeight;
      const k = w < 810 ? 0.62 : 1;

      els.forEach((el, i) => {
        const t = tiles[i];
        const size = t.size * k;
        // wrap each tile around the viewport so the canvas never ends
        const x = mod(t.x - camX * t.depth + size, WORLD_W) - size;
        const y = mod(t.y - camY * t.depth + size, WORLD_H) - size;
        // tiles wider than the screen wrap into the visible span
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.zIndex = String(Math.round(t.depth * 10));
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        el.style.visibility = x > w || y > h ? 'hidden' : 'visible';
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      layer.removeEventListener('pointerdown', onDown);
      layer.removeEventListener('pointermove', onMove);
      layer.removeEventListener('pointerup', onUp);
      layer.removeEventListener('pointercancel', onUp);
      layer.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, [tiles]);

  return (
    <main className="home-canvas" aria-label="Inicio — Iris">
      <div
        className="floating-layer"
        ref={layerRef}
        aria-label="Lienzo explorable: arrastra o usa la rueda para desplazarte"
      >
        {tiles.map((t, i) => (
          <Link
            key={i}
            to={`/archivo/${t.slug}`}
            className="floating-card"
            draggable={false}
            aria-label={`Ver serie: ${t.label}`}
            tabIndex={i < FLOATING_HOME_CARDS.length ? 0 : -1}
          >
            <img src={t.src} alt={t.alt} draggable={false} loading="eager" />
            <span className="floating-card__caption">{t.label}</span>
          </Link>
        ))}
      </div>

      <div className="home-foreground">
        <h1 className="type-h1">{SITE.brandDisplay}</h1>

        <div className="home-subtitle-stack">
          <p className="type-subtitle">{SITE.tagline}</p>
          <Link to="/archivo" className="type-ui underline-link underline-link--active">
            <span>Explorar archivo</span>
            <ArrowDiag />
          </Link>
        </div>

        <a
          href={SITE.instagramArchiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="type-ui underline-link home-edge-left"
        >
          {SITE.instagramArchiveHandle}
        </a>

        <span className="type-ui home-edge-right">© {SITE.copyrightYear}</span>
      </div>
    </main>
  );
}
