'use server';

import type {
  RequestContent,
  RequestMetrics,
} from '@/components/types/requestContent';
import { createClient } from '@/utils/supabase/server';
export interface MakeRequestResult {
  metrics: RequestMetrics;
  data?: string;
}

export interface ResponseContent {
  status: string;
  error?: string;
  code?: string;
  text: string;
}
const addRecordInDatabase = async (
  metric: RequestMetrics,
  req: RequestContent,
  status: string
) => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const requestSize = req.body
      ? new TextEncoder().encode(req.body).length
      : 0;
    const insertPayload = {
      user_id: user.id,
      duration: Math.round(metric.durationMs),
      response_status_code: status,
      method: req.method,
      request_size: requestSize,
      response_size: metric.responseSize,
      error_details: metric.errorDetails,
      endpoint: req.url,
      request_headers: req.headers,
      request_body: req.body || null,
      request_query_params: Object.fromEntries(new URL(req.url).searchParams),
    };

    const { error } = await supabase
      .from('request_history')
      .insert([insertPayload]);

    if (error) {
      console.error('Error inserting request history:', error);
    }
  } else {
    console.warn('No authenticated user — skipping DB insert');
  }
};

const requestOptions = ({ method, headers, body }: RequestContent) => {
  const headersObj: Record<string, string> = {};
  headers.forEach((row) => {
    headersObj[row.key] = row.value;
  });
  const options: RequestInit = { method, headers: headersObj };
  if (body && method !== 'GET' && method !== 'HEAD') {
    options.body = body;
  }
  return options;
};

export async function makeRequest(
  req: RequestContent
  //params: Params,
  //searchParams: ReadonlyURLSearchParams
) {
  //): Promise<MakeRequestResult>
  console.log('makeRequest');
  const requestTimestamp = new Date().toISOString();
  const startTime = performance.now();

  const options = requestOptions(req);

  try {
    const res = await fetch(req.url, options);

    const endTime = performance.now();
    const durationMs = endTime - startTime;

    const contentType = res.headers.get('content-type') || '';
    const status = { code: res.status, text: res.statusText };

    const data = contentType.includes('application/json')
      ? JSON.stringify(await res.json(), null, 2)
      : await res.text();
    const responseSize = new TextEncoder().encode(data).length;

    const metrics: RequestMetrics = {
      request: req,
      requestTimestamp,
      responseSize,
      statusCode: res.status,
      durationMs,
      //todo: add request string like  /en/restful-client/GET/aHR0cHM6Ly9wb2tlYXBpLmNvL2FwaS92Mi9wb2tlbW9uP2xpbWl0PTEwMCZvZmZzZXQ9MQ%3D%3D/WwogIHsKICAgICJuYW1lIjogIml2eXNhdXIiCiAgICAidXJsIjogImh0dHBzOi8vcG9rZWFwaS5jby9hcGkvdjIvcG9rZW1vbi8yLyIKICB9LAogIHsKICAgICJuYW1lIjogIml2eXNhdXIiLAogICAgInVybCI6ICJodHRwczovL3Bva2VhcGkuY28vYXBpL3YyL3Bva2Vtb24vMi8iCiAgfQpd?Cache-Control=no-cache
    };

    addRecordInDatabase(metrics, req, status.code.toString());
    return { status, data };
  } catch (err) {
    const endTime = performance.now();
    const durationMs = endTime - startTime;
    const metrics: RequestMetrics = {
      request: req,
      requestTimestamp,
      statusCode: err.status,
      durationMs,
      errorDetails: err instanceof Error ? err.message : String(err),
      //todo: add request string like  /en/restful-client/GET/aHR0cHM6Ly9wb2tlYXBpLmNvL2FwaS92Mi9wb2tlbW9uP2xpbWl0PTEwMCZvZmZzZXQ9MQ%3D%3D/WwogIHsKICAgICJuYW1lIjogIml2eXNhdXIiCiAgICAidXJsIjogImh0dHBzOi8vcG9rZWFwaS5jby9hcGkvdjIvcG9rZW1vbi8yLyIKICB9LAogIHsKICAgICJuYW1lIjogIml2eXNhdXIiLAogICAgInVybCI6ICJodHRwczovL3Bva2VhcGkuY28vYXBpL3YyL3Bva2Vtb24vMi8iCiAgfQpd?Cache-Control=no-cache
    };

    addRecordInDatabase(metrics, req, err.code.toString());

    return {
      status: { code: 502, text: 'Bad Gateway' },
      error: err?.message || 'Unknown error',
    };
  }
}
