'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper';
import { useLocale } from 'next-intl';
import { useState } from 'react';
import BookSlide from './BookSlide';
import SliderArrow from '@/components/Common/Icons/SliderArrow';

import styles from './Books.module.scss';
import ProductsLoading from '../../../Products/ProductsLoading/ProductsLoading';
import { useQuery } from '@tanstack/react-query';
import { base_url, BOOKS } from '../../../../helper/consts';

const getGuidesAndBooksList = async () => {
  const res = await fetch(`${base_url}/products/guides-and-books/get-all`);
  if (!res.ok) {
    throw new Error('Failed to fetch books list');
  }
  return res.json();
};

export const booksTemplate = [
  {
    id: 1,
    cover: '/assets/images/book1.webp',
    name: {
      uk: '"Філософія 22 енергій світостворення"',
      ru: '"Философия 22 энергий миротворчества"',
    },
    link: 'https://karmolog4u.vercel.app/products/guides-and-books/2',
  },
  {
    id: 2,
    cover: '/assets/images/book2.webp',
    name: {
      uk: '"Технології тренінгу: улюблений  “складний” учасник"',
      ru: '"Технологии тренинга: любимый "сложный" участник"',
    },
    link: 'https://karmolog4u.vercel.app/products/guides-and-books/3',
  },
];

const Books = () => {
  const locale = useLocale();
  const [swiper, setSwiper] = useState(null);
  const [navigationState, setNavigationState] = useState({ isBeginning: true, isEnd: false });

  const updateNavigationState = instance => {
    setNavigationState({ isBeginning: instance.isBeginning, isEnd: instance.isEnd });
  };

  const pagination = {
    el: `.${styles.pagination_container}`,
    clickable: true,
    renderBullet: function (index, className) {
      return `<span class="${className} ${styles.pagination}"></span>`;
    },
  };

  const {
    data: books,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['guidesAndBooks'],
    queryFn: getGuidesAndBooksList,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    select: data => data.filter(b => b.category === BOOKS),
  });

  if (isLoading) return <ProductsLoading />;

  if (isError) return <div>Помилка Завантаження</div>;

  const sliderBooks = !!books && books.length !== 0 ? books : booksTemplate;

  return (
    <div className={styles.books_wrapper}>
      <Swiper
        modules={[Pagination]}
        onSwiper={instance => {
          setSwiper(instance);
          updateNavigationState(instance);
        }}
        onSlideChange={updateNavigationState}
        onBreakpoint={updateNavigationState}
        spaceBetween={24}
        pagination={pagination}
        className={styles.swiper}
        breakpoints={{
          360: {
            slidesPerView: 1,
            slidesPerGroup: 1,
            centeredSlides: true,
          },
          768: {
            slidesPerView: 2,
            slidesPerGroup: 2,
            centeredSlides: false,
          },
        }}
      >
        {sliderBooks.map(book => (
          <SwiperSlide key={book.id}>
            <BookSlide book={book} toList={!(!!books && books.length !== 0)} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.navigation_button}
          aria-label={locale === 'ru' ? 'Предыдущие книги' : 'Попередні книги'}
          disabled={!swiper || navigationState.isBeginning}
          onClick={() => swiper?.slidePrev()}
        >
          <SliderArrow styled={styles.navigation_arrow_prev} />
        </button>
        <div className={styles.pagination_container} />
        <button
          type="button"
          className={styles.navigation_button}
          aria-label={locale === 'ru' ? 'Следующие книги' : 'Наступні книги'}
          disabled={!swiper || navigationState.isEnd}
          onClick={() => swiper?.slideNext()}
        >
          <SliderArrow styled={styles.navigation_arrow} />
        </button>
      </div>
    </div>
  );
};

export default Books;
