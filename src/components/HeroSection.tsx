import { heroAlerts } from '@/content';
import { ButtonLink } from '@/components/ui/ButtonLink';

function BellIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9m4 12a2 2 0 0 0 4 0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content">
        <p className="section-heading__eyebrow">Marktplaats · zoekalerts · frontend preview</p>
        <h1 id="hero-title" className="hero__title">
          De eerste die belt, <span>wint het bod.</span>
        </h1>
        <p className="hero__description">
          Deze frontend preview laat zien hoe Alertplaats Pro is ontworpen om Marktplaats 24/7 te volgen
          en je meestal rond de minuut op nieuwe matches te wijzen. Geen refresh, geen ruis.
        </p>

        <div className="hero__actions">
          <ButtonLink href="#plan-gratis" variant="primary" size="lg">
            Bekijk gratis plan
          </ButtonLink>
          <ButtonLink href="#product" size="lg">
            Hoe het werkt <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>

        <p className="hero__meta">Publieke preview · prijsmodel in beeld · backend volgt later</p>
      </div>

      <div className="hero-alerts" aria-label="Voorbeelden van realtime meldingen">
        {heroAlerts.map((alert, index) => (
          <article
            key={alert.title}
            className={`hero-alert${alert.highlight ? ' hero-alert--highlight' : ''} hero-alert--${index + 1}`}
          >
            <div className="hero-alert__icon">
              <BellIcon />
            </div>
            <div className="hero-alert__body">
              <h2 className="hero-alert__title">{alert.title}</h2>
              <p className="hero-alert__meta">{alert.meta}</p>
              <p className="hero-alert__channel">via {alert.channel}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

