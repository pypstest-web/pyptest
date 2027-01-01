
/* PYPTEST - Complete Application Engine (All 16 Menu Items, 75+ Exams, Themes & Full Hindi-English Support) */

let siteConfig = null;
let currentSlide = 0;
let currentTheme = localStorage.getItem('pyptest_theme') || 'blue';
let currentLang = localStorage.getItem('pyptest_lang') || 'en';

const founderSlidesBilingual = {
    en: [
        {
            title: "Founder's Note • Page 1",
            body: "<p style='margin-bottom:12px;'>In villages and small towns, dreams are always bigger than resources. No proper guidance, no expensive coaching—just one belief that if given the right direction and authentic question papers, every student can succeed.</p><p>PYPTEST was started with this very mission so that every student in India gets the best Previous Year Papers and Mock Tests without any financial barrier.</p>"
        },
        {
            title: "Our Mission • Page 2",
            body: "<p style='margin-bottom:12px;'>More than just building a website, we are creating a clear path for millions of aspirants who work hard day and night but struggle to understand the real exam pattern.</p><p>With accurate Hindi and English explanations for every question paper, PYPTEST stands with every student who says—'I am ready, just show me the right path.'</p>"
        }
    ],
    hi: [
        {
            title: "संस्थापक का संदेश • पृष्ठ 1",
            body: "<p style='margin-bottom:12px;'>गाँव और छोटे शहरों में सपने हमेशा संसाधनों से बड़े होते हैं। न सही मार्गदर्शन, न महंगी कोचिंग—बस एक ही विश्वास कि अगर सही दिशा और असली प्रश्न पत्र मिल जाएं, तो हर विद्यार्थी सफलता पा सकता है।</p><p>PYPTEST की शुरुआत इसी उद्देश्य से हुई है कि भारत के हर छात्र को बिना किसी आर्थिक बाधा के सर्वोत्तम Previous Year Papers और Mock Tests मिल सकें।</p>"
        },
        {
            title: "हमारा मिशन • पृष्ठ 2",
            body: "<p style='margin-bottom:12px;'>सिर्फ़ एक वेबसाइट बनाने से बढ़कर, हम उन लाखों अभ्यर्थियों के लिए एक स्पष्ट रास्ता बना रहे हैं जो दिन-रात मेहनत करते हैं लेकिन यह नहीं समझ पाते कि परीक्षा का असली पैटर्न क्या है।</p><p>हर प्रश्न पत्र की सटीक हिंदी और अंग्रेजी व्याख्या के साथ, PYPTEST हर उस छात्र के साथ खड़ा है जो कहता है—'मैं तैयार हूँ, बस सही रास्ता दिखा दो।'</p>"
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

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', searchExam);
    }

    setSiteTheme(currentTheme);
    applyLanguage(currentLang);
});

function formatTwoToneBrand(htmlStr) {
    if (!htmlStr) return '';
    return htmlStr.replace(/PYPTEST/g, '<b style="color:#000000; font-weight:800;">PYP</b><b style="color:#2563eb; font-weight:800;">TEST</b>');
}

function applyVisibilityControls() {
    if (!siteConfig || !siteConfig.headerControls || !siteConfig.sections) return;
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

function toggleMenu() {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('overlay');
    if (sb) sb.classList.toggle('active');
    if (ov) ov.classList.toggle('active');
}

function toggleFaq(el) {
    if (!el) return;
    const item = el.closest('.faq-item') || el.parentElement;
    if (!item) return;
    const ans = item.querySelector('.faq-a');
    const isOpen = item.classList.toggle('active');
    item.classList.toggle('open', isOpen);
    if (ans) {
        ans.style.display = isOpen ? 'block' : 'none';
    }
}

function renderSidebarMenu() {
    const container = document.getElementById('dynamicSidebarItems');
    if (!container || !siteConfig || !siteConfig.sidebarMenu) return;

    const visibleItems = siteConfig.sidebarMenu.filter(item => item.visible);
    container.innerHTML = visibleItems.map((item, idx) => {
        const badgeHtml = item.badge
            ? `<span class="${item.badge === 'FREE' ? 'pill-free' : 'pill-new'}">${item.badge}</span>`
            : '';
        const iconHtml = (typeof svgIcons !== 'undefined' && svgIcons[item.iconKey]) ? svgIcons[item.iconKey] : '';
        const labelText = (currentLang === 'hi' && item.labelHi) ? item.labelHi : item.label;
        return `
            <a href="#sec-exams" class="sb-item ${idx === 0 ? 'active' : ''}" onclick="toggleMenu()">
                <span style="display:flex; align-items:center; gap:11px;">${iconHtml} ${labelText}</span>
                ${badgeHtml}
            </a>
        `;
    }).join('');
}

function renderExamCategories() {
    const tabsBox = document.getElementById('obTabs');
    if (!tabsBox || !siteConfig || !siteConfig.categories) return;

    const visibleCats = siteConfig.categories.filter(c => c.visible);
    tabsBox.innerHTML = visibleCats.map((cat, idx) => `
        <button type="button" class="ob-tab ${idx === 0 ? 'active' : ''}" onclick="selectCat('${cat.id}', this)">
            ${(currentLang === 'hi' && cat.nameHi) ? cat.nameHi : cat.name}
        </button>
    `).join('');

    if (visibleCats.length > 0) {
        renderExamCards(visibleCats[0].id);
    }
}

function renderExamCards(catId) {
    const grid = document.getElementById('examGrid');
    if (!grid || !siteConfig || !siteConfig.exams) return;

    const visibleExams = siteConfig.exams.filter(ex => ex.cat === catId && ex.visible);
    grid.innerHTML = visibleExams.map(ex => `
        <a href="#sec-testseries" class="ob-card">
            
<div class="ob-emblem" style="background:${ex.bg}; color:${ex.fg}; overflow:hidden;">${ex.logo ? `<img src="${ex.logo}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">` : ex.code}</div>


            <span>${(currentLang === 'hi' && ex.nameHi) ? ex.nameHi : ex.name}</span>
        </a>
    `).join('');
}

function selectCat(catId, btn) {
    document.querySelectorAll('.ob-tab').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');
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
        (ex.name.toLowerCase().includes(q) || ex.code.toLowerCase().includes(q) || (ex.nameHi && ex.nameHi.includes(q)))
    );
    const grid = document.getElementById('examGrid');
    if (grid) {
        grid.innerHTML = matches.map(ex => `
            <a href="#sec-testseries" class="ob-card">
                
<div class="ob-emblem" style="background:${ex.bg}; color:${ex.fg}; overflow:hidden;">${ex.logo ? `<img src="${ex.logo}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">` : ex.code}</div>


                <span>${(currentLang === 'hi' && ex.nameHi) ? ex.nameHi : ex.name}</span>
            </a>
        `).join('');
    }
}

function renderFounderInfo() {
    const fp = (siteConfig && siteConfig.founderProfile) ? siteConfig.founderProfile : {
        name: 'Kumar Rustam',
        role: 'Founder & CEO, PYPTEST',
        imageUrl: ''
    };
    const nameEl = document.getElementById('founderNameDisplay');
    const roleEl = document.getElementById('founderRoleDisplay');
    const imgBox = document.getElementById('founderImgBox');

    if (nameEl) nameEl.innerText = fp.name || 'Kumar Rustam';
    if (roleEl) roleEl.innerHTML = formatTwoToneBrand(fp.role || 'Founder & CEO, PYPTEST');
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

    if (btn) {
        btn.classList.toggle('hindi-active', lang === 'hi');
    }

    document.querySelectorAll('[data-en]').forEach(el => {
        const val = el.getAttribute('data-' + lang);
        if (val) el.innerHTML = val;
    });

    if (searchInput) {
        const ph = searchInput.getAttribute('data-' + lang + '-ph');
        searchInput.placeholder = ph || (lang === 'hi' ? 'परीक्षा, PYQ, मॉक टेस्ट खोजें...' : 'Search Exams, PYQs, Test Series...');
    }

    renderSidebarMenu();
    renderExamCategories();
    updateSlideContent();
}

