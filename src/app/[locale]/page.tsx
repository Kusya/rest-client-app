import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import Header from '../components/Header';

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params);

  setRequestLocale(locale);

  const t = useTranslations('HomePage');

  return (
    <div id="root">
      <Header />
      <main>
        <button>{t('button')}</button>
      </main>
      <footer>
        <input placeholder={t('inputPlaceholder')} />
      </footer>
    </div>
  );
}
