'use client';
import { usePathname } from '@/i18n/navigation';
import { redirect } from '@/i18n/navigation';
import { useLocale } from 'next-intl';

const ErrorHandler = () => {
  const pathname = usePathname();
  const locale = useLocale();
  redirect({ href: pathname, locale });
};

export default ErrorHandler;
