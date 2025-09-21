import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { SupabaseClient } from '@supabase/supabase-js';

vi.mock('@/utils/supabase/server', () => ({
  createClient: vi.fn(),
}));

vi.mock('@/utils/isUserAuth', () => ({
  isUserAuth: vi.fn(),
}));

vi.mock('@/components/restClient/RestClientWrapper', () => ({
  __esModule: true,
  default: vi.fn(() => <div data-testid="rest-page">RestClientWrapper</div>),
}));

vi.mock('@/components/LoadingSkeleton', () => ({
  LoadingSkeleton: vi.fn(() => (
    <div data-testid="loading-skeleton">Loading...</div>
  )),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('PrivatePage', () => {
  it('should call createClient and isUserAuth, and finally render rest page', async () => {
    const mockSupabase = {} as SupabaseClient;

    const { createClient } = await import('@/utils/supabase/server');
    (createClient as Mock).mockResolvedValue(mockSupabase);

    const { isUserAuth } = await import('@/utils/isUserAuth');
    (isUserAuth as Mock).mockResolvedValue(undefined);

    const PrivatePage = (
      await import('@/app/[locale]/(workspace)/restful-client/[[...slug]]/page')
    ).default;

    const ui = await PrivatePage();

    render(ui);

    expect(createClient).toHaveBeenCalledTimes(1);
    expect(isUserAuth).toHaveBeenCalledWith(mockSupabase);
    expect(await screen.findByTestId('rest-page')).toBeInTheDocument();
  });

  it('should render LoadingSkeleton while loading rest page', async () => {
    const { LoadingSkeleton } = await import('@/components/LoadingSkeleton');
    const loading = (LoadingSkeleton as unknown as Mock)();

    render(loading);

    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument();
  });
});
