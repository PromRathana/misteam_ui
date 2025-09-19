import React from 'react';
import { NEWS_ARTICLES } from '../constants';
import NewsCard from './NewsCard';
import { useTranslation } from '../hooks/useTranslation';

const NewsSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="blog" className="mt-16">
      <h2 
        className="text-3xl font-bold text-center mb-2" 
        data-aos="fade-down"
      >
        {t('news.title')}
      </h2>
      <p 
        className="text-center text-neutral dark:text-neutral-light mb-10" 
        data-aos="fade-down" 
        data-aos-delay="100"
      >
        {t('news.subtitle')}
      </p>
      <div className="space-y-6">
        {NEWS_ARTICLES.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};

export default NewsSection;