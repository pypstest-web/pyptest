
function renderTeamPage() {
    history.replaceState(null, null, '#page-team');
    const rows = masterState.team.map((m, i) => `
        <div class="row-item" style="cursor:default;">
            <div><b>${m.name}</b> (${m.role})<br><span style="font-size:12px; color:#64748b;">User: <b>${m.user}</b> | Pass: <b>${m.pass}</b> | Exam: <b>${m.examScope}</b> | Target: <b>${m.target}</b></span></div>
            <label class="switch"><input type="checkbox" ${m.active !== false ? 'checked' : ''} onchange="masterState.team[${i}].active=this.checked; syncStateToCloud();"><span class="slider"></span></label>
        </div>`).join('') || '<p style="color:#64748b;">कोई सदस्य नहीं है।</p>';

    document.getElementById('mainWorkspaceContainer').innerHTML = `
        <div class="page-screen active" id="page-team">
            <div class="page-header"><button type="button" class="btn-back" onclick="renderHubPage()">← Back</button><h3 style="margin:0;">👥 टीम व रोल मैनेजर</h3></div>
            <div class="box">
                <div class="form-grid">
                    <div class="field"><label>सदस्य का नाम</label><input type="text" id="tmName" placeholder="राहुल कुमार"></div>
                    <div class="field"><label>भूमिका (Role)</label><select id="tmRole"><option value="Content Writer">Content Writer</option><option value="Reviewer">Reviewer / Moderator</option><option value="Ad Manager">Ad Manager</option><option value="Support">Support Manager</option></select></div>
                    <div class="field"><label>Username</label><input type="text" id="tmUser" placeholder="rahul01"></div>
                    <div class="field"><label>Password</label><input type="text" id="tmPass" placeholder="pass123"></div>
                    <div class="field"><label>एग्जाम एक्सेस</label><select id="tmExamScope"><option value="ALL">All Exams (सभी परीक्षाएं)</option><option value="BPSC">केवल BPSC</option><option value="BPSSC">केवल Bihar Daroga</option><option value="BSSC">केवल BSSC</option><option value="SSC">केवल SSC</option><option value="RAILWAY">केवल Railway</option></select></div>
                    <div class="field"><label>डेली टारगेट (प्रश्न)</label><input type="number" id="tmTarget" value="50"></div>
                </div>
                <button type="button" class="btn-sm btn-green" onclick="addTeamMember()">+ सदस्य जोड़ें और सेव करें</button>
            </div>
            <div class="box">${rows}</div>
        </div>`;
}

function addTeamMember() {
    const name = document.getElementById('tmName').value.trim();
    const role = document.getElementById('tmRole').value;
    const user = document.getElementById('tmUser').value.trim();
    const pass = document.getElementById('tmPass').value.trim();
    const examScope = document.getElementById('tmExamScope').value;
    const target = parseInt(document.getElementById('tmTarget').value) || 50;
    if (!name || !user || !pass) return alert('कृपया नाम, यूज़रनेम और पासवर्ड भरें!');
    masterState.team.push({ id: 'tm_' + Date.now(), name, role, user, pass, examScope, target, active: true });
    syncStateToCloud();
    renderTeamPage();
    alert('नया टीम मेंबर जुड़ गया है!');
}

