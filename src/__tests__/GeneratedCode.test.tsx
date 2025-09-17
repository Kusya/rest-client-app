import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { RequestContent } from '@/components/types/requestContent';
import { CodeGenerator } from '@/components/restClient/GeneratedCode';

import messages from '../../messages/en.json';
import { NextIntlClientProvider } from 'next-intl';

const mockGenerateCodeSnippet = vi.fn();
const mockToPostmanRequest = vi.fn();

vi.mock('@/utils/codegen', () => ({
  generateCodeSnippet: (...args: []) => mockGenerateCodeSnippet(...args),
  toPostmanRequest: (...args: []) => mockToPostmanRequest(...args),
}));

const sampleRequest: RequestContent = {
  url: 'https://api.example.com',
  method: 'GET',
  headers: [{ key: 'Accept', value: 'application/json' }],
  body: '',
};

describe('CodeGenerator', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders initial state', () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <CodeGenerator />
      </NextIntlClientProvider>
    );
    expect(screen.getByText(/Waiting for generation/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Select language/i)).toHaveValue('curl');
  });

  test('calls toPostmanRequest and generateCodeSnippet on mount with requestContent', async () => {
    mockToPostmanRequest.mockReturnValue('mock-postman-request');
    mockGenerateCodeSnippet.mockResolvedValue('mock-snippet');

    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <CodeGenerator requestContent={sampleRequest} />
      </NextIntlClientProvider>
    );

    await waitFor(() => {
      expect(mockToPostmanRequest).toHaveBeenCalledWith(sampleRequest);
      expect(mockGenerateCodeSnippet).toHaveBeenCalledWith(
        'mock-postman-request',
        'curl'
      );
      expect(screen.getByText('mock-snippet')).toBeInTheDocument();
    });
  });

  test('updates snippet when language changes', async () => {
    mockToPostmanRequest.mockReturnValue('mock-postman-request');
    mockGenerateCodeSnippet.mockResolvedValueOnce('curl-snippet');
    mockGenerateCodeSnippet.mockResolvedValueOnce('python-snippet');

    const user = userEvent.setup();
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <CodeGenerator requestContent={sampleRequest} />
      </NextIntlClientProvider>
    );

    await screen.findByText('curl-snippet');

    await user.selectOptions(
      screen.getByLabelText(/Select language/i),
      'python'
    );

    await waitFor(() => {
      expect(mockGenerateCodeSnippet).toHaveBeenLastCalledWith(
        'mock-postman-request',
        'python'
      );
      expect(screen.getByText('python-snippet')).toBeInTheDocument();
    });
  });

  test('shows error message if generateCodeSnippet throws', async () => {
    mockToPostmanRequest.mockReturnValue('mock-postman-request');
    mockGenerateCodeSnippet.mockRejectedValue(new Error('fail'));

    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <CodeGenerator requestContent={sampleRequest} />
      </NextIntlClientProvider>
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to generate snippet/i)
      ).toBeInTheDocument();
    });
  });
});
