import type { ReactNode } from 'react';
import { Tooltip } from 'antd';
import type { TooltipProps } from 'antd';
import { twMerge } from 'tailwind-merge';

export interface SfTooltipProps extends Omit<TooltipProps, 'children'> {
  children: ReactNode;
}

export const SfTooltip = ({
  children,
  rootClassName,
  ...tooltipProps
}: SfTooltipProps) => {
  return (
    <Tooltip
      {...tooltipProps}
      rootClassName={twMerge('sf-tooltip', rootClassName)}
    >
      {children}
    </Tooltip>
  );
};
