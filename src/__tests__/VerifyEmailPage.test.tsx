import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '../../messages/en.json';
import ruMessages from '../../messages/ru.json';
import VerifyEmailPage from '@/components/pages/VerifyEmailPage';

describe('VerifyEmailPage component', () => {
  it('render content with "en" locale', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <VerifyEmailPage />
      </NextIntlClientProvider>
    );

    expect(
      screen.getByText(enMessages.VerifyEmailPage.title)
    ).toBeInTheDocument();
  });

  it('render content with "ru" locale', () => {
    render(
      <NextIntlClientProvider locale="ru" messages={ruMessages}>
        <VerifyEmailPage />
      </NextIntlClientProvider>
    );

    expect(
      screen.getByText(ruMessages.VerifyEmailPage.title)
    ).toBeInTheDocument();
  });
});
