import { describe, it, expect } from 'vitest';
import { NextIntlClientProvider } from 'next-intl';
import { render, screen } from '@testing-library/react';

import { SignUpForm } from '@/components/forms/SignUpForm';
import enMessages from '../../../messages/en.json';

describe('Sign Up Form component', () => {
  it('renders content', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <SignUpForm />
      </NextIntlClientProvider>
    );

    expect(
      screen.getByText(enMessages.SignUpForm.formTitle)
    ).toBeInTheDocument();
  });
});
