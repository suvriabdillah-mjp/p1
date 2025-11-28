
import React from 'react';
import { Product, Category, FilterChip } from './types';
import { Zap, Target, Award, Crown, Shield, Star, Hexagon } from 'lucide-react';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Mercedes', icon: <Award size={24} /> },
  { id: '2', name: 'Tesla', icon: <Zap size={24} /> },
  { id: '3', name: 'BMW', icon: <Target size={24} /> },
  { id: '4', name: 'Toyota', icon: <Hexagon size={24} /> },
  { id: '5', name: 'Volvo', icon: <Shield size={24} /> },
  { id: '6', name: 'Bugatti', icon: <Crown size={24} /> },
  { id: '7', name: 'Honda', icon: <Star size={24} /> },
  { id: '8', name: 'Maserati', icon: <Crown size={24} /> },
];

export const FILTERS: FilterChip[] = [
  { id: 'all', label: 'All' },
  { id: 'mercedes', label: 'Mercedes' },
  { id: 'tesla', label: 'Tesla' },
  { id: 'bmw', label: 'BMW' },
  { id: 'ferrari', label: 'Ferrari' },
];

export const WISHLIST_FILTERS: FilterChip[] = [
  { id: 'all', label: 'All' },
  { id: 'sedan', label: 'Sedan' },
  { id: 'suv', label: 'SUV' },
  { id: 'sports', label: 'Sports' },
  { id: 'coupe', label: 'Coupe' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'BMW M4 Series',
    brand: 'BMW',
    price: '$155,000',
    rating: 4.5,
    condition: 'New',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    soldCount: 6641,
  },
  {
    id: '2',
    name: 'Camaro Sports',
    brand: 'Chevrolet',
    price: '$85,000',
    rating: 4.8,
    condition: 'Used',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    soldCount: 7461,
  },
  {
    id: '3',
    name: 'Audi Sports',
    brand: 'Audi',
    price: '$120,000',
    rating: 4.7,
    condition: 'New',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    soldCount: 6378,
  },
  {
    id: '4',
    name: 'McLaren Supercar',
    brand: 'McLaren',
    price: '$250,000',
    rating: 4.9,
    condition: 'Used',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    soldCount: 5372,
  },
  {
    id: '5',
    name: 'Sedan Series',
    brand: 'Lexus',
    price: '$95,000',
    rating: 4.6,
    condition: 'New',
    imageUrl: 'https://picsum.photos/400/300?random=5',
    soldCount: 2310,
  },
  {
    id: '6',
    name: 'Ferrari Sports',
    brand: 'Ferrari',
    price: '$310,000',
    rating: 5.0,
    condition: 'New',
    imageUrl: 'https://picsum.photos/400/300?random=6',
    soldCount: 1205,
  },
];
