import React from 'react';
import { SERVICES_DATA } from '../constants';
import type { Service } from '../types';
import { useTranslation } from '../hooks/useTranslation';

const ServiceCard: React.FC<{ service: Service, index: number }> = ({ service, index }) => {
  const { t } = useTranslation();
  
  return (
    <div 
        className="relative bg-surface dark:bg-neutral-dark border border-gray-200 dark:border-neutral/20 p-6 rounded-2xl text-neutral-dark dark:text-white hover:shadow-accent/20 hover:border-accent/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-end min-h-[250px] overflow-hidden group"
        data-aos="fade-up"
        data-aos-delay={index * 100}
    >
      <img src={service.imageUrl} alt={t(service.nameKey)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      <div className="relative z-10 text-white">
        <div className="mb-3">
          {service.icon}
        </div>
        <h3 className="text-lg font-bold mb-2">
          {t(service.nameKey)}
        </h3>
        <p className="text-sm text-neutral-light leading-relaxed">
          {t(service.descriptionKey)}
        </p>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="services" className="mt-16">
      <h2 
        className="text-3xl font-bold text-center mb-2" 
        data-aos="fade-down"
      >
        {t('services.title')}
      </h2>
      <p 
        className="text-center text-neutral dark:text-neutral-light mb-10" 
        data-aos="fade-down" 
        data-aos-delay="100"
      >
        {t('services.subtitle')}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES_DATA.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Services;