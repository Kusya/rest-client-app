import { useTranslations } from 'next-intl';

import { SharedModalOverlay } from '@/components/SharedModalOverlay';
import { SignUpForm } from '@/components/forms/SignUpForm';

export default function Page() {
  const t = useTranslations('SignUpForm');

  return (
    <SharedModalOverlay isOpen={true} title={t('formTitle')}>
      <SignUpForm />
    </SharedModalOverlay>
  );
}
