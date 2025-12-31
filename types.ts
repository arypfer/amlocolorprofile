export interface Bundle {
  id: string;
  name: string;
  description: string;
  count: number;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}