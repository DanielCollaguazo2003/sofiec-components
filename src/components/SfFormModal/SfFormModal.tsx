import type { MouseEventHandler, ReactNode } from 'react';
import { Modal } from 'antd';
import type { ModalProps } from 'antd';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { twMerge } from 'tailwind-merge';
import { SfButton } from '../SfButton/SfButton.view';

export interface SfFormModalProps extends Omit<ModalProps, 'footer'> {
  children: ReactNode;
  footer?: ReactNode;
  footerClassName?: string;
  bodyClassName?: string;
  saveText?: ReactNode;
  cancelText?: ReactNode;
}

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

const SfFormModalSkeleton = () => {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Cargando formulario">
      <div className="space-y-2">
        <div className="h-3 w-24 rounded-full sf-skeleton-shimmer" />
        <div className="h-11 w-full rounded-xl sf-skeleton-shimmer" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-32 rounded-full sf-skeleton-shimmer" />
        <div className="h-11 w-full rounded-xl sf-skeleton-shimmer" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <div className="h-3 w-20 rounded-full sf-skeleton-shimmer" />
          <div className="h-11 w-full rounded-xl sf-skeleton-shimmer" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-20 rounded-full sf-skeleton-shimmer" />
          <div className="h-11 w-full rounded-xl sf-skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
};

export const SfFormModal = ({
  children,
  footer,
  footerClassName,
  bodyClassName,
  saveText = 'Guardar',
  cancelText = 'Cancelar',
  confirmLoading,
  loading = false,
  onOk,
  onCancel,
  className,
  wrapClassName,
  centered = true,
  destroyOnHidden,
  destroyOnClose,
  mask,
  maskClosable = false,
  modalRender,
  ...modalProps
}: SfFormModalProps) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const handleSave: MouseEventHandler<HTMLButtonElement> = (event) => {
    onOk?.(event);
  };

  const handleCancel: MouseEventHandler<HTMLButtonElement> = (event) => {
    onCancel?.(event);
  };

  const defaultFooter = (
    <div className={twMerge('flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end', footerClassName)}>
      <SfButton onClick={handleCancel} type="default">
        {cancelText}
      </SfButton>
      <SfButton onClick={handleSave} type="primary" loading={confirmLoading} disabled={loading}>
        {saveText}
      </SfButton>
    </div>
  );

  const renderAnimatedModal = (modalNode: ReactNode) => {
    const rendered = modalRender ? modalRender(modalNode) : modalNode;

    return (
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.24,
          ease: APPLE_EASE,
        }}
      >
        {rendered}
      </motion.div>
    );
  };

  const resolvedDestroyOnHidden = destroyOnHidden ?? destroyOnClose ?? true;
  const resolvedMask = mask ?? { closable: maskClosable };

  return (
    <Modal
      {...modalProps}
      centered={centered}
      destroyOnHidden={resolvedDestroyOnHidden}
      mask={resolvedMask}
      onOk={onOk}
      onCancel={onCancel}
      footer={footer ?? defaultFooter}
      modalRender={renderAnimatedModal}
      className={twMerge('sf-form-modal', className)}
      wrapClassName={twMerge('sf-form-modal-wrap', wrapClassName)}
    >
      <div className={twMerge('sf-form-modal-body space-y-6', bodyClassName)}>
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="sf-modal-skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.16, ease: APPLE_EASE }}
            >
              <SfFormModalSkeleton />
            </motion.div>
          ) : (
            <motion.div
              key="sf-modal-content"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.2, ease: APPLE_EASE }}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
};
