import { steps } from '@/content';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function HowItWorksSection() {
  return (
    <section id="product" className="section section--surface" aria-labelledby="how-it-works-title">
      <div className="section__split">
        <div className="section__sticky">
          <SectionHeading
            eyebrow="Hoe het werkt"
            title={
              <>
                <span id="how-it-works-title">Drie stappen.</span>
                <br />
                Nul gemiste deals.
              </>
            }
            description="Zo is de beoogde productflow opgebouwd voordat auth en billing worden aangesloten."
          />
        </div>

        <div className="steps-list">
          {steps.map((step) => (
            <article key={step.number} className="steps-list__item">
              <p className="steps-list__number">{step.number}</p>
              <div>
                <h3 className="steps-list__title">{step.title}</h3>
                <p className="steps-list__description">{step.description}</p>
                <p className="steps-list__hint">↳ {step.hint}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

