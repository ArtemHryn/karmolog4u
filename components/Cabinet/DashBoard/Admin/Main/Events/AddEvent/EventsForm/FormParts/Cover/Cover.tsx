import Image from 'next/image';
import { useLocale } from 'next-intl';
import { useFormContext } from 'react-hook-form';
import { useSession } from 'next-auth/react';
import { toast } from 'react-toastify';
import useCoverUpload from '@/hooks/useCoverUpload';

import styles from './Cover.module.scss';

const Cover = () => {
  const locale = useLocale();
  const { register, setValue, watch } = useFormContext();
  const { data: token } = useSession();

  const imageUrl = watch('cover');

  const mutation = useCoverUpload(setValue);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await mutation.mutateAsync({ file, token: token?.accessToken });
    } catch (error: Record<string, string> | any) {
      toast.error(`Помилка: ${error.message}`);
    }
  };

  const isUrl = typeof imageUrl === 'string' && imageUrl.startsWith('http');

  return (
    <>
      <label className={styles.img_label}>
        {isUrl ? (
          <div className={`${styles.image_wrapper}`}>
            <Image width={140} height={140} alt={locale === 'ru' ? 'Обложка события' : 'Обкладинка події'} src={imageUrl} className={styles.image} />
          </div>
        ) : (
          <div className={`${styles.image_wrapper} ${styles.no_image}`}>
            <svg aria-label="Cover" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 11V6H11V11H6V13H11V18H13V13H18V11H13Z" fill="#2961E0" />
            </svg>
            <p className={styles.add_image_text}>
              {mutation.isPending ? 'Файл завантажується' : 'Додати обкладинку події'}
            </p>
          </div>
        )}
        <input
          type="file"
          accept="image/png, image/webp, image/jpeg"
          hidden
          {...register('cover', { onChange: handleFileChange })}
        />
      </label>
    </>
  );
};

export default Cover;
