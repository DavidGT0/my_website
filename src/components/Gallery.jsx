import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useLanguage} from '../LanguageContext';
import './Gallery.css';

// In-page screenshot viewer: replaces opening images in a new window,
// which pop-up blockers can stop.
function Gallery({title, images, startIndex = 0, onClose}) {
    const {t, lang} = useLanguage();
    const [index, setIndex] = useState(startIndex);
    const closeRef = useRef(null);
    const count = images.length;

    const next = () => setIndex(i => (i + 1) % count);
    const prev = () => setIndex(i => (i - 1 + count) % count);

    useEffect(() => {
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        const onKey = (e) => {
            // In Hebrew (RTL) the "next" direction is to the left.
            const forward = lang === 'he' ? 'ArrowLeft' : 'ArrowRight';
            const back = lang === 'he' ? 'ArrowRight' : 'ArrowLeft';
            if (e.key === 'Escape') onClose();
            else if (e.key === forward) setIndex(i => (i + 1) % count);
            else if (e.key === back) setIndex(i => (i - 1 + count) % count);
        };
        window.addEventListener('keydown', onKey);

        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus?.();
        };
    }, [count, lang, onClose]);

    // Rendered on <body> so no section's stacking context (or the fixed nav) can cover it.
    return createPortal(
        <div className="gallery-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
            <div className="gallery-content" onClick={(e) => e.stopPropagation()}>
                <div className="gallery-header">
                    <div className="gallery-title">{title}</div>
                    <div className="gallery-counter" dir="ltr">{index + 1} / {count}</div>
                    <button ref={closeRef} className="gallery-close" onClick={onClose} aria-label={t('galleryClose')}>
                        ✕
                    </button>
                </div>

                <div className="gallery-stage">
                    {count > 1 && (
                        <button className="gallery-nav gallery-prev" onClick={prev} aria-label={t('galleryPrev')}>
                            ‹
                        </button>
                    )}
                    <img
                        key={images[index]}
                        src={images[index]}
                        alt={`${t('screenshotOf')} ${title} (${index + 1}/${count})`}
                        className="gallery-image"
                    />
                    {count > 1 && (
                        <button className="gallery-nav gallery-next" onClick={next} aria-label={t('galleryNext')}>
                            ›
                        </button>
                    )}
                </div>

                {count > 1 && (
                    <div className="gallery-thumbs">
                        {images.map((src, i) => (
                            <button
                                key={src}
                                className={i === index ? 'gallery-thumb active' : 'gallery-thumb'}
                                onClick={() => setIndex(i)}
                                aria-label={`${i + 1}`}
                                aria-current={i === index}
                            >
                                <img src={src} alt="" loading="lazy"/>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
}

export default Gallery;
