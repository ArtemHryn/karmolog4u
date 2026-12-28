'use client';

import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import type { ResendProductEmailPayload, SettingsSectionProps } from '@/helper/platform/adminSettings.types';
import { resendProductEmail } from '@/helper/platform/adminSettings';
import useHandleSettingsApiError from '@/hooks/useHandleSettingsApiError';
import FormField from '../FormField/FormField';
import styles from './ResendProductEmailSection.module.scss';

const ResendProductEmailSection = ({ token }: SettingsSectionProps) => {
  const handleApiError = useHandleSettingsApiError();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResendProductEmailPayload>({ defaultValues: { order_id: '', clientEmail: '' } });

  const mutation = useMutation({
    mutationFn: (data: ResendProductEmailPayload) => resendProductEmail(token, data),
    onSuccess: () => {
      toast.success('Лист повторно надіслано');
      reset();
    },
    onError: handleApiError,
  });

  return (
    <section className={styles.section} aria-labelledby="resend-email-title">
      <header className={styles.section_header}>
        <div>
          <h2 id="resend-email-title" className={styles.section_title}>
            Повторне надсилання листа
          </h2>
          <p className={styles.description}>Вкажіть дані замовлення, щоб повторно надіслати лист клієнту</p>
        </div>
      </header>

      <form className={styles.form} onSubmit={handleSubmit(data => mutation.mutate(data))}>
        <div className={styles.fields}>
          <FormField
            label="Order ID"
            type="text"
            placeholder="Введіть order_id"
            autoComplete="off"
            {...register('order_id', { required: 'Вкажіть order_id' })}
            error={errors.order_id?.message}
          />
          <FormField
            label="Email клієнта"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            {...register('clientEmail', {
              required: 'Вкажіть email клієнта',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Вкажіть коректний email',
              },
            })}
            error={errors.clientEmail?.message}
          />
        </div>

        <div className={styles.actions}>
          <button className={styles.button} type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Відправлення...' : 'Відправити лист'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ResendProductEmailSection;
