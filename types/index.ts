export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
};

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
};

export type Feature = {
  title: string;
  description: string;
  icon: "timer" | "award" | "sparkles" | "heart";
};
