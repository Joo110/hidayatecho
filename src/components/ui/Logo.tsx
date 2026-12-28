import logoColor from '@/assets/logos/hidaya-techo-logo.svg';
import logoLight from '@/assets/logos/hidaya-techo-logo-light.svg';
import { company } from '@/data/company';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

interface LogoProps {
  variant?: 'color' | 'light';
  withName?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizes = { sm: 'h-11', md: 'h-12 sm:h-13', lg: 'h-16', xl: 'h-20' };

export function Logo({ variant = 'color', withName = true, size = 'md', className }: LogoProps) {
  const { tr } = useLanguage();
  const light = variant === 'light';
  const compact = size === 'sm' || size === 'md';
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <img src={light ? logoLight : logoColor} alt="" width={886} height={1024} className={cn('w-auto shrink-0', sizes[size])} />
      {withName && (
        <span className="flex min-w-0 flex-col leading-tight">
          <span className={cn('text-[1.0625rem] font-semibold', compact && 'truncate', light ? 'text-white' : 'text-navy-800')}>{tr(company.shortName)}</span>
          <span className={cn('text-[0.8125rem]', compact && 'truncate', light ? 'text-navy-200' : 'text-muted')}>{tr(company.descriptor)}</span>
        </span>
      )}
    </span>
  );
}
