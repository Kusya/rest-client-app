import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import NotFoundPage from '@/app/not-found';
import enMessages from '../../../messages/en.json';

describe('Global Not Found Page', () => {
  it('render content with "en" locale', () => {
    render(<NotFoundPage />);

    expect(screen.getByText(enMessages.PageNotFound.title)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'to home page' })
    ).toBeInTheDocument();
  });

  it('render image', () => {
    render(<NotFoundPage />);

    expect(screen.getByAltText('Not found page image')).toBeInTheDocument();
  });
});
