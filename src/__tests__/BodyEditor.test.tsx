import { BodyEditor } from '@/components/restClient/BodyEditor';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';

vi.mock('@/utils/jsonPrettify', () => ({
  prettify: vi.fn((val: string) => JSON.stringify(JSON.parse(val), null, 2)),
}));

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => {
    const dict: Record<string, string> = {
      'requestBody.Prettify': 'Prettify',
      'requestBody.InvalidJSON': 'Invalid JSON: ',
    };
    return dict[key] ?? key;
  },
}));

describe('BodyEditor', () => {
  it('renders with initial requestBody', () => {
    const setRequestBody = vi.fn();
    render(
      <BodyEditor requestBody='{"foo":"bar"}' setRequestBody={setRequestBody} />
    );

    expect(screen.getByRole('textbox', { name: /body/i })).toHaveValue(
      '{"foo":"bar"}'
    );
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('updates textarea and calls setRequestBody on change', () => {
    const setRequestBody = vi.fn();
    render(<BodyEditor requestBody="{}" setRequestBody={setRequestBody} />);

    const textarea = screen.getByRole('textbox', { name: /body/i });
    fireEvent.change(textarea, { target: { value: '{\n"foo": "bar"\n}' } });

    expect(textarea).toHaveValue('{\n"foo": "bar"\n}');
    expect(setRequestBody).toHaveBeenCalledWith('{\n"foo": "bar"\n}');
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('prettifies valid JSON', () => {
    const setRequestBody = vi.fn();
    render(
      <BodyEditor requestBody='{"foo":"bar"}' setRequestBody={setRequestBody} />
    );

    fireEvent.click(screen.getByText('Prettify'));

    expect(screen.getByRole('textbox', { name: /body/i })).toHaveValue(
      `{\n  "foo": "bar"\n}`
    );
    expect(screen.queryByText(/Invalid JSON/)).not.toBeInTheDocument();
  });

  it('shows error on invalid JSON', () => {
    const setRequestBody = vi.fn();
    render(
      <BodyEditor requestBody="{invalid}" setRequestBody={setRequestBody} />
    );

    fireEvent.click(screen.getByText('Prettify'));

    expect(screen.getByText(/Invalid JSON:/)).toBeInTheDocument();
  });
});
