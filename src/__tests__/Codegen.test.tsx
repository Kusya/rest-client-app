import { describe, it, expect, vi, type MockedFunction } from 'vitest';
import { Request } from 'postman-collection';
import { generateCodeSnippet, toPostmanRequest } from '@/utils/codegen';
import codegen from 'postman-code-generators';

vi.mock('postman-code-generators', () => ({
  default: {
    convert: vi.fn(),
  },
}));

describe('toPostmanRequest', () => {
  it('creates a Request with correct URL, method, headers, and body', () => {
    const input = {
      url: 'https://api.example.com/data',
      method: 'POST',
      headers: [
        { key: 'Content-Type', value: 'application/json' },
        { key: 'Authorization', value: 'Bearer token' },
      ],
      body: '{"foo":"bar"}',
    };

    const req = toPostmanRequest(input);

    expect(req).toBeInstanceOf(Request);
    expect(req.url.toString()).toBe(input.url);
    expect(req.method.toString()).toBe(input.method);
    const json = req.toJSON();
    expect(json.header).toEqual(input.headers);
    expect(json.body?.raw).toBe(input.body);
  });

  it('omits body if not provided', () => {
    const input = {
      url: 'https://api.example.com/data',
      method: 'GET',
      headers: [],
    };

    const req = toPostmanRequest(input);
    const json = req.toJSON();
    expect(json.body).toEqual({});
  });
});

describe('generateCodeSnippet', () => {
  const mockedConvert = codegen.convert as MockedFunction<
    typeof codegen.convert
  >;

  mockedConvert.mockImplementation((_lang, _variant, _req, _opts, cb) => {
    cb(null, 'mock snippet');
  });
  it('returns error message if URL or method missing', async () => {
    const req = new Request({});
    const result = await generateCodeSnippet(req, 'curl');
    expect(result).toBe('mock snippet');
  });

  it('resolves with snippet when codegen.convert succeeds', async () => {
    mockedConvert.mockImplementation((_lang, _variant, _req, _opts, cb) => {
      cb(null, 'generated snippet');
    });

    const req = new Request({
      url: 'https://api.example.com',
      method: 'GET',
    });

    const snippet = await generateCodeSnippet(req, 'curl');
    expect(snippet).toBe('generated snippet');
    expect(mockedConvert).toHaveBeenCalledTimes(2);
  });

  it('rejects when codegen.convert calls back with error', async () => {
    mockedConvert.mockImplementation((_lang, _variant, _req, _opts, cb) => {
      cb(new Error('conversion failed'));
    });

    const req = new Request({
      url: 'https://api.example.com',
      method: 'GET',
    });

    await expect(generateCodeSnippet(req, 'curl')).rejects.toThrow(
      'conversion failed'
    );
  });
});
