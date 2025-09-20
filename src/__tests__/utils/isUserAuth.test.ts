import { describe, it, expect, vi, Mock, Mocked } from 'vitest';
import { isUserAuth } from '@/utils/isUserAuth';
import { ROUTES } from '@/config/routes';
import { SupabaseClient } from '@supabase/supabase-js';

vi.mock('next-intl/server', () => ({
  getLocale: vi.fn(),
}));

vi.mock('@/i18n/navigation', () => ({
  redirect: vi.fn(),
}));

describe('isUserAuth util', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('must call redirect, when user does not exist', async () => {
    const { getLocale } = await import('next-intl/server');
    const { redirect } = await import('@/i18n/navigation');

    (getLocale as Mock).mockResolvedValue('en');
    const supabaseMock: Mocked<SupabaseClient> = {
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
      },
    } as unknown as Mocked<SupabaseClient>;

    await isUserAuth(supabaseMock);

    expect(redirect).toHaveBeenCalledWith({
      href: ROUTES.signIn,
      locale: 'en',
    });
  });

  it('should not call redirect if the user exists', async () => {
    const { getLocale } = await import('next-intl/server');
    const { redirect } = await import('@/i18n/navigation');

    (getLocale as Mock).mockResolvedValue('en');
    const supabaseMock: Mocked<SupabaseClient> = {
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: { id: '123' } } }),
      },
    } as unknown as Mocked<SupabaseClient>;

    await isUserAuth(supabaseMock);

    expect(redirect).not.toHaveBeenCalled();
  });
});
