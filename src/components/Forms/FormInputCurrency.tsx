import type { Control, FieldValues, Path } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { twMerge } from 'tailwind-merge';
import { SfInputCurrency } from '../SfInputCurrency';

export interface FormInputCurrencyProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  control: Control<T>;
  currency?: string;
  placeholder?: string;
  disabled?: boolean;
  maxLimit?: number;
  className?: string;
}

const parseRawCurrencyValue = (rawValue: string): number | undefined => {
  const trimmed = rawValue.trim();
  if (trimmed === '') {
    return undefined;
  }

  const parsed = Number(trimmed);
  return Number.isNaN(parsed) ? undefined : parsed;
};

export const FormInputCurrency = <T extends FieldValues>({
  name,
  label,
  control,
  currency = 'USD',
  placeholder = '0.00',
  disabled = false,
  maxLimit,
  className,
}: FormInputCurrencyProps<T>) => {
  return (
    <div className={twMerge('flex flex-col gap-1 mb-4 w-full', className)}>
      <label htmlFor={name} className="text-sm font-medium text-sf-text-secondary">
        {label}
      </label>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <div className="flex flex-col">
            <SfInputCurrency
              id={name}
              name={field.name}
              value={field.value}
              onBlur={field.onBlur}
              currency={currency}
              placeholder={placeholder}
              disabled={disabled}
              maxLimit={maxLimit}
              status={error ? 'error' : ''}
              onChange={(rawValue) => field.onChange(parseRawCurrencyValue(rawValue))}
              className="w-full"
            />
            {error?.message && (
              <span className="text-red-500 text-xs mt-1 transition-opacity transition-transform duration-300 ease-out">
                {error.message}
              </span>
            )}
          </div>
        )}
      />
    </div>
  );
};
