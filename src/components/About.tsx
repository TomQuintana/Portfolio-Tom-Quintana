import type { Dict } from '@/lib/i18n';

export default function About({ t }: { t: Dict }) {
  return (
    <section id="sobre-mi" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="label">{t.about.label}</span>
            <h2 className="serif">{t.about.titleStart} <em>{t.about.titleEm}</em></h2>
          </div>
        </div>
        <div className="bento">
          <div className="tile span3">
            <p className="quote">
              {t.about.quoteStart} <em>{t.about.quoteEm}</em> {t.about.quoteEnd}
            </p>
            <p>{t.about.body}</p>
            <div className="pills">
              {t.about.chips.map((c) => <span key={c}>{c}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
