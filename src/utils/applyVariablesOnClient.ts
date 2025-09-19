import { Variable } from '@/components/variables/VariablesEditor';

export const applyVariablesOnCLient = (input: string): string => {
  const variables = JSON.parse(
    localStorage.getItem('variables') || ''
  ) as Variable;
  return input.replace(
    /{{(.*?)}}/g,
    (_, key) => variables[key] ?? `{{${key}}}`
  );
};
