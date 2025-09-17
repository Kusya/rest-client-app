import { HeaderRow } from './header';

export type RequestContent = {
  url: string;
  method: string;
  headers: HeaderRow[];
  body?: string;
};

export interface RequestMetrics {
  requestTimestamp: string;
  requestMethod: string;
  endpoint: string;
  requestSize: number;
  responseSize?: number;
  statusCode?: number;
  durationMs: number;
  errorDetails?: string;
}
