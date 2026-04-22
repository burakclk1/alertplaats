import { features } from '@/content';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function FeaturesSection() {
  return (
    <section id="functies" className="section" aria-labelledby="features-title">
      <div className="section__container">
        <SectionHeading
          eyebrow="Alles erop en eraan"
          title={<span id="features-title">Gebouwd voor wie écht wil vinden.</span>}
          description="Geen ruis, geen fake-urgency. Alleen de listings die matchen."
        />

        <div className="features-grid">
          {features.map((feature, index) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-card__top">
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__index">
                  {String(index + 1).padStart(2, '0')} / {String(features.length).padStart(2, '0')}
                </p>
              </div>
              <p className="feature-card__description">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

