import { ChangeEvent, useState } from 'react';

interface BodyEditorProps {
  requestBody: string;
  setRequestBody: (value: string) => void;
}

export const BodyEditor = ({
  requestBody,
  setRequestBody,
}: BodyEditorProps) => {
  const [generatedJson, setGeneratedJson] = useState(requestBody);
  const [rowNumber, setRowNumber] = useState(generatedJson.split('\n').length);
  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const bodyValue = e.target.value;
    setGeneratedJson(bodyValue);
    setRowNumber(bodyValue.split('\n').length);
    setRequestBody(bodyValue);
  };

  return (
    <div className="py-2">
      <div className="bg-menu flex rounded-md">
        <div className="py-1 pr-6 pl-4 font-mono text-sm text-gray-400">
          {Array.from({ length: rowNumber }, (_, i) => i + 1).map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
        <textarea
          aria-label="Body"
          rows={rowNumber}
          name="requestBody"
          className="request-textarea"
          value={generatedJson}
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
};
