import { prettify } from '@/utils/jsonPrettify';
import { useTranslations } from 'next-intl';
import { ChangeEvent, useState } from 'react';

interface BodyEditorProps {
  requestBody: string;
  setRequestBody: (value: string) => void;
}

export const BodyEditor = ({
  requestBody,
  setRequestBody,
}: BodyEditorProps) => {
  const t = useTranslations('RestFulClient');
  const [generatedJson, setGeneratedJson] = useState(requestBody);
  const [error, setError] = useState('');
  const [rowNumber, setRowNumber] = useState(generatedJson.split('\n').length);
  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const bodyValue = e.target.value;
    setGeneratedJson(bodyValue);
    setRowNumber(bodyValue.split('\n').length);
    setRequestBody(bodyValue);
  };

  const prettifyBody = () => {
    try {
      setGeneratedJson(prettify(generatedJson));
      setError('');
    } catch (err) {
      setError(t('requestBody.InvalidJSON') + (err as Error).message);
    }
  };

  return (
    <div className="py-2">
      <div className="flex justify-between">
        <div className="px-4 text-red-400">{error}</div>
        <a className="no-link-decoration px-4" onClick={prettifyBody}>
          {t('requestBody.Prettify')}
        </a>
      </div>
      <pre className="flex">
        <div className="py-1 pr-6 pl-4 font-mono text-sm text-gray-400">
          {Array.from({ length: rowNumber }, (_, i) => i + 1).map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
        <textarea
          aria-label="Body"
          rows={rowNumber}
          name="requestBody"
          className="request-textarea"
          value={generatedJson}
          onChange={handleInputChange}
        />
      </pre>
    </div>
  );
};
