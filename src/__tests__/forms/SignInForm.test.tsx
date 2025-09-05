import { describe, it, expect } from 'vitest';
import { NextIntlClientProvider } from 'next-intl';
import { render, screen } from '@testing-library/react';

import { SignInForm } from '@/components/forms/SignInForm';
import enMessages from '../../../messages/en.json';

describe('Sign In Form component', () => {
  it('renders content', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <SignInForm />
      </NextIntlClientProvider>
    );

    expect(
      screen.getByText(enMessages.SignInForm.formTitle)
    ).toBeInTheDocument();
  });
});
