import type { Gig } from '../types/gig';

const API_BASE_URL = 'https://api.giglyte.co/gigs.php';

export class GigService {
  static async fetchGigs(): Promise<Gig[]> {
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: Gig[] = await response.json();
      return data || [];
    } catch (error) {
      console.error('Error fetching gigs:', error);
      throw new Error('Failed to fetch gigs from API');
    }
  }

  static async searchGigs(query: string): Promise<Gig[]> {
    try {
      const response = await fetch(`${API_BASE_URL}?search=${encodeURIComponent(query)}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: Gig[] = await response.json();
      return data || [];
    } catch (error) {
      console.error('Error searching gigs:', error);
      throw new Error('Failed to search gigs from API');
    }
  }

  static async getGigsByCategory(category: string): Promise<Gig[]> {
    try {
      const response = await fetch(`${API_BASE_URL}?category=${encodeURIComponent(category)}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: Gig[] = await response.json();
      return data || [];
    } catch (error) {
      console.error('Error fetching gigs by category:', error);
      throw new Error('Failed to fetch gigs by category from API');
    }
  }

  static async searchGigsAdvanced(query: string, category?: string): Promise<Gig[]> {
    try {
      let url = `${API_BASE_URL}?search=${encodeURIComponent(query)}`;
      if (category) {
        url += `&category=${encodeURIComponent(category)}`;
      }
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: Gig[] = await response.json();
      return data || [];
    } catch (error) {
      console.error('Error in advanced search:', error);
      throw new Error('Failed to perform advanced search from API');
    }
  }

  static getCategoriesFromGigs(gigs: Gig[]): string[] {
    return Array.from(new Set(gigs.map(gig => gig.category))).sort();
  }
} 