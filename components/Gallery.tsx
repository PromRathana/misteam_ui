import React from 'react';
import { useTranslation } from '../hooks/useTranslation';


const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800',
    alt: 'Business professionals collaborating in a modern office',
  },
  {
    src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800',
    alt: 'Team meeting around a table with laptops',
  },
  {
    src: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=800',
    alt: 'Industrial factory interior with machinery',
  },
  {
    src: 'https://images.unsplash.com/photo-1581092921461-8a2139f72a8c?q=80&w=800',
    alt: 'Technician working on some equipment',
  },
];

const Gallery: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="mt-16">
      <h2 
        className="text-3xl font-bold text-center mb-2" 
        data-aos="fade-down"
      >
        {t('gallery.title')}
      </h2>
      <p 
        className="text-center text-neutral dark:text-neutral-light mb-10" 
        data-aos="fade-down" 
        data-aos-delay="100"
      >
        {t('gallery.subtitle')}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {galleryImages.map((image, index) => (
          <div 
            key={index} 
            className="overflow-hidden rounded-lg shadow-lg border border-gray-200 dark:border-neutral/20 group cursor-pointer transition-all duration-300 hover:border-primary-light/50 hover:shadow-primary/20"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;