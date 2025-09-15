import { prettify } from '@/utils/jsonPrettify';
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
  const [error, setError] = useState('');

  useEffect(() => {
    setResponse(propResponse);
  }, [propResponse]);

  const prettifyBody = () => {
    try {
      setResponse(prettify(responseJson));
      setError('');
    } catch (err) {
      setError('Invalid JSON: ' + (err as Error).message);
    }
  };
  return (
    <div className="p-1">
      <h1 className="border-line border-b">{t('responseSectionTitle')}</h1>
      <div className="flex">
        <a className="px-4" onClick={prettifyBody}>
          Prettify
        </a>
        <div className="px-4 text-red-400">{error}</div>
      </div>
      <textarea
        aria-label="Response Field"
        className="w-full"
        value={responseJson}
        readOnly
      ></textarea>
    </div>
  );
};
