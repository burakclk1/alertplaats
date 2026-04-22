import { quickStartPlans } from '@/content';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SectionHeading } from '@/components/ui/SectionHeading';

const guidanceCards = [
  {
    id: 'aanmelden',
    eyebrow: 'Nieuwe jagers',
    title: 'De publieke startflow staat klaar voor een echte backend-koppeling.',
    description:
      'Deze release levert de complete landingslaag: copy, pricing, FAQ, status en vertrouwen. Zodra auth en billing zijn aangesloten, kunnen de startknoppen direct naar echte signup-routes wijzen.',
    points: [
      'Gratis en Pro sturen nu naar duidelijke scope- en infosecties, niet naar een nepaccount.',
      'De visuele funnel is daarmee productiegeschikt voor een publieke marketingpagina.',
      'Je houdt ruimte om later Supabase, Azure of een eigen authlaag aan te sluiten.',
    ],
    actions: [
      { href: '#prijzen', label: 'Bekijk prijzen' },
      { href: '#voorwaarden', label: 'Lees voorwaarden' },
    ],
  },
  {
    id: 'login',
    eyebrow: 'Toegang',
    title: 'Inloggen wordt pas zichtbaar zodra de authlaag echt live staat.',
    description:
      'Tot die tijd houden we dit pad bewust eerlijk: geen demo-wachtwoorden, geen schijn-dashboard en geen misleidende accountclaims. Alleen de publieke ervaring van Alertplaats.',
    points: [
      'Bestaande klanten krijgen hier later hun echte toegangspunt met sessies en rechten.',
      'De huidige release focust op de front-end laag van het productverhaal.',
      'Status, FAQ en pricing blijven alvast direct bereikbaar vanuit dezelfde navigatie.',
    ],
    actions: [
      { href: '#status', label: 'Bekijk status' },
      { href: '#faq', label: 'Open FAQ' },
    ],
  },
] as const;

export function AccessSection() {
  return (
    <section className="section section--surface" aria-labelledby="access-title">
      <div className="section__container">
        <SectionHeading
          eyebrow="Direct starten"
          title={
            <>
              <span id="access-title">Geen nep-login.</span>
              <br />
              Wel duidelijke vervolgstappen.
            </>
          }
          description="Deze frontend-release houdt alle CTA&apos;s eerlijk: ze sturen naar pricing, onboarding-context en statusinformatie zolang er nog geen echte authlaag is gekoppeld."
        />

        <div className="quick-start-grid" aria-label="Snelle instappunten">
          {quickStartPlans.map((plan) => (
            <article
              key={plan.id}
              id={plan.id}
              className={`quick-start-card${plan.highlighted ? ' quick-start-card--highlighted' : ''}`}
            >
              <p className={`quick-start-card__label${plan.highlighted ? ' quick-start-card__label--accent' : ''}`}>
                {plan.label}
              </p>
              <h3 className="quick-start-card__title">{plan.title}</h3>
              <p className="quick-start-card__description">{plan.description}</p>
              <ButtonLink href={plan.href} variant={plan.highlighted ? 'primary' : 'secondary'}>
                {plan.cta}
              </ButtonLink>
            </article>
          ))}
        </div>

        <div className="access-grid">
          {guidanceCards.map((card) => (
            <article key={card.id} id={card.id} className="access-card" aria-labelledby={`${card.id}-title`}>
              <p className="access-card__eyebrow">{card.eyebrow}</p>
              <h3 id={`${card.id}-title`} className="access-card__title">
                {card.title}
              </h3>
              <p className="access-card__description">{card.description}</p>
              <ul className="access-card__points">
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="access-card__actions">
                {card.actions.map((action) => (
                  <ButtonLink key={action.href} href={action.href} variant="secondary">
                    {action.label}
                  </ButtonLink>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
