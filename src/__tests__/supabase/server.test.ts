import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

vi.mock('next/headers');
vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn(),
}));

describe('Supabase Server Client', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY = 'test-key';
  });

  it('should throw error if environment variables are missing', async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY;

    await expect(createClient()).rejects.toThrow(
      'Supabase environment variables are not set'
    );
  });

  it('should create client with correct configuration', async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
      get: vi.fn(),
      has: vi.fn(),
      delete: vi.fn(),
      size: 0,
      [Symbol.iterator]: vi.fn(),
    };

    vi.mocked(cookies).mockResolvedValue(mockCookieStore);

    await createClient();

    expect(createServerClient).toHaveBeenCalledWith(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY,
      expect.objectContaining({
        cookies: expect.any(Object),
        auth: { autoRefreshToken: true },
      })
    );
  });
});
