import {
  FaAws,
  FaDocker,
  FaGitAlt,
  FaNodeJs,
  FaReact,
  FaDatabase,
} from "react-icons/fa";
import {
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const iconMap = {
  react: FaReact,
  nodejs: FaNodeJs,
  typescript: SiTypescript,
  mongodb: SiMongodb,
  express: SiExpress,
  tailwind: SiTailwindcss,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  git: FaGitAlt,
  docker: FaDocker,
  aws: FaAws,
  database: FaDatabase,
} as const;

export type IconKey = keyof typeof iconMap;

export const iconOptions: { key: IconKey; label: string }[] = [
  { key: "react", label: "React" },
  { key: "nodejs", label: "Node.js" },
  { key: "typescript", label: "TypeScript" },
  { key: "mongodb", label: "MongoDB" },
  { key: "express", label: "Express" },
  { key: "tailwind", label: "Tailwind" },
  { key: "javascript", label: "JavaScript" },
  { key: "html5", label: "HTML5" },
  { key: "css3", label: "CSS3" },
  { key: "git", label: "Git" },
  { key: "docker", label: "Docker" },
  { key: "aws", label: "AWS" },
  { key: "database", label: "Database" },
];

export function SkillIcon({ iconKey, className = "text-3xl" }: { iconKey: string; className?: string }) {
  const Icon = iconMap[iconKey as IconKey] ?? FaDatabase;
  return <Icon className={className} />;
}
