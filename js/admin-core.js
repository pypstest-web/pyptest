
const HEAD_ADMIN_USER = "admin";
const HEAD_ADMIN_PASS = "admin123";
const GH_OWNER = "pyptest-web";
const GH_REPO = "pyptest";

let masterState = JSON.parse(localStorage.getItem('pyptest_cloud_state')) || {
    version: 1,
    team: [],
    attendance: {},
    workLogs: [],
    ads: []
};

let currentUser = JSON.parse(sessionStorage.getItem('pyp_active_user')) || null;
let lastActivityMs = Date.now();

['click', 'keydown', 'input', 'touchstart'].forEach(evt => {
    document.addEventListener(evt, () => { lastActivityMs = Date.now(); });
});

function getISTNow() {
    return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
}
function getISTDateStr() {
    const d = getISTNow();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function getISTTimeStr() {
    return getISTNow().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
}
function formatDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return (h > 0 ? h + 'h ' : '') + m + 'm ' + s + 's';
}

function navigatePage(pageId) {
    document.querySelectorAll('.page-screen').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
        history.replaceState(null, null, '#' + pageId);
    }
    if (typeof refreshAllViews === 'function') refreshAllViews();
}

async function syncStateToCloud() {
    masterState.version = (masterState.version || 1) + 1;
    localStorage.setItem('pyptest_cloud_state', JSON.stringify(masterState));
    const token = localStorage.getItem('pyptest_gh_token');
    if (!token) return;
    await pushFileToGitHub('data/live-data.json', JSON.stringify(masterState, null, 2), token);
}
async function appendShardedQuestion(examSlug, qObj) {
    const token = localStorage.getItem('pyptest_gh_token');
    if (!token) return;
    const path = `data/exams/${examSlug}.json`;
    const apiBase = 'https://api.github.' + 'com/repos/' + GH_OWNER + '/' + GH_REPO + '/contents/' + path;
    let arr = [];
    try {
        const res = await fetch(apiBase, { headers: { Authorization: `Bearer ${token}` } });
        if (res.ok) {
            const data = await res.json();
            arr = JSON.parse(decodeURIComponent(escape(atob(data.content))));
        }
    } catch (e) {}
    arr.unshift(qObj);
    await pushFileToGitHub(path, JSON.stringify(arr, null, 2), token);
}


async function pushFileToGitHub(path, contentStr, token) {
    const url = 'https://api.github.' + 'com/repos/pyptest-web/pyptest/contents/' + path;
    let sha = null;
    try {
        const getRes = await fetch(url, {
            headers: {
                'Authorization': 'token ' + token,
                'Accept': 'application/vnd.github.v3+json'
            }
        });
        if (getRes.ok) {
            const getData = await getRes.json();
            sha = getData.sha;
        }
    } catch (e) {}

    const body = {
        message: 'Auto-update ' + path,
        content: btoa(unescape(encodeURIComponent(contentStr)))
    };
    if (sha) body.sha = sha;

    const putRes = await fetch(url, {
        method: 'PUT',
        headers: {
            'Authorization': 'token ' + token,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });
    if (!putRes.ok) {
        const err = await putRes.json();
      
        alert('GitHub Error (' + putRes.status + '): ' + err.message + ' | URL: ' + url);
    }
}



