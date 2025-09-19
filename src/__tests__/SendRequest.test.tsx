import { sendRequest } from '@/app/[locale]/(workspace)/restful-client/server-actions';
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  type MockedFunction,
} from 'vitest';
import type { RequestContent } from '@/components/types/requestContent';
import { createClient } from '@/utils/supabase/server';

vi.mock('@/utils/supabase/server', () => ({
  createClient: vi.fn(),
}));

const baseReq: RequestContent = {
  url: 'https://api.example.com/data?foo=bar',
  method: 'POST',
  headers: [{ key: 'Content-Type', value: 'application/json' }],
  body: '{"hello":"world"}',
};

function createMockResponse(
  status: number,
  statusText: string,
  headers: Record<string, string>,
  body: string | object,
  isJson: boolean
): Response {
  const headerMap = new Map<string, string>(Object.entries(headers));
  return {
    status,
    statusText,
    headers: {
      get: (key: string) => headerMap.get(key.toLowerCase()) ?? null,
    } as Headers,
    json: isJson ? async () => body : async () => ({}),
    text: !isJson ? async () => body as string : async () => '',
  } as unknown as Response;
}

describe('sendRequest', () => {
  let mockInsert: MockedFunction<() => Promise<{ error: Error | null }>>;
  let mockGetUser: MockedFunction<
    () => Promise<{ data: { user: { id: string } | null } }>
  >;
  let mockedFetch: MockedFunction<typeof fetch>;

  beforeEach(() => {
    vi.restoreAllMocks();

    mockInsert = vi.fn().mockResolvedValue({ error: null });
    mockGetUser = vi
      .fn()
      .mockResolvedValue({ data: { user: { id: 'user-123' } } });

    (createClient as MockedFunction<typeof createClient>).mockResolvedValue({
      auth: { getUser: mockGetUser },
      from: vi.fn().mockReturnValue({ insert: mockInsert }),
    } as unknown as Awaited<ReturnType<typeof createClient>>);

    mockedFetch = vi.fn() as MockedFunction<typeof fetch>;
    global.fetch = mockedFetch;
  });

  it('sends request and returns JSON data', async () => {
    mockedFetch.mockResolvedValueOnce(
      createMockResponse(
        200,
        'OK',
        { 'content-type': 'application/json' },
        { ok: true },
        true
      )
    );

    const result = await sendRequest(baseReq, '/path');

    expect(mockedFetch).toHaveBeenCalledWith(
      baseReq.url,
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: baseReq.body,
      })
    );
    expect(result.status).toEqual({ code: 200, text: 'OK' });
    expect(result.data).toContain('"ok": true');
  });

  it('sends request and returns text data', async () => {
    mockedFetch.mockResolvedValueOnce(
      createMockResponse(
        201,
        'Created',
        { 'content-type': 'text/plain' },
        'plain text',
        false
      )
    );

    const result = await sendRequest(baseReq, '/path');
    expect(result.data).toBe('plain text');
  });

  it('handles fetch error and logs metrics', async () => {
    interface CustomError extends Error {
      code: string;
      status?: number;
    }
    const error: CustomError = Object.assign(new Error('Network fail'), {
      code: '500',
    });

    mockedFetch.mockRejectedValueOnce(error);

    const result = await sendRequest(baseReq, '/path');
    expect(result.status).toEqual({ code: 502, text: 'Bad Gateway' });
    expect(result.error).toBe('Network fail');
  });

  it('throws if Supabase insert returns error', async () => {
    mockInsert.mockResolvedValueOnce({ error: new Error('DB fail') });
    mockedFetch.mockResolvedValueOnce(
      createMockResponse(
        200,
        'OK',
        { 'content-type': 'text/plain' },
        'ok',
        false
      )
    );
    const result = await sendRequest(baseReq, '/path');
    expect(result.error).toMatch(/Error inserting request history/);
  });

  it('throws if no authenticated user', async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null } });
    mockedFetch.mockResolvedValueOnce(
      createMockResponse(
        200,
        'OK',
        { 'content-type': 'text/plain' },
        'ok',
        false
      )
    );
    const result = await sendRequest(baseReq, '/path');
    expect(result.error).toMatch(/No authenticated user/);
  });
});
