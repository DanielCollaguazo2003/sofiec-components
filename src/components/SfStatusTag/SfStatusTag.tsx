import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export type SfStatusTagVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'accent'
  | 'neutral';

export interface SfStatusTagProps {
  children: ReactNode;
  variant?: SfStatusTagVariant;
  className?: string;
}

const STATUS_TAG_VARIANT_CLASSES: Record<SfStatusTagVariant, string> = {
  info: 'bg-sf-info-soft text-sf-info-text',
  success: 'bg-sf-success-soft text-sf-success-text',
  warning: 'bg-sf-warning-soft text-sf-warning-text',
  danger: 'bg-sf-danger-soft text-sf-danger-text',
  accent: 'bg-sf-accent-soft text-sf-accent-text',
  neutral: 'bg-sf-neutral-soft text-sf-neutral-text',
};

export const SfStatusTag = ({
  children,
  variant = 'neutral',
  className,
}: SfStatusTagProps) => {
  return (
    <span
      className={twMerge(
        'inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-medium whitespace-nowrap tracking-[-0.005em]',
        STATUS_TAG_VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
};
