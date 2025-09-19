import { describe, it, expect } from 'vitest';
import { prettify } from '@/utils/jsonPrettify';

describe('prettify', () => {
  it('formats a flat JSON object with 2-space indentation', () => {
    const input = '{"name":"Veronika","age":30}';
    const output = prettify(input);

    expect(output).toBe(
      `{
  "name": "Veronika",
  "age": 30
}`
    );
  });

  it('formats nested objects and arrays correctly', () => {
    const input = '{"user":{"name":"Vero"},"tags":["dev","test"]}';
    const output = prettify(input);

    expect(output).toBe(
      `{
  "user": {
    "name": "Vero"
  },
  "tags": [
    "dev",
    "test"
  ]
}`
    );
  });

  it('throws an error for invalid JSON', () => {
    const badJson = '{"name": "Vero",}';
    expect(() => prettify(badJson)).toThrow(SyntaxError);
  });
});
