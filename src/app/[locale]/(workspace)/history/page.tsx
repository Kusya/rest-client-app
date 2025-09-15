import { useTranslations } from 'next-intl';

export default function Page() {
  const t = useTranslations('History');
  return (
    <div className="bg-card border-card-line w-full border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('title')}</h1>
    </div>
  );
}
