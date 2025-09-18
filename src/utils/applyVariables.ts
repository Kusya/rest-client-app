import { Variable } from '@/components/variables/VariablesEditor';

export const applyVariables = (input: string, variables: Variable): string =>
  input.replace(/{{(.*?)}}/g, (_, key) => variables[key] ?? `{{${key}}}`);
