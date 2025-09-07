import { useTranslations } from 'next-intl';

export const GeneratedCode = () => {
  const t = useTranslations('RestFulClient');
  const generatedCode = '';

  return (
    <div className="p-1">
      <h1>{t('codeTitle')}</h1>
      <p>{generatedCode}</p>
    </div>
  );
};
