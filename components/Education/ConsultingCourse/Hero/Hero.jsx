import Container from '@/components/Common/Container/Container';
import HeroNav from '@/components/Common/HeroNav/HeroNav';
import Image from 'next/image';
import Link from '@/i18n/navigation';
import React from 'react';
import { useLocale } from 'next-intl';
import styles from './Hero.module.scss';
import { open_Sans } from '@/app/[locale]//layout';

import Title from '@/components/Common/Title/Title';
import ShowModalButton from '../../../Common/ShowModalButton/ShowModalButton';

function Hero() {
  const locale = useLocale();
  const title = locale === 'ru' ? 'КОНСУЛЬТАНТСКИЙ КУРС' : 'КОНСУЛЬТАНТСЬКИЙ КУРС';
  const linkNames = [
    { href: '/consulting-course', name: locale === 'ru' ? 'Консультантский курс' : 'Консультантський курс' },
  ];

  return (
    <Container>
      <HeroNav linkNames={linkNames} />
      <div className={styles.box}>
        <div className={styles.text_wrapper}>
          <Title styled={styles.title}>{title}</Title>
          <Title styled={styles.title_mobile}>{title}</Title>
          <ShowModalButton styles={`${styles.button} ${open_Sans.className}`} />
        </div>
        <Image
          src={'/assets/images/consultingCourse/Hero.webp'}
          alt={'Сергій Скляренко'}
          width={640}
          height={560}
          className={styles.img}
        />
      </div>
    </Container>
  );
}

export default Hero;
