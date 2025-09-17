'use client';
import { ResponseSection } from '@/components/restClient/ResponseSection';
import RequestSection from '@/components/restClient/RequestSection';
import { decodeUrlBase64 } from '@/utils/decodeUrlBase64';
import { useParams, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { RequestContent } from '../types/requestContent';
import { HeaderRow } from '../types/header';
import { makeRequest } from '@/app/[locale]/(workspace)/restful-client/server-actions';

export type ResponseResult = {
  status: { code: number; text: string };
  data?: string;
  error?: string;
};

export const RestClientWrapper = () => {
  const params = useParams();
  const searchParams = useSearchParams();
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

  useEffect(() => {
    if (startRequest) {
      handleSubmit(startRequest);
    }
  }, [params, searchParams, startRequest]);

  const handleSubmit = async (req: RequestContent) => {
    try {
      if (req) {
        const res = await makeRequest({
          url: req.url,
          method: req.method,
          headers: req.headers,
          body: req.body,
        });
        setResponse(res);
      }
    } catch (err: unknown) {
      console.error(`ERROR: ${err}`);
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
