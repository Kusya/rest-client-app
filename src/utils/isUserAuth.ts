'use server';

import { getLocale } from 'next-intl/server';
import { redirect } from '@/i18n/navigation';
import { ROUTES } from '@/config/routes';
import { SupabaseClient } from '@supabase/supabase-js';

export const isUserAuth = async (supabase: SupabaseClient) => {
  const locale = await getLocale();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect({ href: ROUTES.signIn, locale: locale });
  }
};
