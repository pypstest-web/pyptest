
let punchMode = 'in';

function handleLogin() {
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value.trim();

    if (u === HEAD_ADMIN_USER && p === HEAD_ADMIN_PASS) {
        currentUser = { id: 'head_admin', name: 'Kumar Rustam', user: 'admin', role: 'Head Admin', examScope: 'ALL' };
        sessionStorage.setItem('pyp_active_user', JSON.stringify(currentUser));
        enterAppDirectly();
        return;
    }

    const member = masterState.team.find(m => m.user === u && m.pass === p && m.active !== false);
    if (member) {
        currentUser = member;
        sessionStorage.setItem('pyp_active_user', JSON.stringify(currentUser));
        const today = getISTDateStr();
        const rec = masterState.attendance[today + '_' + member.id];
        const hasOpenSession = rec && rec.sessions && rec.sessions.some(s => !s.endTime);

        if (!hasOpenSession) {
            openCalendarGate('in');
        } else {
            enterAppDirectly();
        }
    } else {
        document.getElementById('loginErr').style.display = 'block';
    }
}

function openCalendarGate(mode) {
    punchMode = mode;
    document.getElementById('screenLogin').style.display = 'none';
    document.getElementById('appShell').style.display = 'none';
    document.querySelectorAll('.page-screen').forEach(p => p.classList.remove('active'));
    document.getElementById('screenCalendarGate').classList.add('active');

    const d = getISTNow();
    document.getElementById('calGateTitle').textContent = (mode === 'in')
        ? '📅 नया सेशन शुरू करें (Calendar Punch-In)'
        : '📅 सेशन समाप्त करें (Calendar Punch-Out)';
    document.getElementById('istClockDisplay').textContent = 'भारतीय समय (IST): ' + getISTDateStr() + ' • ' + getISTTimeStr();
    document.getElementById('calActionBtn').textContent = (mode === 'in')
        ? 'आज की तारीख (' + d.getDate() + ') पर क्लिक करके काम शुरू करें'
        : 'आज की तारीख (' + d.getDate() + ') पर क्लिक करके Exit करें';

    const grid = document.getElementById('gateCalendarGrid');
    const daysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    let html = '';
    for (let i = 1; i <= daysInMonth; i++) {
        const isToday = (i === d.getDate());
        html += `<div class="cal-day ${isToday ? 'today' : ''}" onclick="${isToday ? 'confirmCalendarPunch()' : ''}">${i}</div>`;
    }
    grid.innerHTML = html;
}

function confirmCalendarPunch() {
    const today = getISTDateStr();
    const attKey = today + '_' + currentUser.id;
    const nowStr = getISTTimeStr();

    if (punchMode === 'in') {
        if (!masterState.attendance[attKey]) {
            masterState.attendance[attKey] = {
                memberId: currentUser.id,
                name: currentUser.name,
                role: currentUser.role,
                date: today,
                totalLiveSec: 0,
                activeWorkSec: 0,
                idleSec: 0,
                questionsToday: 0,
                lastSeenMs: Date.now(),
                lastWorkMs: Date.now(),
                sessions: [],
                timeline: []
            };
        }
        const rec = masterState.attendance[attKey];
        rec.sessions.push({
            sessionNo: rec.sessions.length + 1,
            startTime: nowStr,
            startMs: Date.now(),
            endTime: null,
            sessionLiveSec: 0,
            sessionWorkSec: 0,
            sessionIdleSec: 0,
            sessionQs: 0
        });
        rec.timeline.push({ type: 'work', from: nowStr, to: 'Running', note: 'सेशन #' + rec.sessions.length + ' शुरू किया' });
        rec.lastSeenMs = Date.now();
        rec.lastWorkMs = Date.now();
        lastActivityMs = Date.now();
        syncStateToCloud();
        enterAppDirectly();
    } else {
        const rec = masterState.attendance[attKey];
        if (rec && rec.sessions.length > 0) {
            const activeSess = rec.sessions[rec.sessions.length - 1];
            if (!activeSess.endTime) activeSess.endTime = nowStr;
            if (rec.timeline.length > 0) rec.timeline[rec.timeline.length - 1].to = nowStr;
        }
        syncStateToCloud();
        sessionStorage.removeItem('pyp_active_user');
        alert('आपका सेशन (' + nowStr + ') पर सुरक्षित दर्ज हो गया है!');
        location.reload();
    }
}

function openPunchOutGate() {
    if (currentUser.role === 'Head Admin') {
        sessionStorage.removeItem('pyp_active_user');
        location.reload();
    } else {
        openCalendarGate('out');
    }
}

