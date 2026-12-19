import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface SfPageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}

export const SfPageHeader = ({
  title,
  subtitle,
  actions,
  className,
}: SfPageHeaderProps) => {
  return (
    <header
      className={twMerge(
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        <h1 className="truncate font-sans text-xl font-semibold tracking-tight text-sf-text-main sm:text-2xl">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl text-sm leading-relaxed text-sf-text-secondary">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {actions}
        </div>
      )}
    </header>
  );
};
