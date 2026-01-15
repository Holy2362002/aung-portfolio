
export interface Project {
  title: string;
  role: string;
  description: string[];
  techStack: string[];
  link?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Certification {
  name: string;
  year: string;
}

export interface PortfolioData {
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedIn: string;
  github: string;
  summary: string;
  skills: SkillCategory[];
  projects: Project[];
  education: string;
  certifications: Certification[];
  languages: string[];
  interests: string[];
  profileImage?: string;
}
