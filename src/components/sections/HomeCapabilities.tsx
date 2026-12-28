import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { ArrowLink, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { SmartImage } from '@/components/ui/SmartImage';
import { capabilities, capabilityGroups, findCapability } from '@/data/capabilities';
import { hardwareTrack, softwareTrack } from '@/data/home';
import { networkServices } from '@/data/networks';
import { useLanguage } from '@/hooks/useLanguage';
import type { CapabilityGroupId } from '@/types';
import { cn } from '@/utils/cn';

export function HomeCapabilities() {
  const { t, tr, isRtl } = useLanguage();
  const copy = t.home.capabilities;
  const [groupId, setGroupId] = useState<CapabilityGroupId>(capabilityGroups[0].id);
  const group = capabilityGroups.find((item) => item.id === groupId) ?? capabilityGroups[0];
  const items = capabilities.filter((item) => item.group === group.id);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  const moveTab = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = capabilityGroups.length - 1;
    const forward = ['ArrowDown', isRtl ? 'ArrowLeft' : 'ArrowRight'];
    const backward = ['ArrowUp', isRtl ? 'ArrowRight' : 'ArrowLeft'];
    let next = index;
    if (forward.includes(event.key)) next = index === last ? 0 : index + 1;
    else if (backward.includes(event.key)) next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    const target = capabilityGroups[next];
    setGroupId(target.id);
    tabs.current[target.id]?.focus();
  };

  return (
    <Section id="capabilities" tone="sand" labelledBy="home-capabilities-title">
      <SectionHeading
        id="home-capabilities-title"
        kicker={copy.kicker}
        title={copy.title}
        text={copy.text}
        layout="split"
        action={<ArrowLink to="/capabilities">{copy.cta}</ArrowLink>}
      />

      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div role="tablist" aria-label={copy.tabsLabel} className="flex gap-2 overflow-x-auto scrollbar-none lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible">
          {capabilityGroups.map((item, index) => {
            const selected = item.id === group.id;
            const count = capabilities.filter((capability) => capability.group === item.id).length;
            return (
              <button
                key={item.id}
                ref={(element) => {
                  tabs.current[item.id] = element;
                }}
                type="button"
                role="tab"
                id={`capability-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="capability-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setGroupId(item.id)}
                onKeyDown={(event) => moveTab(event, index)}
                className={cn(
                  'group flex shrink-0 items-center gap-4 border px-5 py-4 text-start transition-colors lg:border-x-0 lg:border-t-0 lg:border-b lg:px-0 lg:py-6',
                  selected ? 'border-ink bg-white lg:bg-transparent' : 'border-sand-200 hover:border-navy-300',
                )}
              >
                <Icon name={item.icon} className={cn('size-6 shrink-0 transition-colors', selected ? 'text-gold-600' : 'text-navy-300 group-hover:text-navy-500')} />
                <span className="flex-1">
                  <span className={cn('block text-[1.1875rem] leading-snug font-semibold whitespace-nowrap lg:text-[1.375rem] lg:whitespace-normal', selected ? 'text-ink' : 'text-navy-500')}>
                    {tr(item.title)}
                  </span>
                  <span className="mt-1 hidden text-[0.9375rem] text-muted lg:block">
                    {count} {copy.count}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className={cn('hidden size-5 transition-opacity lg:block rtl:-scale-x-100', selected ? 'text-gold-600 opacity-100' : 'opacity-0')}
                />
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="capability-panel" aria-labelledby={`capability-tab-${group.id}`} tabIndex={0} className="lg:col-span-8">
          <div key={group.id} className="animate-fade-in">
            <div className="plate-zoom relative">
              <SmartImage image={group.image} alt="" aspect="aspect-[16/7]" sizes="(min-width: 1024px) 60vw, 100vw" />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy-950/85 via-navy-950/25 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 max-w-2xl p-6 text-[1.1875rem] leading-normal font-medium text-white sm:p-8">{tr(group.description)}</p>
            </div>
            <ul className="rule-grid border-b border-(--c-line)">
              {items.map((item) => (
                <li key={item.slug} className="first:border-t-0">
                  <AppLink to={`/capabilities/${item.slug}`} className="group grid items-center gap-x-8 gap-y-2 py-6 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto]">
                    <span className="flex items-center gap-3.5 text-[1.25rem] leading-snug font-semibold text-ink transition-colors group-hover:text-royal-600">
                      <Icon name={item.icon} className="size-5 shrink-0 text-gold-600" />
                      {tr(item.title)}
                    </span>
                    <span className="text-[1rem] text-body">{tr(item.summary)}</span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className="size-5 text-navy-300 transition-[transform,color] duration-300 ease-soft group-hover:translate-x-1 group-hover:text-gold-600 max-sm:hidden rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                    />
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Track({ title, text, image, slugs, headingId }: { title: string; text: string; image: string; slugs: string[]; headingId: string }) {
  const { tr } = useLanguage();
  return (
    <article aria-labelledby={headingId} className="on-dark plate-zoom relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden bg-navy-950 p-7 sm:p-11 lg:min-h-[44rem]">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <SmartImage image={image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 from-35% via-navy-950/90 via-68% to-navy-950/50" />
      <h3 id={headingId} className="text-h2 text-white">
        {title}
      </h3>
      <p className="mt-5 max-w-xl text-lead text-navy-100">{text}</p>
      <ul className="mt-9 border-t border-white/20">
        {slugs.map((slug) => {
          const capability = findCapability(slug);
          if (!capability) return null;
          return (
            <li key={slug} className="border-b border-white/20">
              <AppLink to={`/capabilities/${slug}`} className="group flex items-center justify-between gap-4 py-4 text-[1.125rem] font-medium text-white transition-colors hover:text-gold-300">
                <span className="flex items-center gap-3.5">
                  <Icon name={capability.icon} className="size-5 shrink-0 text-gold-400" />
                  {tr(capability.title)}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="size-5 shrink-0 transition-transform duration-300 ease-soft group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                />
              </AppLink>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function HomeEngineering() {
  const { t } = useLanguage();
  const copy = t.home.engineering;
  return (
    <Section id="engineering" tone="white" labelledBy="home-engineering-title" className="pb-0 sm:pb-0 lg:pb-0" bleed>
      <div className="container-site">
        <SectionHeading id="home-engineering-title" kicker={copy.kicker} title={copy.title} text={copy.text} layout="split" />
      </div>
      <div className="grid lg:grid-cols-2">
        <Track title={copy.softwareTitle} text={copy.softwareText} image="photos/code-python" slugs={softwareTrack} headingId="home-track-software" />
        <Track title={copy.hardwareTitle} text={copy.hardwareText} image="photos/pcb-macro" slugs={hardwareTrack} headingId="home-track-hardware" />
      </div>
    </Section>
  );
}

export function HomeNetworks() {
  const { t, tr } = useLanguage();
  const copy = t.home.networks;
  return (
    <Section id="networks" tone="deep" labelledBy="home-networks-title" bleed className="overflow-hidden">
      <div aria-hidden="true" className="absolute inset-y-0 end-0 -z-10 hidden w-[46%] lg:block">
        <SmartImage image="photos/server-racks" alt="" fill sizes="50vw" />
        <div className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/55 to-navy-950/10 rtl:bg-linear-to-l" />
      </div>
      <div className="container-site">
        <div className="mb-10 lg:hidden">
          <SmartImage image="photos/server-racks" alt="" aspect="aspect-[16/9]" sizes="100vw" />
        </div>
        <div className="lg:max-w-[56%]">
          <Kicker className="mb-6">{copy.kicker}</Kicker>
          <h2 id="home-networks-title" className="text-h2 text-balance text-white">
            {copy.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lead">{copy.text}</p>

          <h3 className="mt-14 mb-2 text-[1rem] font-semibold text-gold-300">{copy.servicesTitle}</h3>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {networkServices.map((service) => (
              <li key={service.id} className="flex items-center gap-3.5 border-b border-white/14 py-4 text-[1.0625rem] font-medium text-white">
                <Icon name={service.icon} className="size-5 shrink-0 text-gold-400" />
                {tr(service.title)}
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <ButtonLink to="/networks" variant="gold" size="lg" arrow>
              {copy.cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
