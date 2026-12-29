import type { Lang } from '@/lib/i18n';
import Landing from '@/components/Landing';

export const metadata = { robots: { index: false } };

export default function UpworkPage({ params }: { params: { lang: Lang } }) {
  return <Landing lang={params.lang} upwork />;
}
