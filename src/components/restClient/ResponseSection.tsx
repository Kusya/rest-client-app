import { useTranslations } from 'next-intl';
import { ResponseResult } from './RestClientWrapper';

interface ResponseSectionProps {
  response: ResponseResult | null;
}

export const ResponseSection = ({ response }: ResponseSectionProps) => {
  const t = useTranslations('RestFulClient');

  return (
    <div className="p-1">
      <h3 className="border-line border-b">{t('responseSectionTitle')}</h3>
      {response && <p>{`Status: ${response.status}`}</p>}
      <div className="h-[40vh] w-full overflow-y-auto">
        {response && (
          <pre aria-label="Response Field" className="w-full">
            {response.error || response.data}
          </pre>
        )}
      </div>
    </div>
  );
};
