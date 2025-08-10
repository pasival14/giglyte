export interface Gig {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
}

export interface FilterState {
  search: string;
  category: string;
} 