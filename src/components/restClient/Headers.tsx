import { useTranslations } from 'next-intl';

type TableRow = {
  key: string;
  value: string;
};

export const Headers = () => {
  const t = useTranslations('RestFulClient');
  const data: TableRow[] = [{ key: 'Authorization', value: 'Bearer' }];

  return (
    <div className="border-line overflow-x-auto rounded-md border">
      <table className="min-w-full">
        <thead className="bg-card">
          <tr>
            <th className="border-b px-4 py-2 text-left text-sm font-medium">
              {t('headersKey')}
            </th>
            <th className="border-b px-4 py-2 text-left text-sm font-medium">
              {t('headersValue')}
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="border-b px-4 py-2 text-sm">{row.key}</td>
              <td className="border-b px-4 py-2 text-sm">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
