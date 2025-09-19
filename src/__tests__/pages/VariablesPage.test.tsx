import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../../messages/en.json';
import { describe } from 'node:test';
import VariablesPage from '@/components/variables/VariablesPage';

describe('VariablesPage content tests', () => {
  test('Page', () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <VariablesPage />
      </NextIntlClientProvider>
    );
    expect(
      screen.getByRole('heading', { name: 'Variables' })
    ).toBeInTheDocument();
  });
});
