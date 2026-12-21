import type { Dict } from '@/lib/i18n';

export default function Services({ t }: { t: Dict }) {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="label">{t.services.label}</span>
            <h2 className="serif">{t.services.titleStart} <em>{t.services.titleEm}</em></h2>
          </div>
          <p>{t.services.subtitle}</p>
        </div>
        <div className="bento" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
          {t.services.items.map((s) => (
            <div key={s.title} className={`tile${s.featured ? ' dark' : ''}`}>
              <div className="ico">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
