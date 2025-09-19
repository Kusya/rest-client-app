import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { HistoryTable } from '@/components/HistoryTable';
import { HistoryRow } from '@/components/types/historyRow';
import enMessages from '../../messages/en.json';
import ruMessages from '../../messages/ru.json';

vi.mock('@/components/svgs', () => ({
  Restful: () => <span data-testid="restful-icon">RestfulIcon</span>,
}));

vi.mock('next/navigation', async (importOriginal) => {
  const original = await importOriginal<typeof import('next/navigation')>();
  return {
    ...original,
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

vi.mock('@/components/pages/ErrorLocalePage', () => ({
  default: ({ error, reset }) => (
    <div data-testid="error-page">
      Error: {error.message}
      <button onClick={reset}>Reset</button>
    </div>
  ),
}));

describe('HistoryTable component', () => {
  const mockRequests: HistoryRow[] = [
    {
      id: '1',
      duration: 150,
      response_status_code: 200,
      timestamp: '2023-10-15T12:30:00Z',
      method: 'GET',
      request_size: 0,
      response_size: 2048,
      endpoint: '/api/users',
      request_headers: { 'Content-Type': 'application/json' },
      request_body: '',
      request_query_params: { page: '1' },
      created_at: '2023-10-15T12:30:00Z',
    },
    {
      id: '2',
      duration: 250,
      response_status_code: 404,
      timestamp: '2023-10-15T13:45:00Z',
      method: 'POST',
      request_size: 1024,
      response_size: 512,
      endpoint: '/api/products',
      request_headers: { 'Content-Type': 'application/json' },
      request_body: JSON.stringify({ name: 'New Product' }),
      request_query_params: {},
      created_at: '2023-10-15T13:45:00Z',
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders error state when error is provided', () => {
    const error = new Error('Test error');

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HistoryTable initialRequests={[]} error={error} />
      </NextIntlClientProvider>
    );

    expect(screen.getByTestId('error-page')).toBeInTheDocument();
    expect(screen.getByText('Error: Test error')).toBeInTheDocument();
  });

  it('renders empty state when no requests are provided', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HistoryTable initialRequests={[]} error={null} />
      </NextIntlClientProvider>
    );

    expect(
      screen.getByText(enMessages.History.emptyHistoryTitle)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.History.restClientLink)
    ).toBeInTheDocument();
    expect(screen.getByTestId('restful-icon')).toBeInTheDocument();
  });

  it('renders table with requests data in English', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HistoryTable initialRequests={mockRequests} error={null} />
      </NextIntlClientProvider>
    );

    expect(
      screen.getByText(enMessages.History.thead.method)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.History.thead.endpoint)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.History.thead.status)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.History.thead.duration)
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.History.thead.timestamp)
    ).toBeInTheDocument();
    expect(screen.getByText(enMessages.History.thead.size)).toBeInTheDocument();

    expect(screen.getByText('GET')).toBeInTheDocument();
    expect(screen.getByText('POST')).toBeInTheDocument();
    expect(screen.getByText('/api/users')).toBeInTheDocument();
    expect(screen.getByText('/api/products')).toBeInTheDocument();
    expect(screen.getByText('200')).toBeInTheDocument();
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('150 ms')).toBeInTheDocument();
    expect(screen.getByText('250 ms')).toBeInTheDocument();
    expect(screen.getByText('2.0KB')).toBeInTheDocument();
  });

  it('renders table with requests data in Russian', () => {
    render(
      <NextIntlClientProvider locale="ru" messages={ruMessages}>
        <HistoryTable initialRequests={mockRequests} error={null} />
      </NextIntlClientProvider>
    );

    expect(
      screen.getByText(ruMessages.History.thead.method)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.History.thead.endpoint)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.History.thead.status)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.History.thead.duration)
    ).toBeInTheDocument();
    expect(
      screen.getByText(ruMessages.History.thead.timestamp)
    ).toBeInTheDocument();
    expect(screen.getByText(ruMessages.History.thead.size)).toBeInTheDocument();
  });

  it('applies correct CSS classes based on HTTP status code', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HistoryTable initialRequests={mockRequests} error={null} />
      </NextIntlClientProvider>
    );

    const status200 = screen.getByText('200');
    expect(status200).toHaveClass('bg-green-100', 'text-green-800');

    const status404 = screen.getByText('404');
    expect(status404).toHaveClass('bg-yellow-100', 'text-yellow-800');
  });

  it('formats file sizes correctly', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HistoryTable initialRequests={mockRequests} error={null} />
      </NextIntlClientProvider>
    );

    expect(screen.getByText('2.0KB')).toBeInTheDocument();
    expect(screen.getByText('1.0KB / 0.5KB')).toBeInTheDocument();
  });
});
