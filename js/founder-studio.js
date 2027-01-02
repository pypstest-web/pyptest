/* PYPTEST - Founder Studio Interactive Engine (js/founder-studio.js) */

const styleNames = [
    "1. Classic Book Stack", "2. Double Stacked Notebook", "3. Ruled Exam Notebook", "4. Dotted Bullet Journal", "5. Graph Paper Blueprint", "6. Spiral Diary Page", "7. Folded Corner Note", "8. Vintage Cream Parchment", "9. Hardcover Open Spread",
    "10. Royal Gold Certificate", "11. Executive Letterhead", "12. Official Watermark Seal", "13. Embossed Stamp Card", "14. Parliament Gazette Border", "15. Silver Platinum Frame", "16. Notary Legal Pad", "17. Academic Degree Scroll", "18. Founder's Decree",
    "19. Glassmorphism Frosted", "20. 3D Neumorphic Soft", "21. Gradient Halo Border", "22. Aurora Mesh Glow", "23. Floating Shadow Card", "24. Minimalist Apple Style", "25. Neobrutalism Bold Card", "26. Split Gradient Header", "27. Pill-Border Modern",
    "28. Magazine Editorial Quote", "29. Newspaper Column", "30. Two-Column CEO Split", "31. Top Story Spotlight", "32. Interview Q&A Card", "33. Press Release Banner", "34. Book Review Foreword", "35. Pull-Quote Highlight", "36. Minimalist Blog Page",
    "37. Top Bookmark Ribbon", "38. 3D Polaroid Scrapbook", "39. Pinned Notice Board", "40. Washi Tape Note", "41. Postcard Air-Mail", "42. VIP Ticket Perforated", "43. Sticky Note Accent", "44. Timeline Journey Card", "45. Ribbon Header Crest",
    "46. Dark VIP Velvet & Gold", "47. Midnight Navy Executive", "48. Cyber Neon Edge Card", "49. Obsidian Matte Card", "50. Top & Bottom Accent Bars", "51. Left Thick Stripe Accent", "52. Corner Brackets Tech", "53. Gradient Dark Slate", "54. Dual-Tone Split Card"
];

const tints = [
    { id: "tint-white", hex: "#ffffff" }, { id: "tint-sky", hex: "#f4f9ff" }, { id: "tint-pink", hex: "#fff5f7" }, { id: "tint-ivory", hex: "#fefdf5" },
    { id: "tint-mint", hex: "#f3fcf6" }, { id: "tint-lavender", hex: "#f8f5ff" }, { id: "tint-peach", hex: "#fff7f2" }, { id: "tint-parchment", hex: "#fbf6eb" },
    { id: "tint-aqua", hex: "#f2fbfc" }, { id: "tint-buttercup", hex: "#fefce8" }, { id: "tint-champagne", hex: "#faf6f2" }, { id: "tint-periwinkle", hex: "#f4f6ff" },
    { id: "tint-sage", hex: "#f4f8f5" }, { id: "tint-sand", hex: "#f8f6f2" }, { id: "tint-pearl", hex: "#f8fafc" }, { id: "tint-midnight", hex: "#0f172a" }
];

let studioData = {
    style: "pstyle-1",
    tint: "tint-white",
    customHex: "",
    name: "Kumar Rustam",
    role: "Founder & CEO, PYPTEST",
    photoShape: "fshape-portrait",
    photoSrc: "",
    photoBox: { left: "auto", right: "20px", top: "24px", width: "96px", height: "124px" },
    sigSrc: "",
    sigBox: { left: "auto", right: "20px", top: "280px", width: "130px", height: "44px" },
    pages: [
        {
            titleEn: "Founder's Note • Page 1",
            bodyEn: "In villages and small towns, dreams are always bigger than resources. PYPTEST was started so every learner gets authentic Previous Year Papers and Mock Tests without barriers.",
            titleHi: "Founder's Note • पृष्ठ 1",
            bodyHi: "गाँव और छोटे शहरों में सपने हमेशा संसाधनों से बड़े होते हैं। PYPTEST की शुरुआत इसी उद्देश्य से हुई है कि हर विद्यार्थी को बिना किसी बाधा के सर्वोत्तम प्रश्न पत्र मिल सकें।"
        },
        {
            titleEn: "Our Mission • Page 2",
            bodyEn: "With accurate Hindi and English explanations for every paper, PYPTEST stands with every aspirant working hard for a fair chance at livelihood.",
            titleHi: "Our Mission • पृष्ठ 2",
            bodyHi: "हर प्रश्न पत्र की सटीक हिंदी और अंग्रेजी व्याख्या के साथ, PYPTEST हर उस अभ्यर्थी के साथ खड़ा है जो दिन-रात मेहनत कर रहा है।"
        }
    ]
};

let curIdx = 0;
let prevLang = "en";

function initStudio() {
    const sel = document.getElementById("pageStyleSelect");
    if (sel) sel.innerHTML = styleNames.map((n, i) => `<option value="pstyle-${i + 1}">${n}</option>`).join("");

    const tg = document.getElementById("tintGrid");
    if (tg) tg.innerHTML = tints.map(t => `<div class="tint-dot ${t.id === studioData.tint ? 'active' : ''}" style="background:${t.hex};" onclick="selectTint('${t.id}', this)"></div>`).join("");

    enableDragResize(document.getElementById("dragPhoto"), "photoBox");
    enableDragResize(document.getElementById("dragSig"), "sigBox");

    loadFromD1();
}

async function loadFromD1() {
    try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        if (data && data.founderStudio) {
            studioData = { ...studioData, ...data.founderStudio };
        }
    } catch (e) {}
    applyStudioToUI();
}

function applyStudioToUI() {
    document.getElementById("pageStyleSelect").value = studioData.style;
    document.getElementById("inpName").value = studioData.name;
    document.getElementById("inpRole").value = studioData.role;
    document.getElementById("prevName").innerText = studioData.name;
    document.getElementById("prevRole").innerText = studioData.role;

    const canvas = document.getElementById("liveCanvas");
    canvas.className = `fs-canvas ${studioData.style} ${studioData.tint}`;
    canvas.style.backgroundColor = studioData.customHex || "";

    const pEl = document.getElementById("dragPhoto");
    pEl.className = `draggable-box ${studioData.photoShape} selected-el`;
    Object.assign(pEl.style, studioData.photoBox);
    if (studioData.photoSrc) document.getElementById("prevPhotoImg").src = studioData.photoSrc;

    const sEl = document.getElementById("dragSig");
    Object.assign(sEl.style, studioData.sigBox);
    if (studioData.sigSrc) {
        document.getElementById("prevSigImg").src = studioData.sigSrc;
        sEl.style.display = "block";
    } else {
        sEl.style.display = "none";
    }

    renderPagesEditor();
    renderPreviewPage();
}

function updateCanvasStyle() {
    studioData.style = document.getElementById("pageStyleSelect").value;
    applyStudioToUI();
}

function selectTint(tintId, dot) {
    studioData.tint = tintId;
    studioData.customHex = "";
    document.querySelectorAll(".tint-dot").forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
    applyStudioToUI();
}

function applyCustomTint(hex) {
    studioData.customHex = hex;
    document.getElementById("liveCanvas").style.backgroundColor = hex;
}

function setPhotoShape(shape, btn) {
    studioData.photoShape = shape;
    document.querySelectorAll(".shape-btns .s-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    applyStudioToUI();
}

function syncMeta() {
    studioData.name = document.getElementById("inpName").value;
    studioData.role = document.getElementById("inpRole").value;
    document.getElementById("prevName").innerText = studioData.name;
    document.getElementById("prevRole").innerText = studioData.role;
}

function handlePhotoUpload(inp) {
    const file = inp.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        const img = new Image();
        img.onload = () => {
            const c = document.createElement("canvas");
            const scale = Math.min(1, 320 / img.width);
            c.width = img.width * scale;
            c.height = img.height * scale;
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            studioData.photoSrc = c.toDataURL("image/jpeg", 0.82);
            applyStudioToUI();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function handleSigUpload(inp) {
    const file = inp.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        const img = new Image();
        img.onload = () => {
            const c = document.createElement("canvas");
            const scale = Math.min(1, 300 / img.width);
            c.width = img.width * scale;
            c.height = img.height * scale;
            const ctx = c.getContext("2d");
            ctx.drawImage(img, 0, 0, c.width, c.height);
            const imgData = ctx.getImageData(0, 0, c.width, c.height);
            const d = imgData.data;
            for (let i = 0; i < d.length; i += 4) {
                if (d[i] > 195 && d[i + 1] > 195 && d[i + 2] > 195) d[i + 3] = 0;
            }
            ctx.putImageData(imgData, 0, 0);
            studioData.sigSrc = c.toDataURL("image/png");
            applyStudioToUI();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function removeSignature() {
    studioData.sigSrc = "";
    applyStudioToUI();
}

function renderPagesEditor() {
    const box = document.getElementById("pagesList");
    box.innerHTML = studioData.pages.map((p, i) => `
        <div class="page-item">
            <div class="page-item-head">
                <span>Page ${i + 1}</span>
                ${studioData.pages.length > 1 ? `<button class="btn-del" onclick="deletePage(${i})">Delete</button>` : ""}
            </div>
            <div class="grid-2">
                <div>
                    <label>English Title</label>
                    <input type="text" value="${p.titleEn}" oninput="studioData.pages[${i}].titleEn=this.value; renderPreviewPage();">
                    <label>English Content</label>
                    <textarea rows="3" oninput="studioData.pages[${i}].bodyEn=this.value; renderPreviewPage();">${p.bodyEn}</textarea>
                </div>
                <div>
                    <label>हिंदी शीर्षक</label>
                    <input type="text" value="${p.titleHi}" oninput="studioData.pages[${i}].titleHi=this.value; renderPreviewPage();">
                    <label>हिंदी संदेश</label>
                    <textarea rows="3" oninput="studioData.pages[${i}].bodyHi=this.value; renderPreviewPage();">${p.bodyHi}</textarea>
                </div>
            </div>
        </div>
    `).join("");
}

function addNewPage() {
    const n = studioData.pages.length + 1;
    studioData.pages.push({
        titleEn: `Founder's Note • Page ${n}`,
