import { CtaBand } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { ProjectsExplorer } from '@/components/sections/ProjectsExplorer';
import { Section } from '@/components/ui/Section';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function ProjectsPage() {
  const { t } = useLanguage();
  const copy = t.pages.projects;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/jeddah-corniche" />
      <Section tone="white">
        <ProjectsExplorer withCategories headingLevel="h2" />
      </Section>
      <CtaBand
        title={t.home.contact.title}
        text={t.pages.capabilities.ctaText}
        primary={{ label: t.common.actions.requestConsultation, to: '/contact?type=consultation' }}
      />
    </>
  );
}
