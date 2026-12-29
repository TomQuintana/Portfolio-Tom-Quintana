import type { Dict } from '@/lib/i18n';
import GithubIcon from './GithubIcon';

export default function Navbar({ t, upwork = false }: { t: Dict; upwork?: boolean }) {
  return (
    <nav>
      <div className="logo">Tom Quintana<span>.</span></div>
      <div className="links">
        <a className="txt" href="#proyectos">{t.nav.projects}</a>
        <a className="txt" href="#sobre-mi">{t.nav.about}</a>
        <a className="txt" href="#trayectoria">{t.nav.experience}</a>
        {!upwork && <a className="txt" href="#contacto">{t.nav.contact}</a>}
        <a className="lang" href={upwork ? `${t.nav.switchHref === '/' ? '' : t.nav.switchHref}/upwork` : t.nav.switchHref} hrefLang={t.nav.switchLang}>{t.nav.switch}</a>
        {!upwork && <a href="https://github.com/TomQuintana" aria-label="GitHub" title="GitHub"><GithubIcon /></a>}
        {!upwork && <a className="btn-light" href="#contacto">{t.nav.hire}</a>}
      </div>
    </nav>
  );
}
