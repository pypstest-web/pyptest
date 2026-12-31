/* PYPTEST - Complete Application Engine (All 16 Menu Items, 75+ Exams, 6 Themes & Full Hindi-English Toggle) */

let siteConfig = null;
let currentSlide = 0;
let currentTheme = localStorage.getItem('pyptest_theme') || 'blue';
let currentLang = localStorage.getItem('pyptest_lang') || 'en';

const founderSlidesBilingual = {
    en: [
        {
            title: "Founder's Note • Page 1",
            body: "In villages and small towns, dreams are always bigger than resources. No proper guidance, no expensive coaching—just one belief that if students get the right direction and authentic question papers, anyone can succeed.<br><br><strong>PYPTEST</strong> was started with this mission so that every student in India gets the best Previous Year Papers and Mock Tests without any financial barrier."
        },
        {
            title: "Our Mission • Page 2",
            body: "More than just building a website, we are creating a clear roadmap for millions of aspirants who work hard day and night but struggle to understand the real exam pattern.<br><br>With accurate Hindi and English explanations for every paper, <strong>PYPTEST</strong> stands with every learner who says—<em>'I am ready, just show me the right path.'</em>"
        }
    ],
    hi: [
        {
            title: "Founder's Note • पृष्ठ 1",
            body: "गाँव और छोटे शहरों में सपने हमेशा संसाधनों से बड़े होते हैं। न सही मार्गदर्शन, न महंगी कोचिंग—बस एक ही विश्वास कि अगर सही दिशा और असली प्रश्न पत्र मिल जाएं, तो हर विद्यार्थी सफलता पा सकता है।<br><br><strong>PYPTEST</strong> की शुरुआत इसी उद्देश्य से हुई है कि भारत के हर छात्र को बिना किसी आर्थिक बाधा के सर्वोत्तम Previous Year Papers और Mock Tests मिल सकें।"
        },
        {
            title: "Our Mission • पृष्ठ 2",
            body: "सिर्फ़ एक वेबसाइट बनाने से बढ़कर, हम उन लाखों अभ्यर्थियों के लिए एक स्पष्ट रास्ता बना रहे हैं जो दिन-रात मेहनत करते हैं लेकिन यह नहीं समझ पाते कि परीक्षा का असली पैटर्न क्या है।<br><br>हर प्रश्न पत्र की सटीक हिंदी और अंग्रेजी व्याख्या के साथ, <strong>PYPTEST</strong> हर उस छात्र के साथ खड़ा है जो कहता है—<em>'मैं तैयार हूँ, बस सही रास्ता दिखा दो।'</em>"
        }
    ]
};

document.addEventListener('DOMContentLoaded', async () => {
    if (typeof loadMasterConfig === 'function') {
        siteConfig = await loadMasterConfig();
    } else if (typeof defaultSiteConfig !== 'undefined') {
        siteConfig = defaultSiteConfig;
    }

    if (siteConfig) {
        applyVisibilityControls();
        renderSidebarMenu();
        renderExamCategories();
        renderFounderInfo();
    }

    setSiteTheme(currentTheme);
    applyLanguage(currentLang);
});

function formatTwoToneBrand(htmlStr) {
    return htmlStr.replace(/PYPTEST/g, 'PYP<span style="color:var(--accent); font-weight:800;">TEST</span>');
}

function applyVisibilityControls() {
    const hc = siteConfig.headerControls;
    const sec = siteConfig.sections;
    setElDisplay('btnLogin', hc.loginButton.visible);
    setElDisplay('btnInstall', hc.installButton.visible);
    setElDisplay('searchBarBox', hc.searchBar.visible);
    setElDisplay('sec-exams', sec.chooseExam.visible);
    setElDisplay('sec-testseries', sec.newTestSeries.visible);
    setElDisplay('sec-vision', sec.founderVision.visible);
    setElDisplay('sec-faq', sec.faqSection.visible);
}

function setElDisplay(id, isVisible) {
    const el = document.getElementById(id);
    if (el) el.style.display = isVisible ? '' : 'none';
}

function renderSidebarMenu() {
    const container = document.getElementById('dynamicSidebarItems');
    if (!container || !siteConfig) return;

    const visibleItems = siteConfig.sidebarMenu.filter(item => item.visible);
    container.innerHTML = visibleItems.map((item, idx) => {
        const badgeHtml = item.badge
            ? `<span class="${item.badge === 'FREE' ? 'pill-free' : 'pill-new'}">${item.badge}</span>`
            : '';
        const iconHtml = (typeof svgIcons !== 'undefined' && svgIcons[item.iconKey]) ? svgIcons[item.iconKey] : '';
        return `
            <a href="#sec-exams" class="sb-item ${idx === 0 ? 'active' : ''}" onclick="toggleMenu()">
                <span style="display:flex; align-items:center; gap:11px;">${iconHtml} ${item.label}</span>
                ${badgeHtml}
            </a>
        `;
    }).join('');
}

function renderExamCategories() {
    const tabsBox = document.getElementById('obTabs');
    if (!tabsBox || !siteConfig) return;

    const visibleCats = siteConfig.categories.filter(c => c.visible);
    tabsBox.innerHTML = visibleCats.map((cat, idx) => `
        <button class="ob-tab ${idx === 0 ? 'active' : ''}" onclick="selectCat('${cat.id}', this)">
            ${cat.name}
        </button>
    `).join('');

    if (visibleCats.length > 0) {
        renderExamCards(visibleCats[0].id);
    }
}

function renderExamCards(catId) {
    const grid = document.getElementById('examGrid');
    if (!grid || !siteConfig) return;

    const visibleExams = siteConfig.exams.filter(ex => ex.cat === catId && ex.visible);
    grid.innerHTML = visibleExams.map(ex => `
        <a href="#sec-testseries" class="ob-card">
            <div class="ob-emblem" style="background:${ex.bg}; color:${ex.fg};">${ex.code}</div>
            <span>${ex.name}</span>
        </a>
    `).join('');
}

function selectCat(catId, btn) {
    document.querySelectorAll('.ob-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderExamCards(catId);
}

function searchExam() {
    const inp = document.getElementById('searchInput');
    if (!inp || !siteConfig) return;
    const q = inp.value.toLowerCase().trim();
    if (!q) {
        const activeTab = document.querySelector('.ob-tab.active');
        if (activeTab) activeTab.click();
        return;
    }
    const visibleCatIds = siteConfig.categories.filter(c => c.visible).map(c => c.id);
    const matches = siteConfig.exams.filter(ex =>
        ex.visible && visibleCatIds.includes(ex.cat) &&
        (ex.name.toLowerCase().includes(q) || ex.code.toLowerCase().includes(q))
    );
    const grid = document.getElementById('examGrid');
    if (grid) {
        grid.innerHTML = matches.map(ex => `
            <a href="#sec-testseries" class="ob-card">
                <div class="ob-emblem" style="background:${ex.bg}; color:${ex.fg};">${ex.code}</div>
                <span>${ex.name}</span>
            </a>
        `).join('');
    }
}

function renderFounderInfo() {
    const fp = siteConfig.founderProfile;
    if (!fp) return;
    const nameEl = document.getElementById('founderNameDisplay');
    const roleEl = document.getElementById('founderRoleDisplay');
    const imgBox = document.getElementById('founderImgBox');

    if (nameEl) nameEl.innerText = fp.name;
    if (roleEl) roleEl.innerHTML = formatTwoToneBrand(fp.role);
    if (imgBox) {
        if (fp.imageUrl && fp.imageUrl.trim() !== '') {
            imgBox.innerHTML = `<img src="${fp.imageUrl}" alt="${fp.name}">`;
        } else {
            imgBox.innerText = 'KR';
        }
    }
}

function setSiteTheme(themeName) {
    currentTheme = themeName;
    localStorage.setItem('pyptest_theme', themeName);
    document.body.className = (themeName === 'blue') ? '' : `theme-${themeName}`;
    document.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
    const activeSw = document.getElementById(`sw-${themeName}`);
    if (activeSw) activeSw.classList.add('active');
}

function changeSlide(dir) {
    const pages = founderSlidesBilingual[currentLang] || founderSlidesBilingual.en;
    currentSlide = (currentSlide + dir + pages.length) % pages.length;
    updateSlideContent();
}

function updateSlideContent() {
    const pages = founderSlidesBilingual[currentLang] || founderSlidesBilingual.en;
    const titleEl = document.getElementById('noteTitle');
    const bodyEl = document.getElementById('noteBody');
    const countEl = document.getElementById('pageCount');

    if (titleEl) titleEl.innerText = pages[currentSlide].title;
    if (bodyEl) bodyEl.innerHTML = formatTwoToneBrand(pages[currentSlide].body);
    if (countEl) {
        countEl.innerText = (currentLang === 'hi')
            ? `पृष्ठ ${currentSlide + 1} / ${pages.length}`
            : `Page ${currentSlide + 1} of ${pages.length}`;
    }
}

function toggleSiteLanguage() {
    currentLang = (currentLang === 'en') ? 'hi' : 'en';
    localStorage.setItem('pyptest_lang', currentLang);
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    const btn = document.getElementById('langToggleBtn');
    const searchInput = document.getElementById('searchInput');
    const obTitle = document.querySelector('.ob-title');
    const tbTitle = document.querySelector('.tb-header h2');
    const visionPill = document.querySelector('.vision-pill');
    const visionHead = document.querySelector('.vision-heading');
    const faqHead = document.querySelector('.faq-sec h2');
    const installBtn = document.getElementById('btnInstall');
    const loginBtn = document.getElementById('btnLogin');
    const faqQ1 = document.getElementById('faqQ1');
    const faqA1 = document.getElementById('faqA1');
    const faqQ2 = document.getElementById('faqQ2');
    const faqA2 = document.getElementById('faqA2');

    if (lang === 'hi') {
        if (btn) btn.classList.add('hindi-active');
        if (searchInput) searchInput.placeholder = "परीक्षा, PYQ, मॉक टेस्ट खोजें...";
        if (obTitle) obTitle.innerText = "अपनी परीक्षा चुनें";
        if (tbTitle) tbTitle.innerText = "आपके लिए नई टेस्ट सीरीज़";
        if (visionPill) visionPill.innerText = "हमारा विज़न";
        if (visionHead) visionHead.innerHTML = "हर विद्यार्थी को मिले <span>सफलता का समान अवसर।</span>";
        if (faqHead) faqHead.innerHTML = "अक्सर पूछे जाने वाले <span>सवाल</span>";
        if (installBtn) installBtn.innerText = "📲 ऐप इंस्टॉल करें";
        if (loginBtn) loginBtn.innerText = "लॉगिन / साइनअप";
