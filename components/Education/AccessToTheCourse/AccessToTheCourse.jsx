import Link from '@/i18n/navigation';
import Container from '@/components/Common/Container/Container';
import Title from '@/components/Common/Title/Title';

import styles from './AccessToTheCourse.module.scss';
import { open_Sans, unbounded } from '@/app/[locale]/layout';
import { useTranslations } from 'next-intl';
import ShowModalButton from '../../Common/ShowModalButton/ShowModalButton';

const AccessToTheCourse = () => {
  const t = useTranslations('Education.karmologist_himself.access_to_course');
  return (
    <Container>
      <Title variant="h2" styled={styles.title}>
        {t('title')}
      </Title>
      <ul className={styles.list}>
        <li className={styles.element}>
          <p className={`${styles.text} ${unbounded.className}`}>{t('period', { months: 1 })}:</p>
          <p className={`${styles.text} ${unbounded.className}`}>50€</p>
          <ShowModalButton styles={`${styles.button} ${open_Sans.className}`} name={t('prolong')} />
        </li>
        <li className={styles.element}>
          <p className={`${styles.text} ${unbounded.className}`}>{t('period', { months: 2 })}:</p>
          <p className={`${styles.text} ${unbounded.className}`}>90€</p>
          <ShowModalButton styles={`${styles.button} ${open_Sans.className}`} name={t('prolong')} />
        </li>
      </ul>
    </Container>
  );
};

export default AccessToTheCourse;
