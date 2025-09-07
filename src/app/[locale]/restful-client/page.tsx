'use client';
import { EndpointUrl } from '@/components/restClient/EndpointUrl';
import { Method } from '@/components/restClient/Method';
import { Headers } from '@/components/restClient/Headers';
import { GeneratedCode } from '@/components/restClient/GeneratedCode';
import { BodyEditor } from '@/components/restClient/BodyEditor';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

const tabs = ['HEADERS', 'CODE', 'BODY'];

export default function Page() {
  const t = useTranslations('RestFulClient');
  const [method, setMethod] = useState('');

  const [activeTab, setActiveTab] = useState<string>('HEADERS');

  return (
    <div className="bg-card border-card-line rounded-lg border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('restClient')}</h1>
      <div className="flex w-full flex-row items-center justify-center">
        <Method sendMethodUp={setMethod} />
        <EndpointUrl />
        <button className="mx-1">{t('sendBtn')}</button>
      </div>
      <div>{method}</div>
      <div className="w-full p-2">
        <div className="border-line flex border-b">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`tab bg-card px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab ? 'active' : ''
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-card p-1">
          {activeTab === 'HEADERS' && <Headers />}
          {activeTab === 'CODE' && <GeneratedCode />}
          {activeTab === 'BODY' && <BodyEditor />}
        </div>
      </div>

      {/* <Responce /> */}
    </div>
  );
}
