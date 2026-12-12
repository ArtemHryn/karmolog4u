'use client';

import Link from '@/i18n/navigation';
import { useParams } from 'next/navigation';
import { usePathname } from '@/i18n/navigation';
import { useSession } from 'next-auth/react';
import { CourseInfoHeaderWithChatProps } from '@/types/ssk_course';
import LiteratureList from './Icons/LiteratureList';
import Support from './Icons/Support';
import Certificate from './Icons/Certificate';
import { SSK_INDEPENDENT, SSK_WITH_CURATOR } from '@/helper/consts';
import { open_Sans } from '@/app/[locale]/layout';

import styles from './CourseInfoHeaderButtons.module.scss';
import { useCertDownloading } from '@/hooks/useCertDownloading';

const CourseInfoHeaderButtons = ({ type, completed, chat }: CourseInfoHeaderWithChatProps) => {
  const pathName = usePathname();
  const { data: token } = useSession();
  const params = useParams();

  const { downloadCert, isPending } = useCertDownloading({
    token: token?.accessToken || '',
    user: `${token?.user.name || 'unknown'}_${token?.user.lastName || 'unknown'}`,
    id: params.course_id as string,
  });

  const getLiteratureLink = () => {
    const splittedPathName = pathName.split('/');
    if (splittedPathName.pop() === 'literature') return pathName;
    return `${pathName}/literature`;
  };

  return (
    <ul className={styles.list}>
      <li className={styles.list_item}>
        <Link
          href={getLiteratureLink()}
          className={`${styles.link} ${
            pathName.split('/').pop() === 'literature' ? styles.active : ''
          }`}
        >
          <LiteratureList /> Матеріали
        </Link>
      </li>
      <li className={styles.list_item}>
        <Link href={'/cabinet/dashboard/user/support'} className={`${styles.link}`}>
          <Support /> Відділ турботи
        </Link>
      </li>
      <li className={styles.full_width}>
        <button
          onClick={downloadCert}
          disabled={!completed || isPending}
          className={`${styles.link} ${open_Sans.className}`}
        >
          <Certificate /> Отримати сертифікат
        </button>
      </li>
      {type !== SSK_INDEPENDENT && (
        <li className={styles.full_width}>
          <Link
            href={chat ? chat : '#'}
            className={`${styles.link}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            Чат з {type === SSK_WITH_CURATOR ? 'куратором' : 'Сергієм'}
          </Link>
        </li>
      )}
    </ul>
  );
};

export default CourseInfoHeaderButtons;
