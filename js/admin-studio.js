
function getConnectedCatalog() {
    if (masterState.customCatalog && Array.isArray(masterState.customCatalog.categories) && masterState.customCatalog.categories.length > 0) {
        return masterState.customCatalog;
    }
    if (typeof defaultSiteConfig !== 'undefined' && Array.isArray(defaultSiteConfig.categories)) {
        return {
            categories: defaultSiteConfig.categories,
            exams: defaultSiteConfig.exams || [],
            subCategories: []
        };
    }
    return { categories: [], exams: [], subCategories: [] };
}

function updateStudioExamDropdown() {
    const catId = document.getElementById('qCatSelect').value;
    const catalog = getConnectedCatalog();
    const scope = currentUser.examScope || 'ALL';
    const filtered = (catalog.exams || []).filter(ex => ex.cat === catId && ex.enabled !== false && ex.visible !== false);

    const exSel = document.getElementById('qExam');
    exSel.innerHTML = filtered.map(ex => {
        const slug = ex.id.toLowerCase();
        const allowed = (scope === 'ALL') ||
            slug.includes(scope.toLowerCase()) ||
            (ex.code && ex.code.toLowerCase() === scope.toLowerCase()) ||
            (ex.cat && ex.cat.toLowerCase() === scope.toLowerCase());
        return `<option value="${slug}" ${!allowed ? 'disabled' : ''}>${ex.name} (${ex.code || ''})</option>`;
    }).join('') || '<option value="">इस श्रेणी में कोई सक्रिय परीक्षा नहीं है</option>';

    updateStudioSubCatDropdown();
}

function updateStudioSubCatDropdown() {
    const examId = document.getElementById('qExam').value;
    const catalog = getConnectedCatalog();
    const subs = (catalog.subCategories || []).filter(s => s.parentId === examId && s.enabled !== false);
    const subSel = document.getElementById('qSubCat');
    if (!subSel) return;
    subSel.innerHTML = `<option value="">-- मुख्य परीक्षा (No Sub-Category) --</option>` +
        subs.map(s => `<option value="${s.id}">${s.pathLabel || s.name}</option>`).join('');
}

let uploadedQuestionImgBase64 = "";

function handleStudioImagePick(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const maxW = 700;
            const scale = Math.min(1, maxW / img.width);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            uploadedQuestionImgBase64 = canvas.toDataURL('image/jpeg', 0.78);
            const prev = document.getElementById('qImgPreview');
            prev.src = uploadedQuestionImgBase64;
            prev.style.display = 'block';
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function renderStudioPage() {
    history.replaceState(null, null, '#page-studio');
    const isAdmin = (currentUser.role === 'Head Admin');
    const backBtn = isAdmin ? `<button type="button" class="btn-back" onclick="renderHubPage()">← Back</button>` : '';
    const scope = currentUser.examScope || 'ALL';
    const catalog = getConnectedCatalog();

    const activeCats = (catalog.categories || []).filter(c => c.enabled !== false && c.visible !== false);
    const catOptions = activeCats.map(c => `<option value="${c.id}">${c.name}</option>`).join('');

    const recentLogs = masterState.workLogs.slice(0, 15).map((item, idx) => `
        <div class="session-chip" draggable="true" ondragstart="dragStartIdx=${idx}" ondragover="event.preventDefault()" ondrop="dropReorderWorkLog(${idx})" style="cursor:grab; display:flex; justify-content:space-between; align-items:center;">
            <span><b>☰ #${idx + 1}</b> [${item.exam.toUpperCase()}] ${item.qPreview}</span>
            <span style="font-size:11px; color:#64748b;">Drag ⇅</span>
        </div>`).join('') || '<p style="font-size:12px; color:#64748b;">अभी कोई प्रश्न नहीं लिखा गया है।</p>';

    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-studio">
            <div class="page-header">${backBtn}<h3 style="margin:0;">✍️ बड़ा लेखन स्टूडियो (All Exams Connected)</h3></div>
            <div class="box" style="background:#eff6ff; border-color:#bfdbfe; font-size:13px;">
                <b>🎯 टारगेट:</b> ${currentUser.target || 50} प्रश्न | <b>अनुमत परीक्षा:</b> ${scope}
            </div>
            <div class="box">
                <div class="form-grid">
                    <div class="field"><label>1. Main Category चुनें</label><select id="qCatSelect" onchange="updateStudioExamDropdown()">${catOptions}</select></div>
                    <div class="field"><label>2. Exam चुनें</label><select id="qExam" onchange="updateStudioSubCatDropdown()"></select></div>
                    <div class="field"><label>3. Sub-Category (यदि हो तो)</label><select id="qSubCat"></select></div>
                    <div class="field"><label>4. भाषा प्रकार</label><select id="qLangType"><option value="Bilingual">Bilingual (हिंदी + English)</option><option value="Hindi">केवल हिंदी</option><option value="English">केवल इंग्लिश</option></select></div>
                </div>

                <div class="field" style="margin-bottom:12px;">
                    <label>प्रश्न / लेख (हिंदी में — नीचे से हाथ से खींचकर बड़ा-छोटा करें ↕️)</label>
                    <textarea id="qTextHi" rows="4" style="resize:vertical; min-height:100px; font-size:15px;" placeholder="यहाँ हिंदी में प्रश्न या आर्टिकल लिखें..."></textarea>
                </div>

                <div class="field" style="margin-bottom:12px;">
                    <label>Question / Article (In English — नीचे से हाथ से खींचकर बड़ा करें ↕️)</label>
                    <textarea id="qTextEn" rows="4" style="resize:vertical; min-height:100px; font-size:15px;" placeholder="Write question or article in English..."></textarea>
                </div>

                <div class="field" style="margin-bottom:12px; background:#f8fafc; padding:10px; border-radius:10px; border:1px dashed #94a3b8;">
                    <label>📷 प्रश्न या व्याख्या के लिए चित्र / डायग्राम अपलोड करें (Optional)</label>
                    <input type="file" accept="image/*" onchange="handleStudioImagePick(this)">
                    <img id="qImgPreview" style="display:none; max-width:100%; max-height:180px; margin-top:8px; border-radius:8px;">
                </div>

                <div class="form-grid">
                    <div class="field"><label>विकल्प A</label><input type="text" id="optA"></div>
                    <div class="field"><label>विकल्प B</label><input type="text" id="optB"></div>
                    <div class="field"><label>विकल्प C</label><input type="text" id="optC"></div>
                    <div class="field"><label>विकल्प D</label><input type="text" id="optD"></div>
                </div>

                <div class="field" style="margin-bottom:12px;"><label>सही उत्तर</label><select id="qAns"><option value="A">Option A</option><option value="B">Option B</option><option value="C">Option C</option><option value="D">Option D</option></select></div>

                <div class="field" style="margin-bottom:14px;">
                    <label>विस्तृत व्याख्या (Explanation Box — हाथ से खींचकर बड़ा करें ↕️)</label>
                    <textarea id="qExp" rows="3" style="resize:vertical; min-height:85px; font-size:14px;" placeholder="सही उत्तर की पूरी व्याख्या यहाँ लिखें..."></textarea>
                </div>

                <button type="button" class="btn-sm btn-green" style="width:100%; padding:12px; font-size:15px;" onclick="submitQuestion()">✅ प्रश्न / लेख स्थायी रूप से सेव करें</button>
            </div>

            <div class="box">
                <h4 style="margin-top:0;">↕️ हाल ही में लिखे गए प्रश्न (Drag & Drop से ऊपर-नीचे क्रम बदलें)</h4>
                <div id="dragReorderList">${recentLogs}</div>
            </div>
        </div>`;

    uploadedQuestionImgBase64 = "";
    updateStudioExamDropdown();
}

let dragStartIdx = null;
function dropReorderWorkLog(dropIdx) {
    if (dragStartIdx === null || dragStartIdx === dropIdx) return;
    const moved = masterState.workLogs.splice(dragStartIdx, 1)[0];
    masterState.workLogs.splice(dropIdx, 0, moved);
    syncStateToCloud();
    renderStudioPage();
}

async function submitQuestion() {
    const exam = document.getElementById('qExam').value;
    const subCat = document.getElementById('qSubCat').value;
    const langType = document.getElementById('qLangType').value;
    const qHi = document.getElementById('qTextHi').value.trim();
    const qEn = document.getElementById('qTextEn').value.trim();
    const optA = document.getElementById('optA').value.trim();
    const optB = document.getElementById('optB').value.trim();
    const optC = document.getElementById('optC').value.trim();
    const optD = document.getElementById('optD').value.trim();
    const ans = document.getElementById('qAns').value;
    const exp = document.getElementById('qExp').value.trim();

    if (!exam) return alert('कृपया पहले एक सक्रिय परीक्षा चुनें!');
    if (!qHi && !qEn) return alert('कृपया कम से कम एक भाषा में प्रश्न लिखें!');

    lastActivityMs = Date.now();
    const today = getISTDateStr();
    const rec = masterState.attendance[today + '_' + currentUser.id];
    if (rec) {
        rec.questionsToday = (rec.questionsToday || 0) + 1;
        rec.lastWorkMs = Date.now();
        if (rec.sessions && rec.sessions.length > 0) {
            rec.sessions[rec.sessions.length - 1].sessionQs = (rec.sessions[rec.sessions.length - 1].sessionQs || 0) + 1;
        }
    }
    masterState.workLogs.unshift({
        memberId: currentUser.id, memberName: currentUser.name, date: today, time: getISTTimeStr(),
        exam, subCat, langType, qPreview: (qHi || qEn).substring(0, 60) + '...', hasExp: exp.length > 3
    });

    await syncStateToCloud();
    await appendShardedQuestion(exam, {
        id: 'q_' + Date.now(), subCat, langType, qHi, qEn,
        image: uploadedQuestionImgBase64 || null,
        options: { A: optA, B: optB, C: optC, D: optD },
        ans, exp, by: currentUser.name, date: today
    });

    alert('✅ प्रश्न स्थायी रूप से सेव हो गया है!');
    renderStudioPage();
}


