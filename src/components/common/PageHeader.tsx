import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { TraceLine } from '@/components/ui/Brand';
import { SmartImage } from '@/components/ui/SmartImage';
import { useLanguage } from '@/hooks/useLanguage';
import { plainText } from '@/utils/format';
import { absoluteUrl } from '@/utils/site';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t, lang } = useLanguage();
  const trail: Crumb[] = [{ label: t.common.a11y.home, to: '/' }, ...items];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      ...(crumb.to ? { item: absoluteUrl(crumb.to, lang) } : {}),
    })),
  };

  return (
    <nav aria-label={t.common.a11y.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9375rem]">
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              {crumb.to && !last ? (
                <AppLink to={crumb.to} className="link-underline inline-block py-0.5 text-navy-200 hover:text-white">
                  {crumb.label}
                </AppLink>
              ) : (
                <span aria-current={last ? 'page' : undefined} className="text-gold-300">
                  {crumb.label}
                </span>
              )}
              {!last && <ChevronRight aria-hidden="true" className="size-4 text-navy-400 rtl:-scale-x-100" />}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: plainText(JSON.stringify(jsonLd)) }} />
    </nav>
  );
}

interface PageHeaderProps {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  image?: string;
  children?: ReactNode;
}

export function PageHeader({ title, lead, crumbs, image, children }: PageHeaderProps) {
  return (
    <header className="on-dark relative isolate overflow-hidden bg-navy-950 pt-[calc(var(--header-offset)+3.5rem)] pb-16 lg:pt-[calc(var(--header-offset)+5.5rem)] lg:pb-24">
      {image && (
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <SmartImage image={image} alt="" fill imgClassName="hero-image" sizes="100vw" priority />
        </div>
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/72" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/70 to-transparent rtl:bg-linear-to-l" />
      <div className="container-site">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-8 max-w-5xl text-h1 text-balance text-white">{title}</h1>
        {lead && <p className="mt-6 max-w-3xl text-lead text-navy-100">{lead}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
      <TraceLine className="absolute inset-x-0 bottom-0 text-gold-500/50" />
    </header>
  );
}
