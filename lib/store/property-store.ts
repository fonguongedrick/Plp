import { create } from 'zustand';

export interface Property {
  id: string;
  title: string;
  description: string;
  type: 'hotel' | 'house' | 'land';
  price: number;
  currency: string;
  location: {
    address: string;
    city: string;
    country: string;
    coordinates: [number, number];
  };
  images: string[];
  amenities: string[];
  specifications: {
    bedrooms?: number;
    bathrooms?: number;
    area: number;
    areaUnit: string;
  };
  availability: {
    available: boolean;
    availableFrom?: Date;
    availableTo?: Date;
  };
  owner: {
    id: string;
    name: string;
    avatar?: string;
    verified: boolean;
  };
  rating: number;
  reviews: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PropertyFilters {
  type?: Property['type'][];
  priceRange: [number, number];
  location?: string;
  bedrooms?: number;
  bathrooms?: number;
  amenities?: string[];
  availableFrom?: Date;
  availableTo?: Date;
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'oldest';
}

interface PropertyState {
  properties: Property[];
  favorites: string[];
  searchResults: Property[];
  filters: PropertyFilters;
  loading: boolean;
  
  // Actions
  setProperties: (properties: Property[]) => void;
  addToFavorites: (propertyId: string) => void;
  removeFromFavorites: (propertyId: string) => void;
  updateFilters: (filters: Partial<PropertyFilters>) => void;
  searchProperties: (query: string) => void;
  setLoading: (loading: boolean) => void;
}

export const usePropertyStore = create<PropertyState>()((set, get) => ({
  properties: [],
  favorites: [],
  searchResults: [],
  filters: {
    priceRange: [0, 1000000],
    sortBy: 'newest',
  },
  loading: false,
  
  setProperties: (properties) => set({ properties }),
  
  addToFavorites: (propertyId) =>
    set((state) => ({
      favorites: [...state.favorites, propertyId],
    })),
  
  removeFromFavorites: (propertyId) =>
    set((state) => ({
      favorites: state.favorites.filter((id) => id !== propertyId),
    })),
  
  updateFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  
  searchProperties: (query) => {
    const { properties } = get();
    const filtered = properties.filter((property) =>
      property.title.toLowerCase().includes(query.toLowerCase()) ||
      property.location.city.toLowerCase().includes(query.toLowerCase()) ||
      property.location.address.toLowerCase().includes(query.toLowerCase())
    );
    set({ searchResults: filtered });
  },
  
  setLoading: (loading) => set({ loading }),
}));