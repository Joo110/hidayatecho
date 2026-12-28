import { ExternalLink } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { CheckList, CtaBand, DetailLayout, Fact, IconTile, SidePanel } from '@/components/common/Blocks';
import { Gallery } from '@/components/common/Gallery';
import { PageHeader } from '@/components/common/PageHeader';
import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section } from '@/components/ui/Section';
import { EmptyState } from '@/components/ui/States';
import { findProduct, products } from '@/data/products';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import type { Product } from '@/types';
import { hasImage, imageUrl, resolveImage } from '@/utils/images';

function Detail({ product }: { product: Product }) {
  const { t, tr } = useLanguage();
  const copy = t.pages.products;
  const others = products.filter((item) => item.slug !== product.slug);
  useSeo({ title: tr(product.name), description: tr(product.tagline), image: product.image ? resolveImage(product.image).src : undefined });

  return (
    <>
      <PageHeader
        title={tr(product.name)}
        lead={tr(product.tagline)}
        crumbs={[{ label: copy.seoTitle, to: '/products' }, { label: tr(product.name) }]}
        image={product.image ?? 'photos/code-ide'}
      >
        <Badge tone="light">
          {copy.status}: {copy.statuses[product.status]}
        </Badge>
      </PageHeader>

      <Section tone="white">
        <DetailLayout
          main={
            <>
              <div className="prose-site">
                {tr(product.description).map((paragraph, index) => (
                  <p key={paragraph} className={index === 0 ? 'text-lead text-ink' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-14 mb-6 text-h3">{copy.features}</h2>
              <CheckList items={tr(product.features)} columns={2} />

              {product.technologies.length > 0 && (
                <>
                  <h2 className="mt-14 mb-6 text-h3">{t.home.products.technologiesTitle}</h2>
                  <ul className="flex flex-wrap gap-2.5">
                    {product.technologies.map((technology) => (
                      <li key={technology} dir="ltr" className="border border-line bg-white px-4 py-2 font-medium text-navy-700">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h2 className="mt-14 mb-6 text-h3">{copy.benefits}</h2>
              <div className="rounded-lg border border-line bg-navy-50 p-6 sm:p-8">
                <CheckList items={tr(product.benefits)} />
              </div>

              {product.images.length > 0 && (
                <div className="mt-14">
                  <Gallery images={product.images} label={tr(product.name)} />
                </div>
              )}

              <h2 className="mt-14 mb-6 text-h3">{copy.screenshots}</h2>
              {product.screenshots.length > 0 ? (
                <Gallery images={product.screenshots} label={copy.screenshots} />
              ) : (
                <EmptyState title={copy.screenshotsEmptyTitle} text={copy.screenshotsEmptyText} />
              )}

              <ContentNote className="mt-8">{copy.sourceNote}</ContentNote>
            </>
          }
          aside={
            <SidePanel>
              {hasImage(product.logo) && product.logo ? (
                <img src={imageUrl(product.logo)} alt="" className="h-16 w-auto" />
              ) : (
                <IconTile name={product.icon} size="lg" />
              )}
              <dl className="mt-6">
                <Fact label={copy.status}>{copy.statuses[product.status]}</Fact>
                <Fact label={copy.industries}>
                  <ul className="space-y-1.5 font-normal text-body">
                    {tr(product.industries).map((industry) => (
                      <li key={industry}>{industry}</li>
                    ))}
                  </ul>
                </Fact>
              </dl>
              {product.link && (
                <AppLink to={product.link} className="mt-5 inline-flex items-center gap-2 font-semibold text-royal-600 hover:text-gold-700">
                  <span className="link-underline">{copy.officialLink}</span>
                  <ExternalLink aria-hidden="true" className="size-4" />
                </AppLink>
              )}
              <ButtonLink to="/contact?type=business" variant="navy" arrow className="mt-6 w-full">
                {t.common.actions.contactUs}
              </ButtonLink>
            </SidePanel>
          }
        />
      </Section>

      {others.length > 0 && (
        <Section tone="paper" compact>
          <h2 className="mb-6 text-h3">{copy.otherProducts}</h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <AppLink to={`/products/${item.slug}`} className="group flex h-full items-center gap-5 rounded-lg border border-line bg-white p-6 transition-colors hover:border-gold-500">
                  <IconTile name={item.icon} size="lg" />
                  <span>
                    <span className="block text-[1.1875rem] font-semibold text-ink group-hover:text-gold-700">{tr(item.name)}</span>
                    <span className="mt-1 block text-[0.9375rem] text-body">{tr(item.tagline)}</span>
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: t.common.actions.contactUs, to: '/contact?type=business' }} />
      </div>
    </>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = findProduct(slug);
  return product ? <Detail product={product} /> : <NotFoundPage />;
}
