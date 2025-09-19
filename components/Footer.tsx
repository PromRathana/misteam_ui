import React, { useState } from 'react';
import { MailIcon, PhoneIcon, LocationMarkerIcon, FacebookIcon, SparklesIcon } from './icons';
import { generateContactMessage } from '../services/geminiService';
import { useTranslation } from '../hooks/useTranslation';

const Footer: React.FC = () => {
  const { t, language } = useTranslation();
  const aboutLinks = ['footer.aboutLink1', 'footer.aboutLink2', 'footer.aboutLink3', 'footer.aboutLink4', 'footer.aboutLink5'];
  const [formState, setFormState] = useState({ name: '', subject: '', message: '' });
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormState(prevState => ({ ...prevState, [id]: value }));
  };

  const handleGenerateMessage = async () => {
    if (!formState.name || !formState.subject) {
      setError(t('footer.generateError'));
      return;
    }
    setError('');
    setIsGenerating(true);
    try {
      const generatedMessage = await generateContactMessage(formState.name, formState.subject, language);
      setFormState(prevState => ({ ...prevState, message: generatedMessage }));
    } catch (err) {
      setError('Could not generate message. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <footer id="contact" className="bg-neutral-light dark:bg-neutral-dark/50 text-neutral-dark dark:text-white font-sans mt-16 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          <div data-aos="fade-up">
            <h3 className="text-xl font-bold border-b-2 border-primary pb-2 mb-4">{t('footer.aboutTitle')}</h3>
            <ul className="space-y-2">
              {aboutLinks.map(linkKey => (
                <li key={linkKey}>
                  <a href="#" className="text-neutral dark:text-neutral-light hover:text-primary dark:hover:text-primary-light transition-colors duration-300">› {t(linkKey)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-xl font-bold border-b-2 border-primary pb-2 mb-4">{t('footer.contactTitle')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <PhoneIcon className="w-5 h-5 mr-3 flex-shrink-0 text-primary-light" />
                <span>016 647 601 / 089 647 601</span>
              </li>
              <li className="flex items-center">
                <MailIcon className="w-5 h-5 mr-3 flex-shrink-0 text-primary-light" />
                <span>info@misteams.com</span>
              </li>
              <li className="flex items-start">
                <LocationMarkerIcon className="w-5 h-5 mr-3 flex-shrink-0 mt-1 text-primary-light" />
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex items-center mt-4">
                <a href="#" className="flex items-center text-neutral-dark dark:text-white hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
                  <FacebookIcon className="w-8 h-8 mr-2" />
                  <span className="font-semibold">{t('footer.followUs')}</span>
                </a>
              </li>
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-xl font-bold border-b-2 border-primary pb-2 mb-4">{t('footer.emailUsTitle')}</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="sr-only">{t('footer.form.name')}</label>
                <input type="text" id="name" placeholder={t('footer.form.name')} value={formState.name} onChange={handleInputChange} className="w-full bg-white dark:bg-neutral-dark/70 border border-gray-300 dark:border-neutral/50 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light text-neutral-dark dark:text-white" />
              </div>
              <div>
                <label htmlFor="subject" className="sr-only">{t('footer.form.subject')}</label>
                <input type="text" id="subject" placeholder={t('footer.form.subject')} value={formState.subject} onChange={handleInputChange} className="w-full bg-white dark:bg-neutral-dark/70 border border-gray-300 dark:border-neutral/50 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light text-neutral-dark dark:text-white" />
              </div>
              <div className="relative">
                <label htmlFor="message" className="sr-only">{t('footer.form.message')}</label>
                <textarea id="message" rows={4} placeholder={t('footer.form.message')} value={formState.message} onChange={handleInputChange} className="w-full bg-white dark:bg-neutral-dark/70 border border-gray-300 dark:border-neutral/50 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light text-neutral-dark dark:text-white pr-28"></textarea>
                 <button type="button" onClick={handleGenerateMessage} disabled={isGenerating} className="absolute top-2 right-2 flex items-center gap-1 bg-accent text-white text-xs font-semibold py-1 px-2 rounded hover:bg-blue-700 disabled:bg-gray-500 transition-colors">
                    {isGenerating ? t('footer.generating') : <> <SparklesIcon className="w-4 h-4" /> <span>{t('footer.generate')}</span> </>}
                </button>
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-primary-dark transition-colors duration-300">
                {t('footer.form.send')}
              </button>
            </form>
          </div>

        </div>
        <div className="mt-12 border-t border-neutral/50 pt-6 text-center text-sm text-neutral dark:text-neutral-light">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;