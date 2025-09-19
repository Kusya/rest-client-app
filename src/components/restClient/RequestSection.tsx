'use client';
import { RequestUrlInput } from '@/components/restClient/RequestUrlInput';
import { MethodSelect } from '@/components/restClient/MethodSelect';
import { RequestTabs } from '@/components/restClient/RequestTabs';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { HeaderRow } from '../types/header';
import { RequestContent } from '../types/requestContent';
import { applyVariablesOnCLient } from '@/utils/applyVariablesOnClient';

interface RequestSectionProps {
  callParentFetch: (request: RequestContent) => void;
  defaultValue?: RequestContent;
}

export default function RequestSection({
  callParentFetch,
  defaultValue,
}: RequestSectionProps) {
  const initialRequestHeaders = [{ key: 'Cache-Control', value: 'no-cache' }];
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState(defaultValue?.method || 'GET');
  const [requestUrl, setRequestUrl] = useState(defaultValue?.url || '');
  const [requestHeaders, setRequestHeaders] = useState<HeaderRow[]>(
    defaultValue?.headers || initialRequestHeaders
  );
  const [requestBody, setRequestBody] = useState(defaultValue?.body || '');
  const router = useRouter();

  const getHeadersQuery = () => {
    const query = new URLSearchParams();
    requestHeaders.forEach((header: HeaderRow) => {
      query.set(header.key, header.value);
    });
    return query;
  };

  const compoundEncodedUrl = () => {
    const encodedUrl = encodeURIComponent(btoa(requestUrl));
    const encodedBody = requestBody
      ? `/${encodeURIComponent(btoa(requestBody))}`
      : '';
    const query = getHeadersQuery();

    return `/restful-client/${method}/${encodedUrl}${encodedBody}${
      query.toString() ? `?${query.toString()}` : ''
    }`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newUrl = compoundEncodedUrl();
    router.push(newUrl);

    const req: RequestContent = {
      method: method,
      url: applyVariablesOnCLient(requestUrl),
      headers: requestHeaders.map(({ key, value }) => ({
        key: applyVariablesOnCLient(key),
        value: applyVariablesOnCLient(value),
      })),
      body: applyVariablesOnCLient(requestBody),
    };
    callParentFetch(req);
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
