
let timerInterval = null;

function startPrecisionTracker() {
    if (timerInterval) clearInterval(timerInterval);
    let wasIdle = false;

    timerInterval = setInterval(() => {
        const today = getISTDateStr();
        const rec = masterState.attendance[today + '_' + currentUser.id];
        if (!rec) return;

        const activeSess = rec.sessions[rec.sessions.length - 1];
        if (!activeSess || activeSess.endTime) return;

        rec.totalLiveSec = (rec.totalLiveSec || 0) + 1;
        activeSess.sessionLiveSec = (activeSess.sessionLiveSec || 0) + 1;
        rec.lastSeenMs = Date.now();

        const isCurrentlyIdle = (Date.now() - lastActivityMs > 180000);
        const nowStr = getISTTimeStr();

        if (isCurrentlyIdle) {
            rec.idleSec = (rec.idleSec || 0) + 1;
            activeSess.sessionIdleSec = (activeSess.sessionIdleSec || 0) + 1;
            if (!wasIdle) {
                if (rec.timeline.length > 0) rec.timeline[rec.timeline.length - 1].to = nowStr;
                rec.timeline.push({ type: 'idle', from: nowStr, to: 'Running', note: 'काम रोक दिया / केवल खुला छोड़ा' });
                wasIdle = true;
            }
        } else {
            rec.activeWorkSec = (rec.activeWorkSec || 0) + 1;
            activeSess.sessionWorkSec = (activeSess.sessionWorkSec || 0) + 1;
            rec.lastWorkMs = Date.now();
            if (wasIdle) {
                if (rec.timeline.length > 0) rec.timeline[rec.timeline.length - 1].to = nowStr;
                rec.timeline.push({ type: 'work', from: nowStr, to: 'Running', note: 'फिर से काम शुरू किया' });
                wasIdle = false;
            }
        }

        const elT = document.getElementById('tTotalText');
        const elW = document.getElementById('tWorkText');
        const elI = document.getElementById('tIdleText');
        if (elT) elT.textContent = formatDuration(rec.totalLiveSec);
        if (elW) elW.textContent = formatDuration(rec.activeWorkSec);
        if (elI) elI.textContent = formatDuration(rec.idleSec);

        localStorage.setItem('pyptest_cloud_state', JSON.stringify(masterState));
    }, 1000);
}

