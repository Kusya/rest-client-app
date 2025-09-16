//import { prettify } from '@/utils/jsonPrettify';
import { useTranslations } from 'next-intl';
import { ResponseResult } from './RestClientWrapper';

interface ResponseSectionProps {
  response: ResponseResult | null;
}

export const ResponseSection = ({ response }: ResponseSectionProps) => {
  const t = useTranslations('RestFulClient');

  // const [responseJson, setResponse] = useState('');
  // const [error, setError] = useState('');

  // useEffect(() => {
  //   setResponse(propResponse);
  // }, [propResponse]);
  // const prettifyBody = () => {
  //   try {
  //     setResponse(prettify(responseJson));
  //     setError('');
  //   } catch (err) {
  //     setError('Invalid JSON: ' + (err as Error).message);
  //   }
  // };
  return (
    <div className="p-1">
      {/* <h1 className="border-card-line border-b">{t('responseSectionTitle')}</h1>
      <div className="flex justify-between">
        <div className="px-4 text-red-400">{error}</div>
        <a className="no-link-decoration px-4" onClick={prettifyBody}>
          Prettify
        </a>
      </div>
      <textarea
        aria-label="Response Field"
        className="w-full"
        value={responseJson}
        readOnly
      ></textarea> */}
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
