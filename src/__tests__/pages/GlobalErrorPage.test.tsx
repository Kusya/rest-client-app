import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import GlobalError from '@/app/global-error';

describe('GlobalError', () => {
  it('renders content', () => {
    const error = new Error('Test error');

    render(
      <GlobalError
        error={error}
        reset={function (): void {
          throw new Error('Function not implemented.');
        }}
      />
    );

    expect(screen.getByText('Internal Server Error')).toBeInTheDocument();
  });
});
