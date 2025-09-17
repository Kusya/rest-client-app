import { useTranslations } from 'next-intl';
import { ResponseResult } from './RestClientWrapper';

interface ResponseSectionProps {
  response: ResponseResult | null;
}

export const ResponseSection = ({ response }: ResponseSectionProps) => {
  const t = useTranslations('RestFulClient');

  return (
    <div className="p-1">
      <h3 className="border-card-line border-b">{t('responseSectionTitle')}</h3>
      {response && (
        <p
          className={`my-2 w-fit rounded-sm px-2 ${response.status.code < 300 ? 'bg-green-800/50' : 'bg-red-800/50'} uppercase`}
        >{`${response.status.code} ${response.status.text}`}</p>
      )}
      <div className="">
        {response && (
          <pre
            aria-label="Response Field"
            className="bg-menu h-[40vh] w-full overflow-y-auto p-3"
          >
            {response.data || response.error}
          </pre>
        )}
      </div>
    </div>
  );
};
