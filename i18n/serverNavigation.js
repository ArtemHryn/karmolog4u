import { getLocale } from 'next-intl/server';
import { redirect as navigationRedirect } from '@/i18n/navigation';

export async function localizedRedirect(href) {
  const locale = await getLocale();
  navigationRedirect({ href, locale });
}
