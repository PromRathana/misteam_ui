import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { XMarkIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';

interface LoginProps {
  onClose: () => void;
}

const Login: React.FC<LoginProps> = ({ onClose }) => {
  const { t } = useTranslation();
  const [isLoginView, setIsLoginView] = useState(true);
  const { login, register } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLoginView) {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      onClose();
    } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown error occurred.');
        }
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-surface dark:bg-neutral-dark/90 backdrop-blur-md border border-gray-200 dark:border-neutral/20 rounded-2xl w-full max-w-md p-8 shadow-2xl shadow-accent/20"
        onClick={(e) => e.stopPropagation()}
        data-aos="fade-up"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral hover:text-neutral-dark dark:hover:text-white transition-colors z-20">
          <XMarkIcon className="w-7 h-7" />
        </button>
        <h2 className="text-3xl font-bold text-neutral-dark dark:text-white text-center mb-2">{isLoginView ? t('login.welcome') : t('login.createAccount')}</h2>
        <p className="text-neutral dark:text-neutral-light text-center mb-8">{isLoginView ? t('login.loginToContinue') : t('login.joinUs')}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginView && (
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-neutral dark:text-neutral-light block mb-1">{t('login.name')}</label>
              <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-white/80 dark:bg-neutral-dark/70 border border-gray-300 dark:border-neutral/50 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light text-neutral-dark dark:text-white" />
            </div>
          )}
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-neutral dark:text-neutral-light block mb-1">{t('login.email')}</label>
            <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-white/80 dark:bg-neutral-dark/70 border border-gray-300 dark:border-neutral/50 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light text-neutral-dark dark:text-white" />
          </div>
          <div>
            <label htmlFor="password"className="text-sm font-semibold text-neutral dark:text-neutral-light block mb-1">{t('login.password')}</label>
            <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-white/80 dark:bg-neutral-dark/70 border border-gray-300 dark:border-neutral/50 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light text-neutral-dark dark:text-white" />
          </div>
          
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button type="submit" disabled={isLoading} className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-primary-dark transition-colors duration-300 disabled:bg-neutral/50 disabled:cursor-not-allowed">
            {isLoading ? t('login.processing') : (isLoginView ? t('login.loginButton') : t('login.registerButton'))}
          </button>
        </form>

        <p className="text-center text-sm text-neutral dark:text-neutral-light mt-6">
          {isLoginView ? t('login.noAccount') : t('login.hasAccount')}
          <button onClick={() => { setIsLoginView(!isLoginView); setError(''); }} className="font-semibold text-primary-light hover:underline ml-1">
            {isLoginView ? t('login.registerButton') : t('login.loginButton')}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
