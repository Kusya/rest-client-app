import { Variables } from '@/components/variables/VariablesEditor';

export const applyVariables = (input: string, variables: Variables): string => {
  return input.replace(
    /{{(.*?)}}/g,
    (_, key) => variables[key] ?? `{{${key}}}`
  );
};
