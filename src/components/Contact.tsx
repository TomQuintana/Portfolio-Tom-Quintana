import type { Dict } from '@/lib/i18n';

export default function Contact({ t }: { t: Dict }) {
  return (
    <footer id="contacto">
      <div className="wrap">
        <div className="cta">
          <h2 className="serif">{t.contact.titleStart} <em>{t.contact.titleEm}</em></h2>
          <div className="clinks">
            <a className="solid" href={`mailto:${t.contact.email}`}>{t.contact.emailCta}</a>
            <a href={t.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={t.contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
        <p className="copy">{t.contact.copy}</p>
      </div>
    </footer>
  );
}
