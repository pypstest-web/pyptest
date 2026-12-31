/* PYPTEST - Master Data with Authentic Outline SVG Icons & Individual Visible/Invisible Controls */

const svgIcons = {
    book: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    radio: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>',
    fileText: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    notebook: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    target: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    helpCircle: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    checkSquare: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    trendingUp: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    landmark: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
    bookmark: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    alertTriangle: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    messageSquare: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    newspaper: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    key: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
    gift: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    trophy: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>'
};

const defaultSiteConfig = {
    headerControls: {
        loginButton: { label: "Login / Signup बटन", visible: true },
        installButton: { label: "Install App बटन", visible: true },
        searchBar: { label: "सर्च बार (Search Box)", visible: true }
    },
    sections: {
        chooseExam: { label: "Choose Your Exam सेक्शन", visible: true },
        newTestSeries: { label: "New Test Series for you सेक्शन", visible: true },
        founderVision: { label: "Multi-Page Founder Note (Kumar Rustam)", visible: true },
        faqSection: { label: "FAQ (सवाल-जवाब) सेक्शन", visible: true }
    },
    sidebarMenu: [
        { id: "m_ts", label: "Test Series", iconKey: "book", badge: "", visible: true },
        { id: "m_live", label: "Live Tests & Quizzes", iconKey: "radio", badge: "FREE", visible: true },
        { id: "m_pyp", label: "Previous Year Papers", iconKey: "fileText", badge: "", visible: true },
        { id: "m_notes", label: "Study Notes", iconKey: "notebook", badge: "NEW", visible: true },
        { id: "m_prac", label: "Practice", iconKey: "target", badge: "", visible: true },
        { id: "m_quiz", label: "Free Quizzes", iconKey: "helpCircle", badge: "NEW", visible: true },
        { id: "m_att", label: "Attempted Tests", iconKey: "checkSquare", badge: "", visible: true },
        { id: "m_rank", label: "Rank Predictor", iconKey: "trendingUp", badge: "NEW", visible: true },
        { id: "m_exam", label: "Exams", iconKey: "landmark", badge: "", visible: true },
        { id: "m_save", label: "Saved Questions", iconKey: "bookmark", badge: "", visible: true },
        { id: "m_rep", label: "Reported Questions", iconKey: "alertTriangle", badge: "", visible: true },
        { id: "m_doubt", label: "Doubts", iconKey: "messageSquare", badge: "", visible: true },
        { id: "m_gk", label: "GK & Current Affairs", iconKey: "newspaper", badge: "", visible: true },
        { id: "m_act", label: "Activate Products", iconKey: "key", badge: "", visible: true },
        { id: "m_ref", label: "Refer & Earn", iconKey: "gift", badge: "", visible: true },
        { id: "m_sel", label: "Our Selections", iconKey: "trophy", badge: "", visible: true }
    ],
    categories: [
        { id: "bihar", name: "Bihar & BPSC", visible: true },
        { id: "banking", name: "Banking & Insurance", visible: true },
        { id: "ssc", name: "SSC Exams", visible: true },
        { id: "regulatory", name: "Regulatory", visible: true },
        { id: "upsc", name: "UPSC & State PCS", visible: true },
        { id: "mba", name: "MBA Exams", visible: true },
        { id: "railway", name: "Railway Exams", visible: true },
        { id: "teaching", name: "Teaching Exams", visible: true },
        { id: "defence", name: "Defence Exams", visible: true }
    ],
    exams: [
        { id: "ex_bpsc", cat: "bihar", name: "BPSC PCS", code: "BPSC", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_daroga", cat: "bihar", name: "Bihar Daroga (SI)", code: "BPSSC", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_bssc_int", cat: "bihar", name: "BSSC Inter Level", code: "BSSC", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_bpsc_tre", cat: "bihar", name: "BPSC TRE (1.0 - 4.0)", code: "TRE", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_bp_const", cat: "bihar", name: "Bihar Police Constable", code: "CSBC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_bssc_cgl", cat: "bihar", name: "BSSC CGL", code: "BSSC", bg: "#dcfce7", fg: "#166534", visible: true },
        { id: "ex_phc", cat: "bihar", name: "Patna High Court", code: "PHC", bg: "#f1f5f9", fg: "#334155", visible: true },
        { id: "ex_stet", cat: "bihar", name: "Bihar STET / BTET", code: "STET", bg: "#e0f2fe", fg: "#1e40af", visible: true },

        { id: "ex_sbi_po", cat: "banking", name: "SBI PO", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_sbi_clk", cat: "banking", name: "SBI Clerk", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_ibps_rrb_c", cat: "banking", name: "IBPS RRB Clerk", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_ibps_rrb_p", cat: "banking", name: "IBPS RRB PO", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_ibps_po", cat: "banking", name: "IBPS PO", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_ibps_clk", cat: "banking", name: "IBPS Clerk", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_nicl_ao", cat: "banking", name: "NICL AO", code: "NICL", bg: "#d1fae5", fg: "#047857", visible: true },

        { id: "ex_nicl_asst", cat: "banking", name: "NICL Assistant", code: "NICL", bg: "#d1fae5", fg: "#047857", visible: true },
        { id: "ex_niacl_ao", cat: "banking", name: "NIACL AO", code: "NIACL", bg: "#dbeafe", fg: "#1d4ed8", visible: true },
        { id: "ex_niacl_asst", cat: "banking", name: "NIACL Assistant", code: "NIACL", bg: "#dbeafe", fg: "#1d4ed8", visible: true },
        { id: "ex_ibps_so_it", cat: "banking", name: "IBPS SO IT", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_ibps_so_m", cat: "banking", name: "IBPS SO Marketing", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_ibps_so", cat: "banking", name: "IBPS SO", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_ibps_afo", cat: "banking", name: "IBPS AFO", code: "IBPS", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_lic_aao", cat: "banking", name: "LIC AAO", code: "LIC", bg: "#fef9c3", fg: "#1e3a8a", visible: true },
        { id: "ex_lic_so", cat: "banking", name: "LIC AAO SO/ AE Specialist", code: "LIC", bg: "#fef9c3", fg: "#1e3a8a", visible: true },
        { id: "ex_lic_ado", cat: "banking", name: "LIC ADO", code: "LIC", bg: "#fef9c3", fg: "#1e3a8a", visible: true },
        { id: "ex_lic_asst", cat: "banking", name: "LIC Assistant Exam", code: "LIC", bg: "#fef9c3", fg: "#1e3a8a", visible: true },
        { id: "ex_lic_hfl", cat: "banking", name: "LIC HFL", code: "LIC HFL", bg: "#fef9c3", fg: "#1e3a8a", visible: true },
        { id: "ex_rbi_asst", cat: "banking", name: "RBI Assistant", code: "RBI", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_bob_lbo", cat: "banking", name: "BoB LBO", code: "BOB", bg: "#ffedd5", fg: "#c2410c", visible: true },
        { id: "ex_sbi_app", cat: "banking", name: "SBI Apprentice", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_bom", cat: "banking", name: "Bank of MH Manipal", code: "BOM", bg: "#e0f2fe", fg: "#0284c7", visible: true },
        { id: "ex_canara", cat: "banking", name: "Canara Bank PO", code: "CANARA", bg: "#fef9c3", fg: "#0369a1", visible: true },
        { id: "ex_ecgc", cat: "banking", name: "ECGC PO", code: "ECGC", bg: "#dbeafe", fg: "#1d4ed8", visible: true },
        { id: "ex_esic_sso", cat: "banking", name: "ESIC SSO", code: "ESIC", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_esic_udc", cat: "banking", name: "ESIC UDC", code: "ESIC", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_ippb", cat: "banking", name: "IPPB Officer", code: "IPPB", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_nb_clk", cat: "banking", name: "Nainital Bank Clerk", code: "NB", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_nb_po", cat: "banking", name: "Nainital Bank PO", code: "NB", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_nhb", cat: "banking", name: "NHB Assistant Manager", code: "NHB", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_oicl", cat: "banking", name: "OICL AO", code: "OICL", bg: "#e0e7ff", fg: "#3730a3", visible: true },
        { id: "ex_pnb_it", cat: "banking", name: "PNB IT Officer", code: "PNB", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_cwc", cat: "banking", name: "Central Warehousing Corp", code: "CWC", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_epfo_asst", cat: "banking", name: "EPFO Assistant", code: "EPFO", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_fci_mgr", cat: "banking", name: "FCI Manager", code: "FCI", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_fci", cat: "banking", name: "Food Corporation of India", code: "FCI", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_sbi_cbo", cat: "banking", name: "SBI CBO", code: "SBI", bg: "#1e3a8a", fg: "#ffffff", visible: true },
        { id: "ex_esic_steno", cat: "banking", name: "ESIC Stenographer", code: "ESIC", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_esic_mts", cat: "banking", name: "ESIC MTS", code: "ESIC", bg: "#fee2e2", fg: "#b91c1c", visible: true },
        { id: "ex_boi", cat: "banking", name: "BOI Credit Officer", code: "BOI", bg: "#e0f2fe", fg: "#0284c7", visible: true },
        { id: "ex_pnb_so", cat: "banking", name: "PNB SO Credit Officer", code: "PNB", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_epfo_ssa", cat: "banking", name: "EPFO SSA", code: "EPFO", bg: "#e0e7ff", fg: "#1e3a8a", visible: true },
        { id: "ex_ssc_cgl", cat: "ssc", name: "SSC CGL", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ssc_chsl", cat: "ssc", name: "SSC CHSL", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_dp_const", cat: "ssc", name: "Delhi Police Constable", code: "DP", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_dp_hc", cat: "ssc", name: "Delhi Police Head Constable", code: "DP", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_dp_drv", cat: "ssc", name: "Delhi Police Driver", code: "DP", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_ssc_cpo", cat: "ssc", name: "SSC CPO", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ssc_gd", cat: "ssc", name: "SSC GD Constable", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ssc_mts", cat: "ssc", name: "SSC MTS", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ssc_steno", cat: "ssc", name: "SSC Stenographer", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ssc_sel", cat: "ssc", name: "SSC Selection Post", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ib_acio", cat: "ssc", name: "IB ACIO", code: "IB", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_ssc_jso", cat: "ssc", name: "SSC JSO", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ssc_jht", cat: "ssc", name: "SSC JHT", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ssc_sa", cat: "ssc", name: "SSC Scientific Assistant", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_ib_sa", cat: "ssc", name: "IB Security Assistant & MTS", code: "IB", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_ssc_je", cat: "ssc", name: "SSC JE", code: "SSC", bg: "#fee2e2", fg: "#991b1b", visible: true },
        { id: "ex_rbi_b", cat: "regulatory", name: "RBI Grade B", code: "RBI", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_nabard", cat: "regulatory", name: "NABARD Grade A & B", code: "NABARD", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_sebi", cat: "regulatory", name: "SEBI Grade A", code: "SEBI", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_sidbi", cat: "regulatory", name: "SIDBI", code: "SIDBI", bg: "#d1fae5", fg: "#047857", visible: true },
        { id: "ex_ifsca", cat: "regulatory", name: "IFSCA Grade A", code: "IFSCA", bg: "#f1f5f9", fg: "#1e293b", visible: true },
        { id: "ex_irdai", cat: "regulatory", name: "IRDAI Assistant Manager", code: "IRDAI", bg: "#dbeafe", fg: "#1d4ed8", visible: true },
        { id: "ex_rbi_depr", cat: "regulatory", name: "RBI Grade B DEPR", code: "RBI", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_nabard_it", cat: "regulatory", name: "NABARD Grade A IT Officer", code: "NABARD", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_pfrda", cat: "regulatory", name: "PFRDA Grade A", code: "PFRDA", bg: "#e0f2fe", fg: "#0369a1", visible: true },
        { id: "ex_fssai", cat: "regulatory", name: "FSSAI Recruitment Exam", code: "FSSAI", bg: "#f1f5f9", fg: "#334155", visible: true },
        { id: "ex_nps", cat: "regulatory", name: "NPS Grade A", code: "NPS", bg: "#fef3c7", fg: "#b45309", visible: true },
        { id: "ex_upsc_cse", cat: "upsc", name: "UPSC CSE", code: "UPSC", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_upsc_epfo", cat: "upsc", name: "UPSC EPFO EO", code: "EPFO", bg: "#dbeafe", fg: "#1e40af", visible: true },
        { id: "ex_uppsc", cat: "upsc", name: "UPPSC PCS", code: "UPPSC", bg: "#f1f5f9", fg: "#1e293b", visible: true },
        { id: "ex_bpsc_u", cat: "upsc", name: "BPSC PCS", code: "BPSC", bg: "#dbeafe", fg: "#1d4ed8", visible: true },
        { id: "ex_kas", cat: "upsc", name: "KAS", code: "KAS", bg: "#fef9c3", fg: "#854d0e", visible: true },
        { id: "ex_tnpsc2", cat: "upsc", name: "TNPSC Group 2", code: "TNPSC", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_tnpsc4", cat: "upsc", name: "TNPSC Group 4", code: "TNPSC", bg: "#dcfce7", fg: "#15803d", visible: true },
        { id: "ex_apfc", cat: "upsc", name: "UPSC EPFO APFC", code: "EPFO", bg: "#dbeafe", fg: "#1e40af", visible: true },
        { id: "ex_cat", cat: "mba", name: "CAT", code: "IIM", bg: "#e0e7ff", fg: "#3730a3", visible: true },
        { id: "ex_iift", cat: "mba", name: "IIFT", code: "IIFT", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_mhcet", cat: "mba", name: "MHCET", code: "CET", bg: "#d1fae5", fg: "#047857", visible: true },
        { id: "ex_nmat", cat: "mba", name: "NMAT", code: "NMAT", bg: "#f1f5f9", fg: "#0f172a", visible: true },
        { id: "ex_snap", cat: "mba", name: "SNAP", code: "SNAP", bg: "#fee2e2", fg: "#dc2626", visible: true },
        { id: "ex_xat", cat: "mba", name: "XAT", code: "XAT", bg: "#dbeafe", fg: "#1e3a8a", visible: true },
        { id: "ex_tiss", cat: "mba", name: "TISSNET Exam", code: "TISS", bg: "#dcfce7", fg: "#15803d", visible: true },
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
        imageUrl: "",
        pages: [
            {
                title: "Founder's Note • Page 1",
                body: "गाँव और छोटे शहरों में सपने हमेशा संसाधनों से बड़े होते हैं। न सही मार्गदर्शन, न महंगी कोचिंग—बस एक ही विश्वास कि अगर सही दिशा और असली प्रश्न पत्र मिल जाएं, तो हर विद्यार्थी सफलता पा सकता है।<br><br><strong>PYPTEST</strong> की शुरुआत इसी उद्देश्य से हुई है कि भारत के हर छात्र को बिना किसी आर्थिक बाधा के सर्वोत्तम Previous Year Papers और Mock Tests मिल सकें।"
            },
            {
                title: "Our Mission • Page 2",
                body: "सिर्फ़ एक वेबसाइट बनाने से बढ़कर, हम उन लाखों अभ्यर्थियों के लिए एक स्पष्ट रास्ता बना रहे हैं जो दिन-रात मेहनत करते हैं लेकिन यह नहीं समझ पाते कि परीक्षा का असली पैटर्न क्या है।<br><br>हर प्रश्न पत्र की सटीक हिंदी और अंग्रेजी व्याख्या के साथ, <strong>PYPTEST</strong> हर उस छात्र के साथ खड़ा है जो कहता है—<em>'मैं तैयार हूँ, बस सही रास्ता दिखा दो।'</em>"
            }
        ]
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
