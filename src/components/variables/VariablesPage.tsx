import { useTranslations } from 'next-intl';
import { VariablesEditor } from './VariablesEditor';

export default function VariablesPage() {
  const t = useTranslations('Variables');
  return (
    <div className="bg-card border-card-line w-full border p-4">
      <h1 className="mb-3 text-center text-2xl">{t('pageTitle')}</h1>
      <VariablesEditor />
    </div>
  );
}
