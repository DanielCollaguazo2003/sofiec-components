import type { FC } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus, Download } from 'lucide-react';
import { SFConfigProvider } from '../../theme/ConfigProvider';
import { SfButton } from '../SfButton/SfButton.view';
import { SfPageHeader } from './SfPageHeader';

const withProvider = (Story: FC) => (
  <SFConfigProvider>
    <div className="p-6">
      <Story />
    </div>
  </SFConfigProvider>
);

const meta = {
  title: 'Components/SfPageHeader',
  component: SfPageHeader,
  decorators: [withProvider],
  tags: ['autodocs'],
} satisfies Meta<typeof SfPageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Movimientos financieros',
    subtitle: 'Supervisa ingresos, egresos y proyecciones de tesorería en tiempo real.',
    actions: (
      <>
        <SfButton type="default" icon={<Download className="size-4" />}>
          Exportar
        </SfButton>
        <SfButton type="primary" icon={<Plus className="size-4" />}>
          Nuevo registro
        </SfButton>
      </>
    ),
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Configuración de cuentas',
  },
};
