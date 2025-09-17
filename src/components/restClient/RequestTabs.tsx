import { RequestHeaders } from '@/components/restClient/RequestHeaders';
import { CodeGenerator } from '@/components/restClient/GeneratedCode';
import { BodyEditor } from '@/components/restClient/BodyEditor';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { HeaderRow } from '../types/header';
import { RequestContent } from '../types/requestContent';

interface RequestTabsProps {
  requestHeaders: HeaderRow[];
  setRequestHeaders: (value: HeaderRow[]) => void;
  requestBody: string;
  setRequestBody: (value: string) => void;
  request?: RequestContent;
}

export const RequestTabs = ({
  requestHeaders,
  setRequestHeaders,
  requestBody,
  setRequestBody,
  request,
}: RequestTabsProps) => {
  const t = useTranslations('RestFulClient');

  const tabs = [
    { key: 'HEADERS', value: 'headersTitle' },
    { key: 'BODY', value: 'requestBody.Title' },
    { key: 'CODE', value: 'code.Title' },
  ];
  const [activeTab, setActiveTab] = useState<string>('HEADERS');

  return (
    <div className="w-full p-2">
      <div className="border-card-line flex border-b">
        {tabs.map((tab) => (
          <button
            type="button"
            aria-label={tab.key + 'Tab'}
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`tab bg-card px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              activeTab === tab.key ? 'active' : ''
            }`}
          >
            {t(tab.value)}
          </button>
        ))}
      </div>

      <div className="bg-card">
        {activeTab === 'HEADERS' && (
          <RequestHeaders
            requestHeaders={requestHeaders}
            setRequestHeaders={setRequestHeaders}
          />
        )}
        {activeTab === 'BODY' && (
          <BodyEditor
            requestBody={requestBody}
            setRequestBody={setRequestBody}
          />
        )}
        {activeTab === 'CODE' && <CodeGenerator requestContent={request} />}
      </div>
    </div>
  );
};
