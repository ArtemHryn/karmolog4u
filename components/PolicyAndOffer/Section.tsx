import { cloneElement, isValidElement, ReactNode } from 'react';
import { useLocale } from 'next-intl';
import TitleNoStyles from '../Common/TitleNoStyles/TitleNoStyles';
import { typografText } from '@/helper/typograf';

import styles from './Section.module.scss';

interface SectionProps {
  clause: {
    title: string;
    list: ReactNode[];
  };
}

const Section = ({ clause }: SectionProps) => {
  const locale = useLocale();
  const formatNode = (node: ReactNode): ReactNode => {
    if (typeof node === 'string') return typografText(node, locale);
    if (Array.isArray(node)) return node.map(formatNode);
    if (isValidElement<{ children?: ReactNode }>(node) && node.props.children) {
      return cloneElement(node, undefined, formatNode(node.props.children));
    }
    return node;
  };

  return (
    <div className={styles.wrapper}>
      <TitleNoStyles variant="h2" styled={styles.title}>
        {typografText(clause.title, locale)}
      </TitleNoStyles>
      <ul className={styles.list}>
        {clause.list.map((c, i) => (
          <li key={i}>
            <p className={styles.text}>{formatNode(c)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Section;
