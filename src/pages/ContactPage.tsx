import { useState, type FormEvent } from 'react';
import { SITE } from '../data/site';
import { Footer } from '../components/Footer';
import { ArrowDiag } from '../components/ArrowDiag';
import { useReveal } from '../components/useReveal';

export function ContactPage() {
  useReveal();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setError('Por favor completa tu nombre y tu mensaje.');
      setPrepared(null);
      return;
    }

    setError('');
    const lines = [
      `Hola ${SITE.instagramArchiveHandle}, soy ${trimmedName}.`,
      contact.trim() ? `Contacto: ${contact.trim()}` : '',
      subject.trim() ? `Consulta: ${subject.trim()}` : '',
      '',
      trimmedMessage,
    ].filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '');

    const text = lines.join('\n').trim();
    setPrepared(text);

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <main className="contact-main">
        <h1 className="type-h2 reveal">Contacto</h1>

        <section className="contact-split">
          <div className="contact-info-col reveal">
            <div className="info-block" style={{ gridTemplateColumns: '1fr' }}>
              <span className="type-label">Contacto directo</span>
              <ul className="info-block__list">
                <li>
                  <a
                    href={SITE.instagramArchiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-ui underline-link underline-link--active"
                  >
                    IG: {SITE.instagramArchiveHandle}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.instagramDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-ui underline-link underline-link--active"
                  >
                    <span>DM: Enviar mensaje directo</span>
                    <ArrowDiag />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.instagramPersonalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-ui underline-link underline-link--active"
                  >
                    Personal: {SITE.instagramPersonalHandle}
                  </a>
                </li>
              </ul>
            </div>

            <div className="info-block" style={{ gridTemplateColumns: '1fr' }}>
              <span className="type-label">Redes</span>
              <ul className="info-block__list">
                <li>
                  <a
                    href={SITE.instagramArchiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-ui underline-link underline-link--active"
                  >
                    Instagram Archivo
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.instagramPersonalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-ui underline-link underline-link--active"
                  >
                    Instagram Personal
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="contact-form-col reveal">
            <h2 className="type-h4">Enviar un mensaje</h2>

            <form className="minimal-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="type-label">
                    Nombre completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-user" className="type-label">
                    Tu @usuario o correo
                  </label>
                  <input
                    id="contact-user"
                    type="text"
                    className="form-input"
                    placeholder="@tuusuario o tu correo"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="type-label">
                  Tipo de proyecto o consulta
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-input"
                  placeholder="Retrato, colaboración, licencia o consulta general"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="type-label">
                  Tu mensaje
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Cuéntanos sobre tu idea o la serie que te interesa..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="type-ui underline-link underline-link--active"
                >
                  Preparar mensaje para Instagram DM
                </button>
              </div>
            </form>

            {prepared && (
              <div className="form-confirmation" role="status">
                <p className="type-ui" style={{ margin: 0 }}>
                  {copied
                    ? 'Mensaje copiado al portapapeles. Pégalo al abrir el DM:'
                    : 'Tu mensaje está listo. Cópialo y envíalo por Instagram DM:'}
                </p>
                <pre>{prepared}</pre>
                <div>
                  <a
                    href={SITE.instagramDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-ui underline-link underline-link--active"
                  >
                    <span>Abrir DM con {SITE.instagramArchiveHandle}</span>
                    <ArrowDiag />
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
