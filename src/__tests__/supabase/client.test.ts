import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createClient } from '@/utils/supabase/client';
import { createBrowserClient } from '@supabase/ssr';

vi.mock('@supabase/ssr');

describe('Supabase Browser Client', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY = 'test-key';
  });

  it('should throw error if environment variables are missing', () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY;

    expect(() => createClient()).toThrow(
      'Supabase environment variables are not set'
    );
  });

  it('should create browser client with correct configuration', () => {
    createClient();

    expect(createBrowserClient).toHaveBeenCalledWith(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANONYMOUS_KEY
    );
  });
});
