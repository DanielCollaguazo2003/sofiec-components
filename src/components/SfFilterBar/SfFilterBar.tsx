import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface SfFilterBarProps {
  children: ReactNode;
  className?: string;
}

export const SfFilterBar = ({ children, className }: SfFilterBarProps) => {
  return (
    <section
      aria-label="Filtros"
      className={twMerge(
        'flex flex-wrap items-center gap-2.5 rounded-2xl border border-sf-border-subtle/80 bg-sf-surface/90 px-3.5 py-2.5 shadow-[var(--shadow-sf-subtle)] backdrop-blur-md',
        className,
      )}
    >
      {children}
    </section>
  );
};
