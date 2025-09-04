import { InferType, object, string } from 'yup';

export const signInSchema = (t: (key: string) => string) =>
  object({
    email: string()
      .trim()
      .transform((v) => v?.toLowerCase())
      .email(t('errors.invalidEmail'))
      .required(t('errors.requiredEmail')),

    password: string().trim().required(t('errors.requiredPassword')),
  });

export type SignInFormType = InferType<ReturnType<typeof signInSchema>>;
