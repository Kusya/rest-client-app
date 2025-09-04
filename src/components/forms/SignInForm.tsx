'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { signInSchema } from '@/schemas/signIn';

import type { SignInFormType } from '@/schemas/signIn';

export const SignInForm = () => {
  const t = useTranslations('SignInForm');
  const schema = useMemo(() => signInSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignInFormType>({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = handleSubmit((data: SignInFormType) => {
    console.log(data);
  });

  return (
    <div className="w-md">
      <form onSubmit={onSubmit}>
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

        <button disabled={!isValid} type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};
