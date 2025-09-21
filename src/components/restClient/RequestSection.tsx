'use client';
import { RequestUrlInput } from '@/components/restClient/RequestUrlInput';
import { MethodSelect } from '@/components/restClient/MethodSelect';
import { RequestTabs } from '@/components/restClient/RequestTabs';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { HeaderRow } from '../types/header';
import { RequestContent } from '../types/requestContent';

interface RequestSectionProps {
  defaultValue?: RequestContent;
  onSend?: (request: RequestContent) => void;
}

export default function RequestSection({
  defaultValue,
  onSend,
}: RequestSectionProps) {
  const initialRequestHeaders = [{ key: 'Cache-Control', value: 'no-cache' }];
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState(defaultValue?.method || 'GET');
  const [requestUrl, setRequestUrl] = useState(defaultValue?.url || '');
  const [requestHeaders, setRequestHeaders] = useState<HeaderRow[]>(
    defaultValue?.headers || initialRequestHeaders
  );
  const [requestBody, setRequestBody] = useState(defaultValue?.body || '');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    //const newUrl = compoundEncodedUrl();
    const request: RequestContent = {
      method,
      url: requestUrl,
      headers: requestHeaders,
      body: requestBody,
    };
    onSend?.(request);
    //await router.push(newUrl);
  };

  useEffect(() => {
    if (defaultValue) {
      setMethod(defaultValue?.method);
      setRequestUrl(defaultValue?.url);
      setRequestHeaders(defaultValue?.headers);
      setRequestBody(defaultValue?.body || '');
    }
  }, [defaultValue]);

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
          <button
            aria-label="Send Button"
            type="submit"
            className="request-send-btn"
          >
            {t('sendBtn')}
          </button>
        </div>
        <RequestTabs
          requestHeaders={requestHeaders}
          setRequestHeaders={setRequestHeaders}
          requestBody={requestBody}
          setRequestBody={setRequestBody}
          request={defaultValue}
        />
      </form>
    </section>
  );
}
