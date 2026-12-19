import type { ReactNode } from 'react';
import type { Meta } from '@storybook/react-vite';
import { useForm, FormProvider } from 'react-hook-form';
import type { DefaultValues, UseFormReturn } from 'react-hook-form';
import { Button } from 'antd';
import { SFConfigProvider } from '../../theme/ConfigProvider';

import {
  FormInput,
  FormInputCurrency,
  FormSelect,
  FormTextarea,
  FormRadioGroup,
  FormCheckbox,
  FormDateRangePicker,
} from './index';

type TStoryFormValues = {
  email?: string;
  amount?: number;
  documentTypeCode?: string;
  description?: string;
  accountType?: string;
  startDate?: string;
  endDate?: string;
  dates?: string;
  acceptTerms?: boolean;
  forceErrorInput?: string;
};

interface IFormStoryWrapperProps {
  children: (methods: UseFormReturn<TStoryFormValues>) => ReactNode;
  defaultValues?: DefaultValues<TStoryFormValues>;
}

const FormStoryWrapper = ({ children, defaultValues }: IFormStoryWrapperProps) => {
  const methods = useForm<TStoryFormValues>({
    defaultValues,
    mode: 'onTouched',
  });

  const onSubmit = (data: TStoryFormValues) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <SFConfigProvider>
      <FormProvider {...methods}>
        <div className="mx-auto max-w-md p-6">
          <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col gap-2">
            {children(methods)}
            <Button type="primary" htmlType="submit" className="mt-4 w-full">
              Submit Form
            </Button>
          </form>
        </div>
      </FormProvider>
    </SFConfigProvider>
  );
};

const meta = {
  title: 'Forms/ReactHookForm',
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

export const AllFieldsIntegration = () => (
  <FormStoryWrapper defaultValues={{}}>
    {(methods) => {
      methods.register('email', { required: 'El correo electrónico es obligatorio' });
      methods.register('documentTypeCode', { required: 'Seleccione un tipo' });
      methods.register('description', { required: 'Brinde un pequeño detalle' });
      methods.register('dates', { required: 'Las fechas son obligatorias' });

      return (
        <>
          <FormInput
            name="email"
            label="Correo Electrónico"
            control={methods.control}
            placeholder="usuario@correo.com"
            type="email"
          />

          <FormInputCurrency
            name="amount"
            label="Monto de la operación"
            control={methods.control}
            currency="USD"
            placeholder="0.00"
          />

          <FormSelect
            name="documentTypeCode"
            label="Tipo de documento"
            control={methods.control}
            placeholder="Selecciona una opción"
            options={[
              { code: 'passport', name: 'Pasaporte Extranjero' },
              { code: 'national', name: 'ID Nacional' },
            ]}
          />

          <FormTextarea
            name="description"
            label="Motivo de la transferencia"
            control={methods.control}
            placeholder="Explique máximo 200 caracteres..."
          />

          <FormRadioGroup
            name="accountType"
            label="Tipo de Cuenta de Destino"
            control={methods.control}
            options={[
              { code: 'checking', name: 'Corriente' },
              { code: 'savings', name: 'Ahorros' },
            ]}
          />

          <FormDateRangePicker
            startName="startDate"
            endName="endDate"
            label="Periodo Contabilidad (Dates)"
            control={methods.control}
            placeholder={['Inicio', 'Fin']}
          />

          <FormCheckbox
            name="acceptTerms"
            label="Acepto los términos de responsabilidad"
            control={methods.control}
          />
        </>
      );
    }}
  </FormStoryWrapper>
);

export const TriggerErrorState = () => (
  <FormStoryWrapper defaultValues={{}}>
    {(methods) => {
      methods.setError('forceErrorInput', {
        type: 'manual',
        message: 'Esta cuenta presenta una validación en rojo obligatoria',
      });

      return (
        <FormInput
          name="forceErrorInput"
          label="Cuenta Inválida"
          control={methods.control}
          placeholder="000-000-00"
        />
      );
    }}
  </FormStoryWrapper>
);
