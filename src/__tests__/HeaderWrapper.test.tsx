import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HeaderWrapper from '@/components/HeaderWrapper';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '../../messages/en.json';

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

describe('HeaderWrapper component', () => {
  it('renders content', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HeaderWrapper />
      </NextIntlClientProvider>
    );
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('renders content after click button "Sign Out"', async () => {
    const user = userEvent.setup();
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <HeaderWrapper />
      </NextIntlClientProvider>
    );

    await user.click(screen.getByRole('button', { name: /Sign Out/i }));
    expect(
      screen.queryByRole('button', { name: /Sign Out/i })
    ).not.toBeInTheDocument();
  });
});
