import { RequestContent } from '@/components/types/requestContent';
import codegen from 'postman-code-generators';
import { Request } from 'postman-collection';

export type SupportedLanguage =
  | 'curl'
  | 'javascript'
  | 'nodejs'
  | 'python'
  | 'java'
  | 'csharp'
  | 'go';

export type LanguageVariant = {
  [key in SupportedLanguage]: string;
};

export const variants: LanguageVariant = {
  curl: 'curl',
  javascript: 'fetch',
  nodejs: 'request',
  python: 'python3',
  java: 'okhttp',
  csharp: 'restsharp',
  go: 'native',
};

export async function generateCodeSnippet(
  request: Request,
  language: SupportedLanguage
): Promise<string> {
  const resolvedRequest = request.toJSON();

  if (!resolvedRequest.url || !resolvedRequest.method) {
    return '❌ Not enough details to generate code.';
  }

  const concreteRequest = new Request(
    request.toJSON({ resolveVariables: true })
  );

  return new Promise((resolve, reject) => {
    codegen.convert(
      language,
      variants[language],
      concreteRequest,
      {},
      (err: Error | null, snippet: string) => {
        if (err) return reject(err);
        resolve(snippet);
      }
    );
  });
}

export function toPostmanRequest(input: RequestContent): Request {
  return new Request({
    url: input.url,
    method: input.method,
    header: input.headers.map(({ key, value }) => ({
      key,
      value,
    })),
    body: input.body
      ? {
          mode: 'raw',
          raw: input.body,
        }
      : undefined,
  });
}
