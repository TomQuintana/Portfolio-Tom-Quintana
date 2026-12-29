import { getDict, type Lang } from '@/lib/i18n';

export default function Blog({ params }: { params: { lang: Lang } }) {
  const t = getDict(params.lang);
  const home = params.lang === 'en' ? '/en' : '/';
  return (
    <section>
      <div className="wrap">
        <a className="more" href={home}>{t.blog.back}</a>
        <div className="head">
          <div>
            <h2 className="serif">{t.blog.title}</h2>
          </div>
          <p>{t.blog.subtitle}</p>
        </div>
        <div className="bento">
          {t.blog.items.map((title) => (
            <article key={title} className="tile">
              <span className="badge">{t.blog.soon}</span>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
