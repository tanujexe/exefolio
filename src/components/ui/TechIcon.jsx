import React from 'react';
import { 
  SiCplusplus, 
  SiPython, 
  SiJavascript, 
  SiTypescript,
  SiHtml5, 
  SiReact, 
  SiNextdotjs, 
  SiNodedotjs, 
  SiExpress, 
  SiVite,
  SiTailwindcss, 
  SiMongodb, 
  SiPostgresql,
  SiFirebase,
  SiGit, 
  SiGithub, 
  SiPostman, 
  SiLinux, 
  SiGnubash, 
  SiEjs,
  SiFastapi,
  SiFigma,
  SiCanvas,
  SiNpm,
  SiNetlify,
  SiVercel
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaCss3Alt } from 'react-icons/fa';
import { FaJava } from 'react-icons/fa6';
import { TbSql } from 'react-icons/tb';
import { 
  Network, 
  Boxes, 
  Globe, 
  Layers, 
  GitPullRequest, 
  Cpu, 
  Sparkles, 
  Terminal,
  Code,
  Laptop,
  Workflow,
  LineChart,
  Brain,
  BrainCircuit,
  Database,
  Server
} from 'lucide-react';

export function TechIcon({ name, className = "w-3.5 h-3.5" }) {
  if (!name) return <Code className={className} />;

  const lower = name.toLowerCase().trim();

  // Programming Languages
  if (lower.includes('c++')) {
    return <SiCplusplus className={`${className} text-[#00599C]`} />;
  }
  if (lower.includes('python')) {
    return <SiPython className={`${className} text-[#3776AB]`} />;
  }
  if (lower.includes('typescript') || lower === 'ts') {
    return <SiTypescript className={`${className} text-[#3178C6]`} />;
  }
  if (lower.includes('java') && !lower.includes('script')) {
    return <FaJava className={`${className} text-[#EA2D2E]`} />;
  }
  if (lower.includes('html')) {
    return <SiHtml5 className={`${className} text-[#E34F26]`} />;
  }
  if (lower.includes('css')) {
    if (lower.includes('tailwind')) return <SiTailwindcss className={`${className} text-[#06B6D4]`} />;
    return <FaCss3Alt className={`${className} text-[#1572B6]`} />;
  }
  if (lower === 'sql') {
    return <TbSql className={`${className} text-[#00758F] dark:text-[#38bdf8]`} />;
  }
  if (lower.includes('javascript') || lower === 'js') {
    return <SiJavascript className={`${className} text-[#F7DF1E]`} />;
  }

  // Frameworks & Libraries
  if (lower.includes('next')) {
    return <SiNextdotjs className={`${className} text-zinc-900 dark:text-white`} />;
  }
  if (lower.includes('react')) {
    return <SiReact className={`${className} text-[#61DAFB]`} />;
  }
  if (lower.includes('node')) {
    return <SiNodedotjs className={`${className} text-[#5FA04E]`} />;
  }
  if (lower.includes('express')) {
    return <SiExpress className={`${className} text-zinc-800 dark:text-zinc-200`} />;
  }
  if (lower.includes('vite')) {
    return <SiVite className={`${className} text-[#646CFF]`} />;
  }
  if (lower.includes('tailwind')) {
    return <SiTailwindcss className={`${className} text-[#06B6D4]`} />;
  }
  if (lower.includes('fastapi')) {
    return <SiFastapi className={`${className} text-[#009688]`} />;
  }
  if (lower.includes('ejs')) {
    return <SiEjs className={`${className} text-[#B4CA65]`} />;
  }

  // Databases
  if (lower.includes('mongo')) {
    return <SiMongodb className={`${className} text-[#47A248]`} />;
  }
  if (lower.includes('postgres')) {
    return <SiPostgresql className={`${className} text-[#4169E1]`} />;
  }
  if (lower.includes('firebase')) {
    return <SiFirebase className={`${className} text-[#F57C00] dark:text-[#FFCA28]`} />;
  }

  // Tools & Platforms
  if (lower.includes('github') || lower.includes('git')) {
    return <SiGithub className={`${className} text-zinc-800 dark:text-zinc-200`} />;
  }
  if (lower.includes('vs code') || lower.includes('vscode')) {
    return <VscVscode className={`${className} text-[#007ACC]`} />;
  }
  if (lower.includes('figma')) {
    return <SiFigma className={`${className} text-[#F24E1E]`} />;
  }
  if (lower.includes('canva')) {
    return <SiCanvas className={`${className} text-[#00C4CC]`} />;
  }
  if (lower.includes('npm')) {
    return <SiNpm className={`${className} text-[#CB3837]`} />;
  }
  if (lower.includes('netlify')) {
    return <SiNetlify className={`${className} text-[#00C7B7]`} />;
  }
  if (lower.includes('vercel')) {
    return <SiVercel className={`${className} text-zinc-900 dark:text-white`} />;
  }
  if (lower.includes('postman')) {
    return <SiPostman className={`${className} text-[#FF6C37]`} />;
  }
  if (lower.includes('linux') || lower.includes('bash')) {
    return <SiLinux className={`${className} text-[#FCC624]`} />;
  }

  // CS Concepts, AI & Data
  if (lower.includes('responsive')) {
    return <Laptop className={`${className} text-indigo-500 dark:text-indigo-400`} />;
  }
  if (lower.includes('oop') || lower.includes('object-oriented')) {
    return <Boxes className={`${className} text-amber-500 dark:text-amber-400`} />;
  }
  if (lower.includes('data structure') || lower.includes('dsa')) {
    return <Network className={`${className} text-emerald-500 dark:text-emerald-400`} />;
  }
  if (lower.includes('algorithm')) {
    return <Workflow className={`${className} text-cyan-500 dark:text-cyan-400`} />;
  }
  if (lower.includes('data science')) {
    return <LineChart className={`${className} text-amber-500 dark:text-amber-400`} />;
  }
  if (lower.includes('deep learning')) {
    return <BrainCircuit className={`${className} text-pink-500 dark:text-pink-400`} />;
  }
  if (lower.includes('machine learning') || lower.includes('ml')) {
    return <Brain className={`${className} text-violet-500 dark:text-violet-400`} />;
  }
  if (lower.includes('data engineering')) {
    return <Database className={`${className} text-teal-500 dark:text-teal-400`} />;
  }
  if (lower.includes('system design') || lower.includes('modular') || lower.includes('architecture')) {
    return <Layers className={`${className} text-sky-500 dark:text-sky-400`} />;
  }
  if (lower.includes('rest') || lower.includes('api')) {
    return <Globe className={`${className} text-blue-500 dark:text-blue-400`} />;
  }
  if (lower.includes('network') || lower === 'cn') {
    return <Network className={`${className} text-indigo-400`} />;
  }
  if (lower.includes('operating system') || lower.includes('os') || lower === 'os') {
    return <Cpu className={`${className} text-zinc-400`} />;
  }
  if (lower.includes('ai')) {
    return <Sparkles className={`${className} text-emerald-400`} />;
  }

  return <Terminal className={`${className} text-zinc-400`} />;
}
