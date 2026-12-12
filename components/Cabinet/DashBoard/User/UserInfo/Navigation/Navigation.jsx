'use client';
import { usePathname } from '@/i18n/navigation';
import Link from '@/i18n/navigation';
import Products from './Icons/Products';
import Achievement from './Icons/Achievement';
import Education from './Icons/Education';
import Personal from './Icons/Personal';
import Support from './Icons/Support';
import styles from './Navigation.module.scss';
import Events from './Icons/Events';

const navList = [
  { name: 'Мої досягнення', icon: Achievement, link: '/cabinet/dashboard/user/achievement' },
  { name: 'Навчання', icon: Education, link: '/cabinet/dashboard/user/education' },
  { name: 'Продукти', icon: Products, link: '/cabinet/dashboard/user/products' },
  { name: 'Події', icon: Events, link: '/cabinet/dashboard/user/events' },
  { name: 'Особисті дані', icon: Personal, link: '/cabinet/dashboard/user/personal' },
  { name: 'Відділ турботи', icon: Support, link: '/cabinet/dashboard/user/support' },
];

const Navigation = ({ setShowMenu }) => {
  const pathName = usePathname();

  return (
    <ul className={styles.list}>
      {navList.map(({ name, icon: Icon, link }) => (
        <li key={link}>
          <Link
            href={link}
            className={`${styles.link} ${pathName.includes(link) ? styles.link_active : ''}`}
            onClick={() => setShowMenu && setShowMenu(false)}
          >
            <Icon styled={styles.icon} /> {name}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Navigation;
