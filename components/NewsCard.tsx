import React from 'react';
import type { NewsArticle } from '../types';
import { useTranslation } from '../hooks/useTranslation';

interface NewsCardProps {
  article: NewsArticle;
}

const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  const { t } = useTranslation();

  return (
    <div 
      className="bg-surface dark:bg-neutral-dark/30 backdrop-blur-lg border border-gray-200 dark:border-neutral/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-accent/20 hover:border-accent/50 transition-all duration-300 flex flex-col sm:flex-row group"
      data-aos="fade-up"
    >
      <div className="sm:w-1/3 overflow-hidden" data-aos="fade-right" data-aos-delay="100">
        <img className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-300" src={article.imageUrl} alt={t(article.titleKey)} />
      </div>
      <div className="p-5 sm:w-2/3 flex flex-col" data-aos="fade-left" data-aos-delay="200">
        <h3 className="text-lg font-bold text-neutral-dark dark:text-white hover:text-primary-light transition-colors">
          <a href="#">{t(article.titleKey)}</a>
        </h3>
        <p className="text-sm text-neutral dark:text-neutral-light mt-2 mb-4">
            By {article.author} / {article.date}
        </p>
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-neutral/20">
             <a href="#" className="text-sm font-semibold text-primary-light hover:underline">{t('news.readMore')} ›</a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
