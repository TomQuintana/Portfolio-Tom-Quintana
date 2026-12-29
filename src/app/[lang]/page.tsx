import type { Lang } from '@/lib/i18n';
import Landing from '@/components/Landing';

export default function Home({ params }: { params: { lang: Lang } }) {
  return <Landing lang={params.lang} />;
}
