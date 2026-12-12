'use client';

import { useParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import Link from '@/i18n/navigation';
import { useQuery } from '@tanstack/react-query';

import AccountLabel from './AccountLabel/AccountLabel';
import Logo from '../../../../Authentication/FormHeader/Logo';

import { fetchCourseDetailsForUser } from '@/helper/platform/fetchCourseDetailsForUser';

import styles from './CourseHeader.module.scss';
import { unbounded } from '../../../../../../app/[locale]/fonts';

const CourseHeader = ({ token }) => {
  const pathName = usePathname();
  const locale = useLocale();
  const { course_id } = useParams();

  const {
    data: course,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['course', course_id],
    queryFn: () => fetchCourseDetailsForUser(token, course_id),
  });

  const sections = {
    ssk: { style: styles.ssk, title: 'САМ СОБІ КАРМОЛОГ' },
    advanced: { style: styles.advanced, title: 'Поглиблений курс' },
    consulting: {
      style: styles.consulting,
      title:
        locale === 'ru'
          ? '<span>КОНСУЛЬТАНТСКИЙ</span> КУРС'
          : '<span>КОНСУЛЬТАНТСЬКИЙ</span> КУРС',
    },
  };

  const activeSection = Object.keys(sections).find(key => pathName.includes(key));

  const header = [styles.header, activeSection ? sections[activeSection].style : null]
    .filter(Boolean)
    .join(' ');

  const greeting = activeSection ? sections[activeSection].title : 'Курс';
  const availableTo = course?.purchaseInfo?.availableTo
    ? new Date(course?.purchaseInfo?.availableTo).toLocaleString(undefined, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : null;

  return (
    <header className={header}>
      <div className={styles.logo_wrapper}>
        <Link href={'/cabinet/dashboard/user/education'} className={styles.logo_link}>
          <Logo />
        </Link>
        <AccountLabel />
      </div>
      <div className={styles.greeting_wrapper}>
        <p
          className={`${styles.greeting} ${unbounded.className}`}
          dangerouslySetInnerHTML={{ __html: greeting }}
        />

        {!isLoading && (
          <p className={`${styles.date} ${unbounded.className}`}>
            {!!error && error?.message
              ? error.message
              : `Курс дійсний до ${!!availableTo && availableTo}`}
          </p>
        )}
      </div>
    </header>
  );
};

export default CourseHeader;
