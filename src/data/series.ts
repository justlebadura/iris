import { asset } from '../asset';

export type SeriesCategory = 'color' | 'bn';

export interface SeriesImage {
  src: string;
  alt: string;
}

export interface Series {
  slug: string;
  indexLabel: string;
  leftLabel: string;
  title: string;
  category: SeriesCategory;
  discipline: string;
  date: string;
  year: string;
  collaborator?: {
    handle: string;
    url: string;
  };
  pinned?: boolean;
  instagramUrl: string;
  description: string;
  coverImage: string;
  images: SeriesImage[];
}

export const SERIES_LIST: Series[] = [
  {
    slug: 'sendero-de-luz',
    indexLabel: 'Serie 01',
    leftLabel: 'Serie 01',
    title: 'Sendero de luz',
    category: 'color',
    discipline: 'Arquitectura y vegetación',
    date: '2 de julio de 2026',
    year: '2026',
    pinned: true,
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DaR7fifjWyA/',
    description:
      'Recorrido por pasajes en sombra, plantas tropicales y luz cálida filtrada bajo copas verdes.',
    coverImage: asset('images/series-01/01.jpg'),
    images: [
      {
        src: asset('images/series-01/01.jpg'),
        alt: 'Pasillo arquitectónico en sombra con luz cálida sobre el suelo y plantas tropicales',
      },
      {
        src: asset('images/series-01/02.jpg'),
        alt: 'Segunda fotografía de la serie Sendero de luz',
      },
      {
        src: asset('images/series-01/03.jpg'),
        alt: 'Copas verdes iluminadas por el sol fotografiadas desde abajo',
      },
    ],
  },
  {
    slug: 'objetos-calidos',
    indexLabel: 'Serie 02',
    leftLabel: 'Serie 02',
    title: 'Objetos cálidos',
    category: 'color',
    discipline: 'Interiores y detalle',
    date: '23 de julio de 2026',
    year: '2026',
    pinned: true,
    collaborator: {
      handle: '@iris_salazr',
      url: 'https://www.instagram.com/iris_salazr/',
    },
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DbJpl49GAva/',
    description:
      'Rincones interiores, texturas domésticas y mobiliario bajo luz cálida en tonos ocre y naranja.',
    coverImage: asset('images/series-02/03.jpg'),
    images: [
      {
        src: asset('images/series-02/03.jpg'),
        alt: 'Silla de madera pintada con motivo floral junto a una mesa redonda bajo luz cálida',
      },
      {
        src: asset('images/series-02/02.jpg'),
        alt: 'Detalle interior de la serie Objetos cálidos',
      },
      {
        src: asset('images/series-02/01.jpg'),
        alt: 'Gramófono antiguo y flores sobre consola junto a pared naranja y pisos estampados',
      },
    ],
  },
  {
    slug: 'miguel-argote',
    indexLabel: 'Serie 03',
    leftLabel: '@miguel._argote',
    title: 'Retrato al sol',
    category: 'color',
    discipline: 'Retrato editorial',
    date: '5 de agosto de 2026',
    year: '2026',
    collaborator: {
      handle: '@miguel._argote',
      url: 'https://www.instagram.com/miguel._argote/',
    },
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DbrkEuLDAXv/',
    description:
      'Sesión de siete retratos con luz natural entre follaje verde y escaleras de terrazo. Gracias a @miguel._argote.',
    coverImage: asset('images/series-03/07.jpg'),
    images: [
      {
        src: asset('images/series-03/07.jpg'),
        alt: 'Retrato cenital sobre escaleras de terrazo con luz natural',
      },
      {
        src: asset('images/series-03/03.jpg'),
        alt: 'Retrato al aire libre de la serie junto a @miguel._argote',
      },
      {
        src: asset('images/series-03/04.jpg'),
        alt: 'Encuadre editorial con luz natural de la sesión',
      },
      {
        src: asset('images/series-03/05.jpg'),
        alt: 'Toma intermedia de la serie Retrato al sol',
      },
      {
        src: asset('images/series-03/06.jpg'),
        alt: 'Retrato en exterior con composición de luz y sombra',
      },
      {
        src: asset('images/series-03/01.jpg'),
        alt: 'Retrato en contrapicado bajo follaje verde iluminado por el sol',
      },
      {
        src: asset('images/series-03/02.jpg'),
        alt: 'Retrato complementario de la serie junto a @miguel._argote',
      },
    ],
  },
  {
    slug: 'monocromo-i',
    indexLabel: 'Serie 04',
    leftLabel: 'Serie 04',
    title: 'Estudio en blanco y negro I',
    category: 'bn',
    discipline: 'Blanco y negro',
    date: '13 de julio de 2026',
    year: '2026',
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DauVRaVHMt4/',
    description:
      'Tríptico vertical en monocromo que explora el contraste entre cielo, grano y arquitectura botánica.',
    coverImage: asset('images/series-04/01.jpg'),
    images: [
      {
        src: asset('images/series-04/01.jpg'),
        alt: 'Sol brillante sobre un mar de nubes en blanco y negro',
      },
      {
        src: asset('images/series-04/03.jpg'),
        alt: 'Vista en contrapicado de una columna cubierta de enredaderas bajo cúpula de vidrio en blanco y negro',
      },
      {
        src: asset('images/series-04/02.jpg'),
        alt: 'Estudio con grano de escultura de águila con alas extendidas en blanco y negro',
      },
    ],
  },
  {
    slug: 'monocromo-ii',
    indexLabel: 'Serie 05',
    leftLabel: 'Serie 05',
    title: 'Estudio en blanco y negro II',
    category: 'bn',
    discipline: 'Blanco y negro',
    date: '13 de julio de 2026',
    year: '2026',
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DauVJF8nBfT/',
    description:
      'Geometrías curvas, siluetas frente a la montaña y movimiento aéreo capturados en escala de grises.',
    coverImage: asset('images/series-05/03.jpg'),
    images: [
      {
        src: asset('images/series-05/03.jpg'),
        alt: 'Mirador con arcos y siluetas de tres personas frente a montañas entre neblina',
      },
      {
        src: asset('images/series-05/02.jpg'),
        alt: 'Composición en blanco y negro de la serie Estudio II',
      },
      {
        src: asset('images/series-05/04.jpg'),
        alt: 'Avión ascendiendo entre nubes luminosas en blanco y negro',
      },
      {
        src: asset('images/series-05/01.jpg'),
        alt: 'Túnel curvo geométrico simétrico hacia una luz intensa en blanco y negro',
      },
    ],
  },
  {
    slug: 'flash-nocturno',
    indexLabel: 'Serie 06',
    leftLabel: 'Serie 06',
    title: 'Flash nocturno',
    category: 'color',
    discipline: 'Retrato nocturno',
    date: '6 de julio de 2026',
    year: '2026',
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DadiAvCHMKu/',
    description:
      'Tres instantes íntimos con flash directo durante la noche.',
    coverImage: asset('images/series-06/01.jpg'),
    images: [
      {
        src: asset('images/series-06/01.jpg'),
        alt: 'Retrato nocturno con flash directo de un gato atigrado',
      },
      {
        src: asset('images/series-06/03.jpg'),
        alt: 'Tercera escena nocturna con flash de la serie',
      },
      {
        src: asset('images/series-06/02.jpg'),
        alt: 'Segunda toma nocturna con flash directo',
      },
    ],
  },
  {
    slug: 'palmas-y-sombra',
    indexLabel: 'Serie 07',
    leftLabel: 'Serie 07',
    title: 'Palmas y sombra',
    category: 'color',
    discipline: 'Paisaje y botánica',
    date: '3 de julio de 2026',
    year: '2026',
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DaWWEAiACCZ/',
    description:
      'Siete postales de troncos de palmas, bancas de madera y claros de luz en medio de la vegetación.',
    coverImage: asset('images/series-07/01.jpg'),
    images: [
      {
        src: asset('images/series-07/01.jpg'),
        alt: 'Grupo de troncos altos de palmas bajo luz cálida',
      },
      {
        src: asset('images/series-07/02.jpg'),
        alt: 'Vegetación y senderos de la serie Palmas y sombra',
      },
      {
        src: asset('images/series-07/03.jpg'),
        alt: 'Estudio de sombras y follaje en parque',
      },
      {
        src: asset('images/series-07/04.jpg'),
        alt: 'Bancas de madera iluminadas sobre una ladera arbolada',
      },
      {
        src: asset('images/series-07/05.jpg'),
        alt: 'Quinta postal botánica de la serie',
      },
      {
        src: asset('images/series-07/06.jpg'),
        alt: 'Detalle de luz filtrada entre ramas y palmas',
      },
      {
        src: asset('images/series-07/07.jpg'),
        alt: 'Cierre de la serie Palmas y sombra',
      },
    ],
  },
  {
    slug: 'invernadero',
    indexLabel: 'Serie 08',
    leftLabel: 'Serie 08',
    title: 'Invernadero',
    category: 'color',
    discipline: 'Arquitectura botánica',
    date: '2 de julio de 2026',
    year: '2026',
    instagramUrl: 'https://www.instagram.com/irisdetusojos_/p/DaTr7cSgMxS/',
    description:
      'Caminos curvos de concreto, vegetación intensa y reflejos dentro de un invernadero de cristal.',
    coverImage: asset('images/series-08/01.jpg'),
    images: [
      {
        src: asset('images/series-08/01.jpg'),
        alt: 'Pasarela curva de concreto rodeada de vegetación dentro de un invernadero de cristal',
      },
      {
        src: asset('images/series-08/02.jpg'),
        alt: 'Segunda fotografía del recorrido en el invernadero',
      },
      {
        src: asset('images/series-08/03.jpg'),
        alt: 'Estructura de vidrio y vegetación iluminada por el sol',
      },
      {
        src: asset('images/series-08/04.jpg'),
        alt: 'Cierre arquitectónico y botánico de la serie Invernadero',
      },
    ],
  },
];

export interface FloatingCard {
  id: string;
  src: string;
  alt: string;
  label: string;
  seriesSlug: string;
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  driftY: string;
}

export const FLOATING_HOME_CARDS: FloatingCard[] = [
  {
    id: 'f1',
    src: asset('images/series-01/01.jpg'),
    alt: 'Sendero de luz',
    label: 'Sendero de luz',
    seriesSlug: 'sendero-de-luz',
    top: '8%',
    left: '6%',
    size: 196,
    duration: '19s',
    delay: '0s',
    driftX: '18px',
    driftY: '14px',
  },
  {
    id: 'f2',
    src: asset('images/series-04/01.jpg'),
    alt: 'Estudio en blanco y negro I',
    label: 'Monocromo I',
    seriesSlug: 'monocromo-i',
    top: '11%',
    left: '28%',
    size: 118,
    duration: '23s',
    delay: '-3s',
    driftX: '-14px',
    driftY: '20px',
  },
  {
    id: 'f3',
    src: asset('images/series-02/03.jpg'),
    alt: 'Objetos cálidos',
    label: 'Objetos cálidos',
    seriesSlug: 'objetos-calidos',
    top: '7%',
    left: '55%',
    size: 146,
    duration: '21s',
    delay: '-6s',
    driftX: '16px',
    driftY: '12px',
  },
  {
    id: 'f4',
    src: asset('images/series-08/01.jpg'),
    alt: 'Invernadero',
    label: 'Invernadero',
    seriesSlug: 'invernadero',
    top: '10%',
    left: '79%',
    size: 212,
    duration: '25s',
    delay: '-2s',
    driftX: '-20px',
    driftY: '16px',
  },
  {
    id: 'f5',
    src: asset('images/series-05/03.jpg'),
    alt: 'Estudio en blanco y negro II',
    label: 'Monocromo II',
    seriesSlug: 'monocromo-ii',
    top: '36%',
    left: '14%',
    size: 132,
    duration: '22s',
    delay: '-9s',
    driftX: '12px',
    driftY: '-16px',
  },
  {
    id: 'f6',
    src: asset('images/series-03/07.jpg'),
    alt: 'Retrato al sol',
    label: '@miguel._argote',
    seriesSlug: 'miguel-argote',
    top: '38%',
    left: '84%',
    size: 158,
    duration: '20s',
    delay: '-4s',
    driftX: '-16px',
    driftY: '-14px',
  },
  {
    id: 'f7',
    src: asset('images/series-07/01.jpg'),
    alt: 'Palmas y sombra',
    label: 'Palmas y sombra',
    seriesSlug: 'palmas-y-sombra',
    top: '62%',
    left: '5%',
    size: 222,
    duration: '24s',
    delay: '-7s',
    driftX: '18px',
    driftY: '-18px',
  },
  {
    id: 'f8',
    src: asset('images/series-06/01.jpg'),
    alt: 'Flash nocturno',
    label: 'Flash nocturno',
    seriesSlug: 'flash-nocturno',
    top: '67%',
    left: '28%',
    size: 142,
    duration: '18s',
    delay: '-5s',
    driftX: '-12px',
    driftY: '-14px',
  },
  {
    id: 'f9',
    src: asset('images/series-01/03.jpg'),
    alt: 'Copas verdes al sol',
    label: 'Sendero de luz',
    seriesSlug: 'sendero-de-luz',
    top: '72%',
    left: '49%',
    size: 108,
    duration: '26s',
    delay: '-11s',
    driftX: '15px',
    driftY: '-12px',
  },
  {
    id: 'f10',
    src: asset('images/series-03/03.jpg'),
    alt: 'Retrato al sol',
    label: '@miguel._argote',
    seriesSlug: 'miguel-argote',
    top: '63%',
    left: '69%',
    size: 190,
    duration: '21s',
    delay: '-1s',
    driftX: '-18px',
    driftY: '-16px',
  },
  {
    id: 'f11',
    src: asset('images/series-07/04.jpg'),
    alt: 'Bancas en sombra',
    label: 'Palmas y sombra',
    seriesSlug: 'palmas-y-sombra',
    top: '66%',
    left: '88%',
    size: 112,
    duration: '23s',
    delay: '-8s',
    driftX: '-12px',
    driftY: '-10px',
  },
  {
    id: 'f12',
    src: asset('images/series-04/03.jpg'),
    alt: 'Cúpula en blanco y negro',
    label: 'Monocromo I',
    seriesSlug: 'monocromo-i',
    top: '20%',
    left: '42%',
    size: 98,
    duration: '27s',
    delay: '-12s',
    driftX: '10px',
    driftY: '16px',
  },
  {
    id: 'f13',
    src: asset('images/series-08/03.jpg'),
    alt: 'Invernadero de vidrio',
    label: 'Invernadero',
    seriesSlug: 'invernadero',
    top: '22%',
    left: '68%',
    size: 106,
    duration: '22s',
    delay: '-14s',
    driftX: '-14px',
    driftY: '12px',
  },
];

export function getSeriesBySlug(slug: string): Series | undefined {
  return SERIES_LIST.find((s) => s.slug === slug);
}

export function getMoreSeries(currentSlug: string, count = 2): Series[] {
  const idx = SERIES_LIST.findIndex((s) => s.slug === currentSlug);
  const result: Series[] = [];
  for (let i = 1; i <= count; i++) {
    result.push(SERIES_LIST[(idx + i) % SERIES_LIST.length]);
  }
  return result;
}
