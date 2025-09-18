'use server';

import type {
  RequestContent,
  RequestMetrics,
} from '@/components/types/requestContent';
import { Variable } from '@/components/variables/VariablesEditor';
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
  status: string,
  variables: Variable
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
      endpoint: metric.fullRequestPath,
      request_headers: req.headers,
      request_body: req.body || null,
      request_query_params: Object.fromEntries(
        new URL(applyVariables(req.url, variables)).searchParams
      ),
    };

    const { error } = await supabase
      .from('request_history')
      .insert([insertPayload]);

    if (error) {
      throw Error('Error inserting request history:', error);
    }
  } else {
    throw Error('No authenticated user — skipping DB insert');
  }
};

const requestOptions = (
  { method, headers, body }: RequestContent,
  variables: Variable
) => {
  const headersObj: Record<string, string> = {};
  headers.forEach((row) => {
    headersObj[applyVariables(row.key, variables)] = applyVariables(
      row.value,
      variables
    );
  });
  const options: RequestInit = { method, headers: headersObj };
  if (body && method !== 'GET' && method !== 'HEAD') {
    options.body = applyVariables(body, variables);
  }
  return options;
};

export async function makeRequest(
  req: RequestContent,
  path: string,
  variables: Variable
) {
  //): Promise<MakeRequestResult>
  const url = applyVariables(req.url, variables);
  const requestTimestamp = new Date().toISOString();
  const startTime = performance.now();
  const options = requestOptions(req, variables);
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
      request: req,
      requestTimestamp,
      responseSize,
      statusCode: res.status,
      durationMs,
      fullRequestPath: path.toString(),
    };

    addRecordInDatabase(metrics, req, status.code.toString(), variables);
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
      fullRequestPath: path.toString(),
    };

    addRecordInDatabase(metrics, req, err.code.toString(), variables);

    return {
      status: { code: 502, text: 'Bad Gateway' },
      error: err?.message || 'Unknown error',
    };
  }
}
