import type { Dict } from '@/lib/i18n';

export default function Experience({ t }: { t: Dict }) {
  return (
    <section id="trayectoria" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="label">{t.experience.label}</span>
            <h2 className="serif">{t.experience.title}</h2>
          </div>
        </div>
        <div className="bento">
          <div className="tile span3">
            <div className="timeline">
              {t.experience.items.map((i) => (
                <div className="ti" key={i.company}>
                  <div className={`yr${i.current ? ' now' : ''}`}>{i.period}</div>
                  <h3>{i.company}</h3>
                  <div className="role">{i.role}</div>
                  <p>{i.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
