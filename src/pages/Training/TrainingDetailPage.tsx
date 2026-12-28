import { useParams } from 'react-router-dom';
import { CheckList, CtaBand, DetailLayout, Fact, IconTile, SidePanel } from '@/components/common/Blocks';
import { TrainingCard } from '@/components/cards/Cards';
import { PageHeader } from '@/components/common/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Section, SectionHeading } from '@/components/ui/Section';
import { findTrainingProgram, trainingPrograms } from '@/data/training';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import type { TrainingProgram } from '@/types';
import { resolveImage } from '@/utils/images';

function Detail({ program }: { program: TrainingProgram }) {
  const { t, tr } = useLanguage();
  const copy = t.pages.training;
  const others = trainingPrograms.filter((item) => item.slug !== program.slug).slice(0, 3);
  useSeo({ title: tr(program.title), description: tr(program.summary), image: resolveImage(program.image).src });

  return (
    <>
      <PageHeader
        title={tr(program.title)}
        lead={tr(program.summary)}
        crumbs={[{ label: copy.seoTitle, to: '/training' }, { label: tr(program.title) }]}
        image={program.image}
      />

      <Section tone="white">
        <DetailLayout
          main={
            <>
              <div className="prose-site">
                {tr(program.description).map((paragraph, index) => (
                  <p key={paragraph} className={index === 0 ? 'text-lead text-ink' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <h2 className="mt-14 mb-6 text-h3">{copy.topics}</h2>
              <CheckList items={tr(program.topics)} columns={2} />
              <h2 className="mt-14 mb-6 text-h3">{copy.outcomes}</h2>
              <div className="rounded-lg border border-line bg-navy-50 p-6 sm:p-8">
                <CheckList items={tr(program.outcomes)} />
              </div>
            </>
          }
          aside={
            <SidePanel>
              <IconTile name={program.icon} size="lg" />
              <dl className="mt-6">
                <Fact label={copy.audience}>{tr(program.audience)}</Fact>
                <Fact label={copy.format}>{tr(program.format)}</Fact>
              </dl>
              <ButtonLink to="/contact?type=training" variant="navy" arrow className="mt-6 w-full">
                {copy.ctaButton}
              </ButtonLink>
              <ButtonLink to="/training" variant="outline" className="mt-3 w-full">
                {t.home.training.cta}
              </ButtonLink>
            </SidePanel>
          }
        />
      </Section>

      <Section tone="paper">
        <SectionHeading title={copy.otherPrograms} size="h3" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <TrainingCard key={item.slug} item={item} />
          ))}
        </div>
      </Section>

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: copy.ctaButton, to: '/contact?type=training' }} />
      </div>
    </>
  );
}

export default function TrainingDetailPage() {
  const { slug } = useParams();
  const program = findTrainingProgram(slug);
  return program ? <Detail program={program} /> : <NotFoundPage />;
}
