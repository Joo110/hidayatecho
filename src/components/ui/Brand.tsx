import type { CSSProperties } from 'react';
import { cn } from '@/utils/cn';

export function StarMark({ className, nodes = false, strokeWidth = 1.5 }: { className?: string; nodes?: boolean; strokeWidth?: number }) {
  const points = Array.from({ length: 8 }, (_, index) => {
    const angle = (index * Math.PI) / 4 + Math.PI / 8;
    return { x: 50 + Math.cos(angle) * 37.2, y: 50 + Math.sin(angle) * 37.2 };
  });
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" focusable="false" className={className}>
      <rect x="15.6" y="15.6" width="68.8" height="68.8" stroke="currentColor" strokeWidth={strokeWidth} />
      <rect x="15.6" y="15.6" width="68.8" height="68.8" stroke="currentColor" strokeWidth={strokeWidth} transform="rotate(45 50 50)" />
      {nodes && points.map((point) => <circle key={`${point.x}-${point.y}`} cx={point.x} cy={point.y} r="3.4" fill="currentColor" />)}
    </svg>
  );
}

export function TraceMark({ className }: { className?: string }) {
  return (
    <svg
      width="46"
      height="14"
      viewBox="0 0 46 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0 rtl:-scale-x-100', className)}
    >
      <path d="M1 11.5H17L26 2.5H36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <circle cx="40.5" cy="2.5" r="2.75" fill="currentColor" />
    </svg>
  );
}

export function TraceLine({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn('h-10 w-full rtl:-scale-x-100', className)}
    >
      <path
        d="M0 30H260L284 6H520L544 30H860L884 6H1200"
        stroke="currentColor"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        strokeDasharray={animated ? 1320 : undefined}
        style={animated ? ({ '--trace-length': 1320 } as CSSProperties) : undefined}
        className={animated ? 'animate-trace' : undefined}
      />
      {[260, 520, 860].map((x, index) => (
        <circle key={x} cx={x} cy={index === 1 ? 6 : 30} r="3.5" fill="currentColor" />
      ))}
    </svg>
  );
}
