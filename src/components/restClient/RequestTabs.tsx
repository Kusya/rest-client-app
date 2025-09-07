import { Headers } from '@/components/restClient/Headers';
import { GeneratedCode } from '@/components/restClient/GeneratedCode';
import { BodyEditor } from '@/components/restClient/BodyEditor';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function RequestTabs() {
  const t = useTranslations('RestFulClient');

  const tabs = [
    { key: 'HEADERS', value: 'headersTitle' },
    { key: 'CODE', value: 'codeTitle' },
    { key: 'BODY', value: 'requestBodyTitle' },
  ];
  const [activeTab, setActiveTab] = useState<string>('HEADERS');

  return (
    <div className="w-full p-2">
      <div className="border-line flex border-b">
        {tabs.map((tab) => (
          <button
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

      <div className="bg-card p-1">
        {activeTab === 'HEADERS' && <Headers />}
        {activeTab === 'CODE' && <GeneratedCode />}
        {activeTab === 'BODY' && <BodyEditor />}
      </div>
    </div>
  );
}
