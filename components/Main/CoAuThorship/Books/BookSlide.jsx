import Image from 'next/image';
import Link from '@/i18n/navigation';
import styles from './Books.module.scss';
import { useLocale, useTranslations } from 'next-intl';

const BookSlide = ({ book, toList }) => {
  const locale = useLocale();
  const t = useTranslations('Main.CoAuThorship');

  const link = toList ? '/products/guides-and-books/' : `/products/guides-and-books/${book.id}`;
  const bookTitle = book.name[locale] || '';
  const cover =
    locale === 'ru' && /технологии тренинга/i.test(bookTitle)
      ? '/assets/images/book2-ru.webp'
      : book.cover;
  return (
    <article className={styles.book_container}>
      <Image
        src={cover}
        width={240}
        height={240}
        alt={bookTitle}
        className={styles.img}
      />
      <p className={styles.book_text}>{bookTitle}</p>
      <Link href={link} className={styles.buy_button}>
        {t('buy_book_link')}
      </Link>
    </article>
  );
};

export default BookSlide;
