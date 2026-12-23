import React, {useCallback, useState} from 'react';
import {useLanguage} from '../LanguageContext';
import Gallery from '../components/Gallery.jsx';
import './MyProjects.css';

const shopliImages = [1, 2, 3, 4, 5, 6].map(n => `/projects/shopli-${n}.webp`);
const mathImages = [1, 2, 3, 4, 5].map(n => `/projects/math-${n}.webp`);
const climateImages = [1, 2, 3, 4, 5].map(n => `/projects/climate-${n}.webp`);
const escapeImages = ['escape-puzzle', 'escape-lock'].map(n => `/projects/${n}.webp`);
const pacmanImages = ['pacman-closed', 'pacman-open'].map(n => `/projects/${n}.webp`);

// What the card itself shows: hardware as a taped photo print, apps inside a phone.
// The gallery (project.images) opens the full-size photos and framed screenshots.
const print = (src) => ({type: 'print', src});
const phone = (src) => ({type: 'phone', src});

// kind: 'hw' = hardware & embedded, 'sw' = software. Order within each group is display order.
const projectData = [
    {
        id: 1,
        kind: 'hw',
        technologies: ["ESP32", "C++", "Node.js", "Express", "MongoDB", "React", "PWA", "GitHub Actions", "Render", "Vercel"],
        githubUrl: "https://github.com/DavidGT0/Temperature_sensor",
        liveUrl: "https://temperature-sensor-kappa.vercel.app",
        images: climateImages,
        media: [print('/projects/climate-board.webp'), phone('/projects/climate-app.webp')]
    },
    {
        id: 7,
        kind: 'hw',
        technologies: ["ESP8266", "C++", "Arduino", "Wi-Fi", "HTTP", "DHT22", "74HC595"],
        githubUrl: "https://github.com/DavidGT0/escape_room_iot",
        liveUrl: null,
        images: escapeImages,
        media: [print('/projects/escape-puzzle-sm.webp'), print('/projects/escape-lock-sm.webp')]
    },
    {
        id: 2,
        kind: 'hw',
        technologies: ["ESP32", "MicroBlocks", "Wi-Fi", "HTTP", "JavaScript", "HTML", "CSS"],
        githubUrl: "https://github.com/DavidGT0/pac_man_game",
        liveUrl: "https://davidgt0.github.io/pac_man_game",
        images: pacmanImages,
        media: [print('/projects/pacman-closed-sm.webp'), print('/projects/pacman-open-sm.webp')]
    },
    {
        id: 3,
        kind: 'hw',
        technologies: ["Arduino", "C++"],
        githubUrl: "https://github.com/DavidGT0/simon_says",
        liveUrl: null,
        images: ['/projects/simon.webp'],
        media: [print('/projects/simon-sm.webp')]
    },
    {
        id: 9,
        kind: 'sw',
        technologies: ["React Native", "Python", "FastAPI", "PostgreSQL", "Render", "Google Play"],
        githubUrl: "https://github.com/DavidGT0/ShoppingListApp",
        liveUrl: null,
        images: shopliImages,
        media: [phone('/projects/shopli-app-1.webp'), phone('/projects/shopli-app-2.webp')]
    },
    {
        id: 6,
        kind: 'sw',
        technologies: ["React", "Vite", "Capacitor", "Android", "Vitest"],
        githubUrl: "https://github.com/DavidGT0/my-math-app",
        liveUrl: "https://davidgt0.github.io/my-math-app",
        images: mathImages,
        media: [phone('/projects/math-app-1.webp'), phone('/projects/math-app-2.webp')]
    },
    {
        id: 8,
        kind: 'sw',
        technologies: ["React", "Vite", "CSS", "AWS", "Render"],
        githubUrl: "https://github.com/DavidGT0/my_website",
        liveUrl: null
    },
    {
        id: 4,
        kind: 'sw',
        technologies: ["JavaScript", "Node.js", "Express", "MySQL", "JWT"],
        githubUrl: "https://github.com/DavidGT0/todo_list",
        liveUrl: null
    },
    {
        id: 5,
        kind: 'sw',
        technologies: ["JavaScript", "HTML", "CSS"],
        githubUrl: "https://github.com/DavidGT0/memory_game",
        liveUrl: "https://davidgt0.github.io/memory_game"
    }
];

function ProjectCard({project, onOpenGallery}) {
    const {t} = useLanguage();
    const galleryLabel = project.kind === 'hw' ? t('viewPhotos') : t('viewScreenshots');

    return (
        <article className="project-card">
            {project.media && (
                <button
                    type="button"
                    className="card-media"
                    onClick={() => onOpenGallery(project)}
                    aria-label={`${galleryLabel}: ${project.title}`}
                >
                    {project.media.map(item => (
                        <span key={item.src} className={`media-${item.type}`}>
                            <img src={item.src} alt="" loading="lazy"/>
                        </span>
                    ))}
                </button>
            )}
            <div className="card-body">
                <p className="card-tech mono" dir="ltr">{project.technologies.join(' · ')}</p>
                <h3>{project.title}</h3>
                <p className="card-desc">{project.description}</p>
                <div className="card-links">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        {t('viewGithub')}
                    </a>
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            {t('liveDemo')}
                        </a>
                    )}
                    {project.images && !project.liveUrl && (
                        <button type="button" onClick={() => onOpenGallery(project)}>
                            {galleryLabel}
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}

function MyProjects() {
    const {t} = useLanguage();
    const [gallery, setGallery] = useState(null); // {title, images, startIndex}

    const openGallery = (project, startIndex = 0) =>
        setGallery({title: project.title, images: project.images, startIndex});
    const closeGallery = useCallback(() => setGallery(null), []);

    const projects = projectData.map(p => ({
        ...p,
        title: t(`proj${p.id}_title`),
        description: t(`proj${p.id}_desc`)
    }));

    const groups = [
        {kind: 'hw', title: t('hwTitle')},
        {kind: 'sw', title: t('swTitle')}
    ];

    return (
        <div className="section projects">
            <div className="section-heading">
                <h2>{t('projectsTitle')}</h2>
            </div>

            {groups.map(group => {
                const items = projects.filter(p => p.kind === group.kind);
                return (
                    <section key={group.kind} className="project-group" aria-label={group.title}>
                        <div className="group-heading">
                            <h3>{group.title}</h3>
                            <span className="mono">{items.length} {t('projectsCount')}</span>
                        </div>
                        <div className="projects-grid">
                            {items.map(project => (
                                <ProjectCard key={project.id} project={project} onOpenGallery={openGallery}/>
                            ))}
                        </div>
                    </section>
                );
            })}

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
