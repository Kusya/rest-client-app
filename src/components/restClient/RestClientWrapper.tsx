'use client';
import { ResponseSection } from '@/components/restClient/ResponseSection';
import RequestSection from '@/components/restClient/RequestSection';
import { decodeUrlBase64 } from '@/utils/decodeUrlBase64';
import { useParams, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useState } from 'react';
import { RequestContent } from '../types/requestContent';
import { HeaderRow } from '../types/header';
import { sendRequest } from '@/app/[locale]/(workspace)/restful-client/server-actions';
import { Variables } from '../variables/VariablesEditor';
import toast from 'react-hot-toast';

export type ResponseResult = {
  status: { code: number; text: string };
  data?: string;
  error?: string;
};

export default function RestClientWrapper() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [startRequest, setStartRequest] = useState<RequestContent | undefined>(
    undefined
  );
  const [response, setResponse] = useState<ResponseResult | null>(null);

  const t = useTranslations('RestFulClient');

  const getHeadersQuery = (requestHeaders: HeaderRow[]) => {
    const query = new URLSearchParams();
    requestHeaders.forEach((header: HeaderRow) => {
      query.set(header.key, header.value);
    });
    return query;
  };

  const compoundEncodedUrl = (req: RequestContent) => {
    const encodedUrl = encodeURIComponent(btoa(req.url));
    const encodedBody = req.body
      ? `/${encodeURIComponent(btoa(req.body))}`
      : '';
    const query = getHeadersQuery(req.headers);

    return `/restful-client/${req.method}/${encodedUrl}${encodedBody}${
      query.toString() ? `?${query.toString()}` : ''
    }`;
  };
  const getHeadersFromSearchParams = useCallback(() => {
    if (searchParams.size > 0) {
      const headersObj: HeaderRow[] = [];
      searchParams.forEach((value, key) => {
        const header: HeaderRow = {
          key: key,
          value: value,
        };
        headersObj.push(header);
      });
      return headersObj;
    }
    return [];
  }, [searchParams]);

  const decodeAndSetRequestPartsFromParams = useCallback(() => {
    if (params.slug) {
      const slugArray = Array.isArray(params.slug)
        ? params.slug
        : [params.slug];
      const req: RequestContent = {
        method: slugArray[0],
        url: decodeUrlBase64(slugArray[1], 'url'),
        body: decodeUrlBase64(slugArray[2], 'body'),
        headers: getHeadersFromSearchParams(),
      };
      setStartRequest(req);
    }
  }, [params, getHeadersFromSearchParams]);

  useEffect(() => {
    decodeAndSetRequestPartsFromParams();
  }, [decodeAndSetRequestPartsFromParams]);

  const handleSend = async (request: RequestContent) => {
    let variables: Variables = {};
    try {
      const raw = localStorage.getItem('variables');
      if (raw) variables = JSON.parse(raw);
    } catch (err) {
      variables = {};
      toast.error(err.message || t('errors.variableError'));
    }

    try {
      const request1 = request || startRequest || null;
      if (request1) {
        const newUrl = compoundEncodedUrl(request1);
        window.history.replaceState(null, '', newUrl);
        const res = await sendRequest(request, newUrl, variables);
        setResponse(res);
        if (res.error) {
          toast.error(res.error);
        }
      }
    } catch (err) {
      setResponse({
        status: { code: 502, text: 'Bad Gateway' },
        error: err?.message || t('errors.unknown'),
      });
      toast.error(err.message || t('errors.unknown'));
    }
  };

  return (
    <div className="bg-card border-card-line h-full w-full border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('restClient')}</h1>
      <RequestSection defaultValue={startRequest} onSend={handleSend} />
      <ResponseSection response={response} />
    </div>
  );
}
