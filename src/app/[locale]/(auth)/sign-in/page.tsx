import { useTranslations } from 'next-intl';

import { SignInForm } from '@/components/forms/SignInForm';

export default function Page() {
  const t = useTranslations('SignInForm');

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <h1 className="mb-3 text-center text-2xl">{t('formTitle')}</h1>
      <SignInForm />
    </div>
  );
}
