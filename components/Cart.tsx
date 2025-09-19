import React from 'react';
import { useCart } from '../contexts/CartContext';
import { TrashIcon, PlusIcon, MinusIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';

const Cart: React.FC = () => {
  const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQuantity, getCartTotal, getCartItemCount } = useCart();
  const { t } = useTranslation();

  const handleBackdropClick = () => {
    toggleCart();
  };

  const handlePanelClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <div 
        className={`fixed inset-0 bg-black z-50 transition-opacity duration-300 ${isCartOpen ? 'bg-opacity-60' : 'bg-opacity-0 pointer-events-none'}`}
        onClick={handleBackdropClick}
    >
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-surface/95 dark:bg-neutral-dark/80 backdrop-blur-xl shadow-2xl flex flex-col transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        onClick={handlePanelClick}
      >
        <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-neutral/20">
          <h2 className="text-xl font-bold text-neutral-dark dark:text-white">
            {t('cart.title')} ({getCartItemCount()})
          </h2>
          <button onClick={toggleCart} className="text-neutral dark:text-neutral-light hover:text-neutral-dark dark:hover:text-white text-3xl leading-none" aria-label={t('cart.close')}>&times;</button>
        </div>
        
        {cartItems.length === 0 ? (
          <div className="flex-grow flex items-center justify-center p-4">
            <p className="text-neutral dark:text-neutral-light text-center">{t('cart.empty')}</p>
          </div>
        ) : (
          <div className="flex-grow overflow-y-auto p-5 space-y-4">
            {cartItems.map(item => (
              <div key={item.product.id} className="flex items-center space-x-4 bg-gray-100 dark:bg-white/5 p-3 rounded-lg">
                <img src={item.product.imageUrl} alt={t(item.product.nameKey)} className="w-20 h-20 object-cover rounded-md border border-gray-200 dark:border-neutral/20"/>
                <div className="flex-grow">
                  <h3 className="font-semibold text-sm text-neutral-dark dark:text-white">{t(item.product.nameKey)}</h3>
                  <p className="text-primary-light text-sm font-semibold">${item.product.price.toFixed(2)}</p>
                  <div className="flex items-center mt-2 space-x-2">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1 border border-gray-300 dark:border-neutral/30 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 transition"><MinusIcon className="w-4 h-4 text-neutral-dark dark:text-white" /></button>
                    <span className="px-2 font-semibold text-neutral-dark dark:text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1 border border-gray-300 dark:border-neutral/30 rounded-md hover:bg-gray-200 dark:hover:bg-white/10 transition"><PlusIcon className="w-4 h-4 text-neutral-dark dark:text-white" strokeWidth={2} /></button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} className="text-neutral dark:text-neutral-light hover:text-red-500 transition" aria-label={t('cart.remove', { name: t(item.product.nameKey) })}>
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
        
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-gray-200 dark:border-neutral/20 bg-black/10 dark:bg-black/20">
            <div className="flex justify-between items-center font-bold text-lg mb-4 text-neutral-dark dark:text-white">
              <span>{t('cart.subtotal')}</span>
              <span className="text-primary-light">${getCartTotal().toFixed(2)}</span>
            </div>
            <button className="w-full bg-primary-light text-accent font-bold py-3 rounded-md hover:bg-white transition-colors shadow-lg hover:shadow-primary-light/40">
              {t('cart.checkout')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
