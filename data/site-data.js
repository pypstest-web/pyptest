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
];
