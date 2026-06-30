export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  description: string;
  tags: string[];
  variant: "erp" | "data";
}

export interface Project {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  level: number; // 0–10, drives the bar fill
}

export interface SkillColumn {
  title: string;
  variant: "erp" | "data";
  skills: SkillItem[];
}

export interface StatItem {
  value: string;
  label: string;
}
