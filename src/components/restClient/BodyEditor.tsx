import { ChangeEvent, useState } from 'react';

export const BodyEditor = () => {
  const [generatedJson, setGeneratedJson] = useState('');
  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setGeneratedJson(e.target.value);
  };

  return (
    <div className="py-2">
      <textarea
        className="box-border w-full max-w-full"
        value={generatedJson}
        onChange={handleInputChange}
      />
    </div>
  );
};
