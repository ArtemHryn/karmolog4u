import Container from '@/components/Common/Container/Container';

import styles from './Feedbacks.module.scss';
import { unbounded } from '@/app/[locale]//layout';
import FeedbacksSlider from './FeedbacksSlider/FeedbacksSlider';
import { useTranslations } from 'next-intl';

const Feedbacks = ({ feedbacks, title }) => {
  const t = useTranslations('Services.feedbacks');
  return (
    <Container>
      <h2 className={`${styles.title} ${unbounded.className}`}>{title ? title : t('title')}</h2>
      <FeedbacksSlider feedbacks={feedbacks} />
    </Container>
  );
};

export default Feedbacks;
