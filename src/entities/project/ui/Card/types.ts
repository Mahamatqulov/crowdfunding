export interface Project {
  id: number;
  avatar: string;
  title: string;
  creator: string;
  daysLeft: number;
  fundingPercentage: number;
  description: string;
  tags: string[];
}
export interface CardProps {
  project: Project;
}
