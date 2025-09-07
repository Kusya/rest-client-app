'use client';
import { METHODS } from '@/config/methods';

interface MethodProps {
  sendMethodUp: (method: string) => void;
}

export const Method = ({ sendMethodUp }: MethodProps) => {
  const methods = METHODS;

  return (
    <div className="p-1">
      <select
        onChange={(e) => {
          sendMethodUp(e.target.value);
        }}
      >
        {methods.map((method) => (
          <option key={method}>{method}</option>
        ))}
      </select>
    </div>
  );
};
