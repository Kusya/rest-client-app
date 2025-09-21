import { useTranslations } from 'next-intl';
import { GraduationCap, BookOpen, Users, BadgeCheck } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export default function AboutCourse() {
  const t = useTranslations('AboutCourse');

  const features = [
    {
      icon: <Users className="text-primary h-8 w-8" />,
      title: t('forEveryoneTitle'),
      description: t('forEveryoneDescription'),
    },
    {
      icon: <BookOpen className="text-primary h-8 w-8" />,
      title: t('materialsTitle'),
      description: t('materialsDescription'),
    },
    {
      icon: <GraduationCap className="text-primary h-8 w-8" />,
      title: t('freeEducationTitle'),
      description: t('freeEducationDescription'),
    },
    {
      icon: <BadgeCheck className="text-primary h-8 w-8" />,
      title: t('certificateTitle'),
      description: t('certificateDescription'),
    },
  ];

  return (
    <section className="flex w-full flex-col justify-between gap-5 px-25 py-10">
      <h2 className="mb-4 max-w-2xl text-4xl font-bold">{t('title')}</h2>
      <div className="flex flex-row flex-wrap justify-center gap-10">
        {features.map((feature, index) => (
          <Link
            key={index}
            href={'https://rs.school/courses/reactjs'}
            className="no-link-decoration no-hover-text flex max-w-md flex-col items-center gap-4 p-6 text-center shadow-md transition-transform duration-300 hover:scale-102"
          >
            <div className="rounded-full bg-indigo-100 p-3">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-[var(--accent)]">
              {feature.title}
            </h3>
            <p>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
