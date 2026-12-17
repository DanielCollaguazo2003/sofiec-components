import type { FC } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SFConfigProvider } from '../../theme/ConfigProvider';
import { SfStatusTag } from './SfStatusTag';

const withProvider = (Story: FC) => (
  <SFConfigProvider>
    <div className="p-6">
      <Story />
    </div>
  </SFConfigProvider>
);

const meta = {
  title: 'Components/SfStatusTag',
  component: SfStatusTag,
  decorators: [withProvider],
  tags: ['autodocs'],
} satisfies Meta<typeof SfStatusTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  args: {
    children: 'Estado',
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <SfStatusTag variant="success">Confirmado</SfStatusTag>
      <SfStatusTag variant="info">Proyectado</SfStatusTag>
      <SfStatusTag variant="warning">Pendiente</SfStatusTag>
      <SfStatusTag variant="danger">Cancelado</SfStatusTag>
      <SfStatusTag variant="accent">Transferencia</SfStatusTag>
      <SfStatusTag variant="neutral">Borrador</SfStatusTag>
    </div>
  ),
};
