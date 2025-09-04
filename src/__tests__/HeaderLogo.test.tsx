import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import HeaderLogo from '@/components/HeaderLogo';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '../../messages/en.json';

describe('HeaderLogo', () => {
  it('renders content', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HeaderLogo />
      </NextIntlClientProvider>
    );

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link')).toBeInTheDocument();
  });
});
