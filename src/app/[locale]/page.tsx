import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('MainPage');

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
