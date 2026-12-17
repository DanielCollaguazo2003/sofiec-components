import { useState, useCallback } from 'react';
import type { ChangeEvent, FocusEvent } from 'react';
import type { ISfInputCurrencyProps } from './SfInputCurrency.view';

export const useSfInputCurrency = (props: ISfInputCurrencyProps) => {
  const { value, onChange, onBlur, currency = 'USD' } = props;
  const [prevValue, setPrevValue] = useState<string | number | undefined>(value);
  const [internalValue, setInternalValue] = useState<string>(value !== undefined ? value.toString() : '');

  if (value !== prevValue) {
    setPrevValue(value);
    const nextStr = value !== undefined ? value.toString() : '';
    const isSameNumeric =
      nextStr !== '' &&
      internalValue !== '' &&
      !Number.isNaN(Number(nextStr)) &&
      !Number.isNaN(Number(internalValue)) &&
      Number(nextStr) === Number(internalValue);

    if (!isSameNumeric) {
      setInternalValue(nextStr);
    }
  }

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      // Only allow numbers and decimal point
      const val = e.target.value.replace(/[^0-9.]/g, '');
      setInternalValue(val);

      if (onChange) {
        onChange(val);
      }
    },
    [onChange],
  );

  const handleBlur = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      if (internalValue) {
        const numVal = parseFloat(internalValue);
        if (!Number.isNaN(numVal)) {
          const formatted = numVal.toFixed(2);
          setInternalValue(formatted);
          if (onChange) {
            onChange(formatted);
          }
        }
      }
      onBlur?.(e);
    },
    [internalValue, onChange, onBlur],
  );

  return {
    currentCurrency: currency,
    displayValue: internalValue,
    handleChange,
    handleBlur,
  };
};
