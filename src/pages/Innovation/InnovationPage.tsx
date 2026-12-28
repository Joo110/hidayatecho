import { CtaBand, InfoCard } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { ShowcaseGrid } from '@/components/sections/HomeInnovation';
import { StageGrid } from '@/components/sections/ProcessBlocks';
import { RelatedCapabilities } from '@/components/sections/RelatedCapabilities';
import { Badge } from '@/components/ui/Badge';
import { ArrowLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { EmptyState } from '@/components/ui/States';
import { developmentLifecycle, innovationAreas, inventions, showcase, showcaseCategories } from '@/data/innovation';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function InnovationPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.innovation;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/wafer-gold" />

      <Section tone="white" labelledBy="innovation-areas">
        <SectionHeading id="innovation-areas" kicker={t.home.innovation.kicker} title={copy.areasTitle} text={copy.areasText} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {innovationAreas.map((area) => (
            <InfoCard key={area.id} item={area} />
          ))}
        </div>
      </Section>

      <Section tone="deep" labelledBy="innovation-showcase">
        <SectionHeading id="innovation-showcase" kicker={t.home.inventions.kicker} title={t.home.inventions.title} text={t.home.inventions.text} />
        <ShowcaseGrid />
        {showcase.length > 0 ? (
          <ul className="mt-12 grid gap-px border border-white/14 bg-white/14 sm:grid-cols-2 lg:grid-cols-3">
            {showcase.map((entry) => {
              const category = showcaseCategories.find((item) => item.id === entry.category);
              return (
                <li key={entry.slug} className="bg-navy-950 p-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge tone="gold">{copy.stages[entry.stage]}</Badge>
                    {entry.year && <span className="text-[0.9375rem] text-navy-200 tabular-nums">{entry.year}</span>}
                  </div>
                  {category && <p className="mt-5 text-[0.9375rem] font-medium text-gold-300">{tr(category.title)}</p>}
                  <h3 className="mt-1.5 text-[1.25rem] font-semibold text-white">{tr(entry.title)}</h3>
                  <p className="mt-2.5 text-[1rem]">{tr(entry.summary)}</p>
                  {entry.link && (
                    <ArrowLink to={entry.link} className="mt-5">
                      {t.common.actions.learnMore}
                    </ArrowLink>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <ContentNote className="mt-8">{t.home.inventions.note}</ContentNote>
        )}
      </Section>

      <Section id="lifecycle" tone="sand" labelledBy="innovation-lifecycle" className="scroll-mt-20">
        <SectionHeading id="innovation-lifecycle" title={copy.lifecycleTitle} text={copy.lifecycleText} />
        <StageGrid stages={developmentLifecycle} columns={4} outputsLabel={t.home.methodology.outputs} />
      </Section>

      <Section tone="paper" labelledBy="innovation-register">
        <SectionHeading id="innovation-register" title={copy.registerTitle} text={copy.registerText} />
        {inventions.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {inventions.map((invention) => (
              <li key={invention.slug} className="rounded-lg border border-line bg-white p-6 shadow-card">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="gold">{copy.statuses[invention.status]}</Badge>
                  {invention.year && <span className="text-[0.875rem] text-muted tabular-nums">{invention.year}</span>}
                </div>
                <h3 className="mt-4 text-[1.1875rem] font-semibold text-ink">{tr(invention.title)}</h3>
                <p className="mt-2">{tr(invention.summary)}</p>
                {invention.reference && (
                  <p className="mt-4 text-[0.875rem] text-muted">
                    {copy.reference}: <span dir="ltr">{invention.reference}</span>
                  </p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <>
            <EmptyState title={copy.registerEmptyTitle} text={copy.registerEmptyText} />
            <ContentNote className="mt-6">{copy.registerNote}</ContentNote>
          </>
        )}
      </Section>

      <RelatedCapabilities
        tone="white"
        title={copy.relatedTitle}
        slugs={['research-and-development', 'inventions-and-innovations', 'technology-product-development']}
      />

      <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: t.common.actions.requestConsultation, to: '/contact?type=consultation' }} />
    </>
  );
}
