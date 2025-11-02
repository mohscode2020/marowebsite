export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  icon: string;
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  mode: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  description: string;
  metrics: {
    label: string;
    value: string;
  }[];
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}
