import Image from 'next/image';
import Link from '@/i18n/navigation';

import styles from './HealthMapProduct.module.scss';
import { useTranslations } from 'next-intl';

const HealthMapProduct = () => {
  const t = useTranslations('Author_products.courses.health_map');
  return (
    <>
      <Link href={'/products/courses/health-map-details'} className={styles.link}>
        <Image
          src={'/assets/images/meditations/intensive1.webp'}
          alt={t('name')}
          className={styles.cover}
          width={302}
          height={190}
        />
        <span>{t('name')}</span>
      </Link>
    </>
  );
};

export default HealthMapProduct;
