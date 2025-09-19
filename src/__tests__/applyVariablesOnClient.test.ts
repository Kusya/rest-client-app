import { describe, it, expect, beforeEach } from 'vitest';
import { applyVariablesOnCLient } from '@/utils/applyVariablesOnClient';

describe('applyVariablesOnCLient', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem(
      'variables',
      JSON.stringify({
        URL: 'https://api.example.com',
        TOKEN: 'abc123',
        USER_ID: '42',
      })
    );
  });

  it('replaces known variables in the input string', () => {
    const input = 'GET {{URL}}/users/{{USER_ID}} with token {{TOKEN}}';
    const result = applyVariablesOnCLient(input);
    expect(result).toBe(
      'GET https://api.example.com/users/42 with token abc123'
    );
  });

  it('preserves unknown variables as-is', () => {
    const input = 'Hello {{NAME}}, your token is {{TOKEN}}';
    const result = applyVariablesOnCLient(input);
    expect(result).toBe('Hello {{NAME}}, your token is abc123');
  });

  it('returns input unchanged if no variables are present', () => {
    const input = 'Static string with no placeholders';
    const result = applyVariablesOnCLient(input);
    expect(result).toBe(input);
  });

  it('handles empty localStorage gracefully', () => {
    localStorage.clear();
    localStorage.setItem('variables', '');
    const input = 'Hello {{NAME}}';
    const result = applyVariablesOnCLient(input);
    expect(result).toBe('Hello {{NAME}}');
  });
});
