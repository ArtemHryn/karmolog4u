import { Fragment } from 'react';
import Link from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { policyUK } from '@/helper/offer_and_policy/policy_ua';
import { policyRU } from '@/helper/offer_and_policy/policy_ru';

import styles from './page.module.scss';
import Container from '@/components/Common/Container/Container';
import TitleNoStyles from '@/components/Common/TitleNoStyles/TitleNoStyles';
import { web_site } from '@/helper/consts';
import Section from '@/components/PolicyAndOffer/Section';
import { typografText } from '@/helper/typograf';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isRussian = locale === 'ru';
  const title = isRussian
    ? 'Политика конфиденциальности — защита персональных данных'
    : 'Політика конфіденційності — захист персональних даних';
  const description = isRussian
    ? 'Политика конфиденциальности и защиты персональных данных сайта Сергея Скляренко.'
    : 'Політика конфіденційності та захисту персональних даних сайту Сергія Скляренка.';

  return {
    title,
    description,
    openGraph: { title, description, locale: isRussian ? 'ru_RU' : 'uk_UA', type: 'website' },
    twitter: { title, description },
    alternates: {
      canonical: `/${locale}/policy`,
      languages: {
        'uk-UA': '/uk/policy',
        'ru-RU': '/ru/policy',
        'x-default': '/uk/policy',
      },
    },
  };
}

const PolicyPage = () => {
  const locale = useLocale();
  const text =
    locale === 'ru'
      ? {
          title: 'ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ И ЗАЩИТЫ ПЕРСОНАЛЬНЫХ ДАННЫХ',
          intro1: `Управление данными сайта ${web_site} (далее — «Сайт») и онлайн-курсом «Вводный курс по Матрице судьбы» (далее — «Онлайн-курс») осуществляется физическим лицом-предпринимателем Скляренко С.Р.`,
          intro2: `Политика конфиденциальности и защиты персональных данных (далее — «Политика конфиденциальности») распространяется на всю информацию, которую Онлайн-курс, размещённый в интернете по адресу ${web_site}, получает о Пользователе во время использования сайта, программ и продуктов Онлайн-курса.`,
          intro3: 'Обращаем ваше внимание: эта Политика подготовлена с учётом требований законодательства о защите персональных данных, включая Общий регламент по защите данных (Регламент ЕС № 2016/679 от 27.04.2016, GDPR).',
        }
      : {
          title: 'ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ ТА ЗАХИСТУ ПЕРСОНАЛЬНИХ ДАНИХ',
          intro1: `Управління даними сайтом ${web_site} (далі — «Сайт») і онлайн-курсом «Вступний курс з Матриці долі» (далі — «Онлайн-курс») здійснює фізична особа-підприємець Скляренко С.Р.`,
          intro2: `Політика конфіденційності та захисту персональних даних (далі — «Політика конфіденційності») поширюється на всю інформацію, яку Онлайн-курс, розміщений в інтернеті за адресою ${web_site}, отримує про Користувача під час використання сайту, програм і продуктів Онлайн-курсу.`,
          intro3: 'Звертаємо вашу увагу: цю Політику підготовлено з урахуванням вимог законодавства про захист персональних даних, зокрема Загального регламенту про захист даних (Регламент ЄС № 2016/679 від 27.04.2016, GDPR).',
        };
  const policy = locale === 'uk' ? policyUK : policyRU;
  const renderSiteLinks = (value: string) =>
    typografText(value, locale).split(web_site).map((part: string, index: number) => (
      <Fragment key={index}>
        {index > 0 && <Link href="/">{web_site}</Link>}
        {part}
      </Fragment>
    ));
  return (
    <Container styled={styles.container} styledSection={''}>
      {' '}
      <TitleNoStyles styled={styles.title}>{text.title}</TitleNoStyles>
      <div className={styles.text_section}>
        <div className={styles.text_wrapper}>
          <p className={styles.text}>{renderSiteLinks(text.intro1)}</p>
          <p className={styles.text}>{renderSiteLinks(text.intro2)}</p>
          <p className={styles.text}>{typografText(text.intro3, locale)}</p>
        </div>
        {policy.map(item => (
          <>
            <Section clause={item} />
          </>
        ))}
      </div>
    </Container>
  );
};

export default PolicyPage;
