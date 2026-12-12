'use client';
import Link from '@/i18n/navigation';
import { usePathname } from '@/i18n/navigation';
import { useLocale } from 'next-intl';

import { matrixLinks } from '@/helper/calculator/buttonsList';

import styles from './MoreCalculators.module.scss';

const ButtonsList = ({ date, name }) => {
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <ul className={styles.links_list}>
      {matrixLinks.map((links, index) =>
        links.href === pathname ? null : (
          <li key={index}>
            <Link
              href={
                !links.useDate && date
                  ? `${links.href}?${name ? `name=${name}&` : ''}date=${date}`
                  : links.href
              }
              className={styles.links}
            >
              {links.name[locale]}
            </Link>
          </li>
        )
      )}
    </ul>
  );
};

export default ButtonsList;
