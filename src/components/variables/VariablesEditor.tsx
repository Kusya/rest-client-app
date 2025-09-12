'use client';

import { Plus, Trash } from '@/components/svgs';
import { useRef, useState } from 'react';
import { useTranslations } from 'use-intl';

type Variable = {
  variable: string;
  value: string;
};

export function VariablesEditor() {
  const t = useTranslations('Variables');
  const variableRef = useRef<HTMLInputElement>(null);
  const variableValueRef = useRef<HTMLInputElement>(null);
  const [variables, setVariables] = useState<Variable[]>([]);

  const handleDelButton = (index: number) => {
    setVariables((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddButton = () => {
    const variableInput = variableRef.current;
    const variableValueInput = variableValueRef.current;
    if (!variableInput?.value.trim() || !variableValueInput?.value.trim())
      return;
    const newVariable = {
      variable: variableInput.value.trim(),
      value: variableValueInput.value.trim(),
    };

    setVariables((prev) => prev.concat(newVariable));
    variableInput.value = '';
    variableValueInput.value = '';
    variableInput.focus();
  };

  return (
    <div className="border-line my-2 overflow-x-auto rounded-md border">
      <table className="min-w-full">
        <thead className="bg-card">
          <tr>
            <th className="px-4 py-1 text-left text-sm font-medium">
              {t('variable')}
            </th>
            <th className="px-4 py-1 text-left text-sm font-medium">
              {t('variableValue')}
            </th>
          </tr>
        </thead>
        <tbody>
          {variables.map((row, index) => (
            <tr className="border-t-1 border-gray-600 p-1" key={index}>
              <td className="px-4 py-2 text-sm">{row.variable}</td>
              <td className="flex w-full items-center justify-between gap-2 border-l-1 border-gray-600 px-4 py-1 text-sm">
                {row.value}{' '}
                <button
                  onClick={() => handleDelButton(index)}
                  className="request-header-button"
                >
                  <Trash />
                </button>
              </td>
            </tr>
          ))}
          <tr className="border-t-1 border-gray-600 px-4 py-1">
            <td className="p-1">
              <input
                className="request-header-input w-full text-sm"
                name="variable"
                type="text"
                ref={variableRef}
                onKeyDown={(e) => e.key === 'Enter' && handleAddButton()}
              />
            </td>
            <td className="flex w-full flex-1 items-center gap-2 border-l-1 border-gray-600 px-4 py-1">
              <input
                className="request-header-input w-full text-sm"
                name="variableValue"
                type="text"
                ref={variableValueRef}
                onKeyDown={(e) => e.key === 'Enter' && handleAddButton()}
              />
              <button
                type="button"
                className="request-header-button"
                onClick={handleAddButton}
              >
                <Plus />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
