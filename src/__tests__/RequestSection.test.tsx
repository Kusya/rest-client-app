import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../messages/en.json';
import { describe } from 'node:test';
import RequestSection from '@/components/restClient/RequestSection';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/mock-path',
  useSearchParams: () => new URLSearchParams(),
}));

describe('RequestSection content tests', () => {
  test('component have send button', () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <RequestSection callParentFetch={vi.fn()} />
      </NextIntlClientProvider>
    );
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument();
  });
});
