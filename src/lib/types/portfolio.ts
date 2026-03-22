export interface Project {
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  level: number;
  hint?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  period: string;
  role: string;
  highlights: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}
