import type { FC } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Info } from 'lucide-react';
import { SFConfigProvider } from '../../theme/ConfigProvider';
import { SfButton } from '../SfButton/SfButton.view';
import { SfTooltip } from './SfTooltip';

const withProvider = (Story: FC) => (
  <SFConfigProvider>
    <div className="flex items-center gap-4 p-12">
      <Story />
    </div>
  </SFConfigProvider>
);

const meta = {
  title: 'Components/SfTooltip',
  component: SfTooltip,
  decorators: [withProvider],
  tags: ['autodocs'],
} satisfies Meta<typeof SfTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Saldo conciliado automáticamente con el banco',
    children: (
      <SfButton type="default" icon={<Info className="size-4" />}>
        Ver detalle
      </SfButton>
    ),
  },
};

export const IconHint: Story = {
  args: {
    title: 'Tasa calculada al cierre de la jornada',
    placement: 'right',
    children: (
      <span className="inline-flex cursor-help items-center gap-1.5 text-sm text-sf-text-secondary">
        <Info className="size-4" />
        Información de tasa
      </span>
    ),
  },
};
