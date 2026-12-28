import { ExternalLink } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { CheckList, DetailLayout, Fact, SidePanel } from '@/components/common/Blocks';
import { ProjectCard } from '@/components/cards/Cards';
import { Gallery } from '@/components/common/Gallery';
import { PageHeader } from '@/components/common/PageHeader';
import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink, buttonClass } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { findProject, projects } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import type { Project } from '@/types';
import { resolveImage } from '@/utils/images';

function Detail({ project }: { project: Project }) {
  const { t, tr } = useLanguage();
  const copy = t.pages.projects;
  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const incomplete = !project.objectives || !project.technologies || !project.deliverables || !project.outcomes;
  useSeo({ title: tr(project.title), description: tr(project.overview)[0], image: resolveImage(project.cover).src });

  const optional: { title: string; items?: string[] }[] = [
    { title: copy.objectives, items: project.objectives && tr(project.objectives) },
    { title: copy.deliverables, items: project.deliverables && tr(project.deliverables) },
    { title: copy.outcomes, items: project.outcomes && tr(project.outcomes) },
  ];

  return (
    <>
      <PageHeader title={tr(project.title)} lead={tr(project.client)} crumbs={[{ label: copy.seoTitle, to: '/projects' }, { label: tr(project.title) }]}>
        <div className="flex flex-wrap gap-2">
          <Badge tone="light">{copy.categories[project.category]}</Badge>
          <Badge tone="light">{copy.statuses[project.status]}</Badge>
          {project.featured && <Badge tone="gold">{copy.featured}</Badge>}
        </div>
      </PageHeader>

      <Section tone="white">
        <DetailLayout
          main={
            <>
              <h2 className="mb-6 text-h3">{copy.overview}</h2>
              <div className="prose-site">
                {tr(project.overview).map((paragraph, index) => (
                  <p key={paragraph} className={index === 0 ? 'text-lead text-ink' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="mt-14 mb-6 text-h3">{copy.scope}</h2>
              <CheckList items={tr(project.scope)} columns={2} />

              {optional.map(
                (block) =>
                  block.items && (
                    <div key={block.title}>
                      <h2 className="mt-14 mb-6 text-h3">{block.title}</h2>
                      <CheckList items={block.items} columns={2} />
                    </div>
                  ),
              )}

              {project.technologies && (
                <>
                  <h2 className="mt-14 mb-6 text-h3">{copy.technologies}</h2>
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li key={technology} dir="ltr" className="rounded-sm border border-navy-200 px-3 py-1.5 text-[0.9375rem] text-navy-700">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h2 className="mt-14 mb-6 text-h3">{copy.gallery}</h2>
              <Gallery images={project.gallery} label={copy.gallery} />

              {incomplete && <ContentNote className="mt-8">{copy.detailsNote}</ContentNote>}
            </>
          }
          aside={
            <SidePanel>
              <dl>
                <Fact label={copy.client}>{tr(project.client)}</Fact>
                <Fact label={copy.category}>{copy.categories[project.category]}</Fact>
                <Fact label={copy.status}>{copy.statuses[project.status]}</Fact>
              </dl>
              {project.link && (
                <AppLink to={project.link} className={buttonClass('navy', 'md', 'mt-6 w-full')}>
                  <span>{copy.liveSite}</span>
                  <ExternalLink aria-hidden="true" className="size-4" />
                </AppLink>
              )}
              <ButtonLink to="/projects" variant="outline" className="mt-3 w-full">
                {t.home.projects.cta}
              </ButtonLink>
            </SidePanel>
          }
        />
      </Section>

      <Section tone="paper">
        <SectionHeading title={copy.otherProjects} size="h3" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <ProjectCard key={item.slug} item={item} />
          ))}
        </div>
      </Section>
    </>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  return project ? <Detail project={project} /> : <NotFoundPage />;
}
