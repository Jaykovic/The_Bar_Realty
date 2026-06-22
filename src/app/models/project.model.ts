export interface Project {
  id: number;
  title: string;
  viewTitle: string;
  description: string;
  client: string;
  location: string;
  completionDate: string;
  projectType: string;
  technologies: string[];
  overview: string;
  objectives: string[];
  methodology: string;
  results: string;
  relatedProjects: string[];
  imageUrl: string;
  imageView: string;
  logoImg: string;
  tags: string[];
}
