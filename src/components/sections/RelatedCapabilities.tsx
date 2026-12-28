import { CapabilityCard } from '@/components/cards/Cards';
import { Section, SectionHeading } from '@/components/ui/Section';
import { capabilities } from '@/data/capabilities';
import type { Capability } from '@/types';

export function RelatedCapabilities({ title, slugs, tone = 'paper' }: { title: string; slugs: string[]; tone?: 'paper' | 'white' }) {
  const items = slugs.map((slug) => capabilities.find((item) => item.slug === slug)).filter((item): item is Capability => Boolean(item));
  if (items.length === 0) return null;
  return (
    <Section tone={tone}>
      <SectionHeading title={title} size="h3" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <CapabilityCard key={item.slug} item={item} />
        ))}
      </div>
    </Section>
  );
}
