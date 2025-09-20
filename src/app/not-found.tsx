'use client';

import { NextIntlClientProvider } from 'next-intl';
import NotFoundPage from './[locale]/not-found';
import enMessages from '../../messages/en.json';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <NextIntlClientProvider locale="en" messages={enMessages}>
          <NotFoundPage />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
