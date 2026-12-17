import React, {useCallback, useState} from 'react';
import {useLanguage} from '../LanguageContext';
import Gallery from '../components/Gallery.jsx';
import './MyProjects.css';

const shopliImages = [1, 2, 3, 4, 5, 6].map(n => `/projects/shopli-${n}.webp`);
const mathImages = [1, 2, 3, 4, 5].map(n => `/projects/math-${n}.webp`);
const climateImages = [1, 2, 3, 4, 5].map(n => `/projects/climate-${n}.webp`);

function MyProjects() {
    const {t} = useLanguage();
    const [gallery, setGallery] = useState(null); // {title, images, startIndex}

    const openGallery = (project, startIndex = 0) =>
        setGallery({title: project.title, images: project.images, startIndex});
    const closeGallery = useCallback(() => setGallery(null), []);

    const projects = [
        {
            id: 9,
            title: t('proj9_title'),
            description: t('proj9_desc'),
            technologies: ["React Native", "Python", "FastAPI", "PostgreSQL", "Render", "Google Play"],
            githubUrl: "https://github.com/DavidGT0/ShoppingListApp",
            liveUrl: null,
            images: shopliImages
        },
        {
            id: 6,
            title: t('proj6_title'),
            description: t('proj6_desc'),
            technologies: ["React", "Vite", "Capacitor", "Android", "Vitest"],
            githubUrl: "https://github.com/DavidGT0/my-math-app",
            liveUrl: "https://davidgt0.github.io/my-math-app",
            images: mathImages
        },
        {
            id: 1,
            title: t('proj1_title'),
            description: t('proj1_desc'),
            technologies: ["ESP32", "C++", "Node.js", "Express", "MongoDB", "React", "PWA", "GitHub Actions", "Render", "Vercel"],
            githubUrl: "https://github.com/DavidGT0/Temperature_sensor",
            liveUrl: "https://temperature-sensor-kappa.vercel.app",
            images: climateImages
        },
        {
            id: 7,
            title: t('proj7_title'),
            description: t('proj7_desc'),
            technologies: ["Arduino", "C++", "ESP8266", "WiFi"],
            githubUrl: "https://github.com/DavidGT0/escape_room_iot",
            liveUrl: null
        },
        {
            id: 2,
            title: t('proj2_title'),
            description: t('proj2_desc'),
            technologies: ["JavaScript", "HTML", "CSS", "Arduino", "C++"],
            githubUrl: "https://github.com/DavidGT0/pac_man_game",
            liveUrl: "https://davidgt0.github.io/pac_man_game"
        },
        {
            id: 3,
            title: t('proj3_title'),
            description: t('proj3_desc'),
            technologies: ["C++", "Arduino"],
            githubUrl: "https://github.com/DavidGT0/simon_says",
            liveUrl: null
        },
        {
            id: 8,
            title: t('proj8_title'),
            description: t('proj8_desc'),
            technologies: ["React", "CSS", "Vite", "AWS"],
            githubUrl: "https://github.com/DavidGT0/my_website",
            liveUrl: null
        },
        {
            id: 4,
            title: t('proj4_title'),
            description: t('proj4_desc'),
            technologies: ["JavaScript", "Node.js", "SQL"],
            githubUrl: "https://github.com/DavidGT0/todo_list",
            liveUrl: null
        },
        {
            id: 5,
            title: t('proj5_title'),
            description: t('proj5_desc'),
            technologies: ["JavaScript", "HTML"],
            githubUrl: "https://github.com/DavidGT0/memory_game",
            liveUrl: "https://davidgt0.github.io/memory_game"
        }
    ];

    return (
        <div className="projects-container">
            <h1>{t('projectsTitle')}</h1>
            <div className="projects-grid">
                {projects.map(project => (
                    <div key={project.id} className="project-card">
                        {project.images && (
                            <div className="card-media">
                                {project.images.slice(0, 3).map((src, i) => (
                                    <button
                                        key={src}
                                        className="card-media-item"
                                        onClick={() => openGallery(project, i)}
                                        aria-label={`${t('viewScreenshots')}: ${project.title} (${i + 1})`}
                                    >
                                        <img src={src} alt="" loading="lazy"/>
                                    </button>
                                ))}
                            </div>
                        )}
                        <div className="card-top">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                        </div>
                        <div className="card-bottom">
                            <div className="tech-stack">
                                {project.technologies.map((tech, index) => (
                                    <span key={index} className="tech-badge">{tech}</span>
                                ))}
                            </div>
                            <div className="card-links">
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                                   className="github-link">
                                    {t('viewGithub')}
                                </a>
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                                       className="live-demo-link">
                                        {t('liveDemo')}
                                    </a>
                                )}
                                {project.images && !project.liveUrl && (
                                    <button
                                        type="button"
                                        onClick={() => openGallery(project)}
                                        className="live-demo-link"
                                    >
                                        {t('viewScreenshots')}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {gallery && (
                <Gallery
                    title={gallery.title}
                    images={gallery.images}
                    startIndex={gallery.startIndex}
                    onClose={closeGallery}
                />
            )}
        </div>
    );
}

export default MyProjects;
