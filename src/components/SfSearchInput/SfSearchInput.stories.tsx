import type { FC } from 'react';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SFConfigProvider } from '../../theme/ConfigProvider';
import { SfSearchInput } from './SfSearchInput';

const withProvider = (Story: FC) => (
  <SFConfigProvider>
    <div className="max-w-sm p-6">
      <Story />
    </div>
  </SFConfigProvider>
);

const ControlledSearch = () => {
  const [query, setQuery] = useState('');

  return (
    <div className="space-y-2">
      <SfSearchInput
        value={query}
        onChange={setQuery}
        placeholder="Buscar transacción..."
      />
      <p className="text-xs text-sf-text-secondary">
        Valor actual: {query || 'vacío'}
      </p>
    </div>
  );
};

const meta = {
  title: 'Components/SfSearchInput',
  component: SfSearchInput,
  decorators: [withProvider],
  tags: ['autodocs'],
} satisfies Meta<typeof SfSearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ControlledSearch />,
};

export const Disabled: Story = {
  args: {
    value: 'Filtro bloqueado',
    disabled: true,
    onChange: () => undefined,
  },
};
