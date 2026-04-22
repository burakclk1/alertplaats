import { pricingPlans } from '@/content';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function PricingSection() {
  return (
    <section id="prijzen" className="section section--surface" aria-labelledby="pricing-title">
      <div className="section__container">
        <SectionHeading
          eyebrow="Prijzen"
          title={
            <>
              <span id="pricing-title">Eerlijk. Voorspelbaar.</span>
              <br />
              Per maand opzegbaar.
            </>
          }
          description="Deze pagina toont de publieke planstructuur van Alertplaats. Activatie en billing horen bij een latere integratiefase."
        />

          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <article
                key={plan.name}
                id={plan.highlighted ? 'plan-pro' : 'plan-gratis'}
                className={`pricing-card${plan.highlighted ? ' pricing-card--highlighted' : ''}`}
                aria-label={`${plan.name} abonnement`}
              >
              {plan.highlighted ? <p className="pricing-card__badge">Populair</p> : null}
              <p className={`pricing-card__label${plan.highlighted ? ' pricing-card__label--accent' : ''}`}>
                {plan.name}
              </p>

              <div className="pricing-card__price-row">
                <p className="pricing-card__price">{plan.price}</p>
                <p className="pricing-card__period">/maand</p>
              </div>

              <p className="pricing-card__description">{plan.description}</p>

              <ButtonLink
                href={plan.highlighted ? '#pro-start' : '#gratis-start'}
                variant={plan.highlighted ? 'primary' : 'secondary'}
                className="pricing-card__cta"
              >
                {plan.cta}
              </ButtonLink>

              <ul className="pricing-card__features">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

