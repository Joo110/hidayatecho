import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { AppLink, type AppLinkProps } from './AppLink';

export type ButtonVariant = 'gold' | 'navy' | 'outline' | 'outline-light' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex max-w-full items-center justify-center gap-2.5 rounded-md text-center font-semibold select-none sm:whitespace-nowrap ' +
  'transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-soft ' +
  'active:translate-y-px disabled:pointer-events-none disabled:opacity-55';

const variants: Record<ButtonVariant, string> = {
  gold: 'bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-[0_10px_24px_-12px_rgb(200_169_90/0.75)]',
  navy: 'bg-navy-800 text-white hover:bg-navy-700 shadow-[0_10px_24px_-14px_rgb(14_27_46/0.9)]',
  outline: 'border border-navy-300 text-navy-800 hover:border-navy-700 hover:bg-navy-50',
  'outline-light': 'border border-white/35 text-white hover:border-gold-300 hover:bg-white/8 hover:text-gold-200',
  ghost: 'text-(--c-link) hover:bg-(--c-surface-hover)',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 py-1.5 text-[0.9375rem]',
  md: 'min-h-12 px-6 py-2 text-base',
  lg: 'min-h-14 px-7 py-2.5 text-[1.0625rem]',
};

export function buttonClass(variant: ButtonVariant = 'navy', size: ButtonSize = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface Common {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  icon?: ReactNode;
}

function Content({ children, arrow, icon }: { children: ReactNode; arrow?: boolean; icon?: ReactNode }) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" className="size-[1.1em] rtl:-scale-x-100" strokeWidth={1.8} />}
    </>
  );
}

export function Button({
  variant,
  size,
  arrow,
  icon,
  className,
  children,
  type = 'button',
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...props}>
      <Content arrow={arrow} icon={icon}>
        {children}
      </Content>
    </button>
  );
}

export function ButtonLink({ variant, size, arrow, icon, className, children, ...props }: Common & AppLinkProps) {
  return (
    <AppLink className={buttonClass(variant, size, className)} {...props}>
      <Content arrow={arrow} icon={icon}>
        {children}
      </Content>
    </AppLink>
  );
}

export function ArrowLink({ className, children, ...props }: AppLinkProps) {
  return (
    <AppLink
      className={cn(
        'group/link inline-flex items-center gap-2 font-semibold text-(--c-link) transition-colors hover:text-(--c-accent)',
        className,
      )}
      {...props}
    >
      <span className="link-underline">{children}</span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.8}
        className="size-[1.05em] transition-transform duration-300 ease-soft group-hover/link:translate-x-1 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-1"
      />
    </AppLink>
  );
}
