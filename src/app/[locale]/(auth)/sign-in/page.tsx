import { useTranslations } from 'next-intl';

import { SharedModalOverlay } from '@/components/SharedModalOverlay';
import { SignInForm } from '@/components/forms/SignInForm';

export default function Page() {
  const t = useTranslations('SignInForm');

  return (
    <SharedModalOverlay isOpen={true} title={t('formTitle')}>
      <SignInForm />
    </SharedModalOverlay>
  );
}
