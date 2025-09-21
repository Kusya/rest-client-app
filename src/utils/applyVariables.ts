import { Variables } from '@/components/variables/VariablesEditor';

export const applyVariables = (input: string, variables: Variables): string => {
  return input.replace(/{{(.*?)}}/g, (_, key) => {
    if (!(key in variables)) {
      throw new Error(
        `Missing variable: ${key}. Or wrong variable format. Format should be 'var' in variables table. And using {{var}} in url, header or body of request`
      );
    }
    return variables[key] ?? `{{${key}}}`;
  });
};
