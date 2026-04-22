import type { AnchorHTMLAttributes, PropsWithChildren } from 'react';

type ButtonVariant = 'primary' | 'secondary';
type ButtonSize = 'md' | 'lg';

export interface ButtonLinkProps
  extends PropsWithChildren<Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'>> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function ButtonLink({
  children,
  variant = 'secondary',
  size = 'md',
  className,
  ...props
}: ButtonLinkProps) {
  const classes = ['button-link', `button-link--${variant}`, `button-link--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <a {...props} className={classes}>
      {children}
    </a>
  );
}

