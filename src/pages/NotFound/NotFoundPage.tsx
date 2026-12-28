import { StarMark } from '@/components/ui/Brand';
import { ButtonLink } from '@/components/ui/Button';
import { useLanguage } from '@/hooks/useLanguage';
import { useSeo } from '@/hooks/useSeo';

export default function NotFoundPage() {
  const { t } = useLanguage();
  const copy = t.common.notFound;
  useSeo({ title: copy.seoTitle, noindex: true });

  return (
    <section className="on-dark relative isolate flex min-h-[86vh] items-center overflow-hidden bg-navy-950 pt-(--header-height)">
      <div className="container-site flex flex-col items-center py-20 text-center">
        <StarMark nodes className="size-28 text-gold-400" strokeWidth={1.4} />
        <p className="mt-8 text-[1.0625rem] font-semibold text-gold-300 tabular-nums">404</p>
        <h1 className="mt-2 text-h1 text-white">{copy.title}</h1>
        <p className="mt-5 max-w-xl text-lead text-navy-100">{copy.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" variant="gold" size="lg">
            {t.common.actions.backToHome}
          </ButtonLink>
          <ButtonLink to="/capabilities" variant="outline-light" size="lg">
            {t.pages.capabilities.title}
          </ButtonLink>
          <ButtonLink to="/projects" variant="outline-light" size="lg">
            {t.pages.projects.title}
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline-light" size="lg">
            {t.common.actions.contactUs}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
