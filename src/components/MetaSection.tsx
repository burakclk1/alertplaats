import { legalCards } from '@/content';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function MetaSection() {
  return (
    <section className="section" aria-labelledby="meta-title">
      <div className="section__container">
        <SectionHeading
          eyebrow="Vertrouwen"
          title={
            <>
              <span id="meta-title">Heldere afspraken.</span>
              <br />
              Duidelijke status.
            </>
          }
          description="Alles wat in de footer staat verwijst naar echte inhoud op deze pagina: privacy, voorwaarden en de actuele releasestatus van deze frontend preview."
        />

        <div className="meta-grid">
          {legalCards.map((card) => (
            <article key={card.id} id={card.id} className="meta-card" aria-labelledby={`${card.id}-title`}>
              <p className="meta-card__label">{card.label}</p>
              <h3 id={`${card.id}-title`} className="meta-card__title">
                {card.title}
              </h3>
              <p className="meta-card__description">{card.description}</p>
              <ul className="meta-card__list">
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
