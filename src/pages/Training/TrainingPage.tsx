import { CtaBand, InfoCard } from '@/components/common/Blocks';
import { TrainingCard } from '@/components/cards/Cards';
import { PageHeader } from '@/components/common/PageHeader';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { trainingApproach, trainingPrograms } from '@/data/training';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function TrainingPage() {
  const { t } = useLanguage();
  const copy = t.pages.training;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/training-room-wide" />

      <Section tone="white" labelledBy="training-approach">
        <SectionHeading id="training-approach" kicker={t.home.training.kicker} title={copy.approachTitle} text={t.home.training.text} />
        <div className="grid gap-5 md:grid-cols-3">
          {trainingApproach.map((step, index) => (
            <InfoCard key={step.id} item={step} number={index + 1} />
          ))}
        </div>
      </Section>

      <Section tone="paper" labelledBy="training-programs">
        <SectionHeading id="training-programs" title={copy.programsTitle} text={copy.programsText} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainingPrograms.map((program) => (
            <TrainingCard key={program.slug} item={program} />
          ))}
        </div>
        <ContentNote className="mt-8">{copy.scheduleNote}</ContentNote>
      </Section>

      <div className="bg-white pt-20 sm:pt-24">
        <CtaBand title={copy.ctaTitle} text={copy.ctaText} primary={{ label: copy.ctaButton, to: '/contact?type=training' }} />
      </div>
    </>
  );
}
