export const techStackCategories = [
  {
    id: "languages",
    category: "Programming Languages",
    subtitle: "Core syntax, systems, & scripting",
    icon: "Code2",
    accent: "emerald",
    skills: [
      { name: "Python", level: "Advanced", type: "Core" },
      { name: "C++", level: "DSA & Systems", type: "Core" },
      { name: "TypeScript", level: "Strict Typing", type: "Core" },
      { name: "JavaScript", level: "Modern ES6+", type: "Core" },
      { name: "HTML5", level: "Semantic Markup", type: "Web" },
      { name: "CSS3", level: "Styling & Layout", type: "Web" }
    ]
  },
  {
    id: "frameworks",
    category: "Frameworks & Libraries",
    subtitle: "Full-stack application ecosystems",
    icon: "Layers",
    accent: "indigo",
    skills: [
      { name: "React", level: "Frontend Architecture", type: "UI" },
      { name: "Next.js", level: "SSR & Full-Stack", type: "Fullstack" },
      { name: "Node.js", level: "Asynchronous Runtime", type: "Backend" },
      { name: "Express", level: "RESTful Endpoints", type: "Backend" },
      { name: "Vite", level: "Build Tooling & HMR", type: "Tooling" },
      { name: "Tailwind CSS", level: "Design Tokens & Utility", type: "Styling" }
    ]
  },
  {
    id: "databases",
    category: "Databases & Cloud",
    subtitle: "Relational, document, & cloud platforms",
    icon: "Database",
    accent: "cyan",
    skills: [
      { name: "MongoDB", level: "Document Store NoSQL", type: "NoSQL" },
      { name: "Firebase", level: "Realtime DB & Auth", type: "Cloud" },
      { name: "Vercel", level: "Cloud Platform", type: "Deployment" },
      { name: "Netlify", level: "Edge Hosting", type: "Deployment" },
      { name: "Postman", level: "API Testing", type: "DevTools" }
    ]
  },
  {
    id: "tools",
    category: "Tools & Others",
    subtitle: "Developer workflows & CS foundations",
    icon: "Wrench",
    accent: "amber",
    skills: [
      { name: "Git & GitHub", level: "Version Control", type: "DevOps" },
      { name: "VS Code", level: "IDE & Extensions", type: "Editor" },
      { name: "Figma", level: "UI/UX Prototyping", type: "Design" },
      { name: "Canva", level: "Visual Assets", type: "Design" },
      { name: "npm", level: "Package Registry", type: "Tool" },
      { name: "System Design", level: "Distributed Systems", type: "Architecture" },
      { name: "Data Structures", level: "Algorithms in C++", type: "CS" },
      { name: "Algorithms", level: "Complexity Analysis", type: "CS" },
      { name: "Operating Systems", level: "Process & Memory", type: "CS" },
      { name: "Computer Networks", level: "Protocols & TCP/IP", type: "CS" },
      { name: "OOP", level: "Object-Oriented Design", type: "CS" },
      { name: "Responsive Design", level: "Mobile-First UX", type: "Frontend" }
    ]
  }
];

// Alias for backward compatibility
export const skillCategories = techStackCategories;
