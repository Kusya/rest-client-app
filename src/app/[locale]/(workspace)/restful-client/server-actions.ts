'use server';

import { HeaderRow } from '@/components/types/header';
import type { RequestMetrics } from '@/components/types/requestContent';

export interface MakeRequestResult {
  metrics: RequestMetrics;
  data?: string;
}

export async function makeRequest({
  url,
  method,
  headers,
  body,
}: {
  url: string;
  method: string;
  headers: HeaderRow[];
  body?: string;
}) {
  //): Promise<MakeRequestResult>
  const requestTimestamp = new Date().toISOString();
  const startTime = performance.now();

  const requestSize = body ? new TextEncoder().encode(body).length : 0;

  const headersObj: Record<string, string> = {};
  headers.forEach((row) => {
    headersObj[row.key] = row.value;
  });
  const options: RequestInit = { method, headers: headersObj };
  if (body && method !== 'GET' && method !== 'HEAD') {
    options.body = body;
  }

  try {
    const res = await fetch(url, options);

    const endTime = performance.now();
    const durationMs = endTime - startTime;

    const contentType = res.headers.get('content-type') || '';
    const status = { code: res.status, text: res.statusText };

    const data = contentType.includes('application/json')
      ? JSON.stringify(await res.json(), null, 2)
      : await res.text();
    const responseSize = new TextEncoder().encode(data).length;

    const metrics: RequestMetrics = {
      requestTimestamp,
      requestMethod: method,
      endpoint: url,
      requestSize,
      responseSize,
      statusCode: res.status,
      durationMs,
    };
    //todo: change to sending to database
    console.log(metrics);

    return { status, data };
  } catch (err) {
    const endTime = performance.now();
    const durationMs = endTime - startTime;

    const metrics: RequestMetrics = {
      requestTimestamp,
      requestMethod: method,
      endpoint: url,
      requestSize,
      durationMs,
      errorDetails: err instanceof Error ? err.message : String(err),
    };
    //todo: change to sending to database
    console.log(metrics);

    return {
      status: { code: 502, text: 'Bad Gateway' },
      error: err?.message || 'Unknown error',
    };
  }
}
