import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import { hasLocale, Locale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import Footer from '@/components/Footer';
import HeaderWrapper from '@/components/HeaderWrapper';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

type LocalLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(
  props: Omit<LayoutProps<'/[locale]'>, 'children'>
) {
  const { locale } = await props.params;

  const t = await getTranslations({
    locale: locale as Locale,
    namespace: 'LocaleLayout',
  });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function LocalLayout({
  children,
  params,
}: LocalLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  let session;
  try {
    const supabase = await createClient();
    const {
      data: { user: supabaseSession },
    } = await supabase.auth.getUser();
    session = supabaseSession;
  } catch (error) {
    console.error('Failed to create Supabase client:', error);
  }

  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider>
          <AuthProvider initialSession={session}>
            <div className="flex min-h-[100vh] flex-col pt-[92px]" id="root">
              <HeaderWrapper />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </AuthProvider>
        </NextIntlClientProvider>
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html>
  );
}
