import { getDict, type Lang } from '@/lib/i18n';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import DuoSection from '@/components/DuoSection';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Services from '@/components/Services';
import About from '@/components/About';
import Process from '@/components/Process';
import Contact from '@/components/Contact';

// upwork: sin mail, redes ni enlaces a contacto (Upwork no permite datos de contacto externos)
export default function Landing({ lang, upwork = false }: { lang: Lang; upwork?: boolean }) {
  const t = getDict(lang);
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <Navbar t={t} upwork={upwork} />
          <Hero t={t} upwork={upwork} />
        </div>
      </header>
      <DuoSection t={t} />
      <Projects t={t} />
      <Services t={t} />
      <Process t={t} />
      <About t={t} />
      <Experience t={t} />
      {!upwork && <Contact t={t} />}
    </>
  );
}
