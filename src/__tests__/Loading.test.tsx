import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import enMessages from '../../messages/en.json';
import { NextIntlClientProvider } from 'next-intl';
import Loading from '@/app/[locale]/loading';

describe('Loading page', () => {
  it('renders content', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <Loading />
      </NextIntlClientProvider>
    );

    expect(screen.getByText('Loading')).toBeInTheDocument();
  });
});
