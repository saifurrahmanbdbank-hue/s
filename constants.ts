import { Car, CarCondition, FuelType, Transmission, LanguageDictionary } from './types';

export const APP_NAME = "Bombastic Equinox";

export const COMPANY_INFO = {
  name: "Bombastic Equinox",
  location: "Premium Showroom, Berlin",
  address: "Auto-Allee 1, 10117 Berlin, Germany",
  phone: "+49 30 555-0199",
  email: "sales@bombasticequinox.com",
  rating: 5.0,
  reviewsCount: 1542
};

export const CAR_BRANDS = [
  "Abarth", "Acura", "Alfa Romeo", "Alpine", "Aston Martin", "Audi", 
  "Bentley", "BMW", "Bugatti", "Buick", "BYD",
  "Cadillac", "Chevrolet", "Chrysler", "Citroën", "Cupra", 
  "Dacia", "Daewoo", "Daihatsu", "Dodge", "DS Automobiles", 
  "Ferrari", "Fiat", "Fisker", "Ford", 
  "Genesis", "GMC", 
  "Honda", "Hummer", "Hyundai", 
  "Infiniti", "Isuzu", "Iveco",
  "Jaguar", "Jeep", 
  "Kia", "Koenigsegg", 
  "Lamborghini", "Lancia", "Land Rover", "Lexus", "Lincoln", "Lotus", "Lucid", 
  "Maserati", "Maybach", "Mazda", "McLaren", "Mercedes-Benz", "MG", "MINI", "Mitsubishi", 
  "NIO", "Nissan", 
  "Opel", 
  "Pagani", "Peugeot", "Polestar", "Porsche", 
  "RAM", "Renault", "Rimac", "Rivian", "Rolls-Royce", 
  "Saab", "Seat", "Skoda", "Smart", "SsangYong", "Subaru", "Suzuki", 
  "Tesla", "Toyota", 
  "Volkswagen", "Volvo", 
  "XPeng"
];

// Mock cars removed as requested. The app starts with an empty inventory.
export const MOCK_CARS: Car[] = [];

export const DICTIONARY: LanguageDictionary = {
  search: { en: 'Search', de: 'Suche' },
  filters: { en: 'Filters', de: 'Filter' },
  price: { en: 'Price', de: 'Preis' },
  year: { en: 'Year', de: 'Jahr' },
  mileage: { en: 'Mileage', de: 'Kilometerstand' },
  details: { en: 'Details', de: 'Details' },
  contact: { en: 'Contact Us', de: 'Kontaktieren Sie uns' },
  verified: { en: 'Verified Vehicle', de: 'Verifiziertes Fahrzeug' },
  admin: { en: 'Inventory Manager', de: 'Bestandsmanager' },
  home: { en: 'Home', de: 'Startseite' },
  favorites: { en: 'Favorites', de: 'Favoriten' },
  compare: { en: 'Compare', de: 'Vergleichen' },
};