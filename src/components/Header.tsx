import { useTranslations } from 'next-intl';

export default function Header() {
  const t = useTranslations('HomePage');

  return <header>{t('headerTitle')}</header>;
}
