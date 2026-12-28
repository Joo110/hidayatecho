import { CheckList, CtaBand, IconTile } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { findCapability } from '@/data/capabilities';
import { services, technologies } from '@/data/services';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function ServicesPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.services;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/server-racks" />

      <Section tone="white" labelledBy="services-core">
        <SectionHeading id="services-core" title={copy.coreTitle} text={copy.coreText} />
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service) => {
            const capability = service.capability ? findCapability(service.capability) : undefined;
            return (
              <article key={service.slug} id={service.slug} className="scroll-mt-28 rounded-lg border border-line bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-start gap-5">
                  <IconTile name={service.icon} size="lg" />
                  <div>
                    <h3 className="text-h3">{tr(service.title)}</h3>
                    <p className="mt-3">{tr(service.summary)}</p>
                  </div>
                </div>
                <CheckList items={tr(service.points)} columns={2} className="mt-6 border-t border-line pt-6" />
                {capability && (
                  <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem]">
                    <span className="text-muted">{copy.relatedCapability}:</span>
                    <ArrowLink to={`/capabilities/${capability.slug}`}>{tr(capability.title)}</ArrowLink>
                  </p>
                )}
              </article>
            );
          })}
        </div>
        <ContentNote className="mt-8">{copy.coreNote}</ContentNote>
      </Section>

      <Section tone="deep" labelledBy="services-tech">
        <SectionHeading id="services-tech" title={copy.techTitle} text={copy.techText} />
        <ul className="grid gap-px overflow-hidden rounded-lg border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((technology) => (
            <li key={technology.name} className="bg-navy-900 p-6">
              <span dir="ltr" className="block text-[1.25rem] font-semibold text-white">
                {technology.name}
              </span>
              <span className="mt-1 block text-[0.9375rem] text-navy-300">{tr(technology.kind)}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper" compact>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-h3">{copy.capabilitiesTitle}</h2>
            <p className="mt-3">{copy.capabilitiesText}</p>
          </div>
          <ButtonLink to="/capabilities" variant="navy" size="lg" arrow>
            {t.home.capabilities.cta}
          </ButtonLink>
        </div>
      </Section>

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand
          title={t.pages.capabilities.ctaTitle}
          text={t.pages.capabilities.ctaText}
          primary={{ label: t.common.actions.requestConsultation, to: '/contact?type=consultation' }}
        />
      </div>
    </>
  );
}
