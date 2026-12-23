import React from 'react';
import { useLanguage } from '../LanguageContext';
import './Contact.css';

function Contact() {
    const { t } = useLanguage();

    const items = [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/davidgazit/', text: t('linkedInProfile'), external: true },
        { label: 'Email', href: 'mailto:gazit.david@gmail.com', text: 'gazit.david@gmail.com', ltr: true },
        { label: 'Phone', href: 'tel:+972545547730', text: '054-5547730', ltr: true }
    ];

    return (
        <div className="section contact">
            <div className="section-heading">
                <h2>{t('contact1')}{t('contact2')}</h2>
            </div>
            <p className="contact-desc">{t('contactDesc')}</p>

            <ul className="contact-list">
                {items.map(item => (
                    <li key={item.label}>
                        <span className="contact-label mono">{item.label}</span>
                        <a
                            href={item.href}
                            dir={item.ltr ? 'ltr' : undefined}
                            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                            {item.text}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Contact;
