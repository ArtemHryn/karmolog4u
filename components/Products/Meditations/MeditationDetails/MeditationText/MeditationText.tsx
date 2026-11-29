import { useLocale } from 'next-intl';
import TitleNoStyles from '@/components/Common/TitleNoStyles/TitleNoStyles';
import PaymentSection from './PaymentSection/PaymentSection';
import HowToGetIt from './HowToGetIt/HowToGetIt';
import {
  BOOKS,
  CLOSED_MEDITATIONS,
  GUIDES,
  OTHER_GUIDES,
  TRAINING,
  WEBINARS,
} from '@/helper/consts';

import styles from './MeditationText.module.scss';
import DetailsDescription from './DetailsDescription/DetailsDescription';
import MarkdownDesc from './DetailsDescription/MarkdownDesc';

interface MeditationTextProps {
  name: { [key: string]: string };
  description?: { [key: string]: string };
  setShowModal: (show: boolean) => void;
  price: number;
  category: string;
  discount?: { discount: number };
  detailsDescription?: { [key: string]: string };
  detailsTitle?: { [key: string]: string };
  isMarkdown: boolean;
}

const MeditationText = ({
  name,
  description,
  setShowModal,
  price,
  category,
  discount,
  detailsDescription,
  isMarkdown,
}: MeditationTextProps) => {
  const locale = useLocale();

  return (
    <div className={styles.text_wrapper}>
      <TitleNoStyles styled={styles.title}>{name[locale]}</TitleNoStyles>
      {Number(price) > 0 && (
        <PaymentSection setShowModal={setShowModal} price={price} discount={discount} />
      )}
      {description?.[locale] &&
        (isMarkdown ? (
          <MarkdownDesc desc={description[locale]} />
        ) : (
          <p className={styles.text}>{description[locale]}</p>
        ))}
      {[CLOSED_MEDITATIONS, WEBINARS, TRAINING, GUIDES, OTHER_GUIDES, BOOKS].includes(category) && (
        <HowToGetIt />
      )}
      {detailsDescription && <DetailsDescription detailsDescription={detailsDescription} />}
    </div>
  );
};

export default MeditationText;
