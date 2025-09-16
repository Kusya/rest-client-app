'use server';

import { HeaderRow } from '@/components/types/header';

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

    const contentType = res.headers.get('content-type') || '';
    const status = { code: res.status, text: res.statusText };

    const data = contentType.includes('application/json')
      ? JSON.stringify(await res.json(), null, 2)
      : await res.text();

    return { status, data };
  } catch (err) {
    return {
      status: { code: 502, text: 'Bad Gateway' },
      error: err?.message || 'Unknown error',
    };
  }
}
