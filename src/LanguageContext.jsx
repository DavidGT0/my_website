import React, { createContext, useState, useContext, useEffect } from 'react';

const translations = {
    en: {
        // Nav
        logo: "Portfolio",
        navHome: "Home",
        navProjects: "Projects",
        navAbout: "About",
        navContact: "Contact",
        toggleLanguage: "עברית",

        // Home
        hello: "Hello, I'm ",
        name: "David Gazit",
        homeSubtitle: "Practical Software Engineering Student | Full Stack & Mobile Developer",
        homeDesc1: "I build web applications, interactive projects, and hardware-integrated solutions.",
        homeDesc2: "Discover my projects and technical skills.",
        btnProjects: "My Projects",
        btnContact: "Contact Me",

        // About Me
        about1: "About ",
        about2: "Me",
        aboutSubtitle: "Practical Software Engineering Student | Full Stack & Mobile Developer",
        bio1: "I am a Practical Software Engineering student (Honors Track) with a strong passion for writing code and building meaningful projects. I specialize in Full Stack Web Development and Embedded Systems (IoT), with experience developing end-to-end solutions from hardware integration to cloud deployment.",
        bio2: "Throughout my studies, I have developed several substantial projects including a Full-Stack IoT Climate Monitoring System, a mobile shopping list application published on Google Play Store, and interactive hardware-integrated solutions. These projects allowed me to gain practical experience in modern frontend architectures (React, React Native), backend development (Node.js, Python), database design (MongoDB Atlas, SQL), and web security best practices.",
        bio3: "I combine technical skills with a background in sales and customer support, which helped me develop strong communication abilities, responsibility, and a results-oriented mindset. I am currently in the first semester of my third year, and I am actively seeking opportunities to transition into a software development role where I can apply my hands-on experience and continue growing as a developer.",
        skills1: "My ",
        skills2: "Skills",

        // Contact
        contact1: "Contact ",
        contact2: "Me!",
        contactDesc: "Feel free to contact me! I'd love to hear from you.",
        linkedInProfile: "My LinkedIn Profile",

        // Projects
        projectsTitle: "My Projects",
        viewGithub: "View on GitHub",
        liveDemo: "Live Demo",
        viewScreenshots: "View Screenshots",
        galleryClose: "Close",
        galleryPrev: "Previous image",
        galleryNext: "Next image",
        screenshotOf: "Screenshot of",

        proj1_title: "Full-Stack IoT Climate Monitoring System",
        proj1_desc: "An end-to-end IoT project that bridges physical hardware and cloud software. The system features an ESP32 microcontroller that collects live temperature and humidity data and securely transmits it to a custom cloud backend built with Node.js and Express.\n" +
            "\n" +
            "To ensure production-grade reliability, the API incorporates strict security measures against vulnerabilities like NoSQL Injection, XSS, and DoS attacks. The data is stored in MongoDB Atlas and visualized through a dynamic, responsive React web dashboard.\n" +
            "\n" +
            "This project demonstrates practical expertise in cloud architecture, database management, web security, and embedded systems integration.",

        proj2_title: "Pac Man Game",
        proj2_desc: "Interactive JavaScript-based game controlled by a wireless ESP32 remote.",

        proj3_title: "Simon Says",
        proj3_desc: "An embedded Simon Says memory game developed in C++ on Arduino, demonstrating hardware control, real-time input handling, and state-based game logic.",

        proj4_title: "To Do List",
        proj4_desc: "A full-stack To Do List application built using JavaScript and Node.js. The project implements RESTful APIs, CRUD operations, and database-backed persistence using phpMyAdmin.",

        proj5_title: "Memory Game",
        proj5_desc: "A simple memory game built using JavaScript and HTML.",

        proj6_title: "Math Fun – A Math Adventure for Kids",
        proj6_desc: "A math adventure game for grades 1–6, available as a website and an Android app. The child picks a character and advances through 3 worlds of 30 stages each, with exercises that adapt to their level. Includes puzzles, a two-player duel and offline play, with no ads and no data collection.",

        proj7_title: "Escape Room IoT",
        proj7_desc: "A dual-ESP8266 IoT Escape Room system featuring synchronized sensory puzzles, real-time WiFi communication, and a central locking mechanism.",
        
        proj8_title: "Portfolio Website",
        proj8_desc: "A personal portfolio website built with React and React Router.",

        proj9_title: "ShopLi - Full-Stack Mobile Application",
        proj9_desc: "An Android shopping-list app built with React Native, backed by a FastAPI and PostgreSQL server on Render. Users can share lists with an invite code, sort items by store department and view lists offline. Both client and server are covered by automated tests.",
    },
    he: {
        // Nav
        logo: "פורטפוליו",
        navHome: "בית",
        navProjects: "פרויקטים",
        navAbout: "עלי",
        navContact: "יצירת קשר",
        toggleLanguage: "English",

        // Home
        hello: "שלום, אני ",
        name: "דוד גזית",
        homeSubtitle: "סטודנט להנדסת תוכנה (מה\"ט) | מפתח Full Stack ומובייל",
        homeDesc1: "אני מפתח אפליקציות ווב, פרויקטים אינטראקטיביים ופתרונות משולבי חומרה (IoT).",
        homeDesc2: "מוזמנים לגלות את הפרויקטים והכישורים הטכניים שלי.",
        btnProjects: "הפרויקטים שלי",
        btnContact: "צור קשר",

        // About Me
        about1: "קצת ",
        about2: "עלי",
        aboutSubtitle: "סטודנט להנדסת תוכנה (מה\"ט) | מפתח Full Stack ומובייל",
        bio1: "אני סטודנט להנדסאי תוכנה (מסלול הצטיינות) עם תשוקה עזה לכתיבת קוד ובניית פרויקטים משמעותיים. אני מתמחה בפיתוח Full Stack ומערכות משובצות (IoT), עם ניסיון בפיתוח פתרונות מקצה לקצה מאינטגרציה עם חומרה ועד פריסה בענן.",
        bio2: "במהלך הלימודים פיתחתי מספר פרויקטים משמעותיים, כולל מערכת ניטור אקלים Full-Stack IoT, אפליקציית מובייל לרשימת קניות שפורסמה ב-Google Play Store, ופתרונות אינטראקטיביים משולבי חומרה. פרויקטים אלו אפשרו לי לצבור ניסיון מעשי בארכיטקטורות Frontend מודרניות (React, React Native), פיתוח Backend (Node.js, Python), עיצוב מסדי נתונים (MongoDB Atlas, SQL) ועקרונות אבטחת מידע.",
        bio3: "אני משלב כישורים טכניים עם רקע במכירות ותמיכה טכנית, שעזרו לי לפתח יכולות תקשורת חזקות, אחריות וחשיבה מוכוונת תוצאות. אני כרגע בסמסטר א' של שנה ג', ומחפש באופן פעיל הזדמנויות לעבור לתפקיד פיתוח תוכנה שבו אוכל ליישם את הניסיון המעשי שלי ולהמשיך לצמוח כמפתח.",
        skills1: "הכישורים ",
        skills2: "שלי",

        // Contact
        contact1: "צור ",
        contact2: "קשר!",
        contactDesc: "תרגישו חופשי ליצור איתי קשר! אשמח לשמוע מכם.",
        linkedInProfile: "פרופיל הלינקדאין שלי",

        // Projects
        projectsTitle: "הפרויקטים שלי",
        viewGithub: "צפייה ב-GitHub",
        liveDemo: "הדגמה חיה",
        viewScreenshots: "צפייה בצילומי מסך",
        galleryClose: "סגירה",
        galleryPrev: "התמונה הקודמת",
        galleryNext: "התמונה הבאה",
        screenshotOf: "צילום מסך של",

        proj1_title: "מערכת ניטור אקלים מבוססת IoT (Full-Stack IoT Project)",
        proj1_desc: "פרויקט קצה-לקצה המשלב עולמות של חומרה ותוכנה. המערכת כוללת מיקרו-בקר ESP32 האוסף נתוני טמפרטורה ולחות בזמן אמת ושולח אותם לשרת ענן מאובטח שפיתחתי ב-Node.js. המערכת כוללת מנגנוני אבטחה מחמירים למניעת פרצות (Injection, XSS, DoS) ומציגה את הנתונים בלוח בקרה (Dashboard) דינמי ב-React. פרויקט זה הפגין יכולת שליטה בטכנולוגיות ענן, מסדי נתונים ופיתוח Full-Stack מאובטח.",

        proj2_title: "משחק פקמן",
        proj2_desc: "משחק אינטראקטיבי מבוסס JavaScript שנשלט על ידי שלט ESP32 אלחוטי.",

        proj3_title: "סיימון אמר",
        proj3_desc: "משחק זיכרון 'סיימון אמר' משולב חומרה, שפותח ב-C++ על גבי בקר ארדואינו. הפרויקט מדגים שליטה ברכיבי חומרה, ניהול קלטים בזמן אמת ולוגיקת משחק מבוססת-מצבים.",

        proj4_title: "רשימת מטלות (To-Do List)",
        proj4_desc: "אפליקציית Full-Stack לניהול מטלות שנבנתה עם JavaScript ו-Node.js. הפרויקט מיישם ממשקי RESTful API, פעולות CRUD ושמירת נתונים מול מסד נתונים באמצעות phpMyAdmin.",

        proj5_title: "משחק זיכרון",
        proj5_desc: "משחק זיכרון פשוט וקלאסי שנבנה באמצעות JavaScript ו-HTML.",

        proj6_title: "חשבון בכיף – מסע הרפתקאות בחשבון",
        proj6_desc: "משחק הרפתקאות בחשבון לכיתות א'–ו', כאתר וכאפליקציית Android. הילד בוחר דמות ומתקדם ב-3 עולמות של 30 שלבים, והתרגילים מתאימים את עצמם לרמה שלו. יש בו חידות, דו-קרב לשני שחקנים ומשחק גם בלי אינטרנט, בלי פרסומות ובלי איסוף מידע.",

        proj7_title: "חדר בריחה IoT",
        proj7_desc: "מערכת חדר בריחה IoT מבוססת שני בקרי ESP8266 הכוללת חידות חיישנים מסונכרנות, תקשורת WiFi בזמן אמת ומנגנון נעילה מרכזי.",
        
        proj8_title: "אתר פורטפוליו",
        proj8_desc: "אתר פורטפוליו אישי שנבנה באמצעות React ו-React Router.",

        proj9_title: "ShopLi - אפליקציית מובייל Full-Stack",
        proj9_desc: "אפליקציית Android לניהול רשימות קניות, שנבנתה ב-React Native עם שרת FastAPI ו-PostgreSQL ב-Render. אפשר לשתף רשימות בקוד הזמנה, לסדר מוצרים לפי מחלקות בחנות ולצפות ברשימות גם בלי אינטרנט. לצד הלקוח ולצד השרת יש בדיקות אוטומטיות.",
    }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(localStorage.getItem('siteLang') || 'en');

    const toggleLanguage = () => {
        setLang((prevLang) => (prevLang === 'en' ? 'he' : 'en'));
    };

    useEffect(() => {
        localStorage.setItem('siteLang', lang);
        document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    }, [lang]);

    const t = (key) => {
        return translations[lang][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);