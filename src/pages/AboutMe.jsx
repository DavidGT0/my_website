import React from 'react';
import { useLanguage } from '../LanguageContext';
import profilePic from '../pics/profilePic.webp';
import './AboutMe.css';

const embeddedSkills = ['C & C++', 'Arduino', 'ESP32 / ESP8266', 'skillSensors', 'skillDeviceNet'];
const softwareSkills = [
    'HTML & CSS', 'React & JavaScript', 'React Native', 'Node.js', 'Python', 'C#', 'SQL',
    'PHP', 'AWS', 'Web Security', 'QA Automation', 'OOP'
];

function AboutMe() {
    const { t } = useLanguage();

    // Skill names stay in English, except the two that are descriptions.
    // <bdi dir="ltr"> keeps "C++" and "C#" from being reordered on the Hebrew page.
    const label = (skill) => (skill.startsWith('skill') ? t(skill) : <bdi dir="ltr">{skill}</bdi>);

    return (
        <div className="section about">
            <div className="section-heading">
                <h2>{t('about1')}{t('about2')}</h2>
                <span className="mono">{t('aboutSubtitle')}</span>
            </div>

            <div className="about-layout">
                <div className="about-text">
                    <p>{t('bio1')}</p>
                    <p>{t('bio2')}</p>
                    <p>{t('bio3')}</p>
                </div>
                <figure className="profile-print">
                    <img src={profilePic} alt={t('name')} />
                </figure>
            </div>

            <div className="skills">
                <h3>{t('skills1')}{t('skills2')}</h3>
                <div className="skills-grid">
                    <div className="skills-card">
                        <h4>{t('skillsEmbedded')}</h4>
                        <ul>
                            {embeddedSkills.map(s => <li key={s}>{label(s)}</li>)}
                        </ul>
                    </div>
                    <div className="skills-card">
                        <h4>{t('skillsSoftware')}</h4>
                        <ul>
                            {softwareSkills.map(s => <li key={s}>{label(s)}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutMe;
