'use client';

import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import type { AdminSettings, SettingsSectionProps } from '@/helper/platform/adminSettings.types';
import { updateAdminSettings } from '@/helper/platform/adminSettings';
import useHandleSettingsApiError from '@/hooks/useHandleSettingsApiError';
import FormField from '../FormField/FormField';
import styles from './SubscribersSection.module.scss';

interface SubscribersSectionProps extends SettingsSectionProps {
  initialSettings: AdminSettings;
}

const SubscribersSection = ({ token, initialSettings }: SubscribersSectionProps) => {
  const handleApiError = useHandleSettingsApiError();
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<AdminSettings>({ defaultValues: initialSettings });

  const mutation = useMutation({
    mutationFn: (settings: AdminSettings) => updateAdminSettings(token, settings),
    onSuccess: settings => {
      reset(settings);
      toast.success('Налаштування підписників збережено');
    },
    onError: handleApiError,
  });

  return (
    <section className={styles.section} aria-labelledby="subscriber-settings-title">
      <header className={styles.section_header}>
        <div>
          <h2 id="subscriber-settings-title" className={styles.section_title}>
            Підписники
          </h2>
          <p className={styles.description}>Кількість підписників у соціальних мережах</p>
        </div>
      </header>

      <form className={styles.form} onSubmit={handleSubmit(settings => mutation.mutate(settings))}>
        <div className={styles.fields}>
          <FormField
            label="TikTok"
            type="number"
            min={0}
            step="any"
            {...register('tik_tok_subs', {
              required: 'Вкажіть кількість підписників',
              valueAsNumber: true,
              min: { value: 0, message: 'Значення не може бути меншим за 0' },
            })}
            error={errors.tik_tok_subs?.message}
          />
          <FormField
            label="Telegram"
            type="number"
            min={0}
            step="any"
            {...register('tg_subs', {
              required: 'Вкажіть кількість підписників',
              valueAsNumber: true,
              min: { value: 0, message: 'Значення не може бути меншим за 0' },
            })}
            error={errors.tg_subs?.message}
          />
          <FormField
            label="Instagram"
            type="number"
            min={0}
            step="any"
            {...register('insta_subs', {
              required: 'Вкажіть кількість підписників',
              valueAsNumber: true,
              min: { value: 0, message: 'Значення не може бути меншим за 0' },
            })}
            error={errors.insta_subs?.message}
          />
        </div>

        <div className={styles.actions}>
          <button className={styles.button} type="submit" disabled={!isDirty || mutation.isPending}>
            {mutation.isPending ? 'Збереження...' : 'Зберегти'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default SubscribersSection;
