export type HistoryRow = {
  id: string;
  duration: number;
  response_status_code: number;
  timestamp: string;
  method: string;
  request_size: number;
  response_size: number;
  endpoint: string;
  request_headers: Record<string, string>;
  request_body: string;
  request_query_params: Record<string, string>;
  created_at: string;
  row_action: string;
};
