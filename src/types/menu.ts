export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image?: string;
  badges?: MenuBadge[];
  isSignature?: boolean;
  isPremium?: boolean;
}

export type MenuCategory =
  | "appetizers"
  | "sushi"
  | "steaks"
  | "burgers"
  | "beverages";

export type MenuBadge = "signature" | "premium" | "spicy" | "vegetarian" | "new";

export interface MenuSpread {
  category: MenuCategory;
  title: string;
  subtitle: string;
  coverImage: string;
  items: MenuItem[];
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  partySize: number;
  date: string;
  time: string;
  specialRequests?: string;
}

export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "interior" | "food" | "bar" | "kitchen" | "events";
}
