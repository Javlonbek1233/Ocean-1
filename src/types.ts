export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "brews" | "oceanic" | "caviar-confections" | "elixirs";
  tags: string[];
  image: string;
  rating: number;
  isFeatured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "ambiance" | "brews" | "delicacies";
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  image: string;
  date: string;
}

export interface Statistic {
  label: string;
  value: number;
  suffix: string;
  description: string;
}
