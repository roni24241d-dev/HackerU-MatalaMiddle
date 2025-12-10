// --- 1. נתונים ---
const contentData = [
    {
        id: 1,
        title: "סייבר ואבטחת מידע",
        desc: "הכשרה מקיפה לתפקידי Ethical Hacking והגנת סייבר. כולל תרגול בסימולטורים מתקדמים והכנה להסמכות.",
        img: "assets/cyber.jpg"
    },
    {
        id: 2,
        title: "Full Stack Development",
        desc: "פיתוח אתרים ואפליקציות צד-שרת וצד-לקוח. לימוד מעמיק של React, Node.js, Python ובסיסי נתונים.",
        img: "assets/fullstack.jpg"
    },
    {
        id: 3,
        title: "שיווק דיגיטלי",
        desc: "ניהול קמפיינים ממומנים, קידום אורגני (SEO), ניהול רשתות חברתיות ויצירת תוכן שיווקי.",
        img: "assets/marketing.jpg"
    },
    {
        id: 4,
        title: "עיצוב גרפי ו-UX/UI",
        desc: "עיצוב חווית משתמש וממשקים למובייל ולווב. שליטה בתוכנות Adobe ו-Figma ובניית תיק עבודות.",
        img: "assets/design.jpg"
    },
    {
        id: 5,
        title: "Data Analyst & BI",
        desc: "איסוף וניתוח נתונים עסקיים, הפקת דוחות ותובנות באמצעות SQL, Python, Excel ו-Power BI.",
        img: "assets/data.jpg"
    },
    {
        id: 6,
        title: "בדיקות תוכנה (QA)",
        desc: "כניסה לעולם ההייטק דרך בדיקות איכות. לימוד מתודולוגיות בדיקה ידניות ואוטומטיות.",
        img: "assets/qa.jpg"
    },
    {
        id: 7,
        title: "ניהול רשתות וענן (Cloud)",
        desc: "ניהול תשתיות IT בארגונים, שרתים, אבטחה בסיסית ושירותי ענן של מיקרוסופט ואמזון.",
        img: "assets/cloud.jpg"
    }
];

// --- 2. משתנים גלובליים ---
let lmsConnected = false;
let resultModal = null; 

// --- 3. רינדור תוכן ---
function renderContent(items) {
    const contentContainer = document.getElementById('content');
    contentContainer.innerHTML = ''; 

    if (items.length === 0) {
        const noResultDiv = document.createElement("div");
        noResultDiv.className = "col-12 text-center text-muted py-5";
        const noResultTitle = document.createElement("h4");
        noResultTitle.innerText = "לא נמצאו קורסים תואמים לחיפוש זה";
        noResultDiv.appendChild(noResultTitle);
        contentContainer.appendChild(noResultDiv);
        return;
    }

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const colDiv = document.createElement("div");
        colDiv.className = "col";
        const cardDiv = document.createElement("div");
        cardDiv.className = "course-card";
        const img = document.createElement("img");
        img.className = "course-img";
        img.src = item.img; 
        
        img.onerror = function() { 
            this.src = 'https://placehold.co/600x400/e0e0e0/333333?text=Image+Missing'; 
        };
        img.alt = "תמונה אילוסטרטיבית עבור קורס " + item.title;

        const cardBody = document.createElement("div");
        cardBody.className = "card-body";
        const h5 = document.createElement("h5");
        h5.className = "card-title";
        h5.innerText = item.title;
        const p = document.createElement("p");
        p.className = "card-text";
        p.innerText = item.desc;
        const btnLink = document.createElement("a");
        btnLink.href = "#";
        btnLink.className = "btn-course";
        btnLink.innerText = "לפרטים נוספים"; 

        cardBody.appendChild(h5);
        cardBody.appendChild(p);
        cardBody.appendChild(btnLink);
        cardDiv.appendChild(img);
        cardDiv.appendChild(cardBody);
        colDiv.appendChild(cardDiv);
        contentContainer.appendChild(colDiv);
    }
}

// --- 4. חיפוש ---
function filterContent() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filteredItems = [];
    for (let i = 0; i < contentData.length; i++) {
        const item = contentData[i];
        if (item.title.toLowerCase().includes(searchTerm) || item.desc.toLowerCase().includes(searchTerm)) {
            filteredItems.push(item);
        }
    }
    renderContent(filteredItems);
}

// --- 5. SCORM & ולידציה ---
function initSCORM() {
    if (typeof pipwerks !== 'undefined') {
        lmsConnected = pipwerks.SCORM.init();
        if(lmsConnected){
            console.log("SCORM Connected Successfully.");
            pipwerks.SCORM.set("cmi.core.lesson_status", "incomplete");
            pipwerks.SCORM.save();
        } else {
            console.log("SCORM Init Failed (Running Locally?)");
        }
    }
}

function submitQuizToLMS(event) {
    event.preventDefault(); 

    // אלמנטים
    const q1Element = document.getElementById('q1_interest');
    const q2Element = document.getElementById('q2_hours');
    const q3Element = document.getElementById('q3_goal');
    const errorMsg = document.getElementById('errorMsg');
    const errorText = document.getElementById('errorText');

    // ערכים
    const q1 = q1Element.value;
    const q2Val = q2Element.value;
    const q2 = parseInt(q2Val); // המרה למספר שלם
    const q3 = q3Element.value.trim();

    // --- ולידציה 1: שדות ריקים ---
    if (!q1 || q2Val === "" || q3 === "") {
        errorText.innerText = "נא למלא את כל שדות החובה לפני השליחה.";
        errorMsg.classList.remove('d-none');
        errorMsg.scrollIntoView({behavior: 'smooth', block: 'center'});
        return;
    }

    // --- ולידציה 2: טווח מספרים (הבקשה הספציפית שלך) ---
    if (isNaN(q2) || q2 < 1 || q2 > 50) {
        errorText.innerText = "מספר השעות חייב להיות בין 1 ל-50.";
        errorMsg.classList.remove('d-none');
        errorMsg.scrollIntoView({behavior: 'smooth', block: 'center'});
        return;
    }

    // הכל תקין
    errorMsg.classList.add('d-none');

    // חישוב המלצה
    let recommendation = "Full Stack Development"; 
    if (q1 === 'design') {
        recommendation = "עיצוב גרפי ו-UX/UI";
    } else if (q1 === 'data') {
        recommendation = "Data Analyst & BI";
    } else if (q1 === 'marketing') {
        recommendation = "שיווק דיגיטלי";
    }

    const dataToSave = JSON.stringify({
        answers: { interest: q1, weekly_hours: q2, career_goal: q3 },
        recommendation: recommendation,
        date: new Date().toISOString()
    });

    // שליחה ל-LMS
    if (lmsConnected) {
        pipwerks.SCORM.set("cmi.suspend_data", dataToSave);
        pipwerks.SCORM.set("cmi.core.lesson_status", "completed");
        pipwerks.SCORM.set("cmi.core.score.raw", "100");
        pipwerks.SCORM.save();
        console.log("Saved to LMS.");
    } else {
        console.log(">>> LMS SIMULATION <<<", dataToSave);
    }

    // מודל
    document.getElementById('modalRecommendation').innerText = recommendation;
    if (!resultModal) {
        resultModal = new bootstrap.Modal(document.getElementById('resultModal'));
    }
    resultModal.show();
}

// --- 6. אתחול ---
document.addEventListener("DOMContentLoaded", function (event) {
    renderContent(contentData);
    initSCORM();

    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    searchInput.addEventListener('input', filterContent);
    if(searchBtn) { searchBtn.addEventListener('click', filterContent); }

    const form = document.getElementById('lmsForm');
    if(form) { form.addEventListener('submit', submitQuizToLMS); }
    
    const closeModalBtn = document.getElementById('closeModalBtn');
    if(closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            document.getElementById('lmsForm').reset();
        });
    }
});

window.onunload = function() {
    if(lmsConnected) { pipwerks.SCORM.quit(); }
};