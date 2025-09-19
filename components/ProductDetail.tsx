import React from 'react';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { ShoppingCartIcon, XMarkIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { t } = useTranslation();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    onClose(); 
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="relative bg-surface dark:bg-neutral-dark border border-gray-200 dark:border-neutral/20 rounded-2xl w-full max-w-3xl flex flex-col md:flex-row overflow-hidden shadow-2xl shadow-primary/20"
        onClick={(e) => e.stopPropagation()}
        data-aos="zoom-in"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral hover:text-neutral-dark dark:hover:text-white transition-colors z-20">
          <XMarkIcon className="w-8 h-8" />
        </button>

        <div className="md:w-1/2">
          <img src={product.imageUrl} alt={t(product.nameKey)} className="w-full h-64 md:h-full object-cover"/>
        </div>

        <div className="md:w-1/2 p-8 flex flex-col">
          <h2 className="text-3xl font-bold text-neutral-dark dark:text-white mb-4">{t(product.nameKey)}</h2>
          <p className="text-neutral dark:text-neutral-light leading-relaxed flex-grow mb-6">{t(product.descriptionKey)}</p>
          <div className="flex justify-between items-center mt-auto">
            <p className="text-4xl font-bold text-primary-light">${product.price.toFixed(2)}</p>
            <button
              onClick={handleAddToCart}
              className="bg-primary-light text-accent font-bold py-3 px-6 rounded-full hover:bg-white transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-primary-light/40"
            >
              <ShoppingCartIcon className="w-6 h-6"/>
              <span>{t('productDetail.addToCart')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;