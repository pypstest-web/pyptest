
function openMemberDetail(memberId) {
    const m = masterState.team.find(x => x.id === memberId);
    if (!m) return;
    const today = getISTDateStr();
    const rec = masterState.attendance[today + '_' + m.id];

    const sessHtml = (rec && rec.sessions) ? rec.sessions.map(s => `
        <div class="session-chip">
            <b>सेशन #${s.sessionNo}:</b> ${s.startTime} से ${s.endTime || 'अभी चालू है'} तक<br>
            <span style="font-size:12px; color:#475569;">कुल समय: <b>${formatDuration(s.sessionLiveSec || 0)}</b> | असली काम: <b>${formatDuration(s.sessionWorkSec || 0)}</b> | रुका: <b>${formatDuration(s.sessionIdleSec || 0)}</b> | प्रश्न: <b>${s.sessionQs || 0}</b></span>
        </div>`).join('') : '<p style="color:#64748b;">आज कोई सेशन दर्ज नहीं है।</p>';

    const tlHtml = (rec && rec.timeline) ? rec.timeline.map(t => `
        <div class="session-chip ${t.type === 'idle' ? 'idle-seg' : ''}">
            <b>${t.from} – ${t.to}</b> : ${t.note}
        </div>`).join('') : '';

    const logs = masterState.workLogs.filter(l => l.memberId === memberId && l.date === today);
    const logsHtml = logs.length
        ? logs.map(l => `<div style="padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:13px;"><b>[${l.time}]</b> (${l.exam.toUpperCase()} • ${l.langType}) — ${l.qPreview} <br><span style="color:#16a34a; font-size:11px;">व्याख्या: ${l.hasExp ? 'हाँ' : 'नहीं'}</span></div>`).join('')
        : '<p style="color:#64748b; font-size:13px;">आज अभी तक कोई प्रश्न नहीं डाला गया।</p>';

    const ws = document.getElementById('mainWorkspaceContainer');
    ws.innerHTML = `
        <div class="page-screen active" id="page-member-detail">
            <div class="page-header">
                <button type="button" class="btn-back" onclick="renderLivePage()">← Back</button>
                <h3 style="margin:0;">${m.name} (${m.role})</h3>
            </div>
            <div class="box">
                <div class="stat-3-grid">
                    <div class="stat-tile" style="background:#eff6ff; color:#1d4ed8;"><div style="font-size:11px; font-weight:700;">TOTAL LIVE</div><div style="font-size:16px; font-weight:800;">${rec ? formatDuration(rec.totalLiveSec || 0) : '0m'}</div></div>
                    <div class="stat-tile" style="background:#dcfce7; color:#15803d;"><div style="font-size:11px; font-weight:700;">NET WORK</div><div style="font-size:16px; font-weight:800;">${rec ? formatDuration(rec.activeWorkSec || 0) : '0m'}</div></div>
                    <div class="stat-tile" style="background:#fef3c7; color:#b45309;"><div style="font-size:11px; font-weight:700;">IDLE / PAUSED</div><div style="font-size:16px; font-weight:800;">${rec ? formatDuration(rec.idleSec || 0) : '0m'}</div></div>
                </div>
            </div>
            <div class="box"><h4 style="margin-top:0;">⏱️ सेशन और ब्रेक टाइमलाइन (IST)</h4>${sessHtml}<hr style="border:none; border-top:1px solid #e2e8f0; margin:10px 0;">${tlHtml}</div>
            <div class="box"><h4 style="margin-top:0;">📝 आज अपलोड किए गए प्रश्न</h4>${logsHtml}</div>
        </div>`;
}

function renderLivePage() {
    history.replaceState(null, null, '#page-live');
    const today = getISTDateStr();
    const listHtml = masterState.team.map(m => {
        const rec = masterState.attendance[today + '_' + m.id];
        let badge = '<span class="badge-inactive">⚫ INACTIVE (आज अनुपस्थित)</span>';
        let speed = '0 Qs/min';

        if (rec && rec.sessions && rec.sessions.length > 0) {
            const lastSess = rec.sessions[rec.sessions.length - 1];
            const wMins = Math.max(1, Math.round((rec.activeWorkSec || 0) / 60));
            speed = (rec.questionsToday / wMins).toFixed(2) + ' Qs/min';
            if (!lastSess.endTime) {
                const diffSeen = (Date.now() - rec.lastSeenMs) / 60000;
                const diffWork = (Date.now() - rec.lastWorkMs) / 60000;
                if (diffSeen <= 3 && diffWork <= 3) badge = '<span class="badge-live">🔴 LIVE & WORKING</span>';
                else if (diffSeen <= 15) badge = '<span class="badge-idle">🟡 IDLE (रुका हुआ है)</span>';
                else badge = '<span class="badge-stopped">🟠 STOPPED TODAY (बंद किया)</span>';
            } else {
                badge = `<span class="badge-stopped">✅ Shift Ended (${lastSess.endTime})</span>`;
            }
        }

        return `
            <div class="row-item" onclick="openMemberDetail('${m.id}')">
                <div>
                    <div style="font-weight:800; font-size:15px;">${m.name} <span style="font-size:12px; color:#64748b;">(${m.role})</span></div>
                    <div style="font-size:12px; margin-top:3px;">Live: <b>${rec ? formatDuration(rec.totalLiveSec||0) : '0m'}</b> | Work: <b style="color:#15803d;">${rec ? formatDuration(rec.activeWorkSec||0) : '0m'}</b> | Idle: <b style="color:#b45309;">${rec ? formatDuration(rec.idleSec||0) : '0m'}</b></div>
                    <div style="font-size:11px; color:#64748b;">प्रश्न: <b>${rec ? rec.questionsToday : 0}</b> • स्पीड: <b>${speed}</b></div>
                </div>
                <div style="text-align:right;">${badge}<div style="font-size:11px; color:#2563eb; margin-top:4px; font-weight:700;">पूरा पेज →</div></div>
            </div>`;
    }).join('') || '<p style="color:#64748b;">अभी कोई टीम मेंबर नहीं जुड़ा है।</p>';

    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-live">
            <div class="page-header"><button type="button" class="btn-back" onclick="renderHubPage()">← Back</button><h3 style="margin:0;">🔴 Live Team & Shift Monitor</h3></div>
            <div class="box">${listHtml}</div>
        </div>`;
}

