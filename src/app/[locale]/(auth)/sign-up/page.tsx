import { useTranslations } from 'next-intl';

import { SignUpForm } from '@/components/forms/SignUpForm';

export default function Page() {
  const t = useTranslations('SignUpForm');

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <h1 className="mb-3 text-center text-2xl">{t('formTitle')}</h1>
      <SignUpForm />
    </div>
  );
}
