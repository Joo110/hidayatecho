import { ArrowRight } from 'lucide-react';
import { CheckList } from '@/components/common/Blocks';
import { ProductPlate } from '@/components/common/ProductPlate';
import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Motion';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { findCapability } from '@/data/capabilities';
import { products } from '@/data/products';
import { trainingPrograms } from '@/data/training';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

export function HomeProducts() {
  const { t, tr } = useLanguage();
  const copy = t.home.products;
  const page = t.pages.products;
  return (
    <Section id="products" tone="sand" labelledBy="home-products-title">
      <SectionHeading
        id="home-products-title"
        kicker={copy.kicker}
        title={copy.title}
        text={copy.text}
        layout="split"
        action={<ArrowLink to="/products">{copy.cta}</ArrowLink>}
      />
      <div className="space-y-16 lg:space-y-24">
        {products.map((product, index) => (
          <Reveal as="article" key={product.slug} className="grid items-stretch gap-x-16 gap-y-8 lg:grid-cols-12">
            <ProductPlate product={product} className={cn('min-h-80 lg:col-span-6 lg:min-h-[30rem]', index % 2 === 1 && 'lg:order-2')} />
            <div className="flex flex-col justify-center lg:col-span-6">
              <Badge tone="gold">
                {page.status}: {page.statuses[product.status]}
              </Badge>
              <h3 className="mt-5 text-h2 text-ink">
                <AppLink to={`/products/${product.slug}`} className="transition-colors hover:text-royal-600">
                  {tr(product.name)}
                </AppLink>
              </h3>
              <p className="mt-4 text-lead">{tr(product.tagline)}</p>
              <h4 className="mt-9 mb-4 text-[1rem] font-semibold text-gold-700">{copy.featuresTitle}</h4>
              <CheckList items={tr(product.features).slice(0, 4)} columns={2} />
              {product.technologies.length > 0 && (
                <>
                  <h4 className="mt-8 mb-3 text-[1rem] font-semibold text-gold-700">{copy.technologiesTitle}</h4>
                  <ul className="flex flex-wrap gap-2">
                    {product.technologies.map((technology) => (
                      <li key={technology} dir="ltr" className="border border-sand-200 bg-white px-3.5 py-1.5 text-[0.9375rem] font-medium text-navy-700">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-10">
                <ButtonLink to={`/products/${product.slug}`} variant="navy" arrow>
                  {t.common.actions.viewProduct}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <ContentNote className="mt-12">{page.listNote}</ContentNote>
    </Section>
  );
}

export function HomeTraining() {
  const { t, tr } = useLanguage();
  const copy = t.home.training;
  const transfer = findCapability('knowledge-transfer');
  return (
    <Section id="training" tone="paper" labelledBy="home-training-title">
      <div className="grid gap-x-20 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Kicker className="mb-6">{copy.kicker}</Kicker>
            <h2 id="home-training-title" className="text-h2 text-balance text-ink">
              {copy.title}
            </h2>
            <p className="mt-6 text-lead">{copy.text}</p>
            <SmartImage image="photos/training-room-wide" alt="" aspect="aspect-[16/10]" className="mt-10" sizes="(min-width: 1024px) 40vw, 100vw" />
            {transfer && (
              <AppLink to={`/capabilities/${transfer.slug}`} className="group relative -mt-10 ms-6 block border-t-2 border-gold-500 bg-navy-900 p-7 sm:ms-12">
                <span className="flex items-center justify-between gap-4 text-[1.3125rem] font-semibold text-white">
                  <span className="flex items-center gap-3.5">
                    <Icon name={transfer.icon} className="size-6 shrink-0 text-gold-400" />
                    {tr(transfer.title)}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-5 shrink-0 text-gold-300 transition-transform duration-300 ease-soft group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  />
                </span>
                <span className="mt-3 block text-[1rem] leading-relaxed text-navy-100">{tr(transfer.summary)}</span>
              </AppLink>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-ink">
            {trainingPrograms.map((program) => (
              <li key={program.slug} className="border-b border-line">
                <AppLink to={`/training/${program.slug}`} className="group flex items-start gap-5 py-7">
                  <Icon name={program.icon} className="mt-1 size-6 shrink-0 text-gold-600" />
                  <span className="flex-1">
                    <span className="block text-[1.3125rem] leading-snug font-semibold text-ink transition-colors group-hover:text-royal-600">{tr(program.title)}</span>
                    <span className="mt-2 block text-[1rem] text-body">{tr(program.summary)}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="mt-1.5 size-5 shrink-0 text-navy-300 transition-[transform,color] duration-300 ease-soft group-hover:translate-x-1 group-hover:text-gold-600 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  />
                </AppLink>
              </li>
            ))}
          </ul>
          <ArrowLink to="/training" className="mt-9">
            {copy.cta}
          </ArrowLink>
        </div>
      </div>
    </Section>
  );
}
