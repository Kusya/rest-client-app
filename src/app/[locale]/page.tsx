import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params);

  setRequestLocale(locale);

  const t = useTranslations('HomePage');

  return (
    <div id="root">
      <header>{t('headerTitle')}</header>
      <main>
        <button>{t('button')}</button>
      </main>
      <footer>
        <input placeholder={t('inputPlaceholder')} />
      </footer>
    </div>
  );
}
