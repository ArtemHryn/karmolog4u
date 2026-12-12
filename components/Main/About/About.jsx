import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import Container from '@/components/Common/Container/Container';
import TitleNoStyles from '@/components/Common/TitleNoStyles/TitleNoStyles';

import styled from './About.module.scss';
import HeroNavArrow from '@/components/Common/Icons/HeroNavArrow';

const text = {
  uk: [
    'Психолог, психотерапевт, магістр психології, доктор філософії (PhD) з психології.',
    'Доцент кафедри психології Київського медичного університету.',
    'Голова ГО «Психологія людської долі».',
    'Засновник та керівник Асоціації кармотерапії та психології.',
    'Автор і засновник авторського методу «Кармотерапія».',
    'Автор книги 22 архетипи в «Матриці долі», наукових публікацій, трансформаційних практик і медитацій.',
    'Засновник «Студії трансформації Сергія Скляренка».',
    'Практик і викладач методики «Матриця долі».',
    'Дослідник психології асертивності, емпатії та професійного розвитку психологів-консультантів.',
  ],
  ru: [
    'Психолог, психотерапевт, магистр психологии, доктор философии (PhD) в области психологии.',
    'Доцент кафедры психологии Киевского медицинского университета.',
    'Председатель общественной организации «Психология человеческой судьбы».',
    'Основатель и руководитель Ассоциации кармотерапии и психологии.',
    'Автор и основатель авторского метода «Кармотерапия».',
    'Автор книги 22 архетипа в «Матрице судьбы», научных публикаций, трансформационных практик и медитаций.',
    'Основатель «Студии трансформации Сергея Скляренко».',
    'Практик и преподаватель метода «Матрица судьбы».',
    'Исследователь психологии ассертивности, эмпатии и профессионального развития психологов-консультантов.',
  ],
};

const About = () => {
  const t = useTranslations('Main.About');
  const locale = useLocale();
  const years = new Date().getFullYear() - 2015;
  return (
    <Container styled={styled.container} styledSection={styled.section}>
      <div className={styled.spot} />

      <div className={styled.greeting_wrapper}>
        <TitleNoStyles variant="p" styled={`${styled.headerText}`}>
          {t('author')}
        </TitleNoStyles>
        <TitleNoStyles variant="h2" styled={styled.additional_title1}>
          {t('introduction')}
        </TitleNoStyles>
        <p className={styled.additional_title2}>
          {t('invite', { years: new Date().getMonth() > 4 ? years + ' ' : years - 1 + ' ' })}
        </p>
      </div>
      <div className={styled.about_us_header_container}>
        <Image
          src="/assets/images/aboutSergiy.webp"
          alt={t('author')}
          width={443}
          height={586}
          className={styled.img}
        />
        <ul className={styled.about_us}>
          {text[locale].map((el, index) => (
            <li key={index} className={styled.about_us_element}>
              <p className={styled.icon}>
                <HeroNavArrow />
              </p>
              <p className={styled.about_us_text}>{el}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className={`${styled.about_us_facts_container}`}>
        <div className={`${styled.about_us_fact} ${styled.about_us_fact1}`}>
          <TitleNoStyles variant="p" styled={`${styled.about_us_fact_title}`}>
            {new Date().getMonth() > 4 ? years : years - 1} {t('years')}
          </TitleNoStyles>
          <p className={styled.about_us_fact_description}>{t('fact1')}</p>
        </div>
        <div className={`${styled.about_us_fact} ${styled.about_us_fact2}`}>
          <TitleNoStyles variant="p" styled={`${styled.about_us_fact_title}`}>
            1000 +
          </TitleNoStyles>
          <p className={styled.about_us_fact_description}>{t('fact2')} </p>
        </div>
        <div className={`${styled.about_us_fact} ${styled.about_us_fact3}`}>
          <TitleNoStyles variant="p" styled={`${styled.about_us_fact_title}`}>
            15000 +
          </TitleNoStyles>
          <p className={styled.about_us_fact_description}>{t('fact3')}</p>
        </div>
        <div className={`${styled.about_us_fact} ${styled.about_us_fact4}`}>
          <p className={styled.about_us_fact_description}>{t('fact4')}</p>
        </div>
      </div>
    </Container>
  );
};

export default About;
