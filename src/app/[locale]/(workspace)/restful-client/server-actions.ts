'use server';

import type {
  RequestContent,
  RequestMetrics,
} from '@/components/types/requestContent';
import { Variables } from '@/components/variables/VariablesEditor';
import { applyVariables } from '@/utils/applyVariables';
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
    try {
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
        row_action: metric.fullRequestPath,
      };

      const { error } = await supabase
        .from('request_history')
        .insert([insertPayload]);

      if (error) {
        return 'Error inserting request history:' + error.message;
      }
      return 'ok';
    } catch (err) {
      return err instanceof Error ? err.message : 'Unknown error';
    }
  } else {
    return 'No authenticated user — skipping DB insert';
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

export async function sendRequest(
  reqRaw: RequestContent,
  path: string,
  variables: Variables
) {
  let req;
  try {
    req = {
      url: applyVariables(reqRaw.url, variables),
      method: reqRaw.method,
      headers: reqRaw.headers.map(({ key, value }) => ({
        key: applyVariables(key, variables),
        value: applyVariables(value, variables),
      })),
      body: reqRaw.body ? applyVariables(reqRaw.body, variables) : undefined,
    };
  } catch (err) {
    return {
      status: { code: 502, text: 'Bad Gateway' },
      error: err.toString(),
    };
  }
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
      fullRequestPath: path.toString(),
    };

    const dbResult = await addRecordInDatabase(
      metrics,
      req,
      status.code.toString()
    );

    let errorToShow = '';
    if (dbResult !== 'ok') {
      errorToShow = dbResult;
    }

    return { status, data, error: errorToShow };
  } catch (err) {
    const endTime = performance.now();
    const durationMs = endTime - startTime;
    const metrics: RequestMetrics = {
      request: req,
      requestTimestamp,
      statusCode: err.status,
      durationMs,
      errorDetails: err instanceof Error ? err.message : String(err),
      fullRequestPath: path.toString(),
    };

    const dbResult = await addRecordInDatabase(
      metrics,
      req,
      String((err as { code?: unknown }).code ?? '')
    );
    let errorToShow = err instanceof Error ? err.message : 'Unknown error';
    if (dbResult !== 'ok') {
      errorToShow = dbResult;
    }
    return {
      status: { code: 502, text: 'Bad Gateway' },
      error: errorToShow,
    };
  }
}
