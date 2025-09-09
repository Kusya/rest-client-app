import { useTranslations } from 'next-intl';

export const ResponseSection = () => {
  const t = useTranslations('RestFullClient');

  return (
    <div className="p-1">
      <h1 className="border-line border-b">{t('responseSectionTitle')}</h1>
    </div>
  );
};
