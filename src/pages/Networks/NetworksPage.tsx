import { CtaBand, InfoCard } from '@/components/common/Blocks';
import { ProjectCard } from '@/components/cards/Cards';
import { PageHeader } from '@/components/common/PageHeader';
import { StageGrid } from '@/components/sections/ProcessBlocks';
import { RelatedCapabilities } from '@/components/sections/RelatedCapabilities';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { networkApproach, networkServices } from '@/data/networks';
import { projects } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function NetworksPage() {
  const { t } = useLanguage();
  const copy = t.pages.networks;
  const infrastructureProjects = projects.filter((project) => project.category === 'infrastructure');
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/blue-cables" />

      <Section tone="white" labelledBy="networks-services">
        <SectionHeading id="networks-services" kicker={t.home.networks.kicker} title={copy.servicesTitle} text={copy.servicesText} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {networkServices.map((service) => (
            <InfoCard key={service.id} item={service} />
          ))}
        </div>
      </Section>

      <Section tone="deep" labelledBy="networks-approach">
        <SectionHeading id="networks-approach" title={copy.approachTitle} />
        <StageGrid stages={networkApproach} columns={4} />
      </Section>

      <Section tone="white" labelledBy="networks-projects" compact>
        <SectionHeading id="networks-projects" title={copy.projectsTitle} size="h3" gap="sm" />
        {infrastructureProjects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {infrastructureProjects.map((project) => (
              <ProjectCard key={project.slug} item={project} />
            ))}
          </div>
        ) : (
          <ContentNote>{copy.projectsNote}</ContentNote>
        )}
      </Section>

      <RelatedCapabilities
        title={copy.relatedTitle}
        slugs={['network-infrastructure', 'network-solutions', 'technology-infrastructure', 'information-technology']}
      />

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: t.common.actions.requestConsultation, to: '/contact?type=consultation' }} />
      </div>
    </>
  );
}
