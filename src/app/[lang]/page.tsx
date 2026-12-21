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

export default function Home({ params }: { params: { lang: Lang } }) {
  const t = getDict(params.lang);
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <Navbar t={t} />
          <Hero t={t} />
        </div>
      </header>
      <DuoSection t={t} />
      <Projects t={t} />
      <Experience t={t} />
      <Services t={t} />
      <About t={t} />
      <Process t={t} />
      <Contact t={t} />
    </>
  );
}
