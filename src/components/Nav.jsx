import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import './Nav.css';

const sections = ['home', 'projects', 'about', 'contact'];
const labels = { home: 'navHome', projects: 'navProjects', about: 'navAbout', contact: 'navContact' };

function Nav() {
    const [activeSection, setActiveSection] = useState('home');
    const { t, toggleLanguage } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetBottom = offsetTop + element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="nav-logo">
                    {t('name')}
                </a>
                <ul className="nav-menu">
                    {sections.map(section => (
                        <li key={section}>
                            <a
                                href={`#${section}`}
                                onClick={(e) => { e.preventDefault(); scrollToSection(section); }}
                                className={activeSection === section ? 'nav-link active' : 'nav-link'}
                                aria-current={activeSection === section ? 'true' : undefined}
                            >
                                {t(labels[section])}
                            </a>
                        </li>
                    ))}
                    <li>
                        <button onClick={toggleLanguage} className="lang-toggle">
                            {t('toggleLanguage')}
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Nav;
