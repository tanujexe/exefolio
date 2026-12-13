import React from 'react';
import { Hero } from '../sections/Hero';
import { AboutSection } from '../sections/AboutSection';
import { AboutBento } from '../sections/AboutBento';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { EducationSection } from '../sections/EducationSection';
import { GitHubActivity } from '../sections/GitHubActivity';
import { RevealSection } from '../components/ui/RevealSection';
import { useSEO } from '../hooks/useSEO';

export function HomePage({
  onOpenResume,
  onOpenRecruiter,
  onOpenCommand
}) {
  useSEO({
    title: 'AI Engineering Student & Full-Stack Developer',
    description: 'Portfolio of Tanuj Agrawal, B.Tech AI student at MITS Gwalior and Full-Stack Developer building scalable web applications with React, Node.js, and practical AI. Creator of CreatoKite.',
    canonical: 'https://tanujagrawal.dev/'
  });

  return (
    <div className="home-route space-y-6">
      <Hero
        onOpenResume={onOpenResume}
        onOpenRecruiter={onOpenRecruiter}
        onOpenCommand={onOpenCommand}
      />
      <RevealSection>
        <AboutSection />
      </RevealSection>
      <RevealSection delay={40}>
        <AboutBento />
      </RevealSection>
      <RevealSection delay={40}>
        <ExperienceSection />
      </RevealSection>
      <RevealSection delay={40}>
        <ProjectsSection />
      </RevealSection>
      <RevealSection delay={40}>
        <EducationSection />
      </RevealSection>
      <RevealSection delay={40}>
        <GitHubActivity />
      </RevealSection>
    </div>
  );
}
