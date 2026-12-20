import type { Dict } from '@/lib/i18n';

export default function Projects({ t }: { t: Dict }) {
  return (
    <section id="proyectos">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="label">{t.projects.label}</span>
            <h2 className="serif">{t.projects.title}</h2>
          </div>
          <p>{t.projects.subtitle}</p>
        </div>
        <div className="bento">
          {t.projects.items.map((p) => (
            <article key={p.name} className={`tile ${p.tone}`}>
              {p.image ? (
                <div className="shot"><img src={p.image} alt={p.name} /></div>
              ) : p.placeholder ? (
                <div className="ph">{p.placeholder}</div>
              ) : null}
              {p.badge && <span className="badge">{p.badge}</span>}
              <h3>{p.name}</h3>
              <div className="tags">
                {p.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <p>{p.description}</p>
              {/* eslint-disable-next-line react/jsx-no-target-blank */}
              <a
                className="more"
                href={p.href}
                target={p.href.startsWith('http') ? '_blank' : undefined}
                rel={p.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {p.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
