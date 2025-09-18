import { useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';

export default function AboutProject() {
  const t = useTranslations('AboutProject');
  const technologies = [
    'Next.js 15',
    'React 19',
    'TypeScript 5',
    'TailwindCSS 4',
    'Supabase',
    'React Hook Form',
    'Yup',
    'Vitest + Testing Library',
    'ESLint + Prettier + Husky',
  ];
  return (
    <section className="flex w-full flex-col justify-between gap-5 px-25 py-10">
      <div className="rounded-2xl p-8 text-center shadow-xl transition hover:shadow-2xl">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-indigo-100 p-4">
            <Globe className="h-10 w-10 text-indigo-600" />
          </div>
        </div>
        <h2 className="mb-4 text-3xl font-bold">{t('title')}</h2>
        <p className="mb-4 text-lg">{t('bio')}</p>
        <p className="mb-8 text-lg">{t('description')}</p>
        <h3 className="mb-4 text-xl font-semibold">{t('technologiesTitle')}</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-gray-100 px-4 py-2 text-gray-800 shadow-sm transition hover:bg-gray-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
