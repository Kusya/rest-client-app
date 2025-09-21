import { describe, it, expect } from 'vitest';
import { NextIntlClientProvider } from 'next-intl';
import { render, screen } from '@testing-library/react';

import { SignUpForm } from '@/components/forms/SignUpForm';
import enMessages from '../../../messages/en.json';
import userEvent from '@testing-library/user-event';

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

const renderComponent = () => {
  render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      <SignUpForm />
    </NextIntlClientProvider>
  );
};

describe('Sign Up Form component', () => {
  const user = userEvent.setup();

  beforeEach(() => {
    vi.clearAllMocks();
  });
  it('renders content', () => {
    renderComponent();
    expect(
      screen.getByText(enMessages.SignUpForm.formTitle)
    ).toBeInTheDocument();
  });
  it('renders all form fields', () => {
    renderComponent();

    expect(
      screen.getByLabelText(enMessages.SignUpForm.nameLabel)
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(enMessages.SignUpForm.emailLabel)
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(enMessages.SignUpForm.passwordLabel)
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(enMessages.SignUpForm.passwordConfirmationLabel)
    ).toBeInTheDocument();
  });

  it('validates password confirmation', async () => {
    renderComponent();

    await user.type(
      screen.getByLabelText(enMessages.SignUpForm.passwordLabel),
      'password123'
    );
    await user.type(
      screen.getByLabelText(enMessages.SignUpForm.passwordConfirmationLabel),
      'different'
    );
    await user.click(
      screen.getByRole('button', {
        name: enMessages.SignUpForm.submitButtonTitle,
      })
    );

    expect(
      await screen.findByText(enMessages.SignUpForm.errors.passwordsMatch)
    ).toBeInTheDocument();
  });
});
