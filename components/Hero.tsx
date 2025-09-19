import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const Hero: React.FC = () => {
  const { t_html, t } = useTranslation();

  return (
    <section id="home" className="relative shadow-2xl rounded-lg overflow-hidden">
      <div className="absolute inset-0">
        <img 
            src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop" 
            alt="Abstract technology background" 
            className="w-full h-full object-cover opacity-30 dark:opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-neutral-dark via-accent/30 to-primary-dark/20"></div>
      </div>
      <div className="relative container mx-auto px-6 py-24">
        <div className="w-full md:w-3/4 lg:w-2/3 text-center md:text-left">
            <h1 
                className="text-4xl lg:text-6xl font-bold mb-4 leading-tight tracking-tight text-white dark:text-shadow-lg" 
                data-aos="fade-right"
                dangerouslySetInnerHTML={t_html('hero.title')}
            >
            </h1>
            <p 
              className="text-lg lg:text-xl text-neutral-light mb-8 max-w-2xl" 
              data-aos="fade-right" 
              data-aos-delay="200"
            >
                {t('hero.subtitle')}
            </p>
            <a 
                href="#products" 
                className="bg-primary-light text-accent font-bold py-3 px-8 rounded-full hover:bg-white transition-all duration-300 transform hover:scale-105 text-lg shadow-lg hover:shadow-2xl hover:shadow-primary-light/50"
                data-aos="fade-up" data-aos-delay="400"
            >
                {t('hero.cta')}
            </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;