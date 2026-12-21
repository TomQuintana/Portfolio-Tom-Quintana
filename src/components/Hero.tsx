import type { Dict } from '@/lib/i18n';

export default function Hero({ t }: { t: Dict }) {
  return (
    <div className="hero-text">
      <span className="chip"><i></i> {t.hero.chip}</span>
      <h1 className="serif">{t.hero.titleStart} <em>{t.hero.titleEm}</em></h1>
      <p className="lead">{t.hero.lead}</p>
      <div className="btns">
        <a className="btn primary" href="#proyectos">{t.hero.ctaPrimary}</a>
        <a className="btn ghost" href="#contacto">{t.hero.ctaSecondary}</a>
      </div>
    </div>
  );
}
