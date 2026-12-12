"use client";
import Image from "next/image";
import React, { useState } from "react";
import { useLocale } from "next-intl";
import styles from "./CollaborativeSuccessFoundation.module.scss";
function Card({ source }) {
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  return (
    <article className={`${styles.article} ${open && styles.article_open}`}>
      <Image
        src={source}
        alt={locale === 'ru' ? 'Фото сотрудничества' : 'Фото співпраці'}
        width={302}
        height={212}
        className={styles.image}
        onClick={() => setOpen(!open)}
      />
    </article>
  );
}

export default Card;
