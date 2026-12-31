/* PYPTEST - Complete Working Engine */
let siteConfig = null, currentSlide = 0;
let currentTheme = localStorage.getItem('pyptest_theme') || 'blue';
let currentLang = localStorage.getItem('pyptest_lang') || 'en';

const slidesData = {
    en: [
        { title: "Founder's Note • Page 1", body: "In villages and small towns, dreams are always bigger than resources. No proper guidance, no expensive coaching—just one belief that if students get the right direction and authentic question papers, anyone can succeed.<br><br><strong>PYPTEST</strong> was started with this mission so that every student in India gets the best Previous Year Papers and Mock Tests without any financial barrier." },
        { title: "Our Mission • Page 2", body: "More than just building a website, we are creating a clear roadmap for millions of aspirants who work hard day and night but struggle to understand the real exam pattern.<br><br>With accurate Hindi and English explanations for every paper, <strong>PYPTEST</strong> stands with every learner who says—<em>'I am ready, just show me the right path.'</em>" }
    ],
    hi: [
        { title: "Founder's Note • पृष्ठ 1", body: "गाँव और छोटे शहरों में सपने हमेशा संसाधनों से बड़े होते हैं। न सही मार्गदर्शन, न महंगी कोचिंग—बस एक ही विश्वास कि अगर सही दिशा और असली प्रश्न पत्र मिल जाएं, तो हर विद्यार्थी सफलता पा सकता है।<br><br><strong>PYPTEST</strong> की शुरुआत इसी उद्देश्य से हुई है कि भारत के हर छात्र को बिना किसी आर्थिक बाधा के सर्वोत्तम Previous Year Papers और Mock Tests मिल सकें।" },
        { title: "Our Mission • पृष्ठ 2", body: "सिर्फ़ एक वेबसाइट बनाने से बढ़कर, हम उन लाखों अभ्यर्थियों के लिए एक स्पष्ट रास्ता बना रहे हैं जो दिन-रात मेहनत करते हैं लेकिन यह नहीं समझ पाते कि परीक्षा का असली पैटर्न क्या है।<br><br>हर प्रश्न पत्र की सटीक हिंदी और अंग्रेजी व्याख्या के साथ, <strong>PYPTEST</strong> हर उस छात्र के साथ खड़ा है जो कहता है—<em>'मैं तैयार हूँ, बस सही रास्ता दिखा दो।'</em>" }
    ]
};

document.addEventListener('DOMContentLoaded', async () => {
    siteConfig = (typeof loadMasterConfig === 'function') ? await loadMasterConfig() : defaultSiteConfig;
    applyVisibility(); renderMenu(); renderCats();
    setSiteTheme(currentTheme); applyLanguage(currentLang);
});

const brandColor = s => s.replace(/PYPTEST/g, 'PYP<span style="color:var(--accent);font-weight:800;">TEST</span>');
const setShow = (id, v) => { const el = document.getElementById(id); if (el) el.style.display = v ? '' : 'none'; };

function applyVisibility() {
    if (!siteConfig) return;
    setShow('btnLogin', siteConfig.headerControls.loginButton.visible);
    setShow('btnInstall', siteConfig.headerControls.installButton.visible);
    setShow('searchBarBox', siteConfig.headerControls.searchBar.visible);
    setShow('sec-exams', siteConfig.sections.chooseExam.visible);
    setShow('sec-testseries', siteConfig.sections.newTestSeries.visible);
    setShow('sec-vision', siteConfig.sections.founderVision.visible);
    setShow('sec-faq', siteConfig.sections.faqSection.visible);
}

function renderMenu() {
    const box = document.getElementById('dynamicSidebarItems');
    if (!box || !siteConfig) return;
    box.innerHTML = siteConfig.sidebarMenu.filter(m => m.visible).map((m, i) => `
        <a href="#sec-exams" class="sb-item ${i === 0 ? 'active' : ''}" onclick="toggleMenu()">
            <span style="display:flex;align-items:center;gap:11px;">${(typeof svgIcons !== 'undefined' && svgIcons[m.iconKey]) || ''} ${m.label}</span>
            ${m.badge ? `<span class="${m.badge === 'FREE' ? 'pill-free' : 'pill-new'}">${m.badge}</span>` : ''}
        </a>`).join('');
}

function renderCats() {
    const tabs = document.getElementById('obTabs');
    if (!tabs || !siteConfig) return;
    const cats = siteConfig.categories.filter(c => c.visible);
    tabs.innerHTML = cats.map((c, i) => `<button class="ob-tab ${i === 0 ? 'active' : ''}" onclick="selectCat('${c.id}',this)">${c.name}</button>`).join('');
    if (cats.length) renderCards(cats[0].id);
}

function renderCards(catId) {
    const grid = document.getElementById('examGrid');
    if (!grid || !siteConfig) return;
    grid.innerHTML = siteConfig.exams.filter(e => e.cat === catId && e.visible).map(e => `
        <a href="#sec-testseries" class="ob-card">
            <div class="ob-emblem" style="background:${e.bg};color:${e.fg};">${e.code}</div>
            <span>${e.name}</span>
        </a>`).join('');
}

function selectCat(id, btn) {
    document.querySelectorAll('.ob-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active'); renderCards(id);
}

function searchExam() {
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!q) { const a = document.querySelector('.ob-tab.active'); if (a) a.click(); return; }
    const validCats = siteConfig.categories.filter(c => c.visible).map(c => c.id);
    document.getElementById('examGrid').innerHTML = siteConfig.exams.filter(e => e.visible && validCats.includes(e.cat) && (e.name.toLowerCase().includes(q) || e.code.toLowerCase().includes(q))).map(e => `
        <a href="#sec-testseries" class="ob-card"><div class="ob-emblem" style="background:${e.bg};color:${e.fg};">${e.code}</div><span>${e.name}</span></a>`).join('');
}

function setSiteTheme(t) {
    currentTheme = t; localStorage.setItem('pyptest_theme', t);
    document.body.className = (t === 'blue') ? '' : `theme-${t}`;
    document.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
    const sw = document.getElementById(`sw-${t}`); if (sw) sw.classList.add('active');
}

function changeSlide(d) {
    const p = slidesData[currentLang] || slidesData.en;
    currentSlide = (currentSlide + d + p.length) % p.length;
    updateSlide();
}

function updateSlide() {
    const p = slidesData[currentLang] || slidesData.en;
    const t = document.getElementById('noteTitle'), b = document.getElementById('noteBody'), c = document.getElementById('pageCount');
    if (t) t.innerText = p[currentSlide].title;
    if (b) b.innerHTML = brandColor(p[currentSlide].body);
    if (c) c.innerText = currentLang === 'hi' ? `पृष्ठ ${currentSlide + 1} / ${p.length}` : `Page ${currentSlide + 1} of ${p.length}`;
}

function toggleSiteLanguage() {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    localStorage.setItem('pyptest_lang', currentLang);
    applyLanguage(currentLang);
}

function applyLanguage(l) {
    const btn = document.getElementById('langToggleBtn'), inp = document.getElementById('searchInput');
    const ob = document.querySelector('.ob-title'), tb = document.querySelector('.tb-header h2');
    const vp = document.querySelector('.vision-pill'), vh = document.querySelector('.vision-heading');
    const fh = document.querySelector('.faq-sec h2'), ins = document.getElementById('btnInstall'), log = document.getElementById('btnLogin');
    if (l === 'hi') {
        if (btn) btn.classList.add('hindi-active');
        if (inp) inp.placeholder = "परीक्षा, PYQ, मॉक टेस्ट खोजें...";
        if (ob) ob.innerText = "अपनी परीक्षा चुनें";
        if (tb) tb.innerText = "आपके लिए नई टेस्ट सीरीज़";
        if (vp) vp.innerText = "हमारा विज़न";
        if (vh) vh.innerHTML = "हर विद्यार्थी को मिले <span>सफलता का समान अवसर।</span>";
        if (fh) fh.innerHTML = "अक्सर पूछे जाने वाले <span>सवाल</span>";
        if (ins) ins.innerText = "📲 ऐप इंस्टॉल करें";
        if (log) log.innerText = "लॉगिन / साइनअप";
    } else {
        if (btn) btn.classList.remove('hindi-active');
        if (inp) inp.placeholder = "Search Exams, PYQs, Test Series...";
        if (ob) ob.innerText = "Choose Your Exam";
        if (tb) tb.innerText = "New Test Series for you";
        if (vp) vp.innerText = "Our Vision";
        if (vh) vh.innerHTML = "Ensuring Every Learner Gets a <span>Fair Chance At Livelihood.</span>";
        if (fh) fh.innerHTML = "Frequently Asked <span>Questions</span>";
        if (ins) ins.innerText = "📲 Install App";
        if (log) log.innerText = "Login / Signup";
    }
    updateSlide();
}

function toggleMenu() {
    const sb = document.getElementById('sidebar'), ov = document.getElementById('overlay');
    sb.classList.toggle('open'); ov.style.display = sb.classList.contains('open') ? 'block' : 'none';
}

function toggleFaq(el) {
    const a = el.nextElementSibling;
    a.style.display = a.style.display === 'block' ? 'none' : 'block';
}
