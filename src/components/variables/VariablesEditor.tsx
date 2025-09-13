'use client';

import { Plus, Trash } from '@/components/svgs';
import { useRef, useState } from 'react';
import { useTranslations } from 'use-intl';
import { omit } from 'lodash';

type Variable = Record<string, string>;

export function VariablesEditor() {
  const t = useTranslations('Variables');
  const variableRef = useRef<HTMLInputElement>(null);
  const variableValueRef = useRef<HTMLInputElement>(null);
  const [variables, setVariables] = useState<Variable>({});

  const handleDelButton = (key: string) => {
    setVariables(omit(variables, key));
  };

  const handleAddButton = () => {
    const variableInput = variableRef.current;
    const variableValueInput = variableValueRef.current;
    if (!variableInput?.value.trim() || !variableValueInput?.value.trim())
      return;

    setVariables((prev) => ({
      ...prev,
      [variableInput.value.trim()]: variableValueInput?.value.trim(),
    }));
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
          {Object.entries(variables).map(([key, value]) => (
            <tr className="border-t-1 border-gray-600 p-1" key={key}>
              <td className="px-4 py-2 text-sm">{key}</td>
              <td className="flex w-full items-center justify-between gap-2 border-l-1 border-gray-600 px-4 py-1 text-sm">
                {value}{' '}
                <button
                  onClick={() => handleDelButton(key)}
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
