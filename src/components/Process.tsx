import type { Dict } from '@/lib/i18n';

export default function Process({ t }: { t: Dict }) {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="label">{t.process.label}</span>
            <h2 className="serif">{t.process.titleStart} <em>{t.process.titleEm}</em></h2>
          </div>
        </div>
        <div className="steps">
          {t.process.steps.map((s) => (
            <div className="tile" key={s.num}>
              <b>{s.num}</b>
              {s.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
