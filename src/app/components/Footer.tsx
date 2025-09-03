import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('HomePage');

  return <footer>{t('footerSign')}</footer>;
}
