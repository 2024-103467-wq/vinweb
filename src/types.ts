export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
}

export interface ExperienceItem {
  period: string;
  title: string;
  location: string;
  points: string[];
  active?: boolean;
}

export interface EducationItem {
  period: string;
  title: string;
  school: string;
  desc: string;
}

export interface SkillItem {
  name: string;
  percentage: number;
}

export interface ToolItem {
  name: string;
  category: 'creative' | 'office' | 'collab';
  borderHoverClass: string;
  // We can render SVG by reference or element
  iconName: string;
}

export interface PortfolioItem {
  title: string;
  desc: string;
  tags: string[];
  image: string;
  link: string;
}
