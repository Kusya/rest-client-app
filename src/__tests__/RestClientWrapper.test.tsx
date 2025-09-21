import { describe, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../messages/en.json';
import RestClientWrapper from '@/components/restClient/RestClientWrapper';
import { sendRequest } from '@/app/[locale]/(workspace)/restful-client/server-actions';
import { AuthProvider } from '@/context/AuthContext';
import { Session } from '@supabase/supabase-js';

const mockSession: Session = {
  access_token: 'mock-access-token',
  refresh_token: 'mock-refresh-token',
  expires_in: 3600,
  token_type: 'bearer',
  user: {
    id: 'mock-user-id',
    email: 'mock@example.com',
    aud: 'authenticated',
    role: 'authenticated',
    created_at: '2023-01-01T00:00:00.000Z',
    updated_at: '2023-01-01T00:00:00.000Z',
    email_confirmed_at: '2023-01-0100:00:00.000z',
    phone: '',
    phone_confirmed_at: '`',
    last_sign_in_at: '2023-01-01T00:00:00.0002',
    app_metadata: {
      provider: 'email',
      providers: ['email'],
    },
    user_metadata: {},
    identities: [],
  },
};

vi.mock('@/app/[locale]/(workspace)/restful-client/server-actions', () => ({
  sendRequest: vi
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

vi.mock('next/navigation', async (importOriginal) => {
  const original = await importOriginal<typeof import('next/navigation')>();
  return {
    ...original,
    useParams: () => stableParams,
    useSearchParams: () => stableSearchParams,
    usePathname: vi.fn().mockReturnValue('/test-path/GET'),
    useRouter: () => ({
      push: vi.fn(),
      replace: vi.fn(),
      refresh: vi.fn(),
      prefetch: vi.fn(),
    }),
    redirect: vi.fn(),
    permanentRedirect: vi.fn(),
  };
});

describe('RestClientWrapper integration tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it('decodes params and calls sendRequest when clicking Send', async () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <AuthProvider initialSession={mockSession}>
          <RestClientWrapper />
        </AuthProvider>
      </NextIntlClientProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /send button/i }));

    await waitFor(() => {
      expect(sendRequest).toHaveBeenCalledWith(
        {
          url: 'https://example.com',
          method: 'GET',
          headers: [
            { key: 'Content-Type', value: 'application/json' },
            { key: 'Authorization', value: 'Bearer token' },
          ],
          body: '{"foo":"bar"}',
        },
        '/restful-client/GET/aHR0cHM6Ly9leGFtcGxlLmNvbQ%3D%3D/eyJmb28iOiJiYXIifQ%3D%3D?Content-Type=application%2Fjson&Authorization=Bearer+token',
        {}
      );
    });
    const response = await screen.findByLabelText('Response Field');

    expect(response).toHaveTextContent('result');
  });

  it('renew response while triggering callParentFetch', async () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <AuthProvider initialSession={mockSession}>
          <RestClientWrapper />
        </AuthProvider>
      </NextIntlClientProvider>
    );

    screen.getByText('Send').click();

    await waitFor(() => {
      expect(sendRequest).toHaveBeenCalledTimes(1);
    });
  });
});
