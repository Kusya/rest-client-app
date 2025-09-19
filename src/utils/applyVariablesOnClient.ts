import { Variable } from '@/components/variables/VariablesEditor';

export const applyVariablesOnCLient = (input: string): string => {
  let variables: Variable = {};

  try {
    const raw = localStorage.getItem('variables');
    if (raw) {
      variables = JSON.parse(raw);
    }
  } catch {
    variables = {};
  }

  return input.replace(
    /{{(.*?)}}/g,
    (_, key) => variables[key] ?? `{{${key}}}`
  );
};
