import { useTranslations } from 'next-intl';

interface RequestUrlInputProps {
  sendRequestUrlUp: (value: string) => void;
  requestUrl: string;
}

export const RequestUrlInput = ({
  sendRequestUrlUp,
  requestUrl,
}: RequestUrlInputProps) => {
  const t = useTranslations('RestFullClient');
  return (
    <div className="w-full p-1">
      <input
        onChange={(e) => sendRequestUrlUp(e.target.value)}
        value={requestUrl}
        name="requestUrl"
        className="request-url-input"
        placeholder={t('apiPlaceholder')}
      />
    </div>
  );
};
