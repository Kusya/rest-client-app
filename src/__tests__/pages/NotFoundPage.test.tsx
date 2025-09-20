import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import NotFoundPage from '@/components/pages/NotFoundPage';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '../../../messages/en.json';
import ruMessages from '../../../messages/ru.json';

describe('NotFoundPage component', () => {
  it('render content with "en" locale', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <NotFoundPage />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(enMessages.PageNotFound.title)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'to home page' })
    ).toBeInTheDocument();
  });

  it('render content with "ru" locale', () => {
    render(
      <NextIntlClientProvider locale="ru" messages={ruMessages}>
        <NotFoundPage />
      </NextIntlClientProvider>
    );

    expect(screen.getByText(ruMessages.PageNotFound.title)).toBeInTheDocument();
  });

  it('render image', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <NotFoundPage />
      </NextIntlClientProvider>
    );

    expect(screen.getByAltText('Not found page image')).toBeInTheDocument();
  });
});
