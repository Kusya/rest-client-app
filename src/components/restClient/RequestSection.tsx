'use client';
import { RequestUrlInput } from '@/components/restClient/RequestUrlInput';
import { MethodSelect } from '@/components/restClient/MethodSelect';
import { RequestTabs } from '@/components/restClient/RequestTabs';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HeaderRow } from './RequestHeaders';
import { useRouter } from 'next/navigation';

export default function RequestSection() {
  const initialRequestHeaders = [{ key: 'Cache-Control', value: 'no-cache' }];
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState('GET');
  const [requestUrl, setRequestUrl] = useState('');
  const [requestHeaders, setRequestHeaders] = useState<HeaderRow[]>(
    initialRequestHeaders
  );
  const [requestBody, setRequestBody] = useState('');
  const router = useRouter();

  const getHeadersQuery = () => {
    const query = new URLSearchParams();
    requestHeaders.forEach((header: HeaderRow) => {
      query.set(header.key, header.value);
    });
    return query;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const encodedUrl = encodeURIComponent(btoa(requestUrl));
    const encodedBody = requestBody
      ? `/${encodeURIComponent(btoa(requestBody))}`
      : '';
    const query = getHeadersQuery();

    const newUrl = `/restful-client/${method}/${encodedUrl}${encodedBody}${
      query.toString() ? `?${query.toString()}` : ''
    }`;
    router.push(newUrl);

    // todo: trigger fetch method on parent component
  };

  return (
    <section>
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col items-center"
      >
        <div className="flex w-full items-center">
          <MethodSelect sendMethodUp={setMethod} defaultValue={method} />
          <RequestUrlInput
            requestUrl={requestUrl}
            sendRequestUrlUp={setRequestUrl}
          />
          <button type="submit" className="request-send-btn">
            {t('sendBtn')}
          </button>
        </div>
        <RequestTabs
          requestHeaders={requestHeaders}
          setRequestHeaders={setRequestHeaders}
          requestBody={requestBody}
          setRequestBody={setRequestBody}
        />
      </form>
    </section>
  );
}
