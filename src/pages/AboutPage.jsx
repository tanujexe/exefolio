import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/personalInfo';
import { TechIcon } from '../components/ui/TechIcon';
import { RevealSection } from '../components/ui/RevealSection';
import { useSEO } from '../hooks/useSEO';
import {
  useAboutData,
  useHeroData,
  useExperienceData,
  useEducationData,
  useSkillsData,
} from '../hooks/usePortfolioCMS';

const SKILL_LEVEL = {
  Python: 3,
  'C++': 3,
  TypeScript: 2,
  JavaScript: 3,
  HTML5: 3,
  CSS3: 3,
  React: 3,
  'Next.js': 2,
  'Node.js': 3,
  Express: 3,
  Vite: 3,
  'Tailwind CSS': 3,
  MongoDB: 3,
  Firebase: 2,
  Vercel: 3,
  Netlify: 2,
  Postman: 3,
  'Git & GitHub': 3,
  'VS Code': 3,
  Figma: 2,
  Canva: 3,
  npm: 3,
  'System Design': 2,
  'Data Structures': 3,
  Algorithms: 3,
  'Operating Systems': 2,
  'Computer Networks': 2,
  OOP: 3,
  'Responsive Design': 3,
};

function CrosshairTarget({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-7 h-7 flex items-center justify-center text-zinc-300 dark:text-zinc-800 pointer-events-none ${className}`}
    >
      <span className="absolute inset-x-0 h-px bg-current" />
      <span className="absolute inset-y-0 w-px bg-current" />
      <span className="w-3.5 h-3.5 rounded-full border border-current" />
    </div>
  );
}

function SkillIconDisplay({ skill }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [cdnFailed, setCdnFailed] = useState(false);

  const rawIcon = typeof skill.icon === 'string' ? skill.icon.trim() : '';
  const isImageUrl = /^(\/|https?:\/\/|data:image\/)/i.test(rawIcon);

  if (isImageUrl && !imgFailed) {
    return (
      <img
        src={rawIcon}
        alt={skill.name}
        onError={() => setImgFailed(true)}
        className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
      />
    );
  }

  // Known local crisp icons handled by TechIcon
  const lower = (skill.name || '').toLowerCase();
  const hasBuiltInIcon =
    /(c\+\+|python|javascript|typescript|html|css|react|next|node|express|vite|tailwind|mongo|postgres|sql|firebase|git|postman|linux|bash|ejs|fastapi|figma|canva|npm|netlify|vercel|vs code|vscode|java|data structures|algorithms|system design|operating systems|computer networks|oop|responsive)/.test(
      lower
    );

  if (!hasBuiltInIcon && !cdnFailed && skill.name) {
    const slug = lower.replace(/[^a-z0-9]/g, '');
    if (slug) {
      return (
        <img
          src={`https://cdn.simpleicons.org/${slug}`}
          alt={skill.name}
          onError={() => setCdnFailed(true)}
          className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
        />
      );
    }
  }

  return <TechIcon name={skill.name} className="w-8 h-8 sm:w-9 sm:h-9" />;
}

function SimpleGreetingVisual({ compact = false, imageUrl }) {
  return (
    <div className="flex items-center justify-center select-none shrink-0">
      <div
        className={
          compact
            ? 'w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800/90 bg-[#101218] shadow-md'
            : 'w-44 h-44 xl:w-52 xl:h-52 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800/90 bg-[#101218] shadow-xl transition-transform duration-300 hover:scale-[1.03]'
        }
      >
        <img
          src={imageUrl || 'https://media1.tenor.com/m/tZjlOSqDtmEAAAAC/ackerman-levi-rage.gif'}
          alt="About visual"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
}

export function AboutPage() {
  useSEO({
    title: 'About',
    description:
      'About Tanuj Agrawal — AI Engineering student at MITS Gwalior and Full-Stack Developer building scalable web platforms and practical AI software.',
    canonical: 'https://tanujagrawal.dev/about',
  });

  const { data: about } = useAboutData();
  const { data: hero } = useHeroData();
  const { data: experiences } = useExperienceData();
  const { data: educationList } = useEducationData();
  const { data: skills } = useSkillsData();

  const groupedSkills = Object.values(
    skills.reduce((acc, skill) => {
      const cat = skill.category || 'Other';
      if (!acc[cat]) acc[cat] = { id: cat, category: cat, skills: [] };
      acc[cat].skills.push(skill);
      return acc;
    }, {})
  );

  return (
    <div className="pt-6 pb-8 space-y-14">
      {/* 1. About Hero + Greeting Visual */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <h1 className="font-display text-5xl sm:text-6xl font-medium tracking-[-0.04em] text-zinc-950 dark:text-white lowercase">
                {about?.heading || 'about'}
              </h1>
              <div className="lg:hidden">
                <SimpleGreetingVisual compact imageUrl={about?.profileImage} />
              </div>
            </div>

            <p className="font-display text-xl sm:text-2xl font-normal leading-[1.35] tracking-[-0.025em] text-zinc-700 dark:text-zinc-300">
              {about?.introduction ||
                "i'm an AI engineering student, full-stack developer, and problem solver obsessed with building fast, reliable software."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={hero?.resumeUrl || personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-zinc-300 dark:border-white/25 text-xs font-sans font-medium text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-white hover:bg-zinc-100/70 dark:hover:bg-white/5 transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>view résumé</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <SimpleGreetingVisual imageUrl={about?.profileImage} />
          </div>
        </div>
      </section>

      {/* 2. 3-Column Minimal Stats Strip */}
      <RevealSection>
        <section className="relative space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="space-y-2 sm:space-y-2.5">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">experience</span>
                <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
              </div>
              <p className="font-display text-lg sm:text-xl font-medium text-zinc-950 dark:text-white">
                {experiences[0]?.company || 'CreatoKite'}
              </p>
            </div>

            <div className="hidden sm:block space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">location</span>
                <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
              </div>
              <p className="font-display text-xl font-medium text-zinc-950 dark:text-white">
                {about?.location || 'India (IST)'}
              </p>
            </div>

            <div className="space-y-2 sm:space-y-2.5">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">open for work</span>
                <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
              </div>
              <p className="font-display text-lg sm:text-xl font-medium text-zinc-950 dark:text-white inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                <span>{hero?.availabilityStatus || 'Available'}</span>
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <CrosshairTarget />
          </div>
        </section>
      </RevealSection>

      {/* 3. Editorial Portrait + .hello Story */}
      <RevealSection delay={40}>
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="group/portrait relative w-full max-w-[280px] aspect-[3/4] rounded-xl overflow-hidden border border-zinc-200 dark:border-[#1a1a1a] bg-[#080808] transition-all duration-500 hover:border-zinc-400 dark:hover:border-[#333333] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)]">
              <img
                src="/tanuj-editorial.jpg"
                alt={personalInfo.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top grayscale contrast-115 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/portrait:grayscale-0 group-hover/portrait:contrast-100 group-hover/portrait:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 z-10 px-3.5 py-2 border-t border-white/10 bg-black/50 backdrop-blur-sm flex items-center justify-between font-mono text-[10px] text-zinc-300">
                <span>{personalInfo.handle}</span>
                <span>0 &rarr; 1</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">hello</span>
              <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-normal leading-[1.45] tracking-[-0.02em] text-zinc-900 dark:text-zinc-100">
              {about?.description && about.description !== personalInfo.bio ? (
                about.description
              ) : (
                <>
                  I&apos;m {hero?.name || personalInfo.name}.
                  <br />
                  A full-stack developer and B.Tech Artificial Intelligence student at MITS Gwalior
                  focused on building scalable web architectures, practical AI software, and clean
                  interfaces that feel intentional from database query to final pixel.
                </>
              )}
            </h2>
          </div>
        </section>
      </RevealSection>

      {/* 4. .work experience & Education Rows */}
      <RevealSection delay={40}>
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">experience &amp; education</span>
            <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="relative py-7 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-start"
              >
                <div className="font-sans text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-100">
                  {exp.period}
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 dark:border-zinc-800 p-1 flex items-center justify-center shrink-0 mt-0.5 overflow-hidden">
                    <img
                      src={exp.logo || '/creatokite-logo.png'}
                      alt={`${exp.company} Logo`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                      {exp.company}
                    </h3>
                    <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {(() => {
                        const extra = Array.isArray(exp.roles)
                          ? exp.roles.map((r) => r.title).filter(Boolean)
                          : [];
                        if (extra.length === 0) return exp.role;
                        const all =
                          exp.role &&
                          !extra.some((t) => t.toLowerCase() === exp.role.trim().toLowerCase())
                            ? [...extra, exp.role]
                            : extra;
                        return all.join(' → ');
                      })()}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-sans leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {exp.description}
                </p>
                <CrosshairTarget className="hidden md:flex absolute -bottom-3.5 right-8 bg-white dark:bg-black" />
              </div>
            ))}

            {educationList.map((edu, idx) => (
              <div key={edu.id || idx} className="relative py-7 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-start">
                <div className="font-sans text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-100">
                  {edu.startDate || '2025'} – {edu.currentlyStudying ? 'Present' : edu.endDate || '2029'}
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-1 flex items-center justify-center shrink-0 mt-0.5">
                    <img
                      src={edu.logo || '/mits-logo.png'}
                      alt={edu.institution}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {edu.degree}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-sans leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {edu.description || `CGPA: ${edu.grade || personalInfo.education.cgpa}`}
                </p>
                <CrosshairTarget className="hidden md:flex absolute -bottom-3.5 right-8 bg-white dark:bg-black" />
              </div>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* 5. .skills (dotrwt.in/about stack-section style) */}
      <RevealSection delay={40}>
        <section className="space-y-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">skills</span>
            <div className="h-px bg-zinc-200 dark:bg-[#1a1a1a] flex-1" />
          </div>

          <div className="space-y-14">
            {groupedSkills.map((group) => (
              <div key={group.id} className="relative space-y-6 pb-4">
                <h3 className="font-display text-2xl font-medium tracking-tight text-zinc-950 dark:text-white">
                  {group.category}
                </h3>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-10 gap-y-6 sm:gap-y-9">
                  {group.skills.map((skill) => {
                    const level = SKILL_LEVEL[skill.name] ?? 2;
                    return (
                      <div key={skill.id || skill.name} className="group/skill flex flex-col gap-2 sm:gap-3 min-w-0">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-start transition-transform duration-300 group-hover/skill:scale-110">
                          <SkillIconDisplay skill={skill} />
                        </div>

                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center justify-between gap-1.5 sm:gap-3">
                            <h4 className="font-display text-base sm:text-lg font-medium tracking-tight text-zinc-950 dark:text-white truncate">
                              {skill.name}
                            </h4>
                            <div
                              className="flex items-center gap-1 shrink-0"
                              title={`Proficiency: Level ${level} of 3`}
                            >
                              {[1, 2, 3].map((dot) => (
                                <span
                                  key={dot}
                                  className={`w-1.5 h-1.5 rounded-full transition-colors ${level >= dot
                                    ? 'bg-zinc-950 dark:bg-white'
                                    : 'border border-zinc-300 dark:border-[#333333]'
                                    }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="font-mono text-[11px] text-zinc-500 dark:text-[#666666] lowercase">
                            {skill.level || 'core'}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <CrosshairTarget className="hidden sm:flex ml-auto mt-2" />
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg border border-zinc-300 dark:border-white/25 text-xs font-sans font-medium text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-white hover:bg-zinc-100/70 dark:hover:bg-white/5 transition-all"
            >
              <span>let&apos;s build something together</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </RevealSection>
    </div>
  );
}
