import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Marquee } from '@/components/ui/Marquee';
import { BrandIcon, type BrandIconName } from '@/components/ui/BrandIcon';

type Tech = { name: string; icon: BrandIconName };

const ROW_A: Tech[] = [
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'Vue', icon: 'vuedotjs' },
  { name: 'Nuxt', icon: 'nuxt' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'React Native', icon: 'react' },
  { name: 'Flutter', icon: 'flutter' },
  { name: 'Swift', icon: 'swift' },
  { name: 'Kotlin', icon: 'kotlin' },
  { name: 'Figma', icon: 'figma' },
];

const ROW_B: Tech[] = [
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'NestJS', icon: 'nestjs' },
  { name: 'Python', icon: 'python' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'aiogram', icon: 'telegram' },
  { name: 'grammY', icon: 'telegram' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Redis', icon: 'redis' },
  { name: 'GraphQL', icon: 'graphql' },
  { name: 'Prisma', icon: 'prisma' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Vercel', icon: 'vercel' },
];

function Chip({ tech }: { tech: Tech }) {
  return (
    <span className="group mx-2 inline-flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] px-6 py-4 transition-colors duration-300 hover:border-line-strong md:mx-3 md:px-8 md:py-5">
      <BrandIcon name={tech.icon} className="h-6 w-6 text-fg-3 transition-colors duration-300 group-hover:text-accent-2 md:h-7 md:w-7" />
      <span className="whitespace-nowrap text-base font-medium text-fg-2 transition-colors group-hover:text-fg md:text-lg">{tech.name}</span>
    </span>
  );
}

export function Stack() {
  const t = useTranslations('stack');
  const all = [...ROW_A, ...ROW_B];
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative overflow-hidden py-24 md:py-36 cv-auto [--cis:620px] md:[--cis:720px] xl:[--cis:680px]">
      <div className="container-x">
        <SectionHeading id="stack-title" index="04" eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />
      </div>
      {/* Accessible list for assistive tech; the marquees are decorative copies */}
      <ul className="sr-only">
        {all.map((tech) => (
          <li key={tech.name}>{tech.name}</li>
        ))}
      </ul>
      <div className="mt-16 space-y-4 md:mt-20 md:space-y-6" aria-hidden="true">
        <Marquee duration={55}>
          {ROW_A.map((tech) => (
            <Chip key={tech.name} tech={tech} />
          ))}
        </Marquee>
        <Marquee duration={60} reverse>
          {ROW_B.map((tech) => (
            <Chip key={tech.name} tech={tech} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
