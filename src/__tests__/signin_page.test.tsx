import { render, screen } from '@testing-library/react';
import { describe, it, vi, expect } from 'vitest';

import Page from '@/app/[locale]/(auth)/sign-in/page';

vi.mock('next-intl', () => ({
  useTranslations: () => (k: string) => ({ formTitle: 'Sign in' })[k] ?? k,
}));

vi.mock('@/components/forms/SignInForm', () => ({
  SignInForm: () => <div data-testid="sign-in-form" />,
}));

describe('Sign Up Page', () => {
  it('renders heading and form', () => {
    render(<Page />);
    expect(
      screen.getByRole('heading', { name: /sign in/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId('sign-in-form')).toBeInTheDocument();
  });
});
