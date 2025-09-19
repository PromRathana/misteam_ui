import React from 'react';
import type { NavLink, NewsArticle, Product, Service } from './types';
import {
  WrenchScrewdriverIcon,
  AcademicCapIcon,
  LifebuoyIcon,
  BriefcaseIcon,
} from './components/icons';

export const NAV_LINKS: NavLink[] = [
  { labelKey: 'nav.home', href: '#home' },
  { labelKey: 'nav.about', href: '#about', hasDropdown: true },
  { labelKey: 'nav.services', href: '#services' },
  { labelKey: 'nav.products', href: '#products' },
  { labelKey: 'nav.blog', href: '#blog' },
  { labelKey: 'nav.contact', href: '#contact' },
];

export const HERO_FEATURES: string[] = [
  'hero.feature1',
  'hero.feature2',
  'hero.feature3',
  'hero.feature4',
  'hero.feature5',
];

export const NEWS_ARTICLES: NewsArticle[] = [
    {
        id: 1,
        titleKey: 'news1.title',
        imageUrl: 'https://i.imgur.com/QjP7Lef.png',
        author: 'Admin',
        date: 'June 25, 2024'
    },
    {
        id: 2,
        titleKey: 'news2.title',
        imageUrl: 'https://i.imgur.com/G3fBquM.png',
        author: 'Admin',
        date: 'June 22, 2024'
    },
    {
        id: 3,
        titleKey: 'news3.title',
        imageUrl: 'https://i.imgur.com/b2wJwbk.png',
        author: 'Admin',
        date: 'June 18, 2024'
    }
];

export const SERVICES_DATA: Service[] = [
    {
        id: 1,
        nameKey: 'service1.name',
        descriptionKey: 'service1.description',
        icon: React.createElement(BriefcaseIcon, { className: "w-10 h-10 text-primary-light" }),
        imageUrl: 'https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=800'
    },
    {
        id: 2,
        nameKey: 'service2.name',
        descriptionKey: 'service2.description',
        icon: React.createElement(WrenchScrewdriverIcon, { className: "w-10 h-10 text-primary-light" }),
        imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=800'
    },
    {
        id: 3,
        nameKey: 'service3.name',
        descriptionKey: 'service3.description',
        icon: React.createElement(AcademicCapIcon, { className: "w-10 h-10 text-primary-light" }),
        imageUrl: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800'
    },
    {
        id: 4,
        nameKey: 'service4.name',
        descriptionKey: 'service4.description',
        icon: React.createElement(LifebuoyIcon, { className: "w-10 h-10 text-primary-light" }),
        imageUrl: 'https://images.unsplash.com/photo-1553775282-20af80779774?q=80&w=800'
    }
];

export const PRODUCTS_DATA: Product[] = [
    {
        id: 1,
        nameKey: 'product1.name',
        descriptionKey: 'product1.description',
        imageUrl: 'https://images.unsplash.com/photo-1547652579-a57934789d14?q=80&w=800',
        price: 299.99,
    },
    {
        id: 2,
        nameKey: 'product2.name',
        descriptionKey: 'product2.description',
        imageUrl: 'https://images.unsplash.com/photo-1586528116311-06924151d18a?q=80&w=800',
        price: 199.99,
    },
    {
        id: 3,
        nameKey: 'product3.name',
        descriptionKey: 'product3.description',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800',
        price: 249.99,
    }
];