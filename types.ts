import type React from 'react';

export interface NavLink {
  labelKey: string;
  href: string;
  hasDropdown?: boolean;
}

export interface NewsArticle {
  id: number;
  titleKey: string;
  imageUrl: string;
  author: string;
  date: string;
}

export interface Product {
  id: number;
  nameKey: string;
  descriptionKey: string;
  imageUrl: string;
  price: number;
}

export interface Service {
  id: number;
  nameKey: string;
  descriptionKey: string;
  icon: React.ReactElement;
  imageUrl: string;
}

export interface Activity {
  name: string;
  duration: string;
  description: string;
}

export interface TeamPlan {
  planTitle: string;
  objectives: string[];
  activities: Activity[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
}