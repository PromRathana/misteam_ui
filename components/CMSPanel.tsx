import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { XMarkIcon, HomeIcon, CubeIcon, WrenchScrewdriverIcon, NewspaperIcon, PhotoIcon, ChatBubbleBottomCenterTextIcon, MagnifyingGlassIcon, AppearanceIcon } from './icons';
import { NEWS_ARTICLES, PRODUCTS_DATA, SERVICES_DATA } from '../constants';
import type { Product, Service, NewsArticle } from '../types';
import { useTheme } from '../contexts/ThemeContext';

type EditableFieldProps = {
  label: string;
  translationKey: string;
  isTextArea?: boolean;
};

const EditableField: React.FC<EditableFieldProps> = ({ label, translationKey, isTextArea }) => {
    const { translations, language, updateTranslation, t } = useTranslation();
    const [value, setValue] = useState(() => t(translationKey));

    useEffect(() => {
        setValue(t(translationKey));
    }, [language, translations, translationKey, t]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValue(e.target.value);
    };

    const handleBlur = () => {
        updateTranslation(translationKey, value);
    };

    const InputComponent = isTextArea ? 'textarea' : 'input';

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={translationKey} className="block text-xs font-semibold text-neutral capitalize">
                {label}
            </label>
            <InputComponent
                id={translationKey}
                value={value}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full bg-white dark:bg-neutral-dark/50 border border-gray-300 dark:border-neutral/50 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-neutral-dark dark:text-neutral-light placeholder:text-neutral"
                rows={isTextArea ? 4 : undefined}
            />
        </div>
    );
};


const CMS_SECTIONS = [
    { name: 'Hero', icon: HomeIcon },
    { name: 'Products', icon: CubeIcon },
    { name: 'Services', icon: WrenchScrewdriverIcon },
    { name: 'News', icon: NewspaperIcon },
    { name: 'Gallery', icon: PhotoIcon },
    { name: 'Footer', icon: ChatBubbleBottomCenterTextIcon },
    { name: 'Appearance', icon: AppearanceIcon },
];

const CMSPanel: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { language, setLanguage, isLoaded } = useTranslation();
    const { theme, setTheme } = useTheme();
    const [activeSection, setActiveSection] = useState(CMS_SECTIONS[0].name);

    if (!isLoaded) return null;

    const renderContent = () => {
        switch(activeSection) {
            case 'Hero':
                return (
                    <div className="bg-white dark:bg-neutral-dark rounded-lg shadow p-6">
                        <h3 className="text-xl font-bold text-neutral-dark dark:text-white mb-4">Hero Section Content</h3>
                        <div className="space-y-4">
                            <EditableField label="Title (HTML allowed)" translationKey="hero.title" isTextArea />
                            <EditableField label="Subtitle" translationKey="hero.subtitle" isTextArea />
                            <EditableField label="Button Text" translationKey="hero.cta" />
                        </div>
                    </div>
                );
            case 'Products':
                return <ItemListEditor 
                            sectionTitle="Products" 
                            titleKey="products.title" 
                            subtitleKey="products.subtitle" 
                            items={PRODUCTS_DATA}
                            itemTypeName="Product"
                            itemNameKey="nameKey"
                            itemDescKey="descriptionKey"
                        />;
            case 'Services':
                return <ItemListEditor 
                            sectionTitle="Services" 
                            titleKey="services.title" 
                            subtitleKey="services.subtitle" 
                            items={SERVICES_DATA}
                            itemTypeName="Service"
                            itemNameKey="nameKey"
                            itemDescKey="descriptionKey"
                        />;
            case 'News':
                 return (
                    <div className="space-y-6">
                       <div className="bg-white dark:bg-neutral-dark rounded-lg shadow p-6">
                            <h3 className="text-xl font-bold text-neutral-dark dark:text-white mb-4">News Section Titles</h3>
                            <div className="space-y-4">
                                <EditableField label="Section Title" translationKey="news.title" />
                                <EditableField label="Section Subtitle" translationKey="news.subtitle" isTextArea />
                                <EditableField label="Read More Link" translationKey="news.readMore" />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-neutral-dark rounded-lg shadow">
                            <div className="p-6 border-b border-gray-200 dark:border-neutral/70">
                                <h3 className="text-xl font-bold text-neutral-dark dark:text-white">Articles</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[640px] table-auto">
                                    <thead className="border-b border-gray-200 dark:border-neutral/70">
                                        <tr>
                                            <th className="text-left p-4 font-semibold text-neutral dark:text-neutral-light">ARTICLE TITLE</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {NEWS_ARTICLES.map((article, index) => (
                                            <tr key={article.id} className={`border-b border-gray-200 dark:border-neutral/70 ${index % 2 === 0 ? 'bg-gray-50 dark:bg-white/5' : ''}`}>
                                                <td className="p-4">
                                                    <EditableField label={`Article ${article.id}`} translationKey={article.titleKey} isTextArea />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case 'Gallery':
                return (
                    <div className="bg-white dark:bg-neutral-dark rounded-lg shadow p-6">
                        <h3 className="text-xl font-bold text-neutral-dark dark:text-white mb-4">Gallery Section</h3>
                         <div className="space-y-4">
                            <EditableField label="Section Title" translationKey="gallery.title" />
                            <EditableField label="Section Subtitle" translationKey="gallery.subtitle" isTextArea/>
                        </div>
                    </div>
                );
            case 'Footer':
                return (
                     <div className="bg-white dark:bg-neutral-dark rounded-lg shadow p-6">
                        <h3 className="text-xl font-bold text-neutral-dark dark:text-white mb-4">Footer Content</h3>
                        <div className="space-y-4">
                            <EditableField label="About Us Title" translationKey="footer.aboutTitle" />
                            <EditableField label="Contact Title" translationKey="footer.contactTitle" />
                            <EditableField label="Email Us Title" translationKey="footer.emailUsTitle" />
                            <EditableField label="Copyright Text" translationKey="footer.copyright" />
                        </div>
                    </div>
                );
            case 'Appearance':
                return (
                    <div className="bg-white dark:bg-neutral-dark rounded-lg shadow p-6">
                        <h3 className="text-xl font-bold text-neutral-dark dark:text-white mb-4">Theme Settings</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-neutral-dark dark:text-neutral-light">Website Theme</label>
                                <p className="text-sm text-neutral dark:text-neutral-light mb-2">Change the appearance of the entire website.</p>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setTheme('light')} className={`px-4 py-2 rounded-md font-semibold ${theme === 'light' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-neutral-dark/50 text-neutral-dark dark:text-white'}`}>
                                        Light
                                    </button>
                                    <button onClick={() => setTheme('dark')} className={`px-4 py-2 rounded-md font-semibold ${theme === 'dark' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-neutral-dark/50 text-neutral-dark dark:text-white'}`}>
                                        Dark
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return <p>Select a section to edit.</p>;
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-50 dark:bg-gray-900 z-[60] text-neutral-dark dark:text-neutral-light">
            <div className="flex h-full">
                {/* Sidebar */}
                <aside className="w-64 bg-neutral-dark text-white flex flex-col shadow-lg">
                    <div className="h-16 flex items-center justify-center border-b border-neutral/20">
                         <a href="#home" className="text-2xl font-bold text-white tracking-wide">
                            <span className="text-primary-light">MIS</span> TEAMS
                        </a>
                    </div>
                    <nav className="flex-grow p-4 space-y-2">
                        {CMS_SECTIONS.map(section => {
                            const Icon = section.icon;
                            return (
                                <button
                                    key={section.name}
                                    onClick={() => setActiveSection(section.name)}
                                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left font-semibold transition-colors ${
                                        activeSection === section.name 
                                        ? 'bg-primary text-white shadow-md' 
                                        : 'text-neutral-light hover:bg-white/10'
                                    }`}
                                >
                                    <Icon className="w-6 h-6"/>
                                    <span>{section.name}</span>
                                </button>
                            )
                        })}
                    </nav>
                </aside>

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Header */}
                    <header className="h-16 bg-white dark:bg-neutral-dark border-b border-gray-200 dark:border-neutral/80 flex items-center justify-between px-6 flex-shrink-0">
                        <div>
                            <p className="text-sm text-neutral dark:text-neutral-light">
                                Dashboard / <span className="font-semibold text-neutral-dark dark:text-white">{activeSection}</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="relative w-full max-w-xs">
                                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral"/>
                                <input type="search" placeholder="Search..." className="w-full bg-gray-100 dark:bg-neutral-dark/50 border border-gray-300 dark:border-neutral/50 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary text-sm" />
                            </div>
                            <div className="flex items-center space-x-1 text-neutral-dark dark:text-neutral-light font-semibold">
                                <button onClick={() => setLanguage('en')} className={`px-3 py-1.5 rounded-md text-sm transition-colors ${language === 'en' ? 'bg-primary-dark text-white' : 'hover:bg-gray-200 dark:hover:bg-neutral-dark/50'}`}>EN</button>
                                <button onClick={() => setLanguage('kh')} className={`px-3 py-1.5 rounded-md text-sm transition-colors ${language === 'kh' ? 'bg-primary-dark text-white' : 'hover:bg-gray-200 dark:hover:bg-neutral-dark/50'}`}>KH</button>
                            </div>
                            <button onClick={onClose} className="text-neutral hover:text-neutral-dark dark:hover:text-white transition-colors">
                                <XMarkIcon className="w-6 h-6" />
                            </button>
                        </div>
                    </header>
                    {/* Content Area */}
                    <main className="flex-1 overflow-y-auto p-6">
                        {renderContent()}
                    </main>
                </div>
            </div>
        </div>
    );
};


interface ItemListEditorProps {
    sectionTitle: string;
    titleKey: string;
    subtitleKey: string;
    items: (Product | Service)[];
    itemTypeName: string;
    itemNameKey: 'nameKey';
    itemDescKey: 'descriptionKey';
}

const ItemListEditor: React.FC<ItemListEditorProps> = ({ sectionTitle, titleKey, subtitleKey, items, itemTypeName, itemNameKey, itemDescKey }) => {
    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-neutral-dark rounded-lg shadow p-6">
                <h3 className="text-xl font-bold text-neutral-dark dark:text-white mb-4">{sectionTitle} Section Titles</h3>
                <div className="space-y-4">
                    <EditableField label="Section Title" translationKey={titleKey} />
                    <EditableField label="Section Subtitle" translationKey={subtitleKey} isTextArea />
                </div>
            </div>
            <div className="bg-white dark:bg-neutral-dark rounded-lg shadow">
                 <div className="p-6 border-b border-gray-200 dark:border-neutral/70">
                    <h3 className="text-xl font-bold text-neutral-dark dark:text-white">{itemTypeName} List</h3>
                </div>
                 <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] table-auto">
                        <thead className="border-b border-gray-200 dark:border-neutral/70">
                            <tr>
                                <th className="text-left p-4 font-semibold text-neutral dark:text-neutral-light w-1/3 uppercase">{itemTypeName} Name</th>
                                <th className="text-left p-4 font-semibold text-neutral dark:text-neutral-light w-2/3 uppercase">Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr key={item.id} className={`border-b border-gray-200 dark:border-neutral/70 ${index % 2 === 0 ? 'bg-gray-50 dark:bg-white/5' : ''}`}>
                                    <td className="p-4 align-top">
                                        <EditableField label={`${itemTypeName} ${item.id}`} translationKey={item[itemNameKey]} />
                                    </td>
                                    <td className="p-4 align-top">
                                        <EditableField label={`Description for ${itemTypeName} ${item.id}`} translationKey={item[itemDescKey]} isTextArea />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}


export default CMSPanel;
