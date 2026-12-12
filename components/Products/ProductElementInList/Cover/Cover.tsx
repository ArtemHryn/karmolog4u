import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { usePathname } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import Link from '@/i18n/navigation';
import Youtube from 'react-youtube';
import Image from 'next/image';
import Logo from '@/components/Common/Icons/Logo';
import { ARCANES, CLOSED_MEDITATIONS, ETHERS, TRAINING, WEBINARS } from '@/helper/consts';
import { ProductCardProps } from '@/types/products';

import styles from './Cover.module.scss';

interface CoverProps {
  card: ProductCardProps;
  gift?: boolean;
}

const Cover = ({ card, gift = false }: CoverProps) => {
  const [coverFailed, setCoverFailed] = useState(false);
  const p = usePathname();
  const params = useParams();
  const locale = useLocale();
  const { cover, isWaiting, video, category, discount = null, id, price, name } = card;
  const normalizedCover = typeof cover === 'string' ? cover.trim().replace(/\\:/g, ':') : '';
  let coverUrl = '';

  try {
    const parsedCover = new URL(normalizedCover);
    if (['http:', 'https:'].includes(parsedCover.protocol)) coverUrl = parsedCover.href;
  } catch {}

  if (gift && locale === 'ru' && /сертификат/i.test(name?.ru || '')) {
    coverUrl = '/assets/images/gift-certificate-ru.svg';
  }

  useEffect(() => {
    setCoverFailed(false);
  }, [coverUrl]);

  if (video?.video && !isWaiting && [ARCANES, ETHERS].includes(category)) {
    return <Youtube videoId={video.video} iframeClassName={styles.video} />;
  }

  if (!coverUrl || coverFailed) {
    return (
      <div className={styles.waiting_card}>
        <Logo styled={styles.card_logo} />
      </div>
    );
  }

  return (
    <Link
      className={styles.cover_wrapper}
      href={`${params.id ? `${p.split('/').slice(0, -1).join('/')}/${id}` : `${p}/${id}`}`}
    >
      {coverUrl && !coverFailed && (
        <Image
          src={coverUrl}
          alt={name[locale] || (locale === 'ru' ? 'Изображение товара' : 'Зображення товару')}
          className={styles.video}
          width={302}
          height={190}
          onError={() => setCoverFailed(true)}
        />
      )}
      {[CLOSED_MEDITATIONS, WEBINARS, TRAINING].includes(category) && price && discount && (
        <span className={styles.discount}>-{Math.round((discount.discount * 100) / price)}%</span>
      )}
    </Link>
  );
};

export default Cover;
