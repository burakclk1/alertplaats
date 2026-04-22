import { faqItems } from '@/content';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function FaqSection() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="faq-layout">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq-title">Vraag maar raak.</span>}
          />
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => (
            <details key={item.question} className="faq-item" open={index === 0}>
              <summary className="faq-item__summary">
                <span>{item.question}</span>
                <span className="faq-item__plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="faq-item__answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

