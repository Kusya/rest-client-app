import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HeaderWrapper from '@/components/HeaderWrapper';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '../../messages/en.json';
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
vi.mock('next-intl/navigation', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...(actual as Record<string, unknown>),
    createNavigation: () => ({
      useRouter: () => ({ push: vi.fn() }),
      usePathname: () => '/',
      useLocale: () => 'en',
      Link: () => null,
      getPathname: () => '/',
      redirect: vi.fn(),
    }),
  };
});

describe('HeaderWrapper component', () => {
  it('renders content', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <AuthProvider initialSession={mockSession}>
          <HeaderWrapper />
        </AuthProvider>
      </NextIntlClientProvider>
    );
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('renders content after click button "Sign Out"', async () => {
    const user = userEvent.setup();
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <AuthProvider initialSession={mockSession}>
          <HeaderWrapper />
        </AuthProvider>
      </NextIntlClientProvider>
    );

    await user.click(screen.getByRole('button', { name: /Sign Out/i }));
    expect(
      screen.queryByRole('button', { name: /Sign Out/i })
    ).not.toBeInTheDocument();
  });
});
