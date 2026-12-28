import { useState } from 'react';
import { IconTile } from '@/components/common/Blocks';
import { ArrowLink } from '@/components/ui/Button';
import { ContentNote } from '@/components/ui/ContentNote';
import { Counter, Reveal } from '@/components/ui/Motion';
import { Kicker, Section } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { Tabs } from '@/components/ui/Tabs';
import { expertise, mission, values, vision } from '@/data/about';
import { stats } from '@/data/company';
import { alignmentMarks } from '@/data/home';
import { useLanguage } from '@/hooks/useLanguage';
import { imageUrl } from '@/utils/images';

type StatementTab = 'vision' | 'mission' | 'values';

export function HomeIntro() {
  const { t, tr } = useLanguage();
  const copy = t.home.about;
  const intro = t.home.intro;
  const page = t.pages.about;
  const [tab, setTab] = useState<StatementTab>('vision');

  return (
    <Section id="about" tone="white" labelledBy="home-about-title">
      <div className="grid gap-x-20 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Kicker className="mb-7">{copy.kicker}</Kicker>
          <h2 id="home-about-title" className="text-h1 text-balance text-ink">
            {copy.title}
          </h2>
          <p className="mt-9 text-lead text-ink">{copy.p1}</p>
          <p className="mt-5 max-w-3xl">{copy.p2}</p>

          <div className="mt-12">
            <Tabs<StatementTab>
              label={copy.tabsLabel}
              idBase="about-statement"
              value={tab}
              onChange={setTab}
              options={[
                { id: 'vision', label: page.visionTitle },
                { id: 'mission', label: page.missionTitle },
                { id: 'values', label: page.valuesTitle },
              ]}
            />
            <div role="tabpanel" id={`about-statement-panel-${tab}`} aria-labelledby={`about-statement-tab-${tab}`} tabIndex={0} className="min-h-48 pt-7">
              {tab === 'vision' && <p className="text-[1.3125rem] leading-relaxed font-medium text-ink">{tr(vision)}</p>}
              {tab === 'mission' && <p className="text-[1.3125rem] leading-relaxed font-medium text-ink">{tr(mission)}</p>}
              {tab === 'values' && (
                <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                  {values.map((value) => (
                    <li key={value.id} className="flex items-center gap-3.5">
                      <IconTile name={value.icon} size="sm" />
                      <span className="font-semibold text-ink">{tr(value.title)}</span>
                    </li>
                  ))}
                </ul>
              )}
              <ArrowLink to={`/about/${tab}`} className="mt-6">
                {page.readMore}
              </ArrowLink>
            </div>
          </div>
        </div>

        <Reveal className="lg:col-span-5">
          <SmartImage image="photos/glass-corridor" alt="" aspect="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" />
          <div className="relative -mt-16 ms-6 border-t-2 border-gold-500 bg-white p-7 shadow-raised sm:ms-12">
            <p className="text-[1.1875rem] font-semibold text-ink">{intro.group}</p>
            <p className="mt-2 text-[1rem]">{intro.text}</p>
            {alignmentMarks.length > 0 && (
              <div className="mt-6 flex items-center gap-9 border-t border-line pt-6">
                {alignmentMarks.map((mark) => (
                  <img
                    key={mark.id}
                    src={imageUrl(mark.image)}
                    alt={mark.id === 'vision' ? intro.visionAlt : intro.qudwaAlt}
                    width={mark.width}
                    height={mark.height}
                    loading="lazy"
                    className="h-14 w-auto sm:h-16"
                  />
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {stats.length > 0 && (
        <div className="mt-20 lg:mt-28">
          <dl className="grid border-t border-ink sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.id} className="flex flex-col-reverse border-b border-line py-9 sm:border-b-0 sm:border-e sm:px-10 sm:first:ps-0 sm:last:border-e-0">
                <dt className="mt-3 text-[1.125rem] text-body">{tr(stat.label)}</dt>
                <dd className="flex items-baseline gap-1 text-figure text-navy-700 tabular-nums">
                  <Counter value={stat.value} />
                  {stat.suffix && <span className="text-gold-600">{stat.suffix}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <ContentNote className="mt-8">{t.home.stats.note}</ContentNote>
        </div>
      )}

      <div className="mt-16 flex flex-col gap-6 border-t border-line pt-10 lg:flex-row lg:items-start lg:gap-16">
        <h3 className="shrink-0 text-[1.0625rem] font-semibold text-ink lg:w-56">{copy.expertiseTitle}</h3>
        <ul className="flex flex-1 flex-wrap gap-x-8 gap-y-3">
          {expertise.map((item) => (
            <li key={item.en} className="flex items-center gap-3 text-[1.0625rem] text-navy-700">
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold-500" />
              {tr(item)}
            </li>
          ))}
        </ul>
        <ArrowLink to="/about" className="shrink-0">
          {copy.cta}
        </ArrowLink>
      </div>
    </Section>
  );
}
