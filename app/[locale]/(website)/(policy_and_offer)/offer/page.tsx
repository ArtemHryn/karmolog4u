import { Fragment } from 'react';
import Link from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import TitleNoStyles from '@/components/Common/TitleNoStyles/TitleNoStyles';
import Section from '@/components/PolicyAndOffer/Section';
import { web_site } from '@/helper/consts';
import { offerDefinitionsUk } from '@/helper/offer_and_policy/offer';
import { offerDefinitionsRU } from '@/helper/offer_and_policy/offer_ru';
import Container from '@/components/Common/Container/Container';

import styles from './page.module.scss';
import { typografText } from '@/helper/typograf';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isRussian = locale === 'ru';
  const title = isRussian ? 'Договор публичной оферты' : 'Договір публічної оферти';
  const description = isRussian
    ? 'Условия публичной оферты на оказание услуг студии трансформации Сергея Скляренко.'
    : 'Умови публічної оферти щодо надання послуг студії трансформації Сергія Скляренка.';

  return {
    title,
    description,
    openGraph: { title, description, locale: isRussian ? 'ru_RU' : 'uk_UA', type: 'website' },
    twitter: { title, description },
    alternates: {
      canonical: `/${locale}/offer`,
      languages: {
        'uk-UA': '/uk/offer',
        'ru-RU': '/ru/offer',
        'x-default': '/uk/offer',
      },
    },
  };
}

const OfferPage = () => {
  const locale = useLocale();
  const text =
    locale === 'ru'
      ? {
          title: 'ДОГОВОР ПУБЛИЧНОЙ ОФЕРТЫ',
          intro1: `Управление сайтом ${web_site} (далее — «Сайт») и онлайн-курсом «Вводный курс по Матрице судьбы» осуществляет физическое лицо-предприниматель Скляренко С.Р., зарегистрированное и действующее в соответствии с законодательством Украины (далее — «Исполнитель»).`,
          intro2: 'Настоящий Договор публичной оферты (далее — «Оферта», «Договор») является открытым предложением Исполнителя заключить договор об оказании информационных и консультационных услуг путём принятия условий Оферты на Сайте.',
        }
      : {
          title: 'ДОГОВІР ПУБЛІЧНОЇ ОФЕРТИ',
          intro1: `Управління сайтом ${web_site} (далі — «Сайт») і онлайн-курсом «Вступний курс з Матриці долі» здійснює фізична особа-підприємець Скляренко С.Р., зареєстрована та діє відповідно до законодавства України (далі — «Виконавець»).`,
          intro2: 'Цей Договір публічної оферти (далі — «Оферта», «Договір») є відкритою пропозицією Виконавця укласти договір про надання інформаційних і консультаційних послуг шляхом прийняття умов Оферти на Сайті.',
        };
  const offer = locale === 'uk' ? offerDefinitionsUk : offerDefinitionsRU;
  const renderSiteLinks = (value: string) =>
    typografText(value, locale).split(web_site).map((part: string, index: number) => (
      <Fragment key={index}>
        {index > 0 && <Link href="/">{web_site}</Link>}
        {part}
      </Fragment>
    ));
  return (
    <Container styled={styles.container} styledSection={''}>
      <TitleNoStyles styled={styles.title}>{text.title}</TitleNoStyles>
      <div className={styles.text_section}>
        <div className={styles.text_wrapper}>
          <p className={styles.text}>{renderSiteLinks(text.intro1)}</p>
          <p className={styles.text}>{typografText(text.intro2, locale)}</p>
        </div>
        {offer.map(item => (
          <>
            <Section clause={item} />
          </>
        ))}
      </div>
    </Container>
  );
};

export default OfferPage;
