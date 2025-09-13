'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/navigation';
import { Link } from '@/i18n/navigation';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { signInSchema } from '@/schemas/signIn';
import { ROUTES } from '@/config/routes';

import { createClient } from '@/utils/supabase/client';

import type { SignInFormType } from '@/schemas/signIn';

export const SignInForm = () => {
  const t = useTranslations('SignInForm');
  const schema = useMemo(() => signInSchema(t), [t]);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignInFormType>({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = handleSubmit(async (data: SignInFormType) => {
    setIsLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });
    if (error) {
      setError(error.message);
    } else {
      router.push('/restful-client');
    }
    setIsLoading(false);
  });

  return (
    <div className="w-md">
      <form onSubmit={onSubmit} className="mb-3">
        <div className="my-2 h-20">
          <Label htmlFor="email" className="mb-1">
            {t('emailLabel')}
          </Label>
          <Input
            {...register('email')}
            name="email"
            id="email"
            type="email"
            autoComplete="true"
            placeholder={t('emailPlaceholder')}
          />
          {errors.email && <p className="text-sm">{errors?.email.message}</p>}
        </div>

        <div className="my-2 h-20">
          <Label htmlFor="password" className="mb-1">
            {t('passwordLabel')}
          </Label>
          <Input
            {...register('password')}
            name="password"
            id="password"
            type="password"
            autoComplete="false"
            placeholder={t('passwordPlaceholder')}
          />
          {errors.password && (
            <p className="text-sm">{errors?.password.message}</p>
          )}
        </div>

        {error && <p className="text-center text-sm text-red-500">{error}</p>}

        <div className="mt-4 flex justify-center">
          <button
            disabled={!isValid || isLoading}
            type="submit"
            className="w-full"
          >
            {isLoading ? t('loadingButtonTitle') : t('submitButtonTitle')}
          </button>
        </div>
      </form>

      <p className="text-center text-sm">
        {t('dontHaveAccount')}{' '}
        <Link href={ROUTES.signUp} className="font-bold">
          {t('signUp')}
        </Link>
      </p>
    </div>
  );
};
