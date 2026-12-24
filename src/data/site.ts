import { asset } from '../asset';

export const SITE = {
  brandName: 'Iris',
  brandDisplay: 'IRIS',
  tagline: 'ARCHIVO FOTOGRÁFICO DE @IRIS_SALAZR',
  instagramArchiveHandle: '@irisdetusojos_',
  instagramArchiveUrl: 'https://www.instagram.com/irisdetusojos_/',
  instagramDmUrl: 'https://ig.me/m/irisdetusojos_',
  instagramPersonalHandle: '@iris_salazr',
  instagramPersonalUrl: 'https://www.instagram.com/iris_salazr/',
  poeticQuote: 'Y además vos sos el sol, despacio… también podés ser la luna.',
  copyrightYear: '2026',
  profileImage: asset('images/profile.jpg'),
  featuredInfoImage: asset('images/series-05/03.jpg'),
  featuredInfoAlt: 'Pabellón con arcos en blanco y negro frente a montañas brumosas',
  // Opcional: si deseas agregar correo o WhatsApp en el futuro, rellena estos campos.
  email: '' as string,
  phone: '' as string,
} as const;
