import React from 'react';
import styles from './Footer.module.scss';
import stylesSocial from './SocialLinks.module.scss';
import SocialLinks from '@/components/Main/SocialLinks/SocialLinks';
import Link from '@/i18n/navigation';
import Logo from '@/components/Common/Icons/Logo';
import { useLocale, useTranslations } from 'next-intl';

function Footer() {
  const t = useTranslations('Footer');
  const locale = useLocale();
  return (
    <footer className={styles.wrap}>
      <div className={styles.footer}>
        <Link href={'/'} className={`${styles.hover} ${styles.wrap_logo} `}>
          <span>
            <Logo styled={styles.logo} />
          </span>
          <p className={styles.title}>{t('studio')}</p>
        </Link>
        <div className={styles.container}>
          <div className={styles.link_wrap}>
            <Link href={'/policy'} className={`${styles.hover}`}>
              {t('policy')}
            </Link>
            <Link href={'/offer'} className={` ${styles.hover}`}>
              {t('agreement')}
            </Link>
          </div>
          <SocialLinks styles={stylesSocial} />
          <div className={styles.link_wrap}>
            <a href="mailto:karmolog4u@gmail.com" className={`${styles.hover}`}>
              karmolog4u@gmail.com
            </a>
            <p>
              © {new Date().getFullYear()}.{' '}
              {locale === 'ru' ? 'Все права защищены' : 'Усі права захищено'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
