function renderHubPage() {
    history.replaceState(null, null, '#page-hub');
    const today = getISTDateStr();
    let liveCount = 0, totalQs = 0;

    (masterState.team || []).forEach(m => {
        const rec = masterState.attendance[today + '_' + m.id];
        if (rec) {
            totalQs += (rec.questionsToday || 0);
            const lastSess = rec.sessions && rec.sessions[rec.sessions.length - 1];
            if (lastSess && !lastSess.endTime && (Date.now() - rec.lastSeenMs) / 60000 <= 3) {
                liveCount++;
            }
        }
    });

    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-hub">
            <div class="live-banner-card" onclick="renderLivePage()">
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
                    <span style="font-weight:800; font-size:15px; color:#dc2626; display:flex; align-items:center; gap:6px;">
                        <span class="pulse-dot"></span> LIVE TEAM MONITOR
                    </span>
                    <span class="badge-live">${liveCount} Live Now • ${totalQs} Qs Today</span>
                </div>
                <div style="font-size:13px; color:#475569;">क्लिक करके देखें कौन कब से कब तक काम कर रहा है और किसने काम बंद कर दिया →</div>
            </div>

            <div class="hub-grid">
                <div class="hub-card" onclick="renderLivePage()">
                    <div class="hub-title">1. 🔴 लाइव टीम व शिफ्ट समय</div>
                    <div class="hub-desc">LIVE, IDLE, Stopped और Inactive मेंबर्स का पूरा हिसाब</div>
                </div>
                <div class="hub-card" onclick="renderAuditPage()">
                    <div class="hub-title">2. 📅 हाज़िरी कैलेंडर ऑडिट</div>
                    <div class="hub-desc">तारीख चुनकर देखें हर सेशन (Session 1, 2, 3...) का समय</div>
                </div>
                <div class="hub-card" onclick="renderCatalogTreePage()">
                    <div class="hub-title">3. 🗂️ कैटेगरी, सब-कैटेगरी व लोगो</div>
                    <div class="hub-desc">Unlimited Sub-Categories, Enable/Disable और फोटो अपलोड</div>
                </div>
                <div class="hub-card" onclick="renderTeamPage()">
                    <div class="hub-title">4. 👥 टीम व रोल मैनेजर</div>
                    <div class="hub-desc">Content Writer, Reviewer, Ad Manager, Support जोड़ें</div>
                </div>
                <div class="hub-card" onclick="renderTasksPage()">
                    <div class="hub-title">5. 🎯 डेली टास्क टारगेट</div>
                    <div class="hub-desc">हर मेंबर की आज की प्रोग्रेस ट्रैक करें</div>
                </div>
                <div class="hub-card" onclick="renderStudioPage()">
                    <div class="hub-title">6. ✍️ बड़ा लेखन स्टूडियो</div>
                    <div class="hub-desc">10 लाख+ प्रश्न (Resizable + Drag-Drop + Photo) जोड़ें</div>
                </div>
                <div class="hub-card" onclick="renderAdsPage()">
                    <div class="hub-title">7. 📢 विज्ञापन मैनेजर</div>
                    <div class="hub-desc">वेबसाइट बैनर और प्रमोशन लिंक सेट करें</div>
                </div>
                <div class="hub-card" onclick="renderGithubPage()">
                    <div class="hub-title">8. 🔗 GitHub अनलिमिटेड कनेक्ट</div>
                    <div class="hub-desc">अपना GitHub Token सेव और कनेक्ट करें</div>
                </div>
            </div>
        </div>`;
}

function renderAuditPage() {
    history.replaceState(null, null, '#page-audit');
    const today = getISTDateStr();
    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-audit">
            <div class="page-header"><button type="button" class="btn-back" onclick="renderHubPage()">← Back</button><h3 style="margin:0;">📅 हाज़िरी और शिफ्ट कैलेंडर</h3></div>
            <div class="box">
                <label style="font-size:12px; font-weight:700;">तारीख चुनें:</label>
                <input type="date" value="${today}" style="padding:8px; border-radius:8px; border:1px solid #cbd5e1; margin-left:8px;" onchange="showAuditByDate(this.value)">
                <div id="auditResultArea" style="margin-top:16px;"></div>
            </div>
        </div>`;
    showAuditByDate(today);
}

function showAuditByDate(dateVal) {
    const entries = Object.values(masterState.attendance || {}).filter(a => a.date === dateVal);
    document.getElementById('auditResultArea').innerHTML = entries.length
        ? entries.map(e => `
            <div class="box" style="margin-bottom:8px;">
                <b>${e.name}</b> (${e.role}) — <b>${(e.sessions || []).length} Sessions</b><br>
                <span style="font-size:12px;">Total Live: <b>${formatDuration(e.totalLiveSec || 0)}</b> | ✅ Net Work: <b>${formatDuration(e.activeWorkSec || 0)}</b> | ⏸ Idle: <b>${formatDuration(e.idleSec || 0)}</b> | प्रश्न: <b>${e.questionsToday || 0}</b></span>
            </div>`).join('')
        : '<p style="color:#64748b;">इस तारीख की कोई हाज़िरी दर्ज नहीं है।</p>';
}

function renderTasksPage() {
    history.replaceState(null, null, '#page-tasks');
    const today = getISTDateStr();
    const html = (masterState.team || []).map(m => {
        const rec = masterState.attendance[today + '_' + m.id];
        const done = rec ? (rec.questionsToday || 0) : 0;
        const pct = Math.min(100, Math.round((done / (m.target || 50)) * 100));
        return `
            <div style="margin-bottom:14px;">
                <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:4px;">
                    <span>${m.name} (${m.examScope})</span>
                    <span>${done} / ${m.target || 50} (${pct}%)</span>
                </div>
                <div style="height:10px; background:#e2e8f0; border-radius:10px; overflow:hidden;">
                    <div style="width:${pct}%; height:100%; background:#16a34a;"></div>
                </div>
            </div>`;
    }).join('') || '<p style="color:#64748b;">कोई टीम मेंबर नहीं है।</p>';

    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-tasks">
            <div class="page-header"><button type="button" class="btn-back" onclick="renderHubPage()">← Back</button><h3 style="margin:0;">🎯 डेली टास्क और टारगेट प्रोग्रेस</h3></div>
            <div class="box">${html}</div>
        </div>`;
}

function enterAppDirectly() {
    document.getElementById('screenLogin').style.display = 'none';
    document.getElementById('screenCalendarGate').classList.remove('active');
    document.getElementById('appShell').style.display = 'block';
    document.getElementById('roleBadgeTop').textContent = currentUser.role.toUpperCase();

    if (currentUser.role !== 'Head Admin') {
        document.getElementById('liveTimerBox').style.display = 'inline-flex';
        startPrecisionTracker();
    }

    const hash = window.location.hash.replace('#', '');
    if (currentUser.role === 'Head Admin') {
        if (hash === 'page-live') renderLivePage();
        else if (hash === 'page-audit') renderAuditPage();
        else if (hash === 'page-catalog') renderCatalogTreePage();
        else if (hash === 'page-team') renderTeamPage();
        else if (hash === 'page-tasks') renderTasksPage();
        else if (hash === 'page-studio') renderStudioPage();
        else if (hash === 'page-ads') renderAdsPage();
        else if (hash === 'page-github') renderGithubPage();
        else renderHubPage();
    } else if (currentUser.role === 'Ad Manager') {
        renderAdsPage();
    } else {
        renderStudioPage();
    }
}

if (currentUser) {
    enterAppDirectly();
}

