export interface Property {
  id: string;
  name: string;
  category: 'Apartment' | 'Luxury Villa' | 'Penthouse' | 'Commercial Space' | 'Plot' | 'Farmhouse';
  location: string;
  price: string;
  numericPrice: number;
  bedrooms: number;
  bathrooms: number;
  area: string;
  description: string;
  image: string;
  images: string[];
  features: string[];
  tag: string;
  isFeatured?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  phone: string;
  email: string;
  image: string;
  rating: number;
  listingsCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  propertyBought: string;
  comment: string;
  image: string;
  stars: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}
