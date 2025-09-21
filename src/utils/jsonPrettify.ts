export const prettify = (json: string) => {
  const parsed = JSON.parse(json);
  return JSON.stringify(parsed, null, 2);
};
