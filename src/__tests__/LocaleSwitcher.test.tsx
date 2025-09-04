import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LocaleSwitcher from '@/components/LocaleSwitcher';
import enMessages from '../../messages/en.json';
import { NextIntlClientProvider } from 'next-intl';

vi.mock('next-intl/navigation', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...(actual as Record<string, unknown>),
    createNavigation: () => ({
      useRouter: () => ({ push: vi.fn() }),
      usePathname: () => '/',
      useLocale: () => 'en',
      Link: () => null,
      getPathname: () => '/',
      redirect: vi.fn(),
    }),
  };
});

describe('LocaleSwitcher component', () => {
  it('render switch locale', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <LocaleSwitcher />
      </NextIntlClientProvider>
    );

    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('en');
  });
});
