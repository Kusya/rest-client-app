import { HeaderRow } from './header';

export type RequestContent = {
  url: string;
  method: string;
  headers: HeaderRow[];
  body?: string;
};

export interface RequestMetrics {
  request: RequestContent;
  requestTimestamp: string;
  responseSize?: number;
  statusCode?: number;
  durationMs: number;
  errorDetails?: string;
  fullRequestPath: string;
}
