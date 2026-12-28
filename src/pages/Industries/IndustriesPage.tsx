import { CheckList, CtaBand, IconTile } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { industries, portfolioSectors } from '@/data/industries';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function IndustriesPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.industries;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/glass-facade" />

      <Section tone="white">
        <ContentNote className="mb-10">{copy.scopeNote}</ContentNote>
        <div className="grid gap-6 lg:grid-cols-2">
          {industries.map((industry) => (
            <article key={industry.slug} id={industry.slug} className="flex scroll-mt-28 flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card">
              <div className="relative">
                <SmartImage image={industry.image} alt="" aspect="aspect-[21/9]" sizes="(min-width: 1024px) 50vw, 100vw" />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy-950/80 to-transparent" />
                <IconTile name={industry.icon} size="lg" tone="gold" className="absolute start-6 -bottom-6 shadow-card" />
              </div>
              <div className="flex flex-1 flex-col px-6 pt-11 pb-6 sm:px-8 sm:pt-12 sm:pb-8">
                <h2 className="text-h3">{tr(industry.title)}</h2>
                <p className="mt-3">{tr(industry.description)}</p>
                <h3 className="mt-6 mb-4 text-[0.9375rem] font-semibold text-gold-700">{copy.offeringsTitle}</h3>
                <CheckList items={tr(industry.offerings)} columns={2} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="paper" labelledBy="industries-portfolio">
        <SectionHeading id="industries-portfolio" title={copy.portfolioTitle} text={copy.portfolioText} size="h3" />
        <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {portfolioSectors.map((sector) => (
            <div key={sector.title.en} className="bg-white p-6">
              <dt className="font-semibold text-ink">{tr(sector.title)}</dt>
              <dd className="mt-2 text-[0.9375rem]">{tr(sector.examples)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand
          title={t.pages.capabilities.ctaTitle}
          text={t.pages.capabilities.ctaText}
          primary={{ label: t.common.actions.requestConsultation, to: '/contact?type=consultation' }}
          secondary={{ label: t.pages.projects.title, to: '/projects' }}
        />
      </div>
    </>
  );
}
