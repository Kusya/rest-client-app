'use client';
import { RequestUrlInput } from '@/components/restClient/RequestUrlInput';
import { MethodSelect } from '@/components/restClient/MethodSelect';
import { RequestTabs } from '@/components/restClient/RequestTabs';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HeaderRow } from './RequestHeaders';

export default function RequestSection() {
  const initialRequestHeaders = [{ key: 'Cache-Control', value: 'no-cache' }];
  const t = useTranslations('RestFullClient');
  const [method, setMethod] = useState('GET');
  const [requestUrl, setRequestUrl] = useState('');
  const [requestHeaders, setRequestHeaders] = useState<HeaderRow[]>(
    initialRequestHeaders
  );
  const [requestBody, setRequestBody] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    //consol.log must be remove after implement request function
    console.log({
      method: method,
      requestUrl: requestUrl,
      requestHeaders: requestHeaders,
      requestBody: JSON.stringify(requestBody),
    });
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
