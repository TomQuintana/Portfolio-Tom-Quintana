import type { Metadata } from 'next';
import { Instrument_Serif, Hanken_Grotesk } from 'next/font/google';
import '@/styles/portfolio.css';
import { getDict, locales, type Lang } from '@/lib/i18n';

const serif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});
const sans = Hanken_Grotesk({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = getDict(params.lang);
  return {
    // ponytail: cambiar al dominio propio cuando se compre
    metadataBase: new URL('https://portfolio-tom-quintana.vercel.app'),
    title: 'Tom Quintana · AI Engineer',
    description: t.meta.description,
    alternates: { languages: { es: '/', en: '/en' } },
    openGraph: { images: ['/images/sunset.jpg'] },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Lang };
}) {
  return (
    <html lang={params.lang} className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
