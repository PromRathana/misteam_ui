import React from 'react';
import { PRODUCTS_DATA } from '../constants';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { ShoppingCartIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';

const ProductCard: React.FC<{ product: Product, index: number, onSelect: (product: Product) => void }> = ({ product, index, onSelect }) => {
  const { addToCart } = useCart();
  const { t } = useTranslation();

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div 
      className="bg-surface dark:bg-neutral-dark/30 backdrop-blur-lg border border-gray-200 dark:border-neutral/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-primary/20 hover:border-primary-light/50 transition-all duration-300 flex flex-col group cursor-pointer"
      data-aos="fade-up"
      data-aos-delay={index * 100}
      onClick={() => onSelect(product)}
    >
      <div className="relative overflow-hidden">
        <img className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" src={product.imageUrl} alt={t(product.nameKey)} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-black/50 text-white text-xs font-bold py-1 px-2 rounded-full">{t('product.viewDetails')}</div>
        </div>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <h3 
          className="text-xl font-bold text-neutral-dark dark:text-white mb-2"
        >
          {t(product.nameKey)}
        </h3>
        <p 
          className="text-sm text-neutral dark:text-neutral-light leading-relaxed flex-grow"
        >
          {t(product.descriptionKey)}
        </p>
      </div>
       <div className="p-5 mt-auto">
          <div className="flex justify-between items-center">
            <p className="text-3xl font-bold text-primary-light">${product.price.toFixed(2)}</p>
            <button
              onClick={handleAddToCartClick}
              className="bg-primary-light text-accent font-bold py-2 px-5 rounded-full hover:bg-white transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-primary-light/40"
            >
              <ShoppingCartIcon className="w-5 h-5"/>
              <span>{t('product.addToCart')}</span>
            </button>
          </div>
       </div>
    </div>
  );
};

const Products: React.FC<{ onProductSelect: (product: Product) => void }> = ({ onProductSelect }) => {
  const { t } = useTranslation();

  return (
    <section id="products" className="mt-16">
       <h2 
        className="text-3xl font-bold text-center mb-2" 
        data-aos="fade-down"
       >
        {t('products.title')}
      </h2>
       <p 
        className="text-center text-neutral dark:text-neutral-light mb-10" 
        data-aos="fade-down" 
        data-aos-delay="100"
       >
        {t('products.subtitle')}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS_DATA.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} onSelect={onProductSelect} />
        ))}
      </div>
    </section>
  );
};

export default Products;