'use client';

import { useTranslations } from 'next-intl';
import ErrorLocalePage from '@/components/pages/ErrorLocalePage';
import { HistoryRow } from '@/components/types/historyRow';
import { Link, useRouter } from '@/i18n/navigation';
import { ROUTES } from '@/config/routes';
import { Restful } from '@/components/svgs';

interface HistoryTableProps {
  initialRequests: HistoryRow[];
  error?: Error | null;
}

export const HistoryTable = ({ initialRequests, error }: HistoryTableProps) => {
  const t = useTranslations('History');
  const router = useRouter();
  if (error) {
    return (
      <ErrorLocalePage error={error} reset={() => window.location.reload()} />
    );
  }

  if (initialRequests.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center">
        <h2 className="mb-4 text-2xl">{t('emptyHistoryTitle')}</h2>
        <Link
          href={ROUTES.restfulClient}
          className="no-link-decoration no-hover-text text-l flex items-center gap-2 rounded border border-[var(--primary)] bg-[var(--primary)] px-4 py-2 hover:bg-[var(--chart-1)]"
        >
          <span className="h-5 w-5">
            <Restful />
          </span>
          {t('restClientLink')}
        </Link>
      </div>
    );
  }
  const tableHead: string[] = [
    t('thead.method'),
    t('thead.endpoint'),
    t('thead.status'),
    t('thead.duration'),
    t('thead.timestamp'),
    t('thead.size'),
  ];

  return (
    <div className="border-line my-2 overflow-x-auto rounded-md border">
      <table className="min-w-full border border-gray-200 bg-white">
        <thead className="bg-card">
          <tr>
            {tableHead.map((item, index) => {
              return (
                <th
                  key={index}
                  className="px-4 py-1 text-left text-sm font-medium"
                >
                  {item}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {initialRequests.map((request) => (
            <tr
              key={request.id}
              className="transition-all hover:bg-[var(--chart-1)]"
              onClick={() => router.push(request.row_action)}
            >
              <td className="border-b px-4 py-2">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    request.method === 'GET'
                      ? 'bg-blue-100 text-blue-800'
                      : request.method === 'POST'
                        ? 'bg-green-100 text-green-800'
                        : request.method === 'PUT'
                          ? 'bg-yellow-100 text-yellow-800'
                          : request.method === 'DELETE'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {request.method}
                </span>
              </td>
              <td
                className="max-w-xs truncate border-b px-4 py-2"
                title={request.endpoint}
              >
                {request.endpoint}
              </td>
              <td className="border-b px-4 py-2">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    request.response_status_code >= 200 &&
                    request.response_status_code < 300
                      ? 'bg-green-100 text-green-800'
                      : request.response_status_code >= 400 &&
                          request.response_status_code < 500
                        ? 'bg-yellow-100 text-yellow-800'
                        : request.response_status_code >= 500
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {request.response_status_code}
                </span>
              </td>
              <td className="border-b px-4 py-2">{request.duration} ms</td>
              <td className="border-b px-4 py-2">
                {new Date(request.created_at).toLocaleString()}
              </td>
              <td className="border-b px-4 py-2">
                {request.request_size > 0 &&
                  `${(request.request_size / 1024).toFixed(1)}KB / `}
                {(request.response_size / 1024).toFixed(1)}KB
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
