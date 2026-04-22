import { ButtonLink } from '@/components/ui/ButtonLink';

export function FooterSection() {
  return (
    <>
    <section id="cta" className="footer-cta" aria-labelledby="footer-cta-title">
        <div className="footer-cta__inner">
          <p className="footer-cta__eyebrow">Klaar om te verkennen?</p>
          <h2 id="footer-cta-title" className="footer-cta__title">
            Verken het gratis plan <span>en de Pro-positionering.</span>
          </h2>
          <p className="footer-cta__description">
            Deze release toont de publieke landingspagina. Signup, billing en notificaties worden later
            gekoppeld aan de backend.
          </p>
          <ButtonLink href="#plan-gratis" variant="primary" size="lg" className="footer-cta__button">
            Bekijk gratis plan <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <p>© 2026 Alertplaats · Amsterdam</p>
          <p>Niet gelieerd aan Marktplaats.</p>
          <nav className="site-footer__links" aria-label="Juridische links en servicestatus">
            <a href="#privacy">Privacy</a>
            <a href="#voorwaarden">Voorwaarden</a>
            <a href="#status">Status</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

