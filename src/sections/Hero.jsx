import React, { useState, useEffect } from 'react';
import {
  Mail,
  FileText,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubBrandIcon, GmailBrandIcon, LinkedinBrandIcon } from '../components/ui/Icons';
import { personalInfo } from '../data/personalInfo';
import { useHeroData, useSocialLinks } from '../hooks/usePortfolioCMS';
import { ProofStrip } from '../components/ui/ProofStrip';
import { SocialHoverCard } from '../components/ui/SocialHoverCard';
import { CuteCreature } from '../components/ui/CuteCreature';
import { HelloCompanion } from '../components/ui/HelloCompanion';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  if (hour >= 17 && hour < 22) return 'Good evening';
  return 'Good night';
}

export function Hero({ onOpenResume }) {
  const [greeting, setGreeting] = useState(getGreeting);
  const { data: hero } = useHeroData();
  const { data: social } = useSocialLinks();

  useEffect(() => {
    setGreeting(getGreeting());
  }, []);

  return (
    <section id="hero" className="pt-6 pb-4">
      {/* Top Header Row with Name on Left & Cute Character on Right */}
      <div className="flex items-center justify-between gap-2 sm:gap-4 mb-5">
        <div className="min-w-0">
          <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2 font-space">
            {hero?.name || personalInfo.name}
          </h1>

          {/* Subtitle with terminal prompt */}
          <div className="text-[13px] min-[400px]:text-sm sm:text-lg text-zinc-600 dark:text-zinc-400 font-sans flex items-center">
            <span className="mr-1.5 sm:mr-2 text-zinc-400 dark:text-zinc-600 font-mono font-bold">&gt;</span>
            <span className="text-zinc-800 dark:text-zinc-200 font-medium">
              {hero?.headline || 'B.Tech AI Student • Full-Stack Builder'}
            </span>
          </div>
        </div>

        <div className="mt-2 sm:mt-4 mr-1 sm:mr-6 shrink-0">
          <HelloCompanion />
        </div>
      </div>

      {/* Greeting in Calligraphy Font with cute Creature */}
      <div className="flex items-center gap-2 font-calligraphy text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mb-3 select-none">
        <span>{greeting}</span>
        <CuteCreature />
      </div>

      {/* Structured Bio Bullets (or custom CMS bio when edited in /admin) */}
      {hero?.bio && hero.bio !== personalInfo.bio ? (
        <p className="font-sans text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6 whitespace-pre-line">
          {hero.bio}
        </p>
      ) : (
        <ul className="space-y-3 font-sans text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
          <li className="flex items-start gap-2.5">
            <span className="text-zinc-900 dark:text-white font-bold select-none text-base leading-snug shrink-0">•</span>
            <span>
              I’m an{' '}
              <span className="underline underline-offset-4 decoration-zinc-400 dark:decoration-zinc-500 font-bold text-zinc-950 dark:text-white">
                AI Student
              </span>{' '}
              &amp;{' '}
              <span className="underline underline-offset-4 decoration-zinc-400 dark:decoration-zinc-500 font-bold text-zinc-950 dark:text-white">
                Full-Stack Developer
              </span>{' '}
              specializing in high-performance backends, low-level architecture design, and distributed scalability.
            </span>
          </li>

          <li className="flex items-start gap-2.5">
            <span className="text-zinc-900 dark:text-white font-bold select-none text-base leading-snug shrink-0">•</span>
            <span>
              Passionate about{' '}
              <span className="underline underline-offset-4 decoration-zinc-400 dark:decoration-zinc-500 font-bold text-zinc-950 dark:text-white">
                Backend Engineering
              </span>{' '}
              &amp;{' '}
              <span className="underline underline-offset-4 decoration-zinc-400 dark:decoration-zinc-500 font-bold text-zinc-950 dark:text-white">
                System Design
              </span>{' '}
              turning ideas into reliable, scalable software through clean architecture and thoughtful problem-solving.
            </span>
          </li>
        </ul>
      )}

      {/* Action Row: Social Hover Cards + Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        {/* Social Icons with Interactive Hover Cards */}
        <div className="flex items-center gap-2">
          {/* LinkedIn Hover Card */}
          <SocialHoverCard
            icon={LinkedinBrandIcon}
            href={social?.linkedin || personalInfo.linkedin}
            title="LinkedIn Profile"
            name={hero?.name || personalInfo.name}
            role={hero?.headline || 'Engineering @CreatoKite | Full Stack Software Engineer'}
            bannerSrc="/math-chalkboard-banner.png"
            avatarSrc={hero?.profileImage || '/tanuj-photo.png'}
            cardTheme="white"
          />

          {/* GitHub Hover Card */}
          <SocialHoverCard
            icon={GithubBrandIcon}
            href={social?.github || personalInfo.github}
            title="GitHub Profile"
            name={hero?.name || personalInfo.name}
            handle="tanujexe · he/him"
            role="Full-Stack Developer & AI Builder"
            stats="3 followers · 4 following"
            badge="Active Repos"
            bannerType="github-contributions"
            avatarSrc="/tanuj-avatar.png"
          />

          {/* Email Hover Card */}
          <SocialHoverCard
            icon={GmailBrandIcon}
            href={`mailto:${social?.email || personalInfo.email}`}
            title="Send Email"
            name={hero?.name || personalInfo.name}
            handle={social?.email || personalInfo.email}
            avatarSrc="/tanuj-photo.png"
            variant="pill"
          />
        </div>

        {/* Primary CTAs */}
        <div className="flex items-center gap-2 w-full sm:w-auto sm:ml-2 pt-1 sm:pt-0">
          <Link
            to={hero?.secondaryCtaLink || '/contact'}
            className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl text-xs font-sans font-medium border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition active:scale-95"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{hero?.secondaryCtaText || 'Contact'}</span>
          </Link>

          <a
            href={hero?.resumeUrl || personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl text-xs font-sans font-semibold bg-white text-black hover:bg-zinc-200 transition shadow-sm active:scale-95 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View Résumé</span>
            <ExternalLink className="w-3 h-3 ml-0.5" />
          </a>
        </div>
      </div>

      {/* Sarthak Sharma style Career Highlights & Proof Strip */}
      <ProofStrip />
    </section>
  );
}
