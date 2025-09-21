import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { render, screen } from '@testing-library/react';
import HistoryPage from '@/components/pages/HistoryPage';
import type { SupabaseClient } from '@supabase/supabase-js';

vi.mock('next-intl/server', () => ({
  getTranslations: vi.fn(),
}));

vi.mock('@/utils/supabase/server', () => ({
  createClient: vi.fn(),
}));

vi.mock('@/utils/isUserAuth', () => ({
  isUserAuth: vi.fn(),
}));

vi.mock('@/components/HistoryTable', () => ({
  HistoryTable: vi.fn(() => <div data-testid="history-table" />),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('HistoryPage Component', () => {
  it('should render title and pass props into HistoryTable', async () => {
    const { getTranslations } = await import('next-intl/server');
    (getTranslations as Mock).mockResolvedValue((key: string) => {
      if (key === 'title') return 'History';
      return key;
    });

    const mockRequests = [{ id: 1, name: 'Test request' }];
    const mockError = null;

    const orderMock = vi.fn().mockResolvedValue({
      data: mockRequests,
      error: mockError,
    });
    const selectMock = vi.fn().mockReturnValue({ order: orderMock });
    const fromMock = vi.fn().mockReturnValue({ select: selectMock });

    const mockSupabase = {
      from: fromMock,
    } as unknown as SupabaseClient;

    const { createClient } = await import('@/utils/supabase/server');
    (createClient as Mock).mockResolvedValue(mockSupabase);

    const { isUserAuth } = await import('@/utils/isUserAuth');
    (isUserAuth as Mock).mockResolvedValue(undefined);

    const { HistoryTable } = await import('@/components/HistoryTable');

    const ui = await HistoryPage();
    render(ui);

    expect(await screen.findByText('History')).toBeInTheDocument();

    expect((HistoryTable as Mock).mock.calls[0][0]).toEqual({
      initialRequests: mockRequests,
      error: mockError,
    });
    expect(orderMock).toHaveBeenCalledWith('created_at', { ascending: false });
  });
});
