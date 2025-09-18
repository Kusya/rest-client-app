'use client';
import { ResponseSection } from '@/components/restClient/ResponseSection';
import RequestSection from '@/components/restClient/RequestSection';
import { decodeUrlBase64 } from '@/utils/decodeUrlBase64';
import { useParams, usePathname, useSearchParams } from 'next/navigation';

import { useCallback, useEffect, useState } from 'react';
import { RequestContent } from '../types/requestContent';
import { HeaderRow } from '../types/header';
import { makeRequest } from '@/app/[locale]/(workspace)/restful-client/server-actions';
import { Variable } from '../variables/VariablesEditor';

export type ResponseResult = {
  status: { code: number; text: string };
  data?: string;
  error?: string;
};

export const RestClientWrapper = () => {
  const params = useParams();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [startRequest, setStartRequest] = useState<RequestContent | undefined>(
    undefined
  );
  const [response, setResponse] = useState<ResponseResult | null>(null);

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

  const handleSubmit = async (req?: RequestContent) => {
    try {
      const request = req || startRequest || null;
      if (request) {
        const fullPath = `${pathname}${
          searchParams.toString() ? `?${searchParams.toString()}` : ''
        }`;
        const variables = JSON.parse(
          localStorage.getItem('variables') || ''
        ) as Variable;
        const res = await makeRequest(request, fullPath, variables);
        setResponse(res);
      }
    } catch (err) {
      const res: ResponseResult = {
        status: { code: 502, text: 'Bad Gateway' },
        error: err?.message || 'Unknown error',
      };
      setResponse(res);
    }
  };

  return (
    <>
      <RequestSection
        callParentFetch={handleSubmit}
        defaultValue={startRequest}
      />
      <ResponseSection response={response} />
    </>
  );
};
