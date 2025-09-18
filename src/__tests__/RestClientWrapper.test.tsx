import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../messages/en.json';
import { RestClientWrapper } from '@/components/restClient/RestClientWrapper';
import { makeRequest } from '@/app/[locale]/(workspace)/restful-client/server-actions';

vi.mock('@/app/[locale]/(workspace)/restful-client/server-actions', () => ({
  makeRequest: vi
    .fn()
    .mockResolvedValue({ status: { code: 200 }, data: 'result' }),
}));

const stableParams = {
  slug: [
    'GET',
    encodeURIComponent(btoa('https://example.com')),
    encodeURIComponent(btoa('{"foo":"bar"}')),
  ],
};
const stableSearchParams = new URLSearchParams({
  'Content-Type': 'application/json',
  Authorization: 'Bearer token',
});

vi.mock('next/navigation', () => ({
  useParams: () => stableParams,
  useSearchParams: () => stableSearchParams,
  usePathname: vi.fn().mockReturnValue('/test-path/GET'),
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

describe('RestClientWrapper integration tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('decode params and call makeRequest onMount', async () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <RestClientWrapper />
      </NextIntlClientProvider>
    );
    screen.getByText('Send').click();
    await waitFor(() => {
      expect(makeRequest).toHaveBeenCalledWith(
        {
          url: 'https://example.com',
          method: 'GET',
          headers: [
            { key: 'Content-Type', value: 'application/json' },
            { key: 'Authorization', value: 'Bearer token' },
          ],
          body: '{"foo":"bar"}',
        },
        '/test-path/GET?Content-Type=application%2Fjson&Authorization=Bearer+token'
      );
    });

    const response = await screen.findByLabelText('Response Field');

    expect(response).toHaveTextContent('result');
  });

  test('renew response while triggering callParentFetch', async () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <RestClientWrapper />
      </NextIntlClientProvider>
    );

    screen.getByText('Send').click();

    await waitFor(() => {
      expect(makeRequest).toHaveBeenCalledTimes(1);
    });
  });
});
