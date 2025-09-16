'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Plus, Trash } from '@/components/svgs';
import { HeaderRow } from '../types/header';

interface RequestHeadersProps {
  requestHeaders: HeaderRow[];
  setRequestHeaders: (value: HeaderRow[]) => void;
}

export const RequestHeaders = ({
  requestHeaders,
  setRequestHeaders,
}: RequestHeadersProps) => {
  const [keyHeader, setKeyHeader] = useState('');
  const [valueHeader, setValueHeader] = useState('');
  const t = useTranslations('RestFulClient');

  const handleAddButton = () => {
    if (keyHeader === '' || valueHeader === '') return;
    const newRequestHeader = {
      key: keyHeader.trim(),
      value: valueHeader.trim(),
    };
    setRequestHeaders([...requestHeaders, newRequestHeader]);
    setKeyHeader('');
    setValueHeader('');
  };

  const handleDelButton = (index: number) => {
    const newRequestHeaders = [...requestHeaders];
    newRequestHeaders.splice(index, 1);
    setRequestHeaders(newRequestHeaders);
  };

  return (
    <div className="border-card-line my-2 overflow-x-auto rounded-md border">
      <table className="min-w-full">
        <thead className="bg-card">
          <tr>
            <th className="px-4 py-1 text-left text-sm font-medium">
              {t('headersKey')}
            </th>
            <th className="px-4 py-1 text-left text-sm font-medium">
              {t('headersValue')}
            </th>
          </tr>
        </thead>
        <tbody>
          {requestHeaders.map((row, index) => (
            <tr className="border-card-line border-t-1 p-1" key={index}>
              <td className="px-4 py-2 text-sm">{row.key}</td>
              <td className="border-card-line flex w-full items-center justify-between gap-2 border-l-1 px-4 py-1 text-sm">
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
          <tr className="border-card-line border-t-1 px-4 py-1">
            <td className="p-1">
              <input
                aria-label="Header Key"
                className="request-header-input w-full text-sm"
                name="keyHeader"
                type="text"
                value={keyHeader}
                onChange={(e) => setKeyHeader(e.target.value)}
              />
            </td>
            <td className="border-card-line flex w-full flex-1 items-center gap-2 border-l-1 px-4 py-1">
              <input
                aria-label="Header Value"
                className="request-header-input w-full text-sm"
                name="keyValue"
                type="text"
                value={valueHeader}
                onChange={(e) => setValueHeader(e.target.value)}
              />
              <button
                aria-label="Add Header"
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
};
