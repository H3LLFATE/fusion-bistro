export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Starters' | 'Mains' | 'Desserts' | 'Drinks';
  image?: string;
  isChefSpecial?: boolean;
}

export interface GalleryImage {
  url: string;
  alt: string;
  title: string;
}
