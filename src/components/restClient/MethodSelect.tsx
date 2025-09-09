import { METHODS } from '@/config/methods';

interface MethodSelectProps {
  sendMethodUp: (method: string) => void;
  defaultValue?: string;
}

export const MethodSelect = ({
  sendMethodUp,
  defaultValue,
}: MethodSelectProps) => {
  const methods = METHODS;

  return (
    <div className="p-1">
      <select
        className="request-method-selector"
        name="requestMethod"
        value={defaultValue}
        onChange={(e) => {
          sendMethodUp(e.target.value);
        }}
      >
        {methods.map((method) => (
          <option key={method} value={method}>
            {method}
          </option>
        ))}
      </select>
    </div>
  );
};
