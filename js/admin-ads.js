
function ensureCatalogInitialized() {
    if (!masterState.customCatalog || !Array.isArray(masterState.customCatalog.categories) || masterState.customCatalog.categories.length === 0) {
        const baseCats = (typeof defaultSiteConfig !== 'undefined' && defaultSiteConfig.categories) ? defaultSiteConfig.categories : [];
        const baseExams = (typeof defaultSiteConfig !== 'undefined' && defaultSiteConfig.exams) ? defaultSiteConfig.exams : [];
        masterState.customCatalog = {
            categories: baseCats.map(c => ({ id: c.id, name: c.name, enabled: c.visible !== false })),
            exams: baseExams.map(e => ({ id: e.id, cat: e.cat, code: e.code, name: e.name, logo: '', enabled: e.visible !== false })),
            subCategories: []
        };
    }
    if (!masterState.founderMedia) {
        masterState.founderMedia = { name: 'Kumar Rustam', role: 'Founder & CEO, PYPTEST', photo: '' };
    }
}

function compressAndReadImage(file, maxW, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const scale = Math.min(1, maxW / img.width);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            callback(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

/* 1. Unlimited Category, Sub-Category Tree & Logo/Photo Manager */
function renderCatalogTreePage() {
    history.replaceState(null, null, '#page-catalog');
    ensureCatalogInitialized();
    const catObj = masterState.customCatalog;
    const selectedCatId = window._selectedTreeCat || (catObj.categories[0] ? catObj.categories[0].id : '');

    const catTabsHtml = catObj.categories.map((c, idx) => `
        <div class="row-item" style="background:${c.id === selectedCatId ? '#eff6ff' : '#fff'};">
            <span onclick="window._selectedTreeCat='${c.id}'; renderCatalogTreePage();" style="font-weight:800; flex:1;">
                📁 ${c.name} ${c.enabled === false ? '<span class="badge-inactive">Disabled</span>' : ''}
            </span>
            <label class="switch">
                <input type="checkbox" ${c.enabled !== false ? 'checked' : ''} onchange="masterState.customCatalog.categories[${idx}].enabled=this.checked; syncStateToCloud(); renderCatalogTreePage();">
                <span class="slider"></span>
            </label>
        </div>`).join('');

    const examsInCat = catObj.exams.map((ex, idx) => ({ ex, idx })).filter(x => x.ex.cat === selectedCatId);
    const examsHtml = examsInCat.map(({ ex, idx }) => {
        const subs = (catObj.subCategories || []).map((s, sIdx) => ({ s, sIdx })).filter(x => x.s.rootExamId === ex.id);
        const subHtml = subs.map(({ s, sIdx }) => `
            <div style="margin-left:18px; padding:6px 10px; border-left:2px solid #93c5fd; display:flex; justify-content:space-between; align-items:center; font-size:12px; background:#f8fafc; margin-top:4px; border-radius:6px;">
                <span>↳ <b>${s.pathLabel}</b></span>
                <label class="switch" style="transform:scale(0.8);">
                    <input type="checkbox" ${s.enabled !== false ? 'checked' : ''} onchange="masterState.customCatalog.subCategories[${sIdx}].enabled=this.checked; syncStateToCloud();">
                    <span class="slider"></span>
                </label>
            </div>`).join('');

        return `
            <div class="box" style="padding:12px; margin-bottom:10px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <div style="display:flex; align-items:center; gap:8px;">
                        ${ex.logo ? `<img src="${ex.logo}" style="width:30px; height:30px; border-radius:50%; object-fit:cover;">` : `<span style="background:#dbeafe; color:#1d4ed8; font-weight:800; font-size:11px; padding:5px 7px; border-radius:8px;">${ex.code}</span>`}
                        <b>${ex.name}</b>
                    </div>
                    <div style="display:flex; align-items:center; gap:6px;">
                        <label class="btn-sm" style="background:#f1f5f9; cursor:pointer;">📷 Logo<input type="file" accept="image/*" style="display:none;" onchange="uploadExamLogo(${idx}, this)"></label>
                        <label class="switch"><input type="checkbox" ${ex.enabled !== false ? 'checked' : ''} onchange="masterState.customCatalog.exams[${idx}].enabled=this.checked; syncStateToCloud();"><span class="slider"></span></label>
                    </div>
                </div>
                <div style="display:flex; gap:6px; margin-top:8px;">
                    <select id="parentSel_${ex.id}" style="padding:6px; border-radius:6px; border:1px solid #cbd5e1; font-size:12px; max-width:150px;">
                        <option value="${ex.id}">+ सीधे Exam के अंदर</option>
                        ${subs.map(({ s }) => `<option value="${s.id}">↳ ${s.name} के अंदर</option>`).join('')}
                    </select>
                    <input type="text" id="newSubInput_${ex.id}" placeholder="Sub-Category का नाम लिखें..." style="flex:1; padding:6px 8px; border-radius:6px; border:1px solid #cbd5e1; font-size:12px;">
                    <button type="button" class="btn-sm btn-green" onclick="addNestedSubCat('${ex.id}')">+ Add</button>
                </div>
                ${subHtml}
            </div>`;
    }).join('') || '<p style="color:#64748b; font-size:13px;">इस श्रेणी में कोई परीक्षा नहीं है।</p>';

    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-catalog">
            <div class="page-header"><button type="button" class="btn-back" onclick="renderHubPage()">← Back</button><h3 style="margin:0;">🗂️ कैटेगरी, सब-कैटेगरी व लोगो मैनेजर</h3></div>

            <div class="box">
                <h4 style="margin-top:0;">👤 फाउंडर प्रोफाइल फोटो अपलोड</h4>
                <div style="display:flex; align-items:center; gap:12px;">
                    ${masterState.founderMedia.photo ? `<img src="${masterState.founderMedia.photo}" style="width:52px; height:52px; border-radius:50%; object-fit:cover;">` : '<div style="width:52px; height:52px; border-radius:50%; background:#2563eb; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800;">KR</div>'}
                    <input type="file" accept="image/*" onchange="uploadFounderPhoto(this)">
                </div>
            </div>

            <div class="box">
                <h4 style="margin-top:0;">1. Main Categories (चुनें या Enable/Disable करें)</h4>
                <div style="display:flex; gap:8px; margin-bottom:10px;">
                    <input type="text" id="newMainCatName" placeholder="नई Main Category का नाम लिखें..." style="flex:1; padding:8px; border-radius:8px; border:1px solid #cbd5e1;">
                    <button type="button" class="btn-sm btn-green" onclick="addNewMainCategory()">+ Add</button>
                </div>
                ${catTabsHtml}
            </div>

            <div class="box">
                <h4 style="margin-top:0;">2. चुनी हुई कैटेगरी के Exams व Unlimited Sub-Categories</h4>
                <div style="display:flex; gap:6px; margin-bottom:12px; flex-wrap:wrap;">
                    <input type="text" id="newExCode" placeholder="Code (BPSC)" style="width:95px; padding:8px; border-radius:8px; border:1px solid #cbd5e1;">
                    <input type="text" id="newExName" placeholder="नई परीक्षा का नाम लिखें..." style="flex:1; padding:8px; border-radius:8px; border:1px solid #cbd5e1;">
                    <button type="button" class="btn-sm btn-green" onclick="addNewExamToCat('${selectedCatId}')">+ Exam जोड़ें</button>
                </div>
                ${examsHtml}
            </div>
        </div>`;
}

function addNewMainCategory() {
    const name = document.getElementById('newMainCatName').value.trim();
    if (!name) return;
    const id = 'cat_' + Date.now();
    masterState.customCatalog.categories.push({ id, name, enabled: true });
    window._selectedTreeCat = id;
    syncStateToCloud();
    renderCatalogTreePage();
}

function addNewExamToCat(catId) {
    const code = document.getElementById('newExCode').value.trim().toUpperCase() || 'EXAM';
    const name = document.getElementById('newExName').value.trim();
    if (!name) return;
    masterState.customCatalog.exams.push({ id: 'ex_' + Date.now(), cat: catId, code, name, logo: '', enabled: true });
    syncStateToCloud();
    renderCatalogTreePage();
}

function addNestedSubCat(rootExamId) {
    const parentId = document.getElementById('parentSel_' + rootExamId).value;
    const name = document.getElementById('newSubInput_' + rootExamId).value.trim();
    if (!name) return;
    const parentObj = masterState.customCatalog.subCategories.find(s => s.id === parentId);
    const pathLabel = parentObj ? (parentObj.pathLabel + ' › ' + name) : name;
    masterState.customCatalog.subCategories.push({
        id: 'sub_' + Date.now(), rootExamId, parentId, name, pathLabel, enabled: true
    });
    syncStateToCloud();
    renderCatalogTreePage();
}

function uploadExamLogo(exIdx, input) {
    if (!input.files[0]) return;
    compressAndReadImage(input.files[0], 160, (base64) => {
        masterState.customCatalog.exams[exIdx].logo = base64;
        syncStateToCloud();
        renderCatalogTreePage();
    });
}

function uploadFounderPhoto(input) {
    if (!input.files[0]) return;
    compressAndReadImage(input.files[0], 240, (base64) => {
        masterState.founderMedia.photo = base64;
        syncStateToCloud();
        renderCatalogTreePage();
        alert('✅ फाउंडर की फोटो अपलोड हो गई है!');
    });
}

/* 2. Ad & Banner Manager */
function renderAdsPage() {
    history.replaceState(null, null, '#page-ads');
    const isAdmin = (currentUser.role === 'Head Admin');
    const backBtn = isAdmin ? `<button type="button" class="btn-back" onclick="renderHubPage()">← Back</button>` : '';
    const rows = masterState.ads.map((a, i) => `
        <div class="row-item" style="cursor:default;">
            <div><b>${a.title}</b> (${a.link})</div>
            <button type="button" class="btn-sm btn-red" onclick="masterState.ads.splice(${i},1); syncStateToCloud(); renderAdsPage();">हटाएं</button>
        </div>`).join('') || '<p style="color:#64748b;">कोई सक्रिय बैनर नहीं है।</p>';

    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-ads">
            <div class="page-header">${backBtn}<h3 style="margin:0;">📢 विज्ञापन और बैनर मैनेजर</h3></div>
            <div class="box">
                <div class="form-grid">
                    <div class="field"><label>बैनर शीर्षक</label><input type="text" id="adTitle" placeholder="जैसे: 71st BPSC Test Series 50% OFF"></div>
                    <div class="field"><label>लिंक</label><input type="text" id="adLink" placeholder="#sec-testseries"></div>
                </div>
                <button type="button" class="btn-sm btn-green" onclick="addNewAd()">+ बैनर लाइव करें</button>
            </div>
            <div class="box">${rows}</div>
        </div>`;
}

function addNewAd() {
    const title = document.getElementById('adTitle').value.trim();
    const link = document.getElementById('adLink').value.trim() || '#';
    if (!title) return;
    masterState.ads.push({ id: 'ad_' + Date.now(), title, link, active: true });
    syncStateToCloud();
    renderAdsPage();
}

/* 3. GitHub Direct Unlimited Connect */
function renderGithubPage() {
    history.replaceState(null, null, '#page-github');
    const savedTk = localStorage.getItem('pyptest_gh_token') || '';
    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-github">
            <div class="page-header"><button type="button" class="btn-back" onclick="renderHubPage()">← Back</button><h3 style="margin:0;">🔗 GitHub अनलिमिटेड कनेक्ट</h3></div>
            <div class="box">
                <p style="font-size:13px; color:#475569;">यहाँ अपना <b>GitHub Token (ghp_...)</b> सेव करें ताकि सारा डेटा बिना किसी लिमिट के स्थायी सेव हो।</p>
                <div class="field" style="margin-bottom:12px;"><label>GitHub Token (ghp_...)</label><input type="password" id="ghTokenInput" value="${savedTk}" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"></div>
                <button type="button" class="btn-sm btn-green" onclick="saveGithubConfig()">Token सेव और कनेक्ट करें</button>
            </div>
        </div>`;
}

function saveGithubConfig() {
    const tk = document.getElementById('ghTokenInput').value.trim();
    if (!tk.startsWith('ghp_')) return alert('कृपया सही GitHub Token (ghp_...) डालें!');
    localStorage.setItem('pyptest_gh_token', tk);
    syncStateToCloud();
    alert('✅ GitHub Token सेव और कनेक्ट हो गया है!');
}

