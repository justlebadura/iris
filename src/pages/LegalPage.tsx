import { SITE } from '../data/site';
import { Footer } from '../components/Footer';
import { useReveal } from '../components/useReveal';

interface LegalPageProps {
  variant: 'privacidad' | 'terminos';
}

const PRIVACY_SECTIONS = [
  {
    title: 'Información general',
    body: `Este sitio web funciona únicamente como portafolio y archivo visual de ${SITE.brandName} (${SITE.instagramArchiveHandle}, archivo de ${SITE.instagramPersonalHandle}). No utiliza rastreadores publicitarios ni vende datos personales.`,
  },
  {
    title: 'Formulario de contacto',
    body: 'Los campos que escribas en la sección de Contacto se procesan únicamente en tu navegador para preparar el texto del mensaje antes de abrir el mensaje directo en Instagram. Ningún dato se almacena en servidores propios.',
  },
  {
    title: 'Enlaces externos',
    body: 'Los enlaces de series, perfil y contacto dirigen directamente a Instagram. El uso de dicha plataforma se rige por las políticas de privacidad y términos vigentes de Instagram/Meta.',
  },
  {
    title: 'Actualizaciones',
    body: 'Este aviso puede actualizarse si el portafolio incorpora nuevos canales de contacto o servicios en el futuro.',
  },
];

const TERMS_SECTIONS = [
  {
    title: 'Propiedad de las imágenes',
    body: `Todas las fotografías publicadas en este archivo pertenecen a ${SITE.instagramArchiveHandle} / ${SITE.instagramPersonalHandle} y sus respectivos colaboradores acreditados en cada serie.`,
  },
  {
    title: 'Uso permitido',
    body: 'Puedes explorar y compartir enlaces directos a este portafolio con fines personales o de referencia. No está permitida la reproducción comercial, edición o redistribución sin autorización previa.',
  },
  {
    title: 'Créditos y colaboraciones',
    body: 'Cuando una serie incluye colaboración o mención de terceros en Instagram, el crédito se conserva visible tanto en la tarjeta de archivo como en la página individual de la serie.',
  },
  {
    title: 'Contacto para permisos',
    body: `Para solicitar autorización de uso, impresiones o colaboraciones, escribe directamente por mensaje directo a ${SITE.instagramArchiveHandle}.`,
  },
];

export function LegalPage({ variant }: LegalPageProps) {
  useReveal(variant);

  const isPrivacy = variant === 'privacidad';
  const title = isPrivacy ? 'Política de privacidad' : 'Términos y condiciones';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <>
      <main className="legal-main">
        <h1 className="type-h2 reveal">{title}</h1>

        <section className="legal-split">
          <aside className="legal-aside reveal">
            <p className="type-body">
              Si tienes dudas sobre este documento, puedes escribirnos a través
              de Instagram:
            </p>
            <p className="type-ui" style={{ margin: 0 }}>
              {SITE.brandDisplay}
            </p>
            <div>
              <a
                href={SITE.instagramArchiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-ui underline-link underline-link--active"
              >
                {SITE.instagramArchiveHandle}
              </a>
            </div>
            <div>
              <span className="type-label">Última actualización</span>
              <p className="type-body" style={{ marginTop: 4 }}>
                Diciembre de {SITE.copyrightYear}
              </p>
            </div>
          </aside>

          <div className="legal-body">
            {sections.map((section) => (
              <section key={section.title} className="legal-section reveal">
                <h2 className="type-h4">{section.title}</h2>
                <p className="type-body">{section.body}</p>
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
