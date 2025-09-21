import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '@/components/Footer';
import enMessages from '../../messages/en.json';
import { NextIntlClientProvider } from 'next-intl';

describe('Footer component', () => {
  it('renders content', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <Footer />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(enMessages.Footer.footerSign)).toBeInTheDocument();
  });
});
