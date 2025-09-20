'use client';

import { Plus, Trash } from '@/components/svgs';
import { memo, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'use-intl';
import { omit } from 'lodash';

export type Variables = Record<string, string>;
interface VariableRowProps {
  keyName: string;
  value: string;
  onDelete: (key: string) => void;
}

const VariableRow = memo(function VariableRow({
  keyName,
  value,
  onDelete,
}: VariableRowProps) {
  return (
    <tr className="border-t-1 border-gray-600 p-1">
      <td className="px-4 py-2 text-sm">{keyName}</td>
      <td className="flex w-full items-center justify-between gap-2 border-l-1 border-gray-600 px-4 py-1 text-sm">
        {value}
        <button
          onClick={() => onDelete(keyName)}
          className="request-header-button"
        >
          <Trash />
        </button>
      </td>
    </tr>
  );
});

export function VariablesEditor() {
  const t = useTranslations('Variables');
  const variableRef = useRef<HTMLInputElement>(null);
  const variableValueRef = useRef<HTMLInputElement>(null);
  const [variables, setVariables] = useState<Variables>(() => {
    try {
      const raw = localStorage.getItem('variables');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const savedVariables = localStorage.getItem('variables');
    if (!savedVariables) return;
    setVariables(JSON.parse(savedVariables));
  }, []);

  useEffect(() => {
    localStorage.setItem('variables', JSON.stringify(variables));
  }, [variables]);

  const handleDelButton = (key: string) => {
    setVariables(omit(variables, key));
  };

  const handleAddButton = () => {
    const key = variableRef.current?.value.trim();
    const value = variableValueRef.current?.value.trim();

    if (!key || !value) return;

    setVariables((prev) => ({ ...prev, [key]: value }));

    if (variableRef.current) variableRef.current.value = '';
    if (variableValueRef.current) variableValueRef.current.value = '';
    variableRef.current?.focus();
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
          {Object.keys(variables).length === 0 && (
            <tr>
              <td className="px-4 py-2 text-center text-sm" colSpan={2}>
                {t('noVariables')}
              </td>
            </tr>
          )}
          {Object.entries(variables).map(([key, value]) => (
            <VariableRow
              key={key}
              keyName={key}
              value={value}
              onDelete={handleDelButton}
            />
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
