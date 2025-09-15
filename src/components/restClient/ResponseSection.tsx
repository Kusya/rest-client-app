import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

interface ResponseSectionProps {
  response: string;
}

export const ResponseSection = ({
  response: propResponse,
}: ResponseSectionProps) => {
  const t = useTranslations('RestFulClient');
  const [responseJson, setResponse] = useState('');

  useEffect(() => {
    setResponse(propResponse);
  }, [propResponse]);

  return (
    <div className="p-1">
      <h1 className="border-line border-b">{t('responseSectionTitle')}</h1>
      <textarea
        aria-label="Response Field"
        className="w-full"
        value={responseJson}
        readOnly
      ></textarea>
    </div>
  );
};
