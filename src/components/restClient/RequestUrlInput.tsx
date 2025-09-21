import { useTranslations } from 'next-intl';

interface RequestUrlInputProps {
  sendRequestUrlUp: (value: string) => void;
  requestUrl: string;
}

export const RequestUrlInput = ({
  sendRequestUrlUp,
  requestUrl,
}: RequestUrlInputProps) => {
  const t = useTranslations('RestFulClient');
  return (
    <div className="w-full p-1">
      <input
        aria-label="Request Url"
        onChange={(e) => sendRequestUrlUp(e.target.value)}
        value={requestUrl}
        name="requestUrl"
        className="request-url-input"
        placeholder={t('apiPlaceholder')}
        required
      />
    </div>
  );
};
