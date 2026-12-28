import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, m, useInView, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { formatNumber } from '@/utils/format';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'article';
}

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const Component = m[as];
  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

export function Counter({ value, className }: { value: number; className?: string }) {
  const { lang } = useLanguage();
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!visible || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    });
    return () => controls.stop();
  }, [reduce, value, visible]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{formatNumber(reduce ? value : current, lang)}</span>
      <span className="sr-only">{formatNumber(value, lang)}</span>
    </span>
  );
}
