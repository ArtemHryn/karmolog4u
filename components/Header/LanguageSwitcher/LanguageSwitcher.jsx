'use client';

import { useLocale } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { usePathname, useRouter } from '@/i18n/navigation';
import styles from './LanguageSwitcher.module.scss';
import TitleNoStyles from '@/components/Common/TitleNoStyles/TitleNoStyles';

const LanguageSwitcher = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleLanguageSwitch = event => {
    const newLocale = event.target.checked ? 'uk' : 'ru';
    const query = searchParams.toString();

    router.replace(`${pathname}${query ? `?${query}` : ''}`, { locale: newLocale });
  };

  return (
    <label className={styles.switch}>
      <input type="checkbox" onChange={handleLanguageSwitch} defaultChecked={locale === 'uk'} />
      <TitleNoStyles variant="span" styled={styles.slider} data={locale === 'uk' ? 'ua' : locale}>
        <TitleNoStyles variant="span" styled={styles.text}>
          RU
        </TitleNoStyles>
        <TitleNoStyles variant="span" styled={styles.text}>
          UA
        </TitleNoStyles>
      </TitleNoStyles>
    </label>
  );
};

export default LanguageSwitcher;
