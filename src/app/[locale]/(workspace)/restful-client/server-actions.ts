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

  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  const contentType = res.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    return JSON.stringify(await res.json(), null, 2);
  }
  return await res.text();
}
