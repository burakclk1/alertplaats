import { ButtonLink } from '@/components/ui/ButtonLink';

const navItems = [
  { label: 'Product', href: '#product' },
  { label: 'Functies', href: '#functies' },
  { label: 'Prijzen', href: '#prijzen' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="#top" aria-label="Alertplaats home">
          <span className="brand__mark" aria-hidden="true" />
          <span>Alertplaats</span>
        </a>

        <nav className="site-nav" aria-label="Hoofdnavigatie">
          {navItems.map((item) => (
            <a key={item.href} className="site-nav__link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="site-header__meta" href="#login">
            Lees toegang
          </a>
          <ButtonLink href="#plan-gratis" variant="primary">
            Bekijk gratis plan <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

