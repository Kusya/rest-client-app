import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../messages/en.json';
import { describe } from 'node:test';
import { ResponseSection } from '@/components/restClient/ResponseSection';

describe('ResponseSection content tests', () => {
  test('Page', () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <ResponseSection response={null} />
      </NextIntlClientProvider>
    );
    expect(
      screen.getByRole('heading', { name: 'Response' })
    ).toBeInTheDocument();
  });
});
