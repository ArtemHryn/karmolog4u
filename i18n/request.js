import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';
import { localeConfig } from './config';
import { typografMessages } from '@/helper/typograf';

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;

  if (!locale || !localeConfig.locales.includes(locale)) {
    notFound();
  }

  return {
    locale,
    messages: typografMessages((await import(`../messages/${locale}.json`)).default, locale),
  };
});
