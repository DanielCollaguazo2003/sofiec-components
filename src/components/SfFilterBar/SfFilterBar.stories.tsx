import type { FC } from 'react';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { RotateCcw } from 'lucide-react';
import { SFConfigProvider } from '../../theme/ConfigProvider';
import { SfButton } from '../SfButton/SfButton.view';
import { SfSearchInput } from '../SfSearchInput';
import { SfSelect } from '../SfSelect/SfSelect.view';
import { SfFilterBar } from './SfFilterBar';

const withProvider = (Story: FC) => (
  <SFConfigProvider>
    <div className="p-6">
      <Story />
    </div>
  </SFConfigProvider>
);

const FilterBarDemo = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string | undefined>(undefined);

  return (
    <SfFilterBar>
      <SfSearchInput
        value={search}
        onChange={setSearch}
        placeholder="Buscar por concepto o referencia..."
        className="w-full sm:max-w-xs"
      />
      <SfSelect
        value={status}
        onChange={(value) => setStatus(value)}
        allowClear
        placeholder="Estado"
        className="w-full sm:w-44"
        options={[
          { value: 'confirmed', label: 'Confirmado' },
          { value: 'projected', label: 'Proyectado' },
          { value: 'cancelled', label: 'Cancelado' },
        ]}
      />
      {(search || status) && (
        <SfButton
          type="text"
          icon={<RotateCcw className="size-4" />}
          onClick={() => {
            setSearch('');
            setStatus(undefined);
          }}
        >
          Limpiar
        </SfButton>
      )}
    </SfFilterBar>
  );
};

const meta = {
  title: 'Components/SfFilterBar',
  component: FilterBarDemo,
  decorators: [withProvider],
  tags: ['autodocs'],
} satisfies Meta<typeof FilterBarDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const UnifiedToolbar: Story = {
  render: () => <FilterBarDemo />,
};
