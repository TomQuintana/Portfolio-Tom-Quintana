import type { Dict } from '@/lib/i18n';

export default function DuoSection({ t }: { t: Dict }) {
  return (
    <section className="top-duo" style={{ padding: '48px 0 0' }}>
      <div className="wrap">
        <div className="duo">
          <div className="tile photo-tom">
            <div className="arch"><img src="/images/tom.png" alt={t.duo.altTom} /></div>
          </div>
          <div className="photo-txt">
            <img src="/images/road.jpg" alt={t.duo.altRoad} />
            <div className="over">
              <p className="serif">
                {t.duo.quoteStart} <em>{t.duo.quoteEm}</em> {t.duo.quoteEnd}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
