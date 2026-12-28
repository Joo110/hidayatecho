import { Mail } from 'lucide-react';
import { InfoCard } from '@/components/common/Blocks';
import { PageHeader } from '@/components/common/PageHeader';
import { buttonClass } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Section, SectionHeading } from '@/components/ui/Section';
import { EmptyState } from '@/components/ui/States';
import { careerAreas, culture, openings } from '@/data/careers';
import { company } from '@/data/company';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function CareersPage() {
  const { t, tr } = useLanguage();
  const copy = t.pages.careers;
  useSeo({ title: copy.seoTitle, description: copy.seoDescription });

  const mailto = (subject: string) => `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;
  const sendCv = (
    <a href={mailto(copy.cvSubject)} className={buttonClass('navy', 'md')}>
      <Mail aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
      <span>{copy.sendCv}</span>
    </a>
  );

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} crumbs={[{ label: copy.seoTitle }]} image="photos/seminar-room" />

      <Section tone="white" labelledBy="careers-culture">
        <SectionHeading id="careers-culture" title={copy.cultureTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {culture.map((item) => (
            <InfoCard key={item.id} item={item} />
          ))}
        </div>
        <h2 className="mt-14 mb-5 text-h3">{copy.areasTitle}</h2>
        <ul className="flex flex-wrap gap-2.5">
          {careerAreas.map((area) => (
            <li key={area.en} className="rounded-md border border-navy-200 bg-white px-4 py-2.5 font-medium text-navy-800">
              {tr(area)}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper" labelledBy="careers-openings">
        <SectionHeading id="careers-openings" title={copy.openingsTitle} size="h3" />
        {openings.length > 0 ? (
          <ul className="space-y-4">
            {openings.map((job) => (
              <li key={job.slug} className="flex flex-col gap-5 rounded-lg border border-line bg-white p-6 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  <h3 className="text-[1.1875rem] font-semibold text-ink">{tr(job.title)}</h3>
                  <p className="mt-1.5 text-[0.9375rem] text-muted">
                    {copy.location}: {tr(job.location)} · {copy.type}: {tr(job.type)}
                  </p>
                  <p className="mt-3">{tr(job.summary)}</p>
                </div>
                <a href={mailto(`${copy.apply}: ${tr(job.title)}`)} className={buttonClass('navy', 'md', 'shrink-0')}>
                  <span>{copy.apply}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <EmptyState title={copy.openingsEmptyTitle} text={copy.openingsEmptyText} action={sendCv} />
            <ContentNote className="mt-6">{copy.openingsNote}</ContentNote>
          </>
        )}
      </Section>
    </>
  );
}
