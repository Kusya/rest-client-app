import { METHODS } from '@/config/methods';

interface MethodSelectProps {
  sendMethodUp: (method: string) => void;
  defaultValue?: string;
}

export const MethodSelect = ({
  sendMethodUp,
  defaultValue,
}: MethodSelectProps) => {
  return (
    <div className="p-1">
      <select
        aria-label="Method Select"
        className="request-method-selector"
        name="requestMethod"
        value={defaultValue}
        onChange={(e) => {
          sendMethodUp(e.target.value);
        }}
        required
      >
        {METHODS.map((method) => (
          <option key={method} value={method}>
            {method}
          </option>
        ))}
      </select>
    </div>
  );
};
