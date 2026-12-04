import localFont from 'next/font/local';
import './globals.scss';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import SessionProviderWrapper from '@/components/Common/Providers/SessionProvider';

export const open_Sans = localFont({
  src: '../../public/fonts/OpenSans[wdth,wght].ttf',
  variable: '--font-open_sans',
  adjustFontFallback: false,
});
export const unbounded = localFont({
  src: '../../public/fonts/Unbounded[wght].ttf',
  variable: '--font-unbounded',
  adjustFontFallback: false,
});

export const inter = localFont({
  src: '../../public/fonts/Inter[opsz,wght].ttf',
  weight: '300 700',
  adjustFontFallback: false,
});

export default async function RootLayout({ children }) {
  const locale = await getLocale();
  const messages = await getMessages();
  // Show a 404 error if the user requests an unknown locale

  return (
    <html lang={locale}>
      <body className={open_Sans.className}>
        <NextIntlClientProvider messages={messages}>
          <SessionProviderWrapper>{children}</SessionProviderWrapper>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
