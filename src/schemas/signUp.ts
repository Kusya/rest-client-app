import { InferType, object, ref, string } from 'yup';

const HAS_LETTER = /(?=.*\p{L})/u;
const HAS_UPPER = /(?=.*\p{Lu})/u;
const HAS_DIGIT = /(?=.*\p{N})/u;
const HAS_SPECIAL = /(?=.*[\p{P}\p{S}])/u;

export const signUpSchema = (t: (key: string) => string) =>
  object({
    name: string()
      .trim()
      .required(t('errors.requiredName'))
      .matches(/^[A-Z][a-zA-Z\s]*$/, t('errors.capitalizeFirstLetter')),

    email: string()
      .trim()
      .transform((v) => v?.toLowerCase())
      .email(t('errors.invalidEmail'))
      .required(t('errors.requiredEmail')),

    password: string()
      .trim()
      .test('len-8', t('errors.min8'), (v) => !!v && Array.from(v).length >= 8)
      .matches(HAS_LETTER, t('errors.letter'))
      .matches(HAS_UPPER, t('errors.upper'))
      .matches(HAS_DIGIT, t('errors.digit'))
      .matches(HAS_SPECIAL, t('errors.special'))
      .required(t('errors.requiredPassword')),

    passwordConfirmation: string()
      .trim()
      .required(t('errors.requiredPasswordConfirmation'))
      .oneOf([ref('password')], t('errors.passwordsMatch')),
  });

export type SignUpFormType = InferType<ReturnType<typeof signUpSchema>>;
