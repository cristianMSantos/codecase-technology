export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  technologies: string[];
  results?: string;
}

export interface Technology {
  name: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}
