import { describe, it, expect } from 'vitest';
import { NextIntlClientProvider } from 'next-intl';
import { render, screen, waitFor } from '@testing-library/react';

import { SignInForm } from '@/components/forms/SignInForm';
import userEvent from '@testing-library/user-event';
import enMessages from '../../../messages/en.json';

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

const mockSignInWithPassword = vi.fn();

vi.mock('@/utils/supabase/client', () => ({
  createClient: () => ({
    auth: {
      signInWithPassword: mockSignInWithPassword,
    },
  }),
}));

const renderComponent = () => {
  render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      <SignInForm />
    </NextIntlClientProvider>
  );
};

describe('Sign In Form component', () => {
  const user = userEvent.setup();

  beforeEach(() => {
    vi.clearAllMocks();
    mockSignInWithPassword.mockReset();
  });

  it('renders content', () => {
    renderComponent();

    expect(
      screen.getByText(enMessages.SignInForm.formTitle)
    ).toBeInTheDocument();
  });

  it('renders all form fields', () => {
    renderComponent();

    expect(
      screen.getByLabelText(enMessages.SignInForm.emailLabel)
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(enMessages.SignInForm.passwordLabel)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: enMessages.SignInForm.submitButtonTitle,
      })
    ).toBeInTheDocument();
  });

  it('shows validation error for invalid email', async () => {
    renderComponent();

    await user.type(
      screen.getByLabelText(enMessages.SignInForm.emailLabel),
      'invalid-email'
    );
    await user.click(
      screen.getByRole('button', {
        name: enMessages.SignInForm.submitButtonTitle,
      })
    );

    expect(
      await screen.findByText(enMessages.SignInForm.errors.invalidEmail)
    ).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    mockSignInWithPassword.mockResolvedValue({ error: null });
    renderComponent();

    await user.type(
      screen.getByLabelText(enMessages.SignInForm.emailLabel),
      'test@example.com'
    );
    await user.type(
      screen.getByLabelText(enMessages.SignInForm.passwordLabel),
      'Password!23'
    );
    await user.click(
      screen.getByRole('button', {
        name: enMessages.SignInForm.submitButtonTitle,
      })
    );

    await waitFor(() => {
      expect(mockSignInWithPassword).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'Password!23',
      });
    });
  });

  it('shows error message when sign in fails', async () => {
    const errorMessage = 'Invalid login credentials';
    mockSignInWithPassword.mockResolvedValue({
      error: { message: errorMessage },
    });

    renderComponent();

    await user.type(
      screen.getByLabelText(enMessages.SignInForm.emailLabel),
      'test@example.com'
    );
    await user.type(
      screen.getByLabelText(enMessages.SignInForm.passwordLabel),
      'wrongpassword'
    );
    await user.click(
      screen.getByRole('button', {
        name: enMessages.SignInForm.submitButtonTitle,
      })
    );

    expect(await screen.findByText(errorMessage)).toBeInTheDocument();
  });

  it('disables button when loading', async () => {
    mockSignInWithPassword.mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(() => resolve({ error: null }), 100)
        )
    );

    renderComponent();

    await user.type(
      screen.getByLabelText(enMessages.SignInForm.emailLabel),
      'test@example.com'
    );
    await user.type(
      screen.getByLabelText(enMessages.SignInForm.passwordLabel),
      'password123'
    );
    await user.click(
      screen.getByRole('button', {
        name: enMessages.SignInForm.submitButtonTitle,
      })
    );

    expect(screen.getByRole('button')).toBeDisabled();
    expect(
      screen.getByText(enMessages.SignInForm.loadingButtonTitle)
    ).toBeInTheDocument();
  });
});
