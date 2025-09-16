import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import enMessages from '../../messages/en.json';
import { NextIntlClientProvider } from 'next-intl';
import WorkspaceLayout from '@/app/[locale]/(workspace)/layout';

describe('WorkspaceLayout component', () => {
  it('renders content', () => {
    const TestChildren = () => <h6>Test children</h6>;

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <WorkspaceLayout>
          <TestChildren />
        </WorkspaceLayout>
      </NextIntlClientProvider>
    );

    expect(
      screen.getByRole('heading', { level: 6, name: 'Test children' })
    ).toBeInTheDocument();
  });
});
