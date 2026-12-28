import Link from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import Container from '@/components/Common/Container/Container';
import Instagram from '@/components/Common/SocialIcons/Instagram';
import Telegram from '@/components/Common/SocialIcons/Telegram';
import TikTok from '@/components/Common/SocialIcons/TikTok';
import YouTube from '@/components/Common/SocialIcons/YouTube';
import { unbounded } from '@/app/[locale]//layout';
import { base_url } from '@/helper/consts';

import styles from './AboutPeopleOnTheWay.module.scss';

const YOUTUBE_SUB =
  'https://youtube.googleapis.com/youtube/v3/channels?part=statistics&id=UC2GVkvJoRHgeX6hYF9iuWKA&key=AIzaSyASnlbbidn7c9fl4YjaaOpsiI1PAOE1jAI';

async function getYoutubeSub() {
  const res = await fetch(YOUTUBE_SUB, { next: { revalidate: 600 } });
  if (!res.ok) {
    return '8,8 тис.';
  }
  return res.json();
}

async function getSocialSubscriptions() {
  try {
    const res = await fetch(`${base_url}/settings/subscriptions`, { next: { revalidate: 600 } });
    if (!res.ok) return null;

    const result = await res.json();
    return result.data ?? result;
  } catch (error) {
    console.error('Failed to load social subscriptions:', error);
    return null;
  }
}

const formatSubscriptions = (value, fallback) => {
  const count = Number(value);
  const subscriptions = Number.isFinite(count) && count !== 0 ? count : fallback;

  return subscriptions.toLocaleString('uk-UA', { maximumFractionDigits: 1 });
};

const AboutPeopleOnTheWay = async () => {
  const t = await getTranslations('Main.AboutPeopleOnTheWay');
  const [data, subscriptions] = await Promise.all([getYoutubeSub(), getSocialSubscriptions()]);
  const setYoutubeSubs = () => {
    const subs = data.items[0].statistics.subscriberCount;
    const subsInThousands = Math.ceil(subs / 100) / 10;
    return `${subsInThousands.toString().replace('.', ',')} ${t('count')}.`;
  };

console.log(subscriptions);


  return (
    <Container>
      <h2 className={`${styles.title} ${unbounded.className}`}>{t('title')}</h2>
      <p className={`${styles.description}`}>{t('description')}</p>
      <ul className={styles.socialList}>
        <li>
          <Link
            href={'https://www.tiktok.com/@karmologist'}
            className={`${styles.socialText} ${unbounded.className}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            <TikTok styled={styles.icon} />
            {formatSubscriptions(subscriptions?.tik_tok_subs, 132.4)} {t('count')}.
          </Link>
        </li>
        <li>
          <Link
            href={'https://www.instagram.com/serhii_skliarenko'}
            className={`${styles.socialText} ${unbounded.className}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Instagram styled={styles.icon} />{' '}
            {formatSubscriptions(subscriptions?.insta_subs, 39.8)} {t('count')}.
          </Link>
        </li>
        <li>
          <Link
            href={'https://www.youtube.com/@karmolog4u'}
            className={`${styles.socialText} ${unbounded.className}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            <YouTube styled={styles.icon} />
            {setYoutubeSubs()}
          </Link>
        </li>
        <li>
          <Link
            href={'https://t.me/karmolog4u'}
            className={`${styles.socialText} ${unbounded.className}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Telegram styled={styles.icon} />
            {formatSubscriptions(subscriptions?.tg_subs, 4.4)} {t('count')}.
          </Link>
        </li>
      </ul>
    </Container>
  );
};

export default AboutPeopleOnTheWay;
