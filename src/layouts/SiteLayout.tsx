import { Suspense, useEffect } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageLoader } from '@/components/ui/States';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/utils/cn';

const legacyAnchors: Record<string, string> = { hero: '', services: 'capabilities', portfolio: 'projects' };

function useScrollRestoration() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const requested = decodeURIComponent(hash.slice(1));
    const id = requested in legacyAnchors ? legacyAnchors[requested] : requested;
    if (!id) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    let attempts = 0;
    let timer = 0;
    let settled = false;
    const stop = () => {
      settled = true;
    };
    const align = () => {
      if (!settled) document.getElementById(id)?.scrollIntoView({ block: 'start' });
    };
    const seek = () => {
      if (document.getElementById(id)) {
        align();
        void document.fonts?.ready.then(align);
        timer = window.setTimeout(() => {
          align();
          stop();
        }, 900);
      } else if (attempts++ < 20) {
        timer = window.setTimeout(seek, 100);
      }
    };
    const events = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;
    events.forEach((name) => window.addEventListener(name, stop, { once: true, passive: true }));
    seek();
    return () => {
      stop();
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [pathname, hash]);
}

function BackToTop() {
  const { t } = useLanguage();
  const visible = useScrolled(700);
  return (
    <button
      type="button"
      aria-label={t.common.a11y.backToTop}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'fixed end-5 bottom-5 z-40 grid size-12 place-items-center rounded-md bg-gold-500 text-navy-950 shadow-raised transition-[opacity,transform,background-color] duration-300 hover:bg-gold-400',
        visible ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUp aria-hidden="true" className="size-5" strokeWidth={2} />
    </button>
  );
}

export function SiteLayout() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  useScrollRestoration();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-gold-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-950"
        >
          {t.common.a11y.skipToContent}
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-hidden">
          <Suspense fallback={<PageLoader />}>
            <div key={pathname} className="animate-fade-in">
              <Outlet />
            </div>
          </Suspense>
        </main>
        <Footer />
        <BackToTop />
      </MotionConfig>
    </LazyMotion>
  );
}
