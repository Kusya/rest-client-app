import { useTranslations } from 'next-intl';
import { ChangeEvent, useState } from 'react';

export const BodyEditor = () => {
  const t = useTranslations('RestFulClient');
  const [generatedJson, setGeneratedJson] = useState('');
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGeneratedJson(e.target.value);
  };

  return (
    <div className="p-1">
      <h1>{t('requestBodyTitle')}</h1>
      <input value={generatedJson} onChange={handleInputChange}></input>
    </div>
  );
};
