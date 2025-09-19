import { describe, it, expect, vi, beforeEach } from 'vitest';
import { decodeUrlBase64 } from '@/utils/decodeUrlBase64';

const encodeBase64 = (str: string) =>
  Buffer.from(str, 'utf-8').toString('base64');

describe('decodeUrlBase64', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('decodes base64 on server side (no window)', () => {
    vi.stubGlobal('window', undefined);
    const original = 'Hello Server';
    const encoded = encodeURIComponent(encodeBase64(original));

    const result = decodeUrlBase64(encoded, 'query');
    expect(result).toBe(original);
  });

  it('decodes base64 on client side (with window + atob)', () => {
    const mockAtob = vi.fn(() => 'Hello Client');
    vi.stubGlobal('window', {});
    vi.stubGlobal('atob', mockAtob);

    const encoded = encodeURIComponent(encodeBase64('Hello Client'));

    const result = decodeUrlBase64(encoded, 'query');
    expect(result).toBe('Hello Client');
    expect(mockAtob).toHaveBeenCalledWith(encodeBase64('Hello Client'));
  });

  it('returns empty string when value is missing and part is "body"', () => {
    const result = decodeUrlBase64('', 'body');
    expect(result).toBe('');
  });

  it('throws when value is missing and part is not "body"', () => {
    expect(() => decodeUrlBase64('', 'query')).toThrowError(
      `Value in query string is missing. Can't decode.`
    );
  });

  it('throws when decodeURIComponent fails', () => {
    const badValue = '%E0%A4%A';
    expect(() => decodeUrlBase64(badValue, 'query')).toThrowError(
      `Something went wrong with decoding. Can't decode ${badValue} in query string from uri base64 string`
    );
  });
});
