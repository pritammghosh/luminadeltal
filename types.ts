export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  experience: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  detail: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ComparisonImage {
  before: string;
  after: string;
  label: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  className?: string;
}