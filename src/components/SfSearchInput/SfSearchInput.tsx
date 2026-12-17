import { Input } from 'antd';
import { Search } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export interface SfSearchInputProps {
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
}

export const SfSearchInput = ({
  value,
  placeholder = 'Buscar...',
  disabled = false,
  className,
  onChange,
  onSearch,
}: SfSearchInputProps) => {
  return (
    <Input
      value={value}
      placeholder={placeholder}
      disabled={disabled}
      allowClear
      prefix={<Search className="size-4 text-sf-text-secondary" aria-hidden />}
      onChange={(event) => onChange(event.target.value)}
      onPressEnter={() => onSearch?.(value ?? '')}
      className={twMerge('sf-search-input', className)}
    />
  );
};
