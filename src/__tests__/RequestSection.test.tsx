import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../messages/en.json';
import { describe } from 'node:test';
import RequestSection from '@/components/restClient/RequestSection';
import userEvent from '@testing-library/user-event';

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

describe('RequestSection  content tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('component have send button', () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <RequestSection callParentFetch={vi.fn()} />
      </NextIntlClientProvider>
    );
    expect(
      screen.getByRole('button', { name: 'Send Button' })
    ).toBeInTheDocument();
  });

  test('call router.push and callParentFetch with correct parameters', async () => {
    const callParentFetchMock = vi.fn();
    const user = userEvent.setup();
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <RequestSection callParentFetch={callParentFetchMock} />
      </NextIntlClientProvider>
    );

    await user.selectOptions(screen.getByLabelText('Method Select'), 'POST');

    await user.clear(screen.getByLabelText('Request Url'));
    await user.type(
      screen.getByLabelText('Request Url'),
      'https://example.com'
    );

    await user.type(screen.getByLabelText('Header Key'), 'Content-Type');
    await user.type(screen.getByLabelText('Header Value'), 'application/json');
    await user.click(screen.getByRole('button', { name: 'Add Header' }));

    await user.click(screen.getByRole('button', { name: 'BODYTab' }));
    const textbox = screen.getByLabelText('Body');
    textbox.focus();
    await userEvent.paste('{"foo":"bar"}');
    await user.click(screen.getByRole('button', { name: 'Send Button' }));

    const expectedUrl = `/restful-client/POST/${encodeURIComponent(
      btoa('https://example.com')
    )}/${encodeURIComponent(btoa('{"foo":"bar"}'))}?Cache-Control=no-cache&Content-Type=application%2Fjson`;
    expect(pushMock).toHaveBeenCalledWith(expectedUrl);

    expect(callParentFetchMock).toHaveBeenCalledWith({
      method: 'POST',
      url: 'https://example.com',
      headers: [
        { key: 'Cache-Control', value: 'no-cache' },
        { key: 'Content-Type', value: 'application/json' },
      ],
      body: '{"foo":"bar"}',
    });
  });

  test('fill fields from defaultValue', async () => {
    const defaultValue = {
      method: 'GET',
      url: 'https://preset.com',
      headers: [{ key: 'Cache-Control', value: 'no-cache' }],
      body: 'preset body',
    };

    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <RequestSection callParentFetch={vi.fn()} defaultValue={defaultValue} />
      </NextIntlClientProvider>
    );

    expect(
      await screen.getByRole('combobox', {
        name: 'Method Select',
      })
    ).toHaveValue('GET');
    expect(
      await screen.getByRole('textbox', { name: 'Request Url' })
    ).toHaveValue('https://preset.com');
    expect(
      await screen.getByRole('cell', { name: 'Cache-Control' })
    ).toBeInTheDocument();
    expect(
      await screen.getByRole('cell', { name: 'no-cache' })
    ).toBeInTheDocument();
  });
});
