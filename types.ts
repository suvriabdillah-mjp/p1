
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: string;
  rating: number;
  condition: 'New' | 'Used';
  imageUrl: string;
  soldCount?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export interface FilterChip {
  id: string;
  label: string;
}
