import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

function AboutTeam() {
  const t = useTranslations('AboutTeam');
  const team = [
    {
      name: t('kusya.name'),
      position: t('kusya.position'),
      src: t('kusya.src'),
      bio: t('kusya.bio'),
      github: t('kusya.github'),
    },
    {
      name: t('mikalai.name'),
      position: t('mikalai.position'),
      src: t('mikalai.src'),
      bio: t('mikalai.bio'),
      github: t('mikalai.github'),
    },
    {
      name: t('alexey.name'),
      position: t('alexey.position'),
      src: t('alexey.src'),
      bio: t('alexey.bio'),
      github: t('alexey.github'),
    },
  ];

  return (
    <section className="flex w-full flex-col justify-between gap-5 px-25 py-10">
      <h2 className="mb-4 max-w-2xl text-4xl font-bold">{t('title')}</h2>
      <div className="flex flex-row flex-wrap justify-center gap-10">
        {team.map((member, index) => (
          <Link
            key={index}
            href={member.github}
            className="no-link-decoration no-hover-text flex max-w-3xl cursor-pointer gap-7 p-5 shadow-md transition-transform duration-300 hover:scale-102"
          >
            <div className="flex w-30 shrink-0 flex-col gap-2">
              <Image
                width={100}
                height={100}
                src={member.src}
                alt="team member avatar"
                className="rounded-full border-4 border-[var(--accent)]"
              />
              <h3 className="text-2xl font-bold text-[var(--accent)]">
                {member.name}
              </h3>
              <p>{member.position}</p>
            </div>
            <p>{member.bio}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default AboutTeam;
