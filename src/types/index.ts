export interface Service {
  num: string;
  title: string;
  desc: string;
}

export interface Project {
  id: number;
  title: string;
  desc: string;
  img: string;
}

export interface Award {
  num: string;
  title: string;
  project: string;
  category: string;
  year: string;
}

export interface Testimonial {
  num: string;
  name: string;
  active: boolean;
  text?: string;
}
