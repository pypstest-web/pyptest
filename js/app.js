/* PYPTEST - Main Application Logic */

let siteConfig = null;
let currentSlide = 0;

document.addEventListener('DOMContentLoaded', async () => {
    siteConfig = await loadMasterConfig();
    applyVisibilityControls();
    renderSidebarMenu();
    renderExamCategories();
    renderFounderSlider();
});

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
    if (!container) return;

    const visibleItems = siteConfig.sidebarMenu.filter(item => item.visible);
    container.innerHTML = visibleItems.map((item, idx) => {
        const badgeHtml = item.badge
            ? `<span class="${item.badge === 'FREE' ? 'pill-free' : 'pill-new'}">${item.badge}</span>`
            : '';
        const iconHtml = svgIcons[item.iconKey] || '';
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
    if (!tabsBox) return;

    const visibleCats = siteConfig.categories.filter(c => c.visible);
    if (visibleCats.length === 0) {
        tabsBox.innerHTML = '';
        document.getElementById('examGrid').innerHTML = '';
        return;
    }

    tabsBox.innerHTML = visibleCats.map((cat, idx) => `
        <button class="ob-tab ${idx === 0 ? 'active' : ''}" onclick="selectCat('${cat.id}', this)">
            ${cat.name}
        </button>
    `).join('');

    renderExamCards(visibleCats[0].id);
}

function renderExamCards(catId) {
    const grid = document.getElementById('examGrid');
    if (!grid) return;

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
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!q) {
        const activeTab = document.querySelector('.ob-tab.active');
        if (activeTab) activeTab.click();
        return;
    }
    const visibleCatIds = siteConfig.categories.filter(c => c.visible).map(c => c.id);
    const matches = siteConfig.exams.filter(ex =>
        ex.visible &&
        visibleCatIds.includes(ex.cat) &&
        (ex.name.toLowerCase().includes(q) || ex.code.toLowerCase().includes(q))
    );
    const grid = document.getElementById('examGrid');
    grid.innerHTML = matches.map(ex => `
        <a href="#sec-testseries" class="ob-card">
            <div class="ob-emblem" style="background:${ex.bg}; color:${ex.fg};">${ex.code}</div>
            <span>${ex.name}</span>
        </a>
    `).join('');
}

function renderFounderSlider() {
    const fp = siteConfig.founderProfile;
    if (!fp || !fp.pages || fp.pages.length === 0) return;

    document.getElementById('founderNameDisplay').innerText = fp.name;
    document.getElementById('founderRoleDisplay').innerText = fp.role;
    document.getElementById('founderSignDisplay').innerText = fp.name;

    const avatarBox = document.getElementById('founderImgBox');
    if (fp.imageUrl && fp.imageUrl.trim() !== '') {
        avatarBox.innerHTML = `<img src="${fp.imageUrl}" alt="${fp.name}">`;
    } else {
        avatarBox.innerText = 'KR';
    }

    updateSlideContent();
}

function changeSlide(dir) {
    const total = siteConfig.founderProfile.pages.length;
    currentSlide = (currentSlide + dir + total) % total;
    updateSlideContent();
}

function updateSlideContent() {
    const pages = siteConfig.founderProfile.pages;
    document.getElementById('noteTitle').innerText = pages[currentSlide].title;
    document.getElementById('noteBody').innerHTML = pages[currentSlide].body;
    document.getElementById('pageCount').innerText = `Page ${currentSlide + 1} of ${pages.length}`;
}

function toggleMenu() {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('overlay');
    sb.classList.toggle('open');
    ov.style.display = sb.classList.contains('open') ? 'block' : 'none';
}

function toggleFaq(el) {
    const ans = el.nextElementSibling;
    ans.style.display = (ans.style.display === 'block') ? 'none' : 'block';
}
/* Bilingual Language Switcher (English <-> Hindi) */
let currentLang = localStorage.getItem('pyptest_lang') || 'en';

document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
});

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

    if (lang === 'hi') {
        if (btn) btn.classList.add('hindi-active');
        if (searchInput) searchInput.placeholder = "परीक्षा, PYQ, मॉक टेस्ट खोजें...";
        if (obTitle) obTitle.innerText = "अपनी परीक्षा चुनें (Choose Your Exam)";
        if (tbTitle) tbTitle.innerText = "आपके लिए नई टेस्ट सीरीज़";
        if (visionPill) visionPill.innerText = "हमारा विज़न";
        if (visionHead) visionHead.innerHTML = "हर विद्यार्थी को मिले <span>सफलता का समान अवसर।</span>";
        if (faqHead) faqHead.innerHTML = "अक्सर पूछे जाने वाले <span>सवाल (FAQ)</span>";
        if (installBtn) installBtn.innerText = "📲 ऐप इंस्टॉल करें";
        if (loginBtn) loginBtn.innerText = "लॉगिन / साइनअप";
    } else {
        if (btn) btn.classList.remove('hindi-active');
        if (searchInput) searchInput.placeholder = "Search Exams, PYQs, Test Series...";
        if (obTitle) obTitle.innerText = "Choose Your Exam";
        if (tbTitle) tbTitle.innerText = "New Test Series for you";
        if (visionPill) visionPill.innerText = "Our Vision";
        if (visionHead) visionHead.innerHTML = "Ensuring Every Learner Gets a <span>Fair Chance At Livelihood.</span>";
        if (faqHead) faqHead.innerHTML = "Frequently Asked <span>Questions</span>";
        if (installBtn) installBtn.innerText = "📲 Install App";
        if (loginBtn) loginBtn.innerText = "Login / Signup";
    }
}

