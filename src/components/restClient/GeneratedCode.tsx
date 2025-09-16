import React, { useEffect, useState } from 'react';
import {
  generateCodeSnippet,
  SupportedLanguage,
  toPostmanRequest,
} from '@/utils/codegen';
import { RequestContent } from '../types/requestContent';

interface CodeGeneratorProps {
  requestContent?: RequestContent;
}

const supportedLanguages: SupportedLanguage[] = [
  'curl',
  'javascript',
  'nodejs',
  'python',
  'java',
  'csharp',
  'go',
];

export const CodeGenerator = ({ requestContent }: CodeGeneratorProps) => {
  const [snippet, setSnippet] = useState<string>(
    '⏳ Waiting for generation...'
  );
  const [selectedLanguage, setSelectedLanguage] =
    useState<SupportedLanguage>('curl');

  useEffect(() => {
    if (requestContent) {
      const sdkRequest = toPostmanRequest(requestContent);

      const fetchSnippet = async () => {
        try {
          const code = await generateCodeSnippet(sdkRequest, selectedLanguage);
          setSnippet(code);
        } catch {
          setSnippet('❌ Failed to generate snippet.');
        }
      };

      fetchSnippet();
    }
  }, [requestContent, selectedLanguage]);

  return (
    <div className="p-1">
      <label htmlFor="language-select">Select language:</label>
      <select
        id="language-select"
        value={selectedLanguage}
        onChange={(e) =>
          setSelectedLanguage(e.target.value as SupportedLanguage)
        }
        className="ml-1"
      >
        {supportedLanguages.map((lang) => (
          <option key={lang} value={lang}>
            {lang.toUpperCase()}
          </option>
        ))}
      </select>
      <div className="mt-2">
        <pre className="p-1">
          <code>{snippet}</code>
        </pre>
      </div>
    </div>
  );
};
