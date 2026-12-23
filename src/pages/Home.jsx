import React from 'react';
import { useLanguage } from '../LanguageContext';
import './Home.css';

function Home() {
    const { t } = useLanguage();

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <section className="hero section">
            <p className="hero-tag mono">{t('name')} · {t('heroTag')}</p>
            <h1>
                {t('heroTitle1')}<br/><em>{t('heroTitleEm')}</em>{t('heroTitle2')}
            </h1>
            <p className="hero-line">{t('heroLine')}</p>
            <div className="hero-buttons">
                <button onClick={() => scrollToSection('projects')} className="btn btn-solid">
                    {t('btnProjects')}
                </button>
                <button onClick={() => scrollToSection('contact')} className="btn btn-line">
                    {t('btnContact')}
                </button>
            </div>
        </section>
    );
}

export default Home;
