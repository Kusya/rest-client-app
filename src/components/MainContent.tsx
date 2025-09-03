import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

export default function MainContent() {
  const t = useTranslations('HomePage');

  return (
    <main>
      <button>{t('button')}</button>
      <Link href="/notFoundPage">{t('notFoundPage')}</Link>
      {/* UnAuthorized
                                                      |
|   +--------------------------------------------+   |
|   |                                            |   |
|   |                Welcome!                    |   |
|   |                                            |   |
|   |           [Sign In] [Sign Up]              |   |
|   |                                            |   |
|   +--------------------------------------------+   |
|                                                    |
Authorized
|                                                    |
|   +--------------------------------------------+   |
|   |                                            |   |
|   |         Welcome Back, [Username]!          |   |
|   |                                            |   |
|   +--------------------------------------------+   |
|                                                    |
|  +--------------------------------------------+    |
|  |    REST Client | History | Variables       |    |
|  +--------------------------------------------+    | */}
    </main>
  );
}
