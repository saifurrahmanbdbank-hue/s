export enum FuelType {
  PETROL = 'Petrol',
  DIESEL = 'Diesel',
  HYBRID = 'Hybrid',
  ELECTRIC = 'Electric',
}

export enum Transmission {
  MANUAL = 'Manual',
  AUTOMATIC = 'Automatic',
}

export enum CarCondition {
  USED = 'Used',
  NEW = 'New',
  CERTIFIED_PRE_OWNED = 'Certified Pre-Owned',
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: FuelType;
  transmission: Transmission;
  condition: CarCondition;
  hp: number;
  color: string;
  images: string[]; // URLs
  description: string;
  vin: string;
  features: string[];
  isFeatured?: boolean;
}

export interface FilterState {
  make: string;
  minPrice: number;
  maxPrice: number;
  minYear: number;
  maxYear: number;
  fuelType: string;
}

export type ViewState = 'HOME' | 'DETAILS' | 'FAVORITES' | 'COMPARE';

export interface LanguageDictionary {
  [key: string]: {
    en: string;
    de: string;
  };
}