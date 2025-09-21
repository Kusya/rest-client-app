import { describe, it, expect } from 'vitest';
import { applyVariables } from '@/utils/applyVariables';

describe('applyVariablesOnCLient', () => {
  const variables = {
    URL: 'https://api.example.com',
    TOKEN: 'abc123',
    USER_ID: '42',
  };

  it('replaces known variables in the input string', () => {
    const input = 'GET {{URL}}/users/{{USER_ID}} with token {{TOKEN}}';
    const result = applyVariables(input, variables);
    expect(result).toBe(
      'GET https://api.example.com/users/42 with token abc123'
    );
  });

  it('returns input unchanged if no variables are present', () => {
    const input = 'Static string with no placeholders';
    const result = applyVariables(input, variables);
    expect(result).toBe(input);
  });

  it('throws on unknown variables', () => {
    const input = 'Hello {{NAME}}, your token is {{TOKEN}}';
    expect(() => applyVariables(input, variables)).toThrow(
      'Missing variable: NAME'
    );
  });

  it('handles empty localStorage gracefully', () => {
    localStorage.clear();
    localStorage.setItem('variables', '');
    const input = 'Hello {{NAME}}';
    expect(() => applyVariables(input, variables)).toThrow(
      'Missing variable: NAME'
    );
  });
});
