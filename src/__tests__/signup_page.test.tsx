import { render, screen } from '@testing-library/react';
import { describe, it, vi, expect } from 'vitest';

import Page from '@/app/[locale]/(auth)/sign-up/page';

vi.mock('next-intl', () => ({
  useTranslations: () => (k: string) => ({ formTitle: 'Sign up' })[k] ?? k,
}));

vi.mock('@/components/forms/SignUpForm', () => ({
  SignUpForm: () => <div data-testid="sign-up-form" />,
}));

describe('Sign Up Page', () => {
  it('renders heading and form', () => {
    render(<Page />);
    expect(
      screen.getByRole('heading', { name: /sign up/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId('sign-up-form')).toBeInTheDocument();
  });
});
