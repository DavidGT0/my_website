import React, { createContext, useState, useContext, useEffect } from 'react';

const translations = {
    en: {
        // Nav
        navHome: "Home",
        navProjects: "Projects",
        navAbout: "About",
        navContact: "Contact",
        toggleLanguage: "עברית",

        // Home
        name: "David Gazit",
        heroTag: "Embedded & Full-Stack",
        heroTitle1: "I program the board ",
        heroTitleEm: "and",
        heroTitle2: " the app.",
        heroLine: "Software engineering student (Honors Track). I write firmware for embedded devices and build web and mobile apps.",
        btnProjects: "My Projects",
        btnContact: "Contact Me",

        // About Me
        about1: "About ",
        about2: "Me",
        aboutSubtitle: "Practical Software Engineering Student | Embedded, Full Stack & Mobile Developer",
        bio1: "I am a Practical Software Engineering student (Honors Track) with a strong passion for writing code and building meaningful projects. I specialize in Full Stack Web Development and Embedded Systems (IoT), with experience developing end-to-end solutions from hardware integration to cloud deployment.",
        bio2: "Throughout my studies, I have developed several substantial projects including a Full-Stack IoT Climate Monitoring System, a mobile shopping list application published on Google Play Store, and interactive hardware-integrated solutions. These projects allowed me to gain practical experience in modern frontend architectures (React, React Native), backend development (Node.js, Python), database design (MongoDB Atlas, SQL), and web security best practices.",
        bio3: "I combine technical skills with a background in sales and customer support, which helped me develop strong communication abilities, responsibility, and a results-oriented mindset. I am currently in the first semester of my third year, and I am actively seeking opportunities to transition into a software development role where I can apply my hands-on experience and continue growing as a developer.",
        skills1: "My ",
        skills2: "Skills",
        skillsEmbedded: "Embedded & hardware",
        skillsSoftware: "Software",
        skillSensors: "Sensors & GPIO",
        skillDeviceNet: "Wi-Fi & HTTP on devices",

        // Contact
        contact1: "Contact ",
        contact2: "Me!",
        contactDesc: "Feel free to contact me! I'd love to hear from you.",
        linkedInProfile: "My LinkedIn Profile",

        // Projects
        projectsTitle: "My Projects",
        hwTitle: "Hardware & Embedded",
        swTitle: "Software",
        projectsCount: "projects",
        viewGithub: "View on GitHub",
        liveDemo: "Live Demo",
        viewScreenshots: "View Screenshots",
        viewPhotos: "View Photos",
        galleryClose: "Close",
        galleryPrev: "Previous image",
        galleryNext: "Next image",
        screenshotOf: "Screenshot of",

        proj1_title: "Full-Stack IoT Climate Monitoring System",
        proj1_desc: "An ESP32 with a temperature and humidity sensor sends readings over HTTPS to a Node.js server on Render, which stores them in MongoDB Atlas. A React dashboard, installable as an app, shows live data and charts and sends push alerts when a reading crosses a threshold. Secured with an API key, owner login and rate limiting, and deployed automatically after the tests pass.",

        proj2_title: "Pac Man Game",
        proj2_desc: "A Pac-Man game in the browser, played with a remote I built. The ESP32 creates its own Wi-Fi network and reads four buttons, and the game gets the direction from it over HTTP.",

        proj3_title: "Simon Says",
        proj3_desc: "The memory game on an Arduino, with four LEDs, four buttons and a display that shows the level. Written as a state machine with four states: idle, show the sequence, player's turn and reset.",

        proj4_title: "To Do List",
        proj4_desc: "A full-stack task manager in JavaScript: a Node.js and Express REST API with a MySQL database. Users sign up and log in (passwords hashed with bcrypt, JWT in a cookie) and manage tasks by category.",

        proj5_title: "Memory Game",
        proj5_desc: "A memory card game in JavaScript, with three difficulty levels, a timer, a move counter and a high-score table for each level, saved in the browser.",

        proj6_title: "Math Fun – A Math Adventure for Kids",
        proj6_desc: "A math adventure game for grades 1–6, available as a website and an Android app. The child picks a character and advances through 3 worlds of 30 stages each, with exercises that adapt to their level. Includes puzzles, a two-player duel and offline play, with no ads and no data collection.",

        proj7_title: "Escape Room IoT",
        proj7_desc: "Two ESP8266 boards. The puzzle board runs four puzzles in order (light, temperature, a button sequence and distance) using a multiplexer, a DHT22 and an ultrasonic sensor. When the last one is solved, it calls the lock board over the lock board's own Wi-Fi network and the door opens. The lock board also drives a 4-digit display through a 74HC595 shift register.",
        
        proj8_title: "Portfolio Website",
        proj8_desc: "This site. Built with React and Vite, in English and Hebrew. It first ran on an AWS server and now deploys to Render automatically on every push.",

        proj9_title: "ShopLi - Full-Stack Mobile Application",
        proj9_desc: "An Android shopping-list app built with React Native, backed by a FastAPI and PostgreSQL server on Render. Users can share lists with an invite code, sort items by store department and view lists offline. Both client and server are covered by automated tests.",
    },
    he: {
        // Nav
        navHome: "בית",
        navProjects: "פרויקטים",
        navAbout: "עלי",
        navContact: "יצירת קשר",
        toggleLanguage: "English",

        // Home
        name: "דוד גזית",
        heroTag: "Embedded & Full-Stack",
        heroTitle1: "אני כותב קוד לחומרה ",
        heroTitleEm: "וגם",
        heroTitle2: " לאפליקציה.",
        heroLine: "סטודנט להנדסת תוכנה (מסלול מצטיינים). כותב קושחה למערכות משובצות ובונה אפליקציות ווב ומובייל.",
        btnProjects: "הפרויקטים שלי",
        btnContact: "צור קשר",

        // About Me
        about1: "קצת ",
        about2: "עלי",
        aboutSubtitle: "סטודנט להנדסת תוכנה (מה\"ט) | מפתח Embedded, Full Stack ומובייל",
        bio1: "אני סטודנט להנדסאי תוכנה (מסלול הצטיינות) עם תשוקה עזה לכתיבת קוד ובניית פרויקטים משמעותיים. אני מתמחה בפיתוח Full Stack ומערכות משובצות (IoT), עם ניסיון בפיתוח פתרונות מקצה לקצה מאינטגרציה עם חומרה ועד פריסה בענן.",
        bio2: "במהלך הלימודים פיתחתי מספר פרויקטים משמעותיים, כולל מערכת ניטור אקלים Full-Stack IoT, אפליקציית מובייל לרשימת קניות שפורסמה ב-Google Play Store, ופתרונות אינטראקטיביים משולבי חומרה. פרויקטים אלו אפשרו לי לצבור ניסיון מעשי בארכיטקטורות Frontend מודרניות (React, React Native), פיתוח Backend (Node.js, Python), עיצוב מסדי נתונים (MongoDB Atlas, SQL) ועקרונות אבטחת מידע.",
        bio3: "אני משלב כישורים טכניים עם רקע במכירות ותמיכה טכנית, שעזרו לי לפתח יכולות תקשורת חזקות, אחריות וחשיבה מוכוונת תוצאות. אני כרגע בסמסטר א' של שנה ג', ומחפש באופן פעיל הזדמנויות לעבור לתפקיד פיתוח תוכנה שבו אוכל ליישם את הניסיון המעשי שלי ולהמשיך לצמוח כמפתח.",
        skills1: "הכישורים ",
        skills2: "שלי",
        skillsEmbedded: "Embedded וחומרה",
        skillsSoftware: "תוכנה",
        skillSensors: "חיישנים ו-GPIO",
        skillDeviceNet: "Wi-Fi ו-HTTP על הלוח",

        // Contact
        contact1: "צור ",
        contact2: "קשר!",
        contactDesc: "תרגישו חופשי ליצור איתי קשר! אשמח לשמוע מכם.",
        linkedInProfile: "פרופיל הלינקדאין שלי",

        // Projects
        projectsTitle: "הפרויקטים שלי",
        hwTitle: "חומרה ו-Embedded",
        swTitle: "תוכנה",
        projectsCount: "פרויקטים",
        viewGithub: "צפייה ב-GitHub",
        liveDemo: "הדגמה חיה",
        viewScreenshots: "צפייה בצילומי מסך",
        viewPhotos: "צפייה בתמונות",
        galleryClose: "סגירה",
        galleryPrev: "התמונה הקודמת",
        galleryNext: "התמונה הבאה",
        screenshotOf: "צילום מסך של",

        proj1_title: "מערכת ניטור אקלים מבוססת IoT (Full-Stack IoT Project)",
        proj1_desc: "מיקרו-בקר ESP32 עם חיישן טמפרטורה ולחות שולח קריאות ב-HTTPS לשרת Node.js ב-Render, שמאחסן אותן ב-MongoDB Atlas. לוח בקרה ב-React, שאפשר להתקין כאפליקציה, מציג נתונים וגרפים בזמן אמת ושולח התראות כשקריאה חוצה סף. המערכת מאובטחת במפתח API, בהתחברות בעלים ובהגבלת קצב, ועולה לאוויר אוטומטית אחרי שהבדיקות עוברות.",

        proj2_title: "משחק פקמן",
        proj2_desc: "משחק Pac-Man בדפדפן שנשלט בשלט שבניתי. ה-ESP32 יוצר רשת Wi-Fi משלו וקורא ארבעה כפתורים, והמשחק מקבל ממנו את הכיוון דרך HTTP.",

        proj3_title: "סיימון אמר",
        proj3_desc: "משחק הזיכרון על Arduino, עם ארבעה לדים, ארבעה כפתורים ותצוגה שמראה את השלב. כתוב כמכונת מצבים עם ארבעה מצבים: המתנה, הצגת הרצף, תור השחקן ואיפוס.",

        proj4_title: "רשימת מטלות (To-Do List)",
        proj4_desc: "מנהל משימות Full-Stack ב-JavaScript: ממשק REST ב-Node.js וב-Express עם מסד נתונים MySQL. המשתמשים נרשמים ומתחברים (סיסמאות נשמרות כ-hash עם bcrypt, ו-JWT בעוגייה) ומנהלים משימות לפי קטגוריות.",

        proj5_title: "משחק זיכרון",
        proj5_desc: "משחק קלפי זיכרון ב-JavaScript, עם שלוש רמות קושי, טיימר, מונה מהלכים וטבלת שיאים לכל רמה שנשמרת בדפדפן.",

        proj6_title: "חשבון בכיף – מסע הרפתקאות בחשבון",
        proj6_desc: "משחק הרפתקאות בחשבון לכיתות א'–ו', כאתר וכאפליקציית Android. הילד בוחר דמות ומתקדם ב-3 עולמות של 30 שלבים, והתרגילים מתאימים את עצמם לרמה שלו. יש בו חידות, דו-קרב לשני שחקנים ומשחק גם בלי אינטרנט, בלי פרסומות ובלי איסוף מידע.",

        proj7_title: "חדר בריחה IoT",
        proj7_desc: "שני לוחות ESP8266. לוח החידות מריץ ארבע חידות לפי הסדר (אור, טמפרטורה, רצף כפתורים ומרחק) בעזרת מרבב, חיישן DHT22 וחיישן אולטרסוני. כשהחידה האחרונה נפתרת, הוא פונה ללוח המנעול דרך רשת ה-Wi-Fi שלוח המנעול יוצר, והדלת נפתחת. לוח המנעול מפעיל גם תצוגה של 4 ספרות דרך אוגר הזזה 74HC595.",
        
        proj8_title: "אתר פורטפוליו",
        proj8_desc: "האתר הזה. בנוי ב-React וב-Vite, באנגלית ובעברית. בהתחלה רץ על שרת ב-AWS, והיום עולה ל-Render אוטומטית בכל push.",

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