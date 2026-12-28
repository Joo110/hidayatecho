import { CheckList, CtaBand } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { ProductPlate } from '@/components/common/ProductPlate';
import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section } from '@/components/ui/Section';
import { EmptyState } from '@/components/ui/States';
import { products } from '@/data/products';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import { cn } from '@/utils/cn';

export default function ProductsPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.products;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/code-ide" />

      <Section tone="white">
        <ContentNote className="mb-10">{copy.listNote}</ContentNote>
        {products.length === 0 ? (
          <EmptyState title={t.common.states.emptyTitle} />
        ) : (
          <div className="space-y-10">
            {products.map((product, index) => (
              <article key={product.slug} className="grid overflow-hidden rounded-lg border border-line bg-white shadow-card lg:grid-cols-2">
                <ProductPlate product={product} className={cn('min-h-80', index % 2 === 1 && 'lg:order-2')} />
                <div className="p-7 sm:p-10">
                  <Badge tone="gold">
                    {copy.status}: {copy.statuses[product.status]}
                  </Badge>
                  <h2 className="mt-4 text-h3">
                    <AppLink to={`/products/${product.slug}`} className="hover:text-royal-600">
                      {tr(product.name)}
                    </AppLink>
                  </h2>
                  <p className="mt-3 text-lead">{tr(product.tagline)}</p>
                  <h3 className="mt-7 mb-4 text-[0.9375rem] font-semibold text-gold-700">{copy.features}</h3>
                  <CheckList items={tr(product.features)} />
                  <ButtonLink to={`/products/${product.slug}`} variant="navy" arrow className="mt-8">
                    {t.common.actions.viewProduct}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>

      <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: t.common.actions.contactUs, to: '/contact?type=business' }} />
    </>
  );
}
