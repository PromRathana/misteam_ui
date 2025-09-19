import React from 'react';
import { NAV_LINKS } from '../constants';
import type { NavLink } from '../types';
import { ChevronDownIcon, ShoppingCartIcon, UserCircleIcon, CogIcon, SunIcon, MoonIcon } from './icons';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../hooks/useTranslation';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC<{ onLoginClick: () => void; onCmsClick: () => void }> = ({ onLoginClick, onCmsClick }) => {
  const { language, setLanguage, t } = useTranslation();
  const { toggleCart, getCartItemCount } = useCart();
  const { currentUser, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const itemCount = getCartItemCount();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 dark:bg-neutral-dark/30 backdrop-blur-lg border-b border-gray-200 dark:border-neutral/20 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <a href="#home" className="text-3xl font-bold text-neutral-dark dark:text-white tracking-wide">
            <span className="text-primary-light">MIS</span> TEAMS
          </a>
          <div className="hidden lg:flex items-center space-x-2">
            <nav className="flex items-center space-x-6">
              {NAV_LINKS.map((link: NavLink) => (
                <a
                  key={link.labelKey}
                  href={link.href}
                  className="font-semibold text-neutral-dark dark:text-white hover:text-primary dark:hover:text-primary-light transition-colors duration-300 flex items-center space-x-1"
                >
                  <span>{t(link.labelKey)}</span>
                  {link.hasDropdown && <ChevronDownIcon className="w-4 h-4" />}
                </a>
              ))}
            </nav>
            <div className="border-l border-neutral h-6 mx-4"></div>
            <div className="flex items-center space-x-2 text-neutral-dark dark:text-white font-semibold">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md text-sm ${language === 'en' ? 'bg-primary-dark text-white' : 'hover:bg-gray-200 dark:hover:bg-white/20'}`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('kh')}
                className={`px-2 py-1 rounded-md text-sm ${language === 'kh' ? 'bg-primary-dark text-white' : 'hover:bg-gray-200 dark:hover:bg-white/20'}`}
              >
                ខ្មែរ
              </button>
            </div>

            {currentUser?.isAdmin && (
              <>
                <div className="border-l border-neutral h-6 mx-4"></div>
                <button 
                  onClick={onCmsClick}
                  className="flex items-center space-x-2 font-semibold text-neutral-dark dark:text-white hover:text-primary dark:hover:text-primary-light transition-colors"
                  title="Open Content Management Panel"
                >
                  <CogIcon className="w-5 h-5" />
                  <span>CMS Panel</span>
                </button>
              </>
            )}

            <div className="border-l border-neutral h-6 mx-4"></div>
            
            {currentUser ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                    <UserCircleIcon className={`w-6 h-6 ${currentUser.isAdmin ? 'text-yellow-400' : 'text-primary-light'}`} />
                    <span className="font-semibold text-neutral-dark dark:text-white">{t('header.greeting', { name: currentUser.name.split(' ')[0] })}</span>
                </div>
                <button onClick={logout} className="font-semibold text-neutral-dark dark:text-white hover:text-primary dark:hover:text-primary-light transition-colors">{t('header.logout')}</button>
              </div>
            ) : (
              <button onClick={onLoginClick} className="font-semibold text-neutral-dark dark:text-white hover:text-primary dark:hover:text-primary-light transition-colors">
                {t('header.loginRegister')}
              </button>
            )}
            
            <button
              onClick={toggleTheme}
              className="text-neutral-dark dark:text-white hover:text-primary dark:hover:text-primary-light p-2 rounded-full transition-colors"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <MoonIcon className="w-6 h-6" />
              ) : (
                <SunIcon className="w-6 h-6" />
              )}
            </button>

            <button 
              onClick={toggleCart} 
              className="relative text-neutral-dark dark:text-white hover:text-primary dark:hover:text-primary-light p-2 rounded-full transition-colors"
              aria-label={t('cart.ariaLabel', { itemCount: itemCount.toString() })}
            >
                <ShoppingCartIcon className="w-6 h-6" />
                {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white shadow-[0_0_8px_rgba(239,68,68,0.8)]">
                        {itemCount}
                    </span>
                )}
            </button>
          </div>
          <div className="lg:hidden">
            <button className="text-neutral-dark dark:text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;