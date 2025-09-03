import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import MainContent from '@/components/MainContent';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../messages/en.json';
import ruMessages from '../../messages/ru.json';
import { describe } from 'node:test';

describe('Main content tests', () => {
  test('Page', () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <MainContent />
      </NextIntlClientProvider>
    );
    expect(screen.getByRole('button', { name: 'button' })).toBeDefined();
  });

  test('Page', () => {
    render(
      <NextIntlClientProvider locale="ru" messages={ruMessages}>
        <MainContent />
      </NextIntlClientProvider>
    );
    expect(screen.getByRole('button', { name: 'Кнопка' })).toBeDefined();
  });
});
