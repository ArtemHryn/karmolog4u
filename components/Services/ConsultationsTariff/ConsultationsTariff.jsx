import Container from '@/components/Common/Container/Container';
import TariffList from './TariffList/TariffList';
import Title from '@/components/Common/Title/Title';

import styles from './ConsultationsTariff.module.scss';
import Link from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

const ConsultationsTariff = () => {
  const t = useTranslations('Services.consultations.consultations_tariff');

  return (
    <Container>
      <Title variant="h2" styled={`${styles.title}`}>{t('title')}</Title>
      <p className={styles.warning}>
        {t('warning')}{' '}
        <Link href={'/offer'} target="_blank">
          {t('link')}
        </Link>
        .
      </p>
      <TariffList />
    </Container>
  );
};

export default ConsultationsTariff;
