import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import MainContent from '../components/MainContent';

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params);

  setRequestLocale(locale);

  return <MainContent />;
}
