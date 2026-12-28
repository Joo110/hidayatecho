import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { isExternal } from '@/utils/site';

export interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: ReactNode;
}

export function AppLink({ to, children, ...props }: AppLinkProps) {
  const { href, t } = useLanguage();

  if (isExternal(to)) {
    const web = to.startsWith('http');
    return (
      <a href={to} {...(web ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
        {children}
        {web && <span className="sr-only"> {t.common.a11y.opensInNewTab}</span>}
      </a>
    );
  }

  return (
    <Link to={href(to)} {...props}>
      {children}
    </Link>
  );
}
