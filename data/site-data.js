/* PYPTEST - Master Data Bank (Lucide Outline Icons, 16 Sidebar Items, 9 Categories, 75+ Exams & Visibility Controls) */

const svgIcons = {
    book: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    live: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>`,
    doc: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    notes: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    target: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    bolt: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    check: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    chart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    cap: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    bookmark: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    flag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    help: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    globe: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    key: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
    gift: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
    trophy: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>`
};

const defaultSiteConfig = {
    headerControls: {
        loginButton: { label: "Login / Signup Button", visible: true },
        installButton: { label: "Install App Button", visible: true },
        searchBar: { label: "Top Search Bar", visible: true }
    },
    sections: {
        chooseExam: { label: "Choose Your Exam Section", visible: true },
        newTestSeries: { label: "New Test Series Section", visible: true },
        founderVision: { label: "Founder Note & Vision Section", visible: true },
        faqSection: { label: "FAQ Section", visible: true }
    },
    sidebarMenu: [
        { id: "sb_ts", label: "Test Series", iconKey: "book", badge: "", visible: true },
        { id: "sb_live", label: "Live Tests & Quizzes", iconKey: "live", badge: "FREE", visible: true },
        { id: "sb_pyp", label: "Previous Year Papers", iconKey: "doc", badge: "", visible: true },
        { id: "sb_notes", label: "Study Notes", iconKey: "notes", badge: "NEW", visible: true },
        { id: "sb_prac", label: "Practice", iconKey: "target", badge: "", visible: true },
        { id: "sb_quiz", label: "Free Quizzes", iconKey: "bolt", badge: "", visible: true },
        { id: "sb_att", label: "Attempted Tests", iconKey: "check", badge: "", visible: true },
        { id: "sb_rank", label: "Rank Predictor", iconKey: "chart", badge: "NEW", visible: true },
        { id: "sb_exam", label: "Exams", iconKey: "cap", badge: "", visible: true },
        { id: "sb_save", label: "Saved Questions", iconKey: "bookmark", badge: "", visible: true },
        { id: "sb_rep", label: "Reported Questions", iconKey: "flag", badge: "", visible: true },
        { id: "sb_dbt", label: "Doubts", iconKey: "help", badge: "", visible: true },
        { id: "sb_gk", label: "GK & Current Affairs", iconKey: "globe", badge: "", visible: true },
        { id: "sb_act", label: "Activate Products", iconKey: "key", badge: "", visible: true },
        { id: "sb_ref", label: "Refer & Earn", iconKey: "gift", badge: "", visible: true },
        { id: "sb_sel", label: "Our Selections", iconKey: "trophy", badge: "", visible: true }
    ],
    categories: [
        { id: "bihar", name: "Bihar & BPSC", visible: true },
        { id: "banking", name: "Banking & Insurance", visible: true },
        { id: "ssc", name: "SSC Exams", visible: true },
        { id: "regulatory", name: "Regulatory", visible: true },
        { id: "upsc", name: "UPSC & State PCS", visible: true },
        { id: "mba", name: "MBA Exams", visible: true },
        { id: "railway", name: "Railway Exams", visible: true },
        { id: "teaching", name: "Teaching", visible: true },
        { id: "defence", name: "Defence", visible: true }
    ],
    exams: [
        { id: "ex_bpsc", cat: "bihar", name: "BPSC PCS Prelims", code: "BPSC", bg: "#dbeafe", fg: "#1d4ed8", visible: true },
        { id: "ex_daroga", cat: "bihar", name: "Bihar Daroga (SI)", code: "BPSSC", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_bssc", cat: "bihar", name: "BSSC Inter & CGL", code: "BSSC", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_tre", cat: "bihar", name: "BPSC TRE Teacher", code: "TRE", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_bpolice", cat: "bihar", name: "Bihar Police Constable", code: "CSBC", bg: "#e0e7ff", fg: "#3730a3", visible: true },
        { id: "ex_sbi_po", cat: "banking", name: "SBI PO", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_ibps_po", cat: "banking", name: "IBPS PO", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_ibps_clk", cat: "banking", name: "IBPS Clerk", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_sbi_clk", cat: "banking", name: "SBI Clerk", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_rrb_po", cat: "banking", name: "IBPS RRB PO", code: "RRB", bg: "#dbeafe", fg: "#1e40af", visible: true },
        { id: "ex_rrb_clk", cat: "banking", name: "IBPS RRB Clerk", code: "RRB", bg: "#dbeafe", fg: "#1e40af", visible: true },
        { id: "ex_nicl_ao", cat: "banking", name: "NICL AO", code: "NICL", bg: "#d1fae5", fg: "#047857", visible: true },
        { id: "ex_lic_aao", cat: "banking", name: "LIC AAO", code: "LIC", bg: "#fef08a", fg: "#854d0e", visible: true },
        { id: "ex_niacl_ao", cat: "banking", name: "NIACL AO", code: "NIACL", bg: "#e0e7ff", fg: "#3730a3", visible: true },
        { id: "ex_rbi_asst", cat: "banking", name: "RBI Assistant", code: "RBI", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_fci", cat: "banking", name: "FCI Grade 3", code: "FCI", bg: "#ffedd5", fg: "#9a3412", visible: true },
        { id: "ex_esic_udc", cat: "banking", name: "ESIC UDC", code: "ESIC", bg: "#f3e8ff", fg: "#6b21a8", visible: true },
        { id: "ex_lic_ado", cat: "banking", name: "LIC ADO", code: "LIC", bg: "#fef08a", fg: "#854d0e", visible: true },
        { id: "ex_niacl_asst", cat: "banking", name: "NIACL Assistant", code: "NIACL", bg: "#e0e7ff", fg: "#3730a3", visible: true },
        { id: "ex_lic_asst", cat: "banking", name: "LIC Assistant", code: "LIC", bg: "#fef08a", fg: "#854d0e", visible: true },
        { id: "ex_idbi", cat: "banking", name: "IDBI Executive", code: "IDBI", bg: "#dcfce7", fg: "#166534", visible: true },
        { id: "ex_nainital", cat: "banking", name: "Nainital Bank Clerk", code: "NB", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_sbi_cbo", cat: "banking", name: "SBI CBO", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_nabard_da", cat: "banking", name: "NABARD Development Assistant", code: "NAB", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_ibps_so", cat: "banking", name: "IBPS SO", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_sbi_so", cat: "banking", name: "SBI SO", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_sidbi", cat: "banking", name: "SIDBI Grade A", code: "SIDBI", bg: "#dbeafe", fg: "#1d4ed8", visible: true },
        { id: "ex_pnb_so", cat: "banking", name: "PNB SO", code: "PNB", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_bob_so", cat: "banking", name: "Bank of Baroda SO", code: "BOB", bg: "#ffedd5", fg: "#c2410c", visible: true },
        { id: "ex_canara", cat: "banking", name: "Canara Bank PO", code: "CB", bg: "#fef9c3", fg: "#a16207", visible: true },
        { id: "ex_esic_sso", cat: "banking", name: "ESIC SSO", code: "ESIC", bg: "#f3e8ff", fg: "#6b21a8", visible: true },
        { id: "ex_iibf", cat: "banking", name: "IIBF JAIIB", code: "IIBF", bg: "#e0f2fe", fg: "#0284c7", visible: true },
        { id: "ex_ssc_cgl", cat: "ssc", name: "SSC CGL", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_ssc_chsl", cat: "ssc", name: "SSC CHSL", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_dp_const", cat: "ssc", name: "Delhi Police Constable", code: "DP", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_dp_hc", cat: "ssc", name: "Delhi Police Head Constable", code: "DP", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_ssc_cpo", cat: "ssc", name: "SSC CPO", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_ssc_gd", cat: "ssc", name: "SSC GD Constable", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_ssc_mts", cat: "ssc", name: "SSC MTS", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_ssc_steno", cat: "ssc", name: "SSC Stenographer", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_ssc_sel", cat: "ssc", name: "SSC Selection Post", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_ssc_je", cat: "ssc", name: "SSC JE CE", code: "SSC", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_rbi_gb", cat: "regulatory", name: "RBI Grade B", code: "RBI", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_nabard_ga", cat: "regulatory", name: "NABARD Grade A", code: "NAB", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_sebi_ga", cat: "regulatory", name: "SEBI Grade A", code: "SEBI", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_irdai", cat: "regulatory", name: "IRDAI Assistant Manager", code: "IRDAI", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_ifsca", cat: "regulatory", name: "IFSCA Grade A", code: "IFSCA", bg: "#f3e8ff", fg: "#6b21a8", visible: true },
        { id: "ex_nhb", cat: "regulatory", name: "NHB Assistant Manager", code: "NHB", bg: "#ffedd5", fg: "#c2410c", visible: true },
        { id: "ex_pfrda", cat: "regulatory", name: "PFRDA Grade A", code: "PFRDA", bg: "#e0e7ff", fg: "#3730a3", visible: true },
        { id: "ex_upsc_cse", cat: "upsc", name: "UPSC CSE", code: "UPSC", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_upsc_epfo", cat: "upsc", name: "UPSC EPFO", code: "EPFO", bg: "#dbeafe", fg: "#1e40af", visible: true },
        { id: "ex_cat", cat: "mba", name: "CAT", code: "CAT", bg: "#ffedd5", fg: "#c2410c", visible: true },
        { id: "ex_xat", cat: "mba", name: "XAT", code: "XAT", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_nmat", cat: "mba", name: "NMAT", code: "NMAT", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_snap", cat: "mba", name: "SNAP", code: "SNAP", bg: "#e0e7ff", fg: "#3730a3", visible: true },
        { id: "ex_cmat", cat: "mba", name: "CMAT", code: "CMAT", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_rrb_d", cat: "railway", name: "Railway Group D", code: "RRB", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_rrb_je", cat: "railway", name: "Railway RRB JE", code: "RRB", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_rrb_alp", cat: "railway", name: "Railways RRB ALP", code: "RRB", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_rrb_ntpc", cat: "railway", name: "Railways RRB NTPC", code: "RRB", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_rpf_si", cat: "railway", name: "Railways RPF SI", code: "RPF", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_rpf_c", cat: "railway", name: "Railways RPF Constable", code: "RPF", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_rrb_sc", cat: "railway", name: "RRB Section Controller", code: "RRB", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_rrb_tech", cat: "railway", name: "Railway RRB Technician", code: "RRB", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_ugc", cat: "teaching", name: "UGC NET", code: "UGC", bg: "#fce7f3", fg: "#be185d", visible: true },
        { id: "ex_ctet", cat: "teaching", name: "CTET", code: "CTET", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_afcat", cat: "defence", name: "AFCAT", code: "IAF", bg: "#dbeafe", fg: "#0284c7", visible: true },
        { id: "ex_cds", cat: "defence", name: "UPSC CDS Exam", code: "CDS", bg: "#f1f5f9", fg: "#1e293b", visible: true },
        { id: "ex_agniveer", cat: "defence", name: "Agniveer Recruitment", code: "ARMY", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_army_ag", cat: "defence", name: "Indian Army Agniveer", code: "ARMY", bg: "#dcfce7", fg: "#15803d", visible: true }
    ],
    founderProfile: {
        name: "Kumar Rustam",
        role: "Founder & CEO, PYPTEST",
        imageUrl: ""
    }
};

async function loadMasterConfig() {
    try {
        const res = await fetch('/api/settings');
        if (res.ok) {
            const cloudData = await res.json();
            if (cloudData && cloudData.categories) return cloudData;
        }
    } catch (e) {}
    const local = localStorage.getItem('pyptest_saved_config');
    return local ? JSON.parse(local) : defaultSiteConfig;
}
