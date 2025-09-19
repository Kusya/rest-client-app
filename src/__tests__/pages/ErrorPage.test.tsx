import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ErrorPage from '@/app/[locale]/error';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '../../../messages/en.json';

describe('ErrorPage', () => {
  it('renders content', () => {
    const error = new Error('Test error');

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <ErrorPage
          error={error}
          reset={function (): void {
            throw new Error('Function not implemented.');
          }}
        />
      </NextIntlClientProvider>
    );

    expect(screen.getByText('Internal Server Error')).toBeInTheDocument();
  });
});
