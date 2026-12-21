const translations = {
    en: {
        tutorial_pack_title: "Try Gradaly Step by Step — Practice Exam Pack (20 Copies)",
        tutorial_pack_desc: "Download a ready-to-use blank exam (Geometry & Reasoning, 4 questions / 20 pts), 20 handwritten student copies, roster CSV, and answer key to practice every step yourself.",
        tutorial_pack_btn: "Download Tutorial Pack (.zip)",
        nav_home: "Home",
        nav_exam_mode: "Exam Mode",
        nav_practice_mode: "Practice QR",
        nav_manual: "User Manual",
        nav_download: "Download App",
        hero_version_badge: "Latest release available:",
        hero_2in1_pill: "2-in-1 Desktop Application",
        hero_byok_pill: "Your Own AI Provider (BYOK) · 0% AI Markup",
        cta_version_info: "Current release:",
        hero_title1: "Grade Smarter, Not Harder.",
        hero_title2: "One 2-in-1 App for Written Exams & Autonomous Student Practice.",
        hero_subtitle: "Design a rigorous, fine-grained evaluation rubric once and use Gradaly's two complementary workflows: (1) Exam Mode for teachers to evaluate scanned student booklets (100% human, AI-assisted, or team grading), and (2) Practice QR Mode for students to self-assess their handwritten paper exercises autonomously on smartphone.",
        download_mac: "Download for macOS",
        see_how: "See how it works",

        // 2-in-1 Product Overview Cards
        two_products_kicker: "2-in-1 Architecture • Two Distinct Workflows",
        two_products_title: "One Application, Two Complementary Pedagogical Tools",
        prod1_badge: "Product 1 • Written Exams",
        prod1_actor: "Used by the Teacher",
        prod1_title: "Exam Mode (Cohort Grading)",
        prod1_desc: "For midterms, finals, and written assessments where the teacher evaluates scanned student papers with full rubric precision:",
        prod1_b1: "Import student roster (CSV), split bulk scans & match identities 100% offline via local OCR.",
        prod1_b2: "Grade in 100% Human Mode (keyboard shortcuts), with Multimodal AI Pre-Grading (-50% Batch), or in a Team.",
        prod1_b3: "Return rich individual feedback via Moodle CSV (with embedded copy link), Multi-Sheet Excel, Annotated PDFs, or the Encrypted Consultation Portal.",
        prod1_cta: "Explore Exam Mode",
        prod1_demo_btn: "Live Copy Demo",
        prod1_manual_btn: "Read Exam Manual",
        prod1_section_kicker: "Product 1 • Exam Mode (By the Teacher)",

        prod2_badge: "Product 2 • Autonomous QR Training",
        prod2_actor: "Used by the Student (Zero Key on Portal)",
        prod2_title: "Practice & Self-Assessment QR Mode",
        prod2_desc: "For problem sets, tutorials, and self-paced worksheets where students practice autonomously on paper:",
        prod2_b1: "Stamp QR codes onto your PDF exercise sheet (for the whole sheet or inside each question box).",
        prod2_b2: "Students solve on paper, scan the QR code with their smartphone, and snap a photo of their handwritten work.",
        prod2_b3: "Instant formative AI feedback & progressive Reference Solution unlock — zero API key required on portal.gradaly.io (or optional personal Gemini key).",
        prod2_cta: "Explore Practice QR Mode",
        prod2_demo_btn: "Live QR Demo & PDF",
        prod2_manual_btn: "Read Practice QR Manual",

        // Dual-Mode Carousel Tabs
        carousel_tab_exam: "1. Preview Exam Mode (Teacher • 7 screens)",
        carousel_tab_practice: "2. Preview Practice QR Mode (Student • 4 screens)",

        ui_modes_kicker: "New in v7.0 · Two Interface Modes",
        ui_modes_title: "Effortless for beginners, powerful for experts",
        ui_modes_subtitle: "Start in Simple Mode with zero clutter and switch to Advanced Mode anytime in one click — both modes use the exact same workflow order and share your projects seamlessly.",
        ui_mode_simple_badge: "Simple Mode",
        ui_mode_simple_tag: "Default for new users",
        ui_mode_simple_title: "Guided, distraction-free exam grading",
        ui_mode_simple_desc: "A numbered 7-step bar (Rubric → Copies → Students → Matching → Grading → Summary → Publication) showing both icons and labels, plus a free discovery AI trial with no API key required.",
        ui_mode_simple_b1: "3-step visual Question Wizard & interactive file checklist",
        ui_mode_simple_b2: "Essential exports highlighted: Excel, Moodle, Annotated PDFs & Web Portal",
        ui_mode_simple_b3: "Free built-in AI discovery trial (2 rubric designs + 2 graded copies)",
        ui_mode_adv_badge: "Advanced Mode",
        ui_mode_adv_tag: "1-click switch anytime",
        ui_mode_adv_title: "Full toolkit on a compact single-row bar",
        ui_mode_adv_desc: "Unlocks every power-user feature while keeping the workspace spacious with compact icon-only tabs (with tooltips) matching the exact same order you learned in Simple Mode.",
        ui_mode_adv_b1: "Quick AI favorites switcher, flexible 4-column grading & Practice QR mode",
        ui_mode_adv_b2: "Configurable AI image resolution (72 / 144 / 216 DPI) & Query Inspector",
        ui_mode_adv_b3: "Self-hosted HTML/ZIP exports, multi-model benchmarks & team merge",

        phil_title: "Our Philosophy",
        phil_text: "Repetitive grading is exhausting and adds little pedagogical value. Teachers spend countless hours tallying marks instead of exercising pedagogical judgment. Gradaly shifts your time and expertise to where they truly matter: designing a rigorous, fine-grained evaluation rubric so every student receives fair, thorough, and genuinely formative conceptual feedback — whether on official written exams or autonomous QR practice worksheets.",
        
        adv_title: "Why choose Gradaly?",
        adv_pedagogy_title: "Pedagogical Focus & Rubric Design",
        adv_pedagogy_text: "Invest your expertise in designing nuanced, high-standard evaluation rubrics instead of doing repetitive manual grading. AI systematically applies your criteria to every single copy.",
        adv_flex_title: "Dynamic Recalculation & Simulation",
        adv_flex_text: "Adjust a rubric weighting, tweak criteria, or change the base points: instantly observe the impact across the entire cohort — and run Multi-Model Benchmark & Regression Suites to compare AI models side-by-side against human-validated copies.",
        adv_control_title: "You Have the Final Say",
        adv_control_text: "Gradaly is an assistant, not a replacement. The teacher retains full, sovereign control: validate, adjust criteria, or overwrite feedback with a single click.",
        adv_privacy_title: "Total Privacy & Zero Cloud",
        adv_privacy_text: "A student's name never leaves your computer. The CSV student roster, header inspection, and copy matching run 100% offline locally. Only cropped, anonymous answer snippets are analyzed by the AI.",
        adv1_title: "Native Desktop Experience",
        adv1_text: "Ultra-fast, lightweight, and responsive. Operates directly on your machine (macOS, Windows, Linux) with high-performance PDF rendering and zero browser lag.",
        adv_cost_title: "Your Own AI Provider (BYOK) — 0% Markup",
        adv_cost_text: "BYOK (\"Bring Your Own Key\") works just like an unlocked smartphone where you choose your own carrier: Gradaly is the software, and you plug in your own AI provider (Google Gemini, OpenAI, Anthropic Claude, OpenRouter, or any OpenAI-compatible server). Unlike cloud grading SaaS platforms with expensive monthly subscriptions, you choose which AI you want and Gradaly takes 0% markup on your AI usage (~$5–$7 for 400 exams in batch mode), with zero vendor lock-in.",

        // Exam Carousel slides (7 slides)
        carousel_slide1_badge: "Exam Mode • Step 1: Rubric & Canvas",
        carousel_slide1_title: "Load Blank Exam PDF & Guided 3-Step Question Wizard",
        carousel_slide1_desc: "Import your blank exam master sheet and use the interactive checklist. Pick single-box or split question/answer layouts visually, then frame each question with color-coded guides.",
        
        carousel_slide2_badge: "Exam Mode • Step 2: Questions & Rubric",
        carousel_slide2_title: "Frame Zones, Criteria & AI Rubric Assistant",
        carousel_slide2_desc: "Draw bounding boxes over answer areas and co-design fine-grained criteria (+0.5 pt, +1 pt...) with our interactive AI Rubric Assistant and Reference Solution.",
        
        carousel_slide3_badge: "Exam Mode • Step 3: Student Roster",
        carousel_slide3_title: "Import Official Class Roster (CSV)",
        carousel_slide3_desc: "Load your enrolled students list (matricule IDs, names, emails, groups). All student records remain 100% confidential and local on your computer.",
        
        carousel_slide4_badge: "Exam Mode • Step 4: ID Box & Offline OCR Matching",
        carousel_slide4_title: "Frame the Student ID Zone & Match Copies 100% Offline",
        carousel_slide4_desc: "As Step 1 of matching, draw the header box (name, student ID) on the canvas. Local offline OCR then extracts handwritten names and IDs to link each copy automatically — zero cloud transfer.",
        
        carousel_slide5_badge: "Exam Mode • Step 5: Grading Console",
        carousel_slide5_title: "100% Human, High-Res AI Pre-Grading, or Hybrid",
        carousel_slide5_desc: "Grade manually at keyboard speed, or run AI pre-grading (144 DPI default, up to 216 DPI for fine math formulas) with Gemini, OpenAI, Claude, OpenRouter, or Ollama — plus a free discovery AI trial with no API key required.",
        
        carousel_slide6_badge: "Exam Mode • Step 6: Statistics & Insights",
        carousel_slide6_title: "Mean, Median, Spread & Clear Histograms",
        carousel_slide6_desc: "Review cohort score distributions, question performance, criterion success rates, and bracketed histograms [a, b[. Simulate rubric changes in real time.",
        
        carousel_slide7_badge: "Exam Mode • Step 7: Restitution",
        carousel_slide7_title: "Export to Moodle, Excel, Annotated PDFs, Web Portal or QR Slips",
        carousel_slide7_desc: "Export official Excel gradebooks, Moodle CSVs (Gradebook or Assignment worksheet with embedded consultation links), annotated student PDFs, or publish encrypted copies to the Student Web Portal.",

        carousel_slide10_badge: "Exam Mode • Step 8: Archives & Comparison (Gradaly Pro)",
        carousel_slide10_title: "Archive Gradings, Restore Safely & Compare Two Runs Side-by-Side (PRO)",
        carousel_slide10_desc: "Exclusive to Gradaly Pro: save lightweight snapshots of your rubrics and gradings without duplicating PDFs, restore any version with automatic backup, and compare human vs. AI or two AI models with Pearson r, Spearman ρ, Cohen's κ, scatter plots, difference histograms, and standalone HTML reports.",

        // Practice Carousel slides (4 slides)
        carousel_p1_badge: "Practice QR Mode • Step 1: Worksheet & Criteria",
        carousel_p1_title: "Import Exercise PDF, Reference Solution & Formative Rubric",
        carousel_p1_desc: "In a streamlined 3-tab interface (no student roster or copies needed), frame your exercises, load your Reference Solution (Solutionnaire), and build formative criteria.",

        carousel_slide8_badge: "Practice QR Mode • Step 2: QR Worksheet",
        carousel_slide8_title: "Position QR Codes & Print the Self-Assessment Worksheet",
        carousel_slide8_desc: "Position a general QR code and per-question QR codes directly on your blank PDF worksheet. Export a ready-to-print vector PDF for your students.",

        carousel_p3_badge: "Practice QR Mode • Step 3: Website Publication (Gradaly Pro)",
        carousel_p3_title: "Publish the Student Practice Website (Gradaly Pro)",
        carousel_p3_desc: "While the Free version lets you create your project and design your QR PDF, Gradaly Pro unlocks the publication of the encrypted Student Practice Website (hosted on portal.gradaly.io or exported as a standalone .zip).",

        carousel_slide9_badge: "Practice QR Mode • Step 4: Student Smartphone",
        carousel_slide9_title: "Student Smartphone Self-Assessment (Zero API Key Setup)",
        carousel_slide9_desc: "Students scan the QR code, photograph their handwritten work on paper, and receive instant formative feedback and solution unlocking (via the built-in Gradaly AI relay or an optional personal Gemini key).",

        // Product 1 Section: Exam Mode
        guide_title: "Exam Mode: Cohort Evaluation by the Teacher",
        guide_subtitle: "Built for written exams, midterms, and in-class assessments: grade 100% manually at keyboard speed, leverage Multimodal AI pre-grading, or collaborate across teaching teams while delivering clear, individualized feedback to every student.",

        guide_step2_tag: "Canvas & Offline OCR Zone",
        guide_step2_title: "Import Blank Exam PDF & Student ID Box",
        guide_step2_item1_desc: "Import the blank exam PDF used as the geometric reference for all student copies.",
        guide_step2_item2_desc: "Frame the header box where students write their name and matricule ID for 100% offline OCR matching.",

        guide_step3_tag: "Rubric & Solutionnaire",
        guide_step3_title: "Question Zones, Criteria & AI Rubric Assistant",
        guide_step3_item2_desc: "Define additive or diminutive rubrics with mutually exclusive OR criteria groups (partial vs. full credit or malus tiers), Render / Edit KaTeX preview, Reference Solution verification (⭐ Solutionnaire), and dynamic cohort score recalculation.",
        guide_step3_item3_desc: "Co-design or refine criteria interactively in chat mode with the AI Rubric Assistant — even by pasting screenshots of real student answers.",

        guide_step5_tag: "100% Local Privacy",
        guide_step5_title: "Student Roster (CSV), PDF Splitting & Offline OCR",
        guide_step4_item1_desc: "Import your enrolled student list (IDs, names, emails, groups) from CSV/Excel, slice bulk scanner PDFs into individual booklets, optimize heavy >220 DPI scans to 200 DPI, and audit scan integrity (swapped, 180° upside-down, or missing pages) with 1-click repair.",
        guide_step5_item2_desc: "Built-in handwriting OCR reads student headers 100% offline on your machine to pair each copy with its student—no cloud required.",

        guide_step6_tag: "100% Human or AI-Assisted",
        guide_step6_title: "3-Pane Grading Console & Batch Flex Mode (-50%)",
        guide_step6_item1_desc: "Grade 100% manually with full 2D keyboard navigation (↑/↓ copies, ←/→ questions, 1–9 criteria, V validate, ? cheat sheet), or launch Multimodal AI Pre-Grading in Standard parallel mode or 50%-discounted Asynchronous Batch mode with anomaly detection.",
        guide_step6_item3_desc: "Review AI justifications, edit Markdown + KaTeX feedback, and validate every grade with a single click.",

        collab_banner_badge: "Team Grading (Gradaly Pro)",
        collab_banner_title: "Collaborative Share & Selective Per-Question Merge",
        collab_banner_desc: "Co-grade exams with colleagues or TAs via .gradaly archives or AES-256-GCM encrypted Cloud links (optionally including grading archives), and merge rubrics or gradings question-by-question with automatic backups.",

        snapshots_banner_badge: "Archives & Comparison • Gradaly Pro",
        snapshots_banner_title: "Grading Archives, Safe Restore & Pairwise Comparison",
        snapshots_banner_desc: "Designed to compare one or more AI models against each other (e.g. Gemini vs. OpenAI vs. Claude) or to benchmark a manual teacher grading against an AI grading: save lightweight named snapshots without duplicating PDFs, restore any version safely with automatic backup, and analyze Pearson r, Spearman ρ, MAE, bias, per-criterion Cohen's κ, interactive charts, and standalone HTML reports.",

        guide_step8_tag: "Analytics & Exports",
        guide_step8_title: "Cohort Histograms, Moodle CSV, Multi-Sheet Excel & Annotated PDFs",
        guide_step7_item2_desc: "Analyze mean, median, spread, unambiguous [a, b[ histograms, and per-criterion validation rates.",
        guide_step8_item1_desc: "Export official multi-sheet Excel gradebooks, Moodle CSV files (direct Gradebook import or Assignment grading worksheet completion with clickable online copy links), individual annotated PDFs (ZIP), or publish to the Encrypted Student Consultation Portal below.",

        // Product 2 Section: Practice & Self-Assessment QR Mode
        practice_badge: "Product 2 • Formative Self-Assessment (By the Student)",
        practice_title: "Practice QR Mode: Printable Worksheets & Smartphone Tutor",
        practice_subtitle: "Give your students unlimited paper-based training before exams — without collecting a single copy or requiring any student API key on portal.gradaly.io.",
        practice_step1_tag: "Worksheet & Solutionnaire",
        practice_step1_title: "Import Exercise PDF, Reference Solution & Criteria",
        practice_step1_desc: "In a dedicated 3-tab workspace (with no student roster or copies to manage), frame each exercise on your blank PDF, load your Reference Solution (Solutionnaire), and create formative criteria manually or with the AI Assistant.",
        practice_step2_tag: "Included in Free Version",
        practice_b1_title: "Design & Print Your PDF Worksheet with QR Codes",
        practice_b1_desc: "Place a general QR code and/or per-question QR codes (?q=Q1) directly inside each exercise box via drag-and-drop. The Free version lets you create your project and design the high-resolution printable PDF.",
        practice_step3_tag: "Gradaly Pro Feature",
        practice_b2_title: "Publish the Student Practice Website (Online or ZIP)",
        practice_b2_desc: "Configure pedagogical rules (e.g. unlock the Reference Solution only after the 1st attempt) and preview in the Simulator. With Gradaly Pro, publish the encrypted Student Practice Website in 1 click to portal.gradaly.io (60/180/365 days) or export a standalone .zip.",
        practice_step4_tag: "Built-In AI Relay or Personal Key",
        practice_b3_title: "Autonomous Student Smartphone App",
        practice_b3_desc: "Students write on paper, scan the QR code with their phone, photograph their handwritten work, and receive instant rubric feedback and solution unlocking right away (with zero API key setup on portal.gradaly.io, or an optional personal Gemini key).",
        practice_shot_qr: "1. QR Code Placement on the PDF Worksheet",
        practice_shot_publish: "2. Zero-Knowledge Publication & Pedagogical Options (Pro)",
        practice_shot_sim: "3. Built-In Student Smartphone Simulator",
        practice_demo_pill: "Interactive Live Demo (Practice QR Mode)",
        practice_demo_title: "Try a Real QR Practice Worksheet & Live Student Portal",
        practice_demo_desc: "View or download the printable PDF exercise sheet with embedded per-question QR codes, or open the live encrypted student portal directly on portal.gradaly.io.",
        practice_demo_step1_label: "1. Printable Exercise Worksheet with Embedded QR Codes (PDF)",
        practice_btn_pdf_fr: "View Printable PDF with QR Codes (Demo FR)",
        practice_btn_pdf_en: "View Printable PDF with QR Codes (Demo EN)",
        practice_demo_step2_label: "2. Live Encrypted Student Self-Assessment Portal (portal.gradaly.io)",
        practice_btn_portal_fr: "Open Live Student Practice Portal (Demo FR)",
        practice_btn_portal_en: "Open Live Student Practice Portal (Demo EN)",
        practice_demo_note: "Tip: you can scan any QR code on the PDF worksheet with your smartphone camera to jump straight to that exercise (?q=Q1, ?q=Q2...), or test it right here in your browser (no API key required on portal.gradaly.io!).",

        // Side-by-Side Comparison Table
        comp_kicker: "At a Glance",
        comp_title: "Summary Comparison: Exam Mode vs. Practice QR Mode",
        comp_col0: "Dimension",
        comp_col1: "Product 1: Exam Mode (Teacher)",
        comp_col2: "Product 2: Practice QR Mode (Student)",
        comp_r1_label: "Pedagogical Goal",
        comp_r1_exam: "Written exams, midterms, and in-class assessments (graded by the teacher)",
        comp_r1_prac: "Autonomous student training on paper at home or in tutorials (problem sets, worksheets)",
        comp_r2_label: "Who performs the evaluation?",
        comp_r2_exam: "The teacher (100% manually, with AI pre-grading, or in a teaching team)",
        comp_r2_prac: "The student autonomously on their smartphone by photographing their paper work",
        comp_r3_label: "Student Roster & Copies",
        comp_r3_exam: "CSV roster import + bulk PDF scan splitting + 100% offline OCR matching",
        comp_r3_prac: "Zero student roster, zero copies collected by the teacher",
        comp_r4_label: "AI API Key",
        comp_r4_exam: "Optional (100% human mode available) or Teacher API key (with built-in local token ledger & custom $/1M pricing)",
        comp_r4_prac: "Zero API key required on portal.gradaly.io (built-in Gradaly AI relay) or optional personal student Gemini key",
        comp_r5_label: "Free vs. Gradaly Pro",
        comp_r5_exam: "Free: full grading + 1-copy export preview • Pro: full-cohort Moodle CSV, Excel, annotated PDFs, Exam Web Portal & Team Merge",
        comp_r5_prac: "Free: project creation & printable QR PDF design • Pro: publication of the Student Practice Website (online or .zip)",

        // Student Portal Subsection inside Exam Mode
        portal_badge: "Exam Mode Restitution • Gradaly Pro",
        portal_title: "Zero-Knowledge Exam Consultation Portal",
        portal_subtitle: "Return 200 graded exam copies in minutes without paper handling: publish AES-256 client-encrypted copies online, send automated magic-link emails, export grades + personal consultation links to Moodle, or print cut-out individual QR slips.",
        portal_shot_web: "1. Client-Side Decrypted Exam Copy Viewer",
        portal_shot_mail: "2. Automated Email with Personal Magic Link",
        portal_shot_qr: "3. Printable Cut-Out QR Slips (No Email Needed)",
        portal_demo_pill: "Interactive Live Demo (Exam Mode)",
        portal_demo_title: "Experience What Your Students See After an Exam",
        portal_demo_desc: "Click the graded demo copy below to open the live student consultation viewer (client-side AES-256 decryption in your browser).",
        portal_btn_demo_fr: "Open Graded Copy Demo (Emma Dubois — 19.8 / 20)",
        portal_btn_demo_en: "Open Graded Copy Demo (Emma Dubois — 19.8 / 20)",
        portal_demo_note: "The demo copy is decrypted 100% locally in your browser using the Web Crypto API. No data is sent over the wire.",

        // Download & Gatekeeper
        download_windows: "Download for Windows",
        download_linux: "Download for Linux",
        download_rpm: "Download .rpm",
        download_deb: "Download .deb",
        download_appimage: "Download .AppImage",
        download_sub: "Universal (Apple Silicon M1-M4 & Intel)",
        download_sub_mac: "Apple Silicon (M1-M4) & Intel",
        download_sub_windows: "Windows 10, 11 (64-bit)",
        download_sub_linux: "Fedora, Ubuntu, Debian, Arch / Omarchy, RHEL",
        macos_req: "Requires macOS 11.0 or later (Universal)",
        windows_req: "Requires Windows 10/11 (64-bit)",
        linux_req: "Built on Ubuntu 22.04 LTS (glibc 2.35+) • Tested on Fedora, Ubuntu & Arch/Omarchy",
        windows_badge: "64-bit Installer (.exe)",
        apple_notarized_badge: "Official Apple Developer Signed & Notarized",
        linux_fedora_badge: "Fedora 38+ (.rpm)",
        linux_ubuntu_badge: "Ubuntu / Debian (.deb)",
        gatekeeper_btn: "Installation & Compatibility instructions (macOS, Windows, Fedora, Ubuntu, Arch/Omarchy)",
        gatekeeper_title: "OS Compatibility & Installation Guide",
        gatekeeper_desc: "Installation guidelines and system requirements for each supported operating system:",
        install_mac_title: "macOS (Apple Silicon & Intel)",
        install_mac_text: "Gradaly is officially signed with an Apple Developer ID and notarized by Apple. Open the downloaded .dmg and drag Gradaly to your Applications folder.",
        install_win_title: "Windows 10 / 11",
        install_win_text: "Run the .exe installer. If Windows Defender SmartScreen appears on first run, click 'More info' then 'Run anyway'.",
        install_fedora_title: "Fedora / RHEL / openSUSE (.rpm)",
        install_fedora_text: "Download the .rpm package and run: sudo dnf install ./gradaly-x86_64.rpm. DNF will automatically install all required dependencies (including WebKitGTK 4.1).",
        install_ubuntu_title: "Ubuntu / Debian (.deb)",
        install_ubuntu_text: "Download the .deb package and run: sudo apt install ./gradaly-amd64.deb.",
        install_appimage_title: "Universal Linux & Arch / Omarchy (.AppImage)",
        install_appimage_text: "Run chmod +x Gradaly-Linux.AppImage && ./Gradaly-Linux.AppImage. Compatible out-of-the-box with Arch Linux / Omarchy as well as Fedora and Ubuntu.",
        install_build_info: "Linux build environment: x86_64 binaries are built in an Ubuntu 22.04 LTS runner with glibc 2.35 (and ARM64 under Ubuntu 24.04). Fully compatible with any distribution providing glibc ≥ 2.35.",
        cta_title: "Ready to Grade Smarter, Not Harder?",
        cta_subtitle: "Provide your students with richer, clearer, and truly formative feedback — in both Exam Mode and Practice QR Mode.",
        footer_follow: "Follow us:",
        footer_rights: "All rights reserved.",

        // Pricing
        nav_pricing: "Pricing",
        pricing_tag: "Transparent BYOK Pricing • 0% AI Markup",
        pricing_title: "Pay Only for the Software — Never for Overpriced AI Subscriptions",
        pricing_subtitle: "Other cloud AI grading platforms force you to buy \"AI credits\" or expensive monthly plans — a hidden way to mark up AI tokens. Gradaly takes the opposite stance: full control and total transparency. Like an unlocked smartphone where you pick your own carrier (BYOK — Bring Your Own Key), you connect your own AI provider (Gemini, OpenAI, Claude, OpenRouter, or any OpenAI-compatible server), pay them directly at cost with 0% markup, and only pay a tiny annual license for the Gradaly Pro software.",
        byok_box_title: "Why is Gradaly Pro €29.99/year instead of €300+/year?",
        byok_saas_title: "Cloud AI Grading Platforms (\"AI Credits\" Model)",
        byok_saas_1: "Expensive monthly subscriptions or mandatory \"AI credit\" packs",
        byok_saas_2: "Hidden markup on AI tokens & restrictive copy/page quotas",
        byok_saas_3: "Locked into a single black-box AI model",
        byok_saas_4: "Student names & copies uploaded to third-party servers",
        byok_gradaly_title: "Gradaly — Your Own AI Provider (BYOK)",
        byok_gradaly_1: "0 € Free or 29.99 € / year — pay only for the software",
        byok_gradaly_2: "0% AI markup: pay your provider at cost (~$5–$7 for 400 exams, or $0 with Ollama)",
        byok_gradaly_3: "Full model freedom: Gemini, OpenAI, Claude, OpenRouter, Ollama — & compare models side-by-side",
        byok_gradaly_4: "100% local student roster, OCR & files on your computer",
        byok_learn_more: "How BYOK works & get your API key",
        plan_free_name: "Gradaly Community",
        plan_free_badge: "Free Forever",
        plan_free_period: "/ free",
        plan_free_f1: "Gemini, OpenAI, Claude, OpenRouter & local Ollama",
        plan_free_f2: "Unlimited students & exam copies",
        plan_free_f3: "100% offline student OCR & matching",
        plan_free_f4: "Live grading console & human control",
        plan_free_f5: "Cohort analytics & score histograms",
        plan_free_f6: "Evaluation exports (1-copy test for Moodle CSV, Excel, PDF and Web portal)",
        plan_free_f7: "Practice QR Mode: project creation & design of the printable PDF with QR codes",
        plan_free_btn: "Download for Free",
        plan_pro_name: "Gradaly Pro",
        plan_pro_badge: "Recommended",
        plan_pro_period: "/ year",
        plan_pro_f1: "Zero-Knowledge Exam Student Web Portal (full class, hosted or ZIP)",
        plan_pro_f7: "Collaborative Team Grading (.gradaly & encrypted Cloud links) + selective merge",
        plan_pro_f9: "Grading Archives & Pairwise Comparison (human vs. AI or multi-model stats, Cohen's κ, HTML reports)",
        plan_pro_f8: "Publication of the Practice QR Student Website (portal.gradaly.io or standalone .zip)",
        plan_pro_f2: "Unlimited Multi-Sheet Excel & Moodle CSV Export (with online copy links)",
        plan_pro_f3: "Individual Annotated Student PDFs (ZIP Archive)",
        plan_pro_f4: "Print-friendly cover sheet with grade & question breakdown",
        plan_pro_f5: "License valid on all your machines (macOS, Windows, Linux)",
        plan_pro_f6: "All future Pro updates included",
        plan_pro_btn: "Get Gradaly Pro (29.99 € / yr)",
        legal_btn: "Terms of Use, Disclaimer of Liability, GDPR/FERPA & EU AI Act Compliance",
        legal_title: "Terms of Use, Disclaimer of Warranty & Limitation of Liability (EU, US & International)",
        legal_p1_title: "1. Provided \"As Is\" & Potential Software Bugs",
        legal_p1_text: "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, GRADALY IS PROVIDED \"AS IS\" AND \"AS AVAILABLE\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED (INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, OR NON-INFRINGEMENT). The publisher does not warrant that the software is free from defects or bugs (including in score calculation/aggregation, PDF zone cropping, student-copy matching, synchronization, or exports to CSV/PDF/web). Users must independently verify all scores, totals, and student matchings prior to official submission.",
        legal_p2_title: "2. Sole Responsibility for Rubric Design, Final Grading & Practice Mode",
        legal_p2_text: "Gradaly is strictly an assistance tool. The design, wording, point allocation, and pedagogical validity of the grading rubric and reference solutions (including criteria suggested by the AI assistant), as well as PDF zone framing, are the sole responsibility of the instructor or institution. AI evaluations, OCR transcriptions, justifications, and feedback may contain errors or hallucinations: the instructor remains solely and exclusively responsible for reviewing, verifying, and validating all final grades and resulting academic decisions.",
        legal_p3_title: "3. European AI Act (EU AI Act) & Mandatory Human Oversight",
        legal_p3_text: "Under the EU Artificial Intelligence Act (Regulation (EU) 2024/1689), AI systems used in educational institutions to score exams are classified as High-Risk and require effective human oversight. Gradaly is designed to give full final control to the instructor. Accordingly, it is strongly recommended—and required for regulatory compliance—that instructors manually review and validate every AI-assisted evaluation before finalizing grades.",
        legal_p4_title: "4. Third-Party AI Providers, API Keys & Billing",
        legal_p4_text: "AI features rely on independent third-party providers (Google Gemini, OpenAI, OpenRouter, Ollama, etc.) accessed via the user's own API keys. The publisher accepts no liability for service outages, safety blocks, rate limits, API/model changes, invalid user API keys, or any API usage fees, token consumption, or financial charges billed to the user by their AI provider.",
        legal_p5_title: "5. Data Protection (GDPR, FERPA, COPPA), Cloud Encryption & Endpoint Security",
        legal_p5_text: "Although Gradaly uses Privacy-by-Design principles (local student rosters and client-side AES-256-GCM encryption on portal.gradaly.io), the user (or their institution) acts as the sole Data Controller and is solely responsible for compliance with GDPR (EU), FERPA / COPPA (US), and institutional policies. The publisher accepts no liability for any data leak or unauthorized access resulting from hacking/malware/compromise of the user's computer or accounts, accidental disclosure or mail-merge errors involving secret decryption links (#k=...), CSV files, API keys, or .gradaly archives, or personal data sent to third-party AI providers.",
        legal_p6_title: "6. Liability Cap, Indemnification (Hold Harmless) & Governing Law",
        legal_p6_text: "IN NO EVENT SHALL THE AUTHOR OR PUBLISHER BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES. WHERE LIABILITY CANNOT BE LAWFULLY EXCLUDED ENTIRELY, TOTAL CUMULATIVE LIABILITY SHALL NOT EXCEED THE AMOUNT ACTUALLY PAID BY THE USER FOR THEIR GRADALY PRO LICENSE IN THE PRECEDING 12 MONTHS (OR USD $0 / EUR 0 € FOR THE FREE VERSION). Users agree to defend, indemnify, and hold harmless the publisher from any third-party claims (including from students, parents, or institutions). Governed by Belgian/EU law under the exclusive jurisdiction of the courts of Belgium, with an express waiver of class actions and jury trials.",
        uclouvain_offer: "UCLouvain faculty? Claim your free license →",
        nav_contact: "Contact",
        inst_card_badge: "Universities, Faculties & Schools",
        inst_card_title: "Institutional & Site Licensing",
        inst_card_desc: "Equip your entire department, faculty, or school with Gradaly Pro: volume pricing, annual invoicing by Purchase Order, self-serve activation by institutional email domain, and one-click annual renewal.",
        inst_card_cta: "Request Institutional Quote",
        inst_card_portal: "Partner institution? Claim your key",
        footer_contact: "Contact & Institutions",
        footer_support_pro: "Pro Support",
        wa_badge: "Educator Community",
        wa_title: "Join the Gradaly WhatsApp Community",
        wa_desc: "Exchange ideas with fellow teachers, discuss AI grading best practices, share feature suggestions, and receive product announcements directly.",
        wa_cta: "Join WhatsApp Community",
    },
    fr: {
        tutorial_pack_title: "Essayer Gradaly pas à pas — Pack Examen Tutoriel (20 copies)",
        tutorial_pack_desc: "Téléchargez un examen vierge prêt à l’emploi (Géométrie & Raisonnement, 4 questions / 20 pts), 20 copies manuscrites, la liste d’étudiants CSV et le corrigé pour tester chaque étape vous-même.",
        tutorial_pack_btn: "Télécharger le Pack Tutoriel (.zip)",
        nav_home: "Accueil",
        nav_exam_mode: "Mode Examen",
        nav_practice_mode: "Entraînement QR",
        nav_manual: "Manuel Utilisateur",
        nav_download: "Télécharger l'App",
        hero_version_badge: "Dernière version disponible :",
        hero_2in1_pill: "Application Desktop 2-en-1",
        hero_byok_pill: "Votre propre fournisseur IA (BYOK) · 0 % de marge IA",
        cta_version_info: "Version actuelle :",
        hero_title1: "Mieux Corriger, Pour Mieux Former.",
        hero_title2: "Un Logiciel 2-en-1 : Examens Écrits & Entraînement Étudiant.",
        hero_subtitle: "Concevez un barème fin et exigeant, et profitez des deux usages complémentaires réunis dans Gradaly : (1) le Mode Examen permettant à l'enseignant d'évaluer les copies papier scannées de sa promotion (100 % humain, assisté par IA ou en équipe), et (2) le Mode Entraînement QR permettant à l'étudiant de s'auto-évaluer en autonomie sur papier avec son smartphone.",
        download_mac: "Télécharger pour macOS",
        see_how: "Voir le fonctionnement",

        // 2-in-1 Product Overview Cards
        two_products_kicker: "Architecture 2-en-1 • Deux Outils Distincts",
        two_products_title: "Une Seule Application, Deux Usages Pédagogiques Complémentaires",
        prod1_badge: "Produit 1 • Examens Écrits",
        prod1_actor: "Utilisé par l'Enseignant",
        prod1_title: "Mode Examen (Correction de Promotion)",
        prod1_desc: "Pour vos examens finaux, partiels et interrogations écrites afin d'évaluer chaque copie avec rigueur et d'offrir un feedback détaillé :",
        prod1_b1: "Importez la liste d'étudiants (CSV), découpez les scans groupés et associez les copies 100 % hors-ligne par OCR.",
        prod1_b2: "Corrigez en Mode 100 % Humain (au clavier), avec Pré-correction IA Multimodale (Batch -50 %), ou en Équipe.",
        prod1_b3: "Restituez un feedback détaillé par Export Moodle (CSV avec lien de copie), Tableur Excel, Copies PDF Annotées ou Portail Web Chiffré.",
        prod1_cta: "Découvrir le Mode Examen",
        prod1_demo_btn: "Démo Copie en Direct",
        prod1_manual_btn: "Manuel Examen",
        prod1_section_kicker: "Produit 1 • Mode Examen (Par l'Enseignant)",

        prod2_badge: "Produit 2 • Entraînement Autonome QR",
        prod2_actor: "Utilisé par l'Étudiant (Zéro clé requise)",
        prod2_title: "Mode Entraînement & Auto-évaluation QR",
        prod2_desc: "Pour vos séances d'exercices (TD), devoirs et fiches de révision où l'étudiant s'entraîne en autonomie sur papier :",
        prod2_b1: "Incrustez des QR codes sur votre feuille d'exercices PDF (pour toute la fiche ou dans chaque cadre de question).",
        prod2_b2: "L'étudiant rédige sur papier, scanne le QR code avec son smartphone et prend en photo son brouillon manuscrit.",
        prod2_b3: "Feedback IA formateur immédiat & déblocage du corrigé type après essai — aucune clé API requise sur portal.gradaly.io (ou clé Gemini personnelle optionnelle).",
        prod2_cta: "Découvrir le Mode Entraînement QR",
        prod2_demo_btn: "Démo QR & PDF en Direct",
        prod2_manual_btn: "Manuel Entraînement QR",

        // Dual-Mode Carousel Tabs
        carousel_tab_exam: "1. Aperçu Mode Examen (Enseignant • 7 écrans)",
        carousel_tab_practice: "2. Aperçu Mode Entraînement QR (Étudiant • 4 écrans)",

        ui_modes_kicker: "Nouveau dans v7.0 · Deux modes d'interface",
        ui_modes_title: "Simple pour débuter, complet pour les experts",
        ui_modes_subtitle: "Démarrez en Mode Simplifié sans surcharge visuelle et passez en Mode Avancé à tout moment en un clic — les deux modes suivent exactement le même ordre d'étapes.",
        ui_mode_simple_badge: "Mode Simplifié",
        ui_mode_simple_tag: "Par défaut pour débuter",
        ui_mode_simple_title: "Correction guidée et épurée",
        ui_mode_simple_desc: "Une barre numérotée étape par étape (Barème → Copies → Étudiants → Appariement → Évaluation → Synthèse) avec icônes et libellés, plus un essai IA gratuit sans clé API.",
        ui_mode_simple_b1: "Assistant visuel de question en 3 étapes & checklist interactive des fichiers",
        ui_mode_simple_b2: "Exports essentiels directs : Excel, Moodle, PDF annotés & Portail Web",
        ui_mode_simple_b3: "Essai IA découverte gratuit (2 créations de barème + 2 copies corrigées)",
        ui_mode_adv_badge: "Mode Avancé",
        ui_mode_adv_tag: "Bascule en 1 clic",
        ui_mode_adv_title: "Tous les outils sur une barre compacte",
        ui_mode_adv_desc: "Débloque toutes les fonctionnalités avancées tout en gardant un maximum d'espace grâce aux onglets en icônes seules (avec infobulles), dans le même ordre qu'en mode simplifié.",
        ui_mode_adv_b1: "Mode Entraînement QR, instantanés de Comparaison & consignes IA générales",
        ui_mode_adv_b2: "Résolution d'image IA réglable (72 / 144 / 216 DPI) & Inspecteur de requête",
        ui_mode_adv_b3: "Exports HTML/ZIP auto-hébergés, benchmarks multi-modèles & fusion d'équipe",

        phil_title: "Notre Philosophie",
        phil_text: "Corriger des copies de manière répétitive est épuisant et n'apporte que peu de valeur ajoutée. Gradaly permet à l'enseignant de déplacer son expertise là où elle compte le plus : la conception d'un barème d'évaluation fin, juste et formateur. Chaque étudiant reçoit ainsi un feedback détaillé, transparent et véritablement utile pour progresser — tant lors des examens corrigés par l'enseignant que sur les feuilles d'exercices QR en autonomie.",
        
        adv_title: "Pourquoi choisir Gradaly ?",
        adv_pedagogy_title: "Focus Pédagogique & Barème Fin",
        adv_pedagogy_text: "Consacrez votre expertise à la conception d'un barème d'évaluation fin, juste et exigeant plutôt qu'à répéter les mêmes gestes mécaniques. L'IA applique rigoureusement vos critères sur chaque copie.",
        adv_flex_title: "Simulation & Recalcul Dynamique",
        adv_flex_text: "Modifiez la pondération d'un critère, ajustez le barème ou la note de base : visualisez immédiatement l'impact sur toute la promotion — et lancez des suites Benchmark & Tests de Régression multi-modèles pour comparer les IA côte à côte sur des copies validées.",
        adv_control_title: "Vous Gardez le Dernier Mot",
        adv_control_text: "Gradaly est une aide à la décision, pas un remplaçant. L'enseignant conserve un contrôle absolu : validez, modifiez un critère ou réécrivez un commentaire en un seul clic.",
        adv_privacy_title: "Confidentialité Absolue & Données Locales",
        adv_privacy_text: "Le nom d'un étudiant ne sort jamais de votre ordinateur. La liste des étudiants (CSV), la lecture des en-têtes et l'appariement des copies s'exécutent intégralement en local. Seuls des extraits de copies anonymisés sont analysés par l'IA.",
        adv1_title: "Application de Bureau Fluide",
        adv1_text: "Ultra-rapide, légère et réactive. S'exécute directement sur votre ordinateur (macOS, Windows, Linux) avec un affichage PDF haute performance, sans lenteur de navigateur ni distraction.",
        adv_cost_title: "Votre propre fournisseur IA (BYOK) — 0 % de marge",
        adv_cost_text: "Le modèle BYOK (« Bring Your Own Key ») fonctionne comme un smartphone débloqué : Gradaly est le logiciel, et vous choisissez librement votre propre fournisseur d'IA (Google Gemini, OpenAI, Anthropic Claude, OpenRouter ou tout serveur compatible OpenAI). Contrairement aux plateformes de correction cloud à abonnements mensuels coûteux, vous payez directement votre fournisseur à prix coûtant et Gradaly ne prend aucune marge sur votre consommation IA (~5–7 $ pour 400 examens en mode Batch).",

        // Exam Carousel slides (7 slides)
        carousel_slide1_badge: "Mode Examen • Étape 1 : Barème & Canevas",
        carousel_slide1_title: "PDF vierge & Assistant guidé en 3 étapes",
        carousel_slide1_desc: "Importez votre sujet d'examen vierge avec la checklist interactive. Choisissez visuellement une zone unique ou séparée (énoncé / réponse), puis cadrez chaque question avec des repères colorés.",
        
        carousel_slide2_badge: "Mode Examen • Étape 2 : Questions & Barème",
        carousel_slide2_title: "Tracer les zones & Assistant IA de Barème",
        carousel_slide2_desc: "Cadrez les zones de réponse et co-construisez vos critères fins (+0,5 pt, +1 pt...) avec l'Assistant IA de barème et votre corrigé type (Solutionnaire).",
        
        carousel_slide3_badge: "Mode Examen • Étape 3 : Liste d'étudiants",
        carousel_slide3_title: "Importer la liste des étudiants (CSV)",
        carousel_slide3_desc: "Chargez la liste officielle de votre promotion (matricules, noms, e-mails, groupes). Vos données nominatives restent 100 % locales et confidentielles sur votre machine.",
        
        carousel_slide4_badge: "Mode Examen • Étape 4 : Zone ID & Appariement OCR",
        carousel_slide4_title: "Tracer la zone d'identité & Apparier 100 % hors-ligne",
        carousel_slide4_desc: "Dès l'étape 1 de l'appariement, tracez le cadre d'en-tête (nom, prénom, matricule) sur le canevas. L'OCR local extrait les écritures manuscrites et associe chaque copie automatiquement, sans aucun envoi cloud.",
        
        carousel_slide5_badge: "Mode Examen • Étape 5 : Console d'Évaluation",
        carousel_slide5_title: "Notation 100 % humaine, IA haute résolution ou mixte",
        carousel_slide5_desc: "Corrigez manuellement au clavier, ou lancez la pré-correction IA (144 DPI par défaut, jusqu'à 216 DPI pour les formules mathématiques fines) avec Gemini, OpenAI, Claude, OpenRouter ou Ollama — avec essai IA gratuit sans clé API.",
        
        carousel_slide6_badge: "Mode Examen • Étape 6 : Statistiques",
        carousel_slide6_title: "Moyenne, médiane & histogrammes précis [a, b[",
        carousel_slide6_desc: "Analysez la distribution des notes de la promotion, le taux de réussite par critère et simulez vos ajustements de barème instantanément.",
        
        carousel_slide7_badge: "Mode Examen • Étape 7 : Restitution",
        carousel_slide7_title: "Export Moodle, Excel, PDF annotés, Portail Web ou Coupons QR",
        carousel_slide7_desc: "Exportez le tableur Excel officiel, le fichier CSV pour Moodle (Carnet de notes ou Feuille de Devoir avec liens de consultation), les copies PDF annotées, ou publiez sur le Portail Web.",

        carousel_slide10_badge: "Mode Examen • Étape 8 : Archives & Comparaison (Gradaly Pro)",
        carousel_slide10_title: "Archivez, Restaurez & Comparez Deux Corrections Côte à Côte (PRO)",
        carousel_slide10_desc: "Exclusivité Gradaly Pro : capturez des instantanés légers de vos barèmes et corrections (sans dupliquer les PDFs), restaurez une archive avec sauvegarde automatique et comparez humain vs IA ou deux modèles IA (Pearson r, Spearman ρ, κ de Cohen, nuage de points, histogramme des écarts et rapport HTML autonome).",

        // Practice Carousel slides (4 slides)
        carousel_p1_badge: "Mode Entraînement QR • Étape 1 : Sujet & Critères",
        carousel_p1_title: "Importer le PDF d'exercices, le Solutionnaire & le Barème Formatif",
        carousel_p1_desc: "Dans une interface épurée à 3 onglets (sans liste d'étudiants ni copies à gérer), découpez vos exercices, chargez votre Solutionnaire et créez vos critères formatifs.",

        carousel_slide8_badge: "Mode Entraînement QR • Étape 2 : Feuille QR",
        carousel_slide8_title: "Positionner les QR codes & imprimer le sujet d'entraînement",
        carousel_slide8_desc: "Positionnez un QR code général et des QR codes par exercice directement sur votre PDF vierge. Téléchargez le sujet vectoriel prêt à imprimer ou à déposer sur Moodle.",

        carousel_p3_badge: "Mode Entraînement QR • Étape 3 : Publication du Site Web (Gradaly Pro)",
        carousel_p3_title: "Publier le site web d'entraînement étudiant (Gradaly Pro)",
        carousel_p3_desc: "Tandis que la version gratuite permet de créer votre projet et le design de votre PDF avec QR codes, Gradaly Pro débloque la publication du site web d'entraînement chiffré (en ligne sur portal.gradaly.io ou en archive .zip).",

        carousel_slide9_badge: "Mode Entraînement QR • Étape 4 : Smartphone Étudiant",
        carousel_slide9_title: "Auto-évaluation sur smartphone (Aucune clé API requise)",
        carousel_slide9_desc: "L'étudiant scanne le QR code, photographie son brouillon manuscrit et reçoit immédiatement un feedback formateur et le corrigé type débloqué (via le relais IA Gradaly intégré ou sa propre clé Gemini).",

        // Product 1 Section: Exam Mode
        guide_title: "Mode Examen : Évaluation de Promotion par l'Enseignant",
        guide_subtitle: "Conçu pour les examens finaux, partiels et évaluations écrites : corrigez en Mode 100 % Humain au clavier, appuyez-vous sur la pré-correction IA multimodale ou travaillez à plusieurs en équipe, tout en restituant un feedback riche et individualisé à toute votre promotion.",

        guide_step2_tag: "Canevas & Zone OCR",
        guide_step2_title: "Importer le Sujet PDF Vierge & la Zone d'ID Étudiant",
        guide_step2_item1_desc: "Importez le PDF officiel de l'examen servant de référence géométrique pour toutes les copies scannées.",
        guide_step2_item2_desc: "Encadrez la zone d'en-tête où l'étudiant inscrit son nom et matricule pour l'appariement OCR 100 % hors-ligne.",

        guide_step3_tag: "Barème & Solutionnaire",
        guide_step3_title: "Zones de Questions, Critères & Assistant IA de Barème",
        guide_step3_item2_desc: "Définissez un barème additif ou diminutif incluant des groupes de critères mutuellement exclusifs (OU — paliers de points ou malus), l'aperçu Render / Edit KaTeX, la vérification sur le Solutionnaire (⭐) et le recalcul dynamique des notes.",
        guide_step3_item3_desc: "Co-construisez et affinez vos critères par chat avec l'Assistant IA — y compris en collant des captures d'écran de vraies réponses d'étudiants.",

        guide_step5_tag: "Confidentialité 100 % Locale",
        guide_step5_title: "Liste d'Étudiants (CSV), Découpage PDF & OCR Hors-Ligne",
        guide_step4_item1_desc: "Importez la liste de votre promotion (matricules, noms, e-mails, groupes) depuis un CSV/Excel, découpez vos scans PDF groupés, optimisez en un clic les scans lourds (>220 DPI) vers 200 DPI, et vérifiez l'intégrité des copies (pages à l'envers, feuilles inversées ou manquantes) avec réparation en 1 clic.",
        guide_step5_item2_desc: "La reconnaissance manuscrite embarquée lit les en-têtes 100 % hors-ligne sur votre ordinateur pour relier chaque copie à son étudiant — sans aucun envoi cloud.",

        guide_step6_tag: "100 % Humain ou Assisté par IA",
        guide_step6_title: "Console de Notation à 3 Panneaux & Mode Batch Flex (-50 %)",
        guide_step6_item1_desc: "Corrigez 100 % manuellement au clavier avec navigation 2D complète (↑/↓ copies, ←/→ questions, 1–9 critères, V valider, ? aide-mémoire), ou lancez la pré-correction IA multimodale parallèle ou en mode Batch asynchrone à -50 % avec détection d'anomalies.",
        guide_step6_item3_desc: "Consultez la justification IA, éditez le feedback Markdown + KaTeX et validez chaque copie en un clic.",

        collab_banner_badge: "Travail en Équipe (Gradaly Pro)",
        collab_banner_title: "Partage Collaboratif & Fusion Sélective par Question",
        collab_banner_desc: "Corrigez à plusieurs entre collègues ou assistants via des archives .gradaly ou des liens Cloud chiffrés en AES-256-GCM (en incluant si besoin vos archives de correction), et fusionnez barèmes ou corrections question par question avec sauvegarde automatique.",

        snapshots_banner_badge: "Archives & Comparaison • Gradaly Pro",
        snapshots_banner_title: "Archives de Correction, Restauration & Comparaison Deux à Deux",
        snapshots_banner_desc: "Conçu pour comparer un ou plusieurs modèles IA entre eux (ex. Gemini vs OpenAI vs Claude) ou pour confronter une correction manuelle de l'enseignant à une correction IA : enregistrez des instantanés légers sans dupliquer les PDFs, restaurez une archive avec sauvegarde automatique et analysez corrélation de Pearson r, Spearman ρ, MAE, biais, κ de Cohen par critère, graphiques interactifs et rapport HTML autonome.",

        guide_step8_tag: "Statistiques & Exports",
        guide_step8_title: "Histogrammes [a, b[, Export Moodle CSV, Tableur Excel & PDF Annotés",
        guide_step7_item2_desc: "Analysez moyenne, médiane, écart-type, histogrammes [a, b[ sans ambiguïté et taux de réussite détaillé par critère.",
        guide_step8_item1_desc: "Exportez le tableur Excel multi-feuilles officiel, le CSV pour Moodle (import direct dans le Carnet de notes ou remplissage automatique d'une feuille d'évaluation de Devoir avec lien cliquable vers la copie), l'archive ZIP des PDF annotés, ou publiez sur le Portail Web ci-dessous.",

        // Product 2 Section: Practice & Self-Assessment QR Mode
        practice_badge: "Produit 2 • Auto-Évaluation Formative (Par l'Étudiant)",
        practice_title: "Mode Entraînement QR : Feuilles d'Exercices Imprimables & Tuteur Smartphone",
        practice_subtitle: "Offrez à vos étudiants un entraînement illimité sur papier avant l'examen — sans ramasser une seule copie et sans aucune clé API requise sur portal.gradaly.io.",
        practice_step1_tag: "Sujet d'Exercices & Solutionnaire",
        practice_step1_title: "Importer le PDF d'Exercices, le Corrigé Type & les Critères",
        practice_step1_desc: "Dans un espace dédié à 3 onglets (sans liste d'étudiants ni copies à gérer), encadrez chaque exercice sur votre PDF vierge, importez votre Solutionnaire et créez vos critères formatifs manuellement ou avec l'Assistant IA.",
        practice_step2_tag: "Inclus en Version Gratuite",
        practice_b1_title: "Créer le Projet & le Design du Sujet PDF avec QR Codes",
        practice_b1_desc: "Placez par glisser-déposer un QR code général et/ou des QR codes par exercice (?q=Q1) directement dans les cadres du PDF. La version gratuite permet de créer le projet et de générer le PDF prêt à imprimer.",
        practice_step3_tag: "Fonctionnalité Gradaly Pro",
        practice_b2_title: "Publication du Site Web d'Entraînement (En ligne ou ZIP)",
        practice_b2_desc: "Choisissez vos règles pédagogiques (ex: débloquer le Solutionnaire uniquement après le 1er essai). Avec Gradaly Pro, publiez le site web d'entraînement étudiant chiffré en AES-256 sur portal.gradaly.io (60/180/365 j) ou exportez-le en .zip autonome.",
        practice_step4_tag: "Relais IA Intégré ou Clé Perso",
        practice_b3_title: "Application Smartphone Étudiant Autonome",
        practice_b3_desc: "L'étudiant rédige au stylo sur papier, scanne le QR code avec son téléphone, photographie son brouillon et reçoit immédiatement un feedback détaillé ainsi que le corrigé débloqué (sans aucune clé API à configurer sur portal.gradaly.io, ou avec une clé Gemini personnelle optionnelle).",
        practice_shot_qr: "1. Positionnement des QR Codes sur le sujet PDF",
        practice_shot_publish: "2. Publication Zero-Knowledge & Options pédagogiques (Pro)",
        practice_shot_sim: "3. Simulateur Smartphone Étudiant intégré",
        practice_demo_pill: "Démonstration Interactive en Direct (Mode Entraînement QR)",
        practice_demo_title: "Testez une vraie feuille d'exercices avec QR codes et son portail étudiant",
        practice_demo_desc: "Affichez ou téléchargez le sujet PDF contenant les QR codes incrustés par exercice, ou ouvrez directement le portail d'auto-évaluation chiffré en ligne sur portal.gradaly.io.",
        practice_demo_step1_label: "1. Sujet d'exercices imprimable avec QR codes incrustés (PDF)",
        practice_btn_pdf_fr: "Voir le sujet PDF avec QR Codes (Démo FR)",
        practice_btn_pdf_en: "Voir le sujet PDF avec QR Codes (Démo EN)",
        practice_demo_step2_label: "2. Portail d'auto-évaluation étudiant en direct (portal.gradaly.io)",
        practice_btn_portal_fr: "Ouvrir le Portail d'Entraînement Étudiant (Démo FR)",
        practice_btn_portal_en: "Ouvrir le Portail d'Entraînement Étudiant (Démo EN)",
        practice_demo_note: "Astuce : vous pouvez scanner n'importe quel QR code du sujet PDF avec votre smartphone pour ouvrir directement la question correspondante (?q=Q1, ?q=Q2...), ou tester ici dans votre navigateur (aucune clé API requise sur portal.gradaly.io !).",

        // Side-by-Side Comparison Table
        comp_kicker: "En un coup d'œil",
        comp_title: "Tableau Comparatif : Mode Examen vs Mode Entraînement QR",
        comp_col0: "Dimension",
        comp_col1: "Produit 1 : Mode Examen (Enseignant)",
        comp_col2: "Produit 2 : Mode Entraînement QR (Étudiant)",
        comp_r1_label: "Objectif pédagogique",
        comp_r1_exam: "Examens écrits, partiels et interrogations (corrigés par l'enseignant)",
        comp_r1_prac: "Entraînement autonome de l'étudiant sur papier à domicile ou en TD (fiches d'exercices, devoirs)",
        comp_r2_label: "Qui réalise l'évaluation ?",
        comp_r2_exam: "L'enseignant (100 % manuellement, avec pré-correction IA, ou en équipe de correcteurs)",
        comp_r2_prac: "L'étudiant en autonomie sur son smartphone en photographiant son brouillon papier",
        comp_r3_label: "Liste d'étudiants & Copies",
        comp_r3_exam: "Import CSV de la promotion + découpage des scans PDF + appariement OCR 100 % hors-ligne",
        comp_r3_prac: "Zéro liste d'étudiants, zéro copie à ramasser ou scanner pour l'enseignant",
        comp_r4_label: "Clé API IA",
        comp_r4_exam: "Optionnelle (mode 100 % humain disponible) ou clé enseignant (journal local de tokens & tarifs $/1M personnalisés)",
        comp_r4_prac: "Aucune clé API requise sur portal.gradaly.io (relais IA Gradaly intégré) ou clé Gemini personnelle optionnelle",
        comp_r5_label: "Version Gratuite vs Gradaly Pro",
        comp_r5_exam: "Gratuit : correction complète + test d'export 1 copie • Pro : Export Moodle CSV, Excel complet, PDF annotés, Portail Web d'Examen & Fusion d'équipe",
        comp_r5_prac: "Gratuit : création du projet et design du PDF avec QR codes • Pro : publication du site web d'entraînement étudiant (en ligne ou .zip)",

        // Student Portal Subsection inside Exam Mode
        portal_badge: "Restitution Mode Examen • Gradaly Pro",
        portal_title: "Portail Web Zero-Knowledge de Consultation des Copies Corrigées",
        portal_subtitle: "Rendez 200 copies corrigées en quelques minutes sans manipulation papier : publiez les copies chiffrées en AES-256 en ligne, envoyez automatiquement les liens magiques par e-mail, exportez les notes + liens de consultation vers Moodle, ou imprimez des coupons QR individuels.",
        portal_shot_web: "1. Consultation Web de la copie corrigée",
        portal_shot_mail: "2. Notification e-mail avec lien magique",
        portal_shot_qr: "3. Coupons QR individuels prêts à imprimer",
        portal_demo_pill: "Démonstration Interactive en Direct (Mode Examen)",
        portal_demo_title: "Testez ce que voit un étudiant après la correction de son examen",
        portal_demo_desc: "Cliquez sur la copie d'examen corrigée ci-dessous pour ouvrir le visualiseur étudiant sécurisé (déchiffrement AES-256 local dans votre navigateur).",
        portal_btn_demo_fr: "Consulter la copie corrigée Démo (Emma Dubois — 19.8 / 20)",
        portal_btn_demo_en: "Consulter la copie corrigée Démo (Emma Dubois — 19.8 / 20)",
        portal_demo_note: "La copie de démonstration est déchiffrée 100 % localement dans votre navigateur via l'API Web Crypto. Aucune donnée n'est transmise sur le réseau.",

        // Download & Gatekeeper
        download_windows: "Télécharger pour Windows",
        download_linux: "Télécharger pour Linux",
        download_rpm: "Télécharger .rpm",
        download_deb: "Télécharger .deb",
        download_appimage: "Télécharger .AppImage",
        download_sub: "Universel (Apple Silicon M1-M4 & Intel)",
        download_sub_mac: "Apple Silicon (M1-M4) & Intel",
        download_sub_windows: "Windows 10, 11 (64-bit)",
        download_sub_linux: "Fedora, Ubuntu, Debian, Arch / Omarchy, RHEL",
        macos_req: "Requis : macOS 11.0 ou ultérieur (Universel)",
        windows_req: "Requis : Windows 10/11 (64-bit)",
        linux_req: "Compilé sous Ubuntu 22.04 LTS (glibc 2.35+) • Testé sur Fedora, Ubuntu & Arch/Omarchy",
        windows_badge: "Installateur 64-bit (.exe)",
        apple_notarized_badge: "Certifié & Notarisé par Apple",
        linux_fedora_badge: "Fedora 38+ (.rpm)",
        linux_ubuntu_badge: "Ubuntu / Debian (.deb)",
        gatekeeper_btn: "Consignes d'installation & Compatibilité (macOS, Windows, Fedora, Ubuntu, Arch/Omarchy)",
        gatekeeper_title: "Compatibilité des Systèmes & Guide d'Installation",
        gatekeeper_desc: "Retrouvez les instructions d'installation pour chaque système d'exploitation :",
        install_mac_title: "macOS (Apple Silicon & Intel)",
        install_mac_text: "Gradaly est officiellement signé avec un certificat Apple Developer ID et notarisé par Apple. Ouvrez le .dmg téléchargé et glissez Gradaly dans votre dossier Applications.",
        install_win_title: "Windows 10 / 11",
        install_win_text: "Lancez l'installateur .exe. Si l'écran bleu Windows SmartScreen apparaît à la première ouverture, cliquez sur « Informations complémentaires » puis « Exécuter quand même ».",
        install_fedora_title: "Fedora / RHEL / openSUSE (.rpm)",
        install_fedora_text: "Téléchargez le paquet .rpm et installez-le avec : sudo dnf install ./gradaly-x86_64.rpm. DNF installera automatiquement toutes les dépendances système nécessaires (notamment WebKitGTK 4.1).",
        install_ubuntu_title: "Ubuntu / Debian (.deb)",
        install_ubuntu_text: "Téléchargez le paquet .deb et installez-le avec : sudo apt install ./gradaly-amd64.deb.",
        install_appimage_title: "Linux Universel & Arch / Omarchy (.AppImage)",
        install_appimage_text: "Rendez le fichier exécutable avec chmod +x Gradaly-Linux.AppImage puis lancez-le. Compatible nativement avec Arch Linux / Omarchy ainsi que Fedora et Ubuntu.",
        install_build_info: "Environnement de compilation Linux : Les binaires x86_64 sont compilés sous Ubuntu 22.04 LTS (glibc 2.35) et ARM64 sous Ubuntu 24.04. Compatibles avec toute distribution Linux récente intégrant glibc ≥ 2.35.",
        cta_title: "Prêt à mieux corriger, pour mieux former ?",
        cta_subtitle: "Offrez à vos étudiants un feedback plus riche, plus précis et véritablement formateur — en Mode Examen comme en Mode Entraînement QR.",
        footer_follow: "Suivez-nous :",
        footer_rights: "Tous droits réservés.",

        // Pricing
        nav_pricing: "Tarifs",
        pricing_tag: "Tarification BYOK Transparente • 0 % de marge IA",
        pricing_title: "Payez Uniquement le Logiciel — Jamais d'Abonnement IA Surfacturé",
        pricing_subtitle: "Les plateformes de correction IA en ligne vous imposent d'acheter des « crédits IA » ou de coûteux abonnements — une manière opaque de prendre une marge sur les tokens IA. Gradaly lutte contre ce modèle : transparence totale et contrôle absolu à l'enseignant. Comme un smartphone débloqué avec l'opérateur de votre choix (modèle BYOK — Bring Your Own Key), vous choisissez librement votre fournisseur IA (Gemini, OpenAI, Claude, OpenRouter ou serveur compatible OpenAI), vous le payez à prix coûtant (0 % de marge) et vous ne payez qu'une petite licence annuelle pour le logiciel Gradaly Pro.",
        byok_box_title: "Pourquoi Gradaly Pro coûte-t-il 29,99 €/an au lieu de 300+ €/an ?",
        byok_saas_title: "Plateformes de Correction IA à « Crédits IA »",
        byok_saas_1: "Abonnements mensuels coûteux ou achat obligatoire de « crédits IA »",
        byok_saas_2: "Marge cachée sur les tokens IA et quotas restrictifs de copies/pages",
        byok_saas_3: "Verrouillé sur un seul modèle IA boîte noire",
        byok_saas_4: "Noms des étudiants et copies téléversés sur des serveurs tiers",
        byok_gradaly_title: "Gradaly — Votre propre fournisseur IA (BYOK)",
        byok_gradaly_1: "0 € Gratuit ou 29,99 € / an — vous ne payez que le logiciel",
        byok_gradaly_2: "0 % de marge IA : tarif direct fournisseur (~5–7 $ pour 400 examens, ou 0 $ avec Ollama)",
        byok_gradaly_3: "Liberté totale : Gemini, OpenAI, Claude, OpenRouter, Ollama — et comparaison entre modèles",
        byok_gradaly_4: "Liste d'étudiants, OCR et fichiers 100 % locaux sur votre machine",
        byok_learn_more: "Comment fonctionne le BYOK & obtenir votre clé API",
        plan_free_name: "Gradaly Gratuit",
        plan_free_badge: "Gratuit à vie",
        plan_free_period: "/ gratuit",
        plan_free_f1: "Gemini, OpenAI, Claude, OpenRouter & Ollama local",
        plan_free_f2: "Copies et étudiants illimités",
        plan_free_f3: "Appariement de la liste d'étudiants 100% hors-ligne",
        plan_free_f4: "Console de correction live & contrôle humain total",
        plan_free_f5: "Statistiques complètes et histogrammes de notes",
        plan_free_f6: "Exports d'évaluation (1 copie test en CSV Moodle, Excel, PDF et portail web)",
        plan_free_f7: "Mode Entraînement QR : création du projet et design du sujet PDF avec QR codes",
        plan_free_btn: "Télécharger gratuitement",
        plan_pro_name: "Gradaly Pro",
        plan_pro_badge: "Recommandé",
        plan_pro_period: "/ an (TTC)",
        plan_pro_f1: "Portail Web de Consultation d'Examen Zéro-Knowledge (toute la classe, en ligne ou ZIP)",
        plan_pro_f7: "Correction collaborative (.gradaly & lien Cloud chiffré) + fusion sélective",
        plan_pro_f9: "Archives de correction & Comparaison deux à deux (humain vs IA ou multi-modèles, κ de Cohen, rapports HTML)",
        plan_pro_f8: "Publication du site web d'Entraînement QR pour les étudiants (portal.gradaly.io ou .zip autonome)",
        plan_pro_f2: "Exportation Excel multi-feuilles & CSV Moodle illimitée (avec liens de consultation)",
        plan_pro_f3: "Archive ZIP de toutes les copies PDF annotées",
        plan_pro_f4: "Page de garde récapitulative élégante (note, synthèse par question)",
        plan_pro_f5: "Licence valide sur toutes vos machines (macOS, Windows, Linux)",
        plan_pro_f6: "Toutes les mises à jour Pro incluses",
        plan_pro_btn: "Passer à Gradaly Pro (29,99 € / an)",
        legal_btn: "Conditions d'utilisation, Non-responsabilité, RGPD/FERPA & Conformité EU AI Act",
        legal_title: "Conditions d'utilisation, Exclusion de garantie et Limitation de responsabilité (UE, US & International)",
        legal_p1_title: "1. Fourniture « en l'état » (As Is) et risque de bugs logiciels",
        legal_p1_text: "DANS TOUTE LA MESURE PERMISE PAR LA LOI, GRADALY EST FOURNI « TEL QUEL » ET « SELON DISPONIBILITÉ », SANS AUCUNE GARANTIE EXPRESSE OU IMPLICITE (QUALITÉ MARCHANDE, ADÉQUATION À UN USAGE PARTICULIER, ABSENCE D'ERREURS). L'éditeur ne garantit pas l'absence de bugs (calcul/agrégation des scores, découpage PDF, appariement étudiant, synchronisation ou exports CSV/PDF/web). L'utilisateur doit vérifier systématiquement l'exactitude des notes, totaux et appariements avant toute validation officielle.",
        legal_p2_title: "2. Responsabilité exclusive du barème, de la notation et du Mode Entraînement",
        legal_p2_text: "Gradaly est strictement un outil d'assistance. La conception, la formulation, la pondération et la validité pédagogique du barème et des solutionnaires (y compris lorsque des critères sont suggérés par l'assistant IA), ainsi que le cadrage des zones PDF, relèvent de la responsabilité exclusive de l'enseignant ou de son institution. Les évaluations, transcriptions OCR et commentaires produits par l'IA peuvent comporter des erreurs ou « hallucinations » : l'enseignant demeure seul responsable de la relecture, de la validation finale des notes et des décisions académiques.",
        legal_p3_title: "3. Règlement européen sur l'IA (EU AI Act) et Supervision humaine obligatoire",
        legal_p3_text: "En vertu de l'EU AI Act (Règlement (UE) 2024/1689), les systèmes d'IA utilisés dans l'enseignement pour noter des examens sont classés à haut risque (High-Risk) et exigent une supervision humaine effective. Gradaly est conçu pour donner le contrôle final total à l'enseignant. Il est par conséquent fortement recommandé — et requis au titre de la conformité réglementaire — de procéder à une relecture et une validation manuelles systématiques de toute correction assistée par l'IA.",
        legal_p4_title: "4. Fournisseurs d'IA tiers, Clés API et Coûts financiers",
        legal_p4_text: "Les fonctionnalités d'IA reposent sur des fournisseurs tiers indépendants (Google Gemini, OpenAI, OpenRouter, Ollama, etc.) interrogés via les clés API de l'utilisateur. L'éditeur décline toute responsabilité concernant les pannes, blocages de sécurité, quotas, modifications de modèles, le dysfonctionnement des clés API de l'utilisateur, ainsi que toute facturation, consommation de jetons (tokens) ou surcoût financier facturé à l'utilisateur par son fournisseur d'IA.",
        legal_p5_title: "5. Protection des données (RGPD, FERPA, COPPA), Chiffrement Cloud et Sécurité du poste",
        legal_p5_text: "Bien que Gradaly intègre des mesures Privacy-by-Design (traitement local des listes d'étudiants et chiffrement côté client AES-256-GCM sur portal.gradaly.io), l'utilisateur (ou son établissement) agit en qualité de seul Responsable de traitement (Data Controller) et demeure seul responsable du respect du RGPD (UE), des lois FERPA / COPPA (États-Unis) et des règles de son institution. L'éditeur décline toute responsabilité en cas de fuite ou divulgation résultant du piratage/malware/vol de l'ordinateur ou des comptes de l'utilisateur, d'une erreur d'envoi ou de partage des liens secrets contenant les clés de déchiffrement (#k=...), des fichiers CSV, clés API ou archives .gradaly, ou de l'envoi de données personnelles vers des fournisseurs d'IA tiers.",
        legal_p6_title: "6. Plafond de responsabilité, Indemnisation (Hold Harmless) & Droit applicable",
        legal_p6_text: "EN AUCUN CAS L'AUTEUR OU L'ÉDITEUR NE POURRA ÊTRE TENU RESPONSABLE DE TOUT DOMMAGE INDIRECT, CONSÉCUTIF, SPÉCIAL OU PUNITIF. DANS TOUS LES CAS OÙ LA RESPONSABILITÉ NE POURRAIT ÊTRE EXCLUE EN TOTALITÉ, ELLE EST STRICTEMENT PLAFONNÉE AU MONTANT PAYÉ PAR L'UTILISATEUR POUR SA LICENCE GRADALY PRO AU COURS DES 12 DERNIERS MOIS (OU 0 € / 0 $ POUR LA VERSION GRATUITE). L'utilisateur accepte d'indemniser et de dégager l'éditeur de toute réclamation de tiers (étudiants, parents, établissements). Conditions régies par le droit belge/UE sous la compétence exclusive des tribunaux belges, avec renonciation expresse aux actions collectives (class actions) et procès devant jury.",
        uclouvain_offer: "Enseignant UCLouvain ? Licence offerte ici →",
        nav_contact: "Contact",
        inst_card_badge: "Universités, Facultés & Écoles",
        inst_card_title: "Offres Institutionnelles & Licences Établissement",
        inst_card_desc: "Équipez tout votre département, faculté ou école avec Gradaly Pro : tarifs dégressifs, facturation annuelle sur bon de commande, activation autonome par domaine e-mail et renouvellement annuel centralisé.",
        inst_card_cta: "Demander une offre institutionnelle",
        inst_card_portal: "Établissement partenaire ? Activer ma clé",
        footer_contact: "Contact & Institutions",
        footer_support_pro: "Support Pro",
        wa_badge: "Communauté Enseignants",
        wa_title: "Rejoignez la Communauté WhatsApp Gradaly",
        wa_desc: "Échangez des idées entre enseignants, discutez des bonnes pratiques de correction assistée par IA, proposez des améliorations et recevez les annonces des nouvelles versions.",
        wa_cta: "Rejoindre la communauté WhatsApp",
    }
};

const GRADALY_SUPPORTED_LANGUAGES = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'nl', label: 'Nederlands', flag: '🇳🇱' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'it', label: 'Italiano', flag: '🇮🇹' },
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
    { code: 'zh', label: '中文 (简体)', flag: '🇨🇳' },
    { code: 'ja', label: '日本語', flag: '🇯🇵' },
    { code: 'ko', label: '한국어', flag: '🇰🇷' }
];

function resolveWebsiteLanguage() {
    const validCodes = GRADALY_SUPPORTED_LANGUAGES.map((l) => l.code);
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const param = (urlParams.get('lang') || '').toLowerCase().split(/[-_]/)[0];
        if (validCodes.includes(param)) return param;
    } catch (_) {}
    try {
        const saved = (localStorage.getItem('gradaly_lang') || '').toLowerCase().split(/[-_]/)[0];
        if (validCodes.includes(saved)) return saved;
    } catch (_) {}
    const nav = ((navigator.language || navigator.userLanguage || '') + '').toLowerCase().split(/[-_]/)[0];
    if (validCodes.includes(nav)) return nav;
    return 'en';
}

if (typeof window !== 'undefined' && window.GRADALY_SITE_I18N) {
    Object.assign(translations, window.GRADALY_SITE_I18N);
}

document.addEventListener('alpine:init', () => {
    if (typeof window !== 'undefined' && window.GRADALY_SITE_I18N) {
        Object.assign(translations, window.GRADALY_SITE_I18N);
    }
    Alpine.data('i18n', () => ({
        lang: 'en',
        langMenuOpen: false,
        supportedLanguages: GRADALY_SUPPORTED_LANGUAGES,
        t: {},
        get assetLang() {
            return this.lang === 'fr' ? 'fr' : 'en';
        },
        get currentLangObj() {
            return this.supportedLanguages.find((l) => l.code === this.lang) || this.supportedLanguages[1];
        },
        init() {
            this.lang = resolveWebsiteLanguage();
            try {
                localStorage.setItem('gradaly_lang', this.lang);
            } catch (_) {}
            this.updateTranslations();
        },
        setLang(code) {
            if (!translations[code]) return;
            this.lang = code;
            this.langMenuOpen = false;
            try {
                localStorage.setItem('gradaly_lang', code);
            } catch (_) {}
            this.updateTranslations();
        },
        toggleLang() {
            const idx = this.supportedLanguages.findIndex((l) => l.code === this.lang);
            const next = this.supportedLanguages[(idx + 1) % this.supportedLanguages.length];
            this.setLang(next.code);
        },
        updateTranslations() {
            this.t = Object.assign({}, translations.en, translations[this.lang] || {});
            if (typeof document !== 'undefined' && document.documentElement) {
                document.documentElement.lang = this.lang;
            }
            if (typeof window !== 'undefined' && typeof window.__gradalyUpdateHolidayLang === 'function') {
                window.__gradalyUpdateHolidayLang(this.lang);
            }
        }
    }));
});

/* ============================================================================
 * Subtle Seasonal Holiday Skin (Dec 15 – Jan 15, auto-disables Jan 16)
 * Set `enabled: false` below to turn off immediately at any time.
 * ========================================================================== */
const GRADALY_HOLIDAY_CONFIG = {
    enabled: true,
    startMonth: 12,
    startDay: 15,
    endMonth: 1,
    endDay: 15
};

(function initGradalyHolidaySkin() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (!GRADALY_HOLIDAY_CONFIG.enabled) return;

    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    let period = null;
    try {
        const forced = localStorage.getItem('gradaly_site_holiday_force');
        if (forced === 'christmas' || forced === 'new_year') period = forced;
        else if (forced === '1' || forced === 'true') period = 'christmas';
    } catch (_) {}

    if (!period) {
        if (month === GRADALY_HOLIDAY_CONFIG.startMonth && day >= GRADALY_HOLIDAY_CONFIG.startDay) {
            period = 'christmas';
        } else if (month === GRADALY_HOLIDAY_CONFIG.endMonth && day <= GRADALY_HOLIDAY_CONFIG.endDay) {
            period = 'new_year';
        }
    }
    if (!period) return;

    const targetYear = month === 12 ? now.getFullYear() + 1 : now.getFullYear();
    const PREF_KEY = 'gradaly_site_holiday_enabled';
    const isEnabled = () => {
        try {
            const raw = localStorage.getItem(PREF_KEY);
            if (raw === 'false' || raw === '0') return false;
        } catch (_) {}
        return true;
    };

    const getGreeting = (langCode) => {
        const l = (langCode || document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
        const byLang = {
            fr: period === 'new_year'
                ? `✨ Bonne année ${targetYear} & joyeuses corrections ! (Bon courage pour la session de janvier)`
                : `❄️ Joyeuses fêtes & joyeuses corrections pour ${targetYear} ! (Moins de stylo rouge, plus de repos)`,
            nl: period === 'new_year'
                ? `✨ Gelukkig ${targetYear} & vlot nakijken! (Succes met de januari-examens)`
                : `❄️ Fijne feestdagen & Happy Grading voor ${targetYear}! (Minder rode pen, meer rust)`,
            de: period === 'new_year'
                ? `✨ Frohes ${targetYear} & entspanntes Korrigieren! (Viel Erfolg bei den Januar-Prüfungen)`
                : `❄️ Frohe Feiertage & Happy Grading für ${targetYear}! (Weniger Rotstift, mehr Erholung)`,
            es: period === 'new_year'
                ? `✨ ¡Feliz ${targetYear} y felices correcciones! (Ánimo con los exámenes de enero)`
                : `❄️ ¡Felices fiestas y Happy Grading para ${targetYear}! (Menos bolígrafo rojo, más descanso)`,
            it: period === 'new_year'
                ? `✨ Buon ${targetYear} e buone correzioni! (In bocca al lupo per gli esami di gennaio)`
                : `❄️ Buone feste e Happy Grading per il ${targetYear}! (Meno penna rossa, più relax)`,
            tr: period === 'new_year'
                ? `✨ Mutlu ${targetYear} ve keyifli notlandırmalar! (Ocak sınavlarında kolaylıklar)`
                : `❄️ İyi tatiller ve ${targetYear} için Happy Grading! (Daha az kırmızı kalem, daha çok dinlenme)`,
            zh: period === 'new_year'
                ? `✨ ${targetYear} 新年快乐，批改轻松！（一月考试季加油）`
                : `❄️ 节日快乐，祝 ${targetYear} 批改愉快！（少一点红笔，多一点休息）`,
            ja: period === 'new_year'
                ? `✨ ${targetYear}年も快適な採点を！（1月の試験シーズンも応援しています）`
                : `❄️ 素敵なホリデーと${targetYear}年の Happy Grading を！（赤ペン控えめ、ゆっくり休息）`,
            ko: period === 'new_year'
                ? `✨ ${targetYear}년 새해 복 많이 받으시고 즐거운 채점 되세요!`
                : `❄️ 즐거운 연말과 ${targetYear}년 Happy Grading! (빨간 펜은 줄이고 휴식은 넉넉히)`,
            en: period === 'new_year'
                ? `✨ Happy New Year & Happy Grading for ${targetYear}! (May your January exam stack fly by)`
                : `❄️ Happy Holidays & Happy Grading for ${targetYear}! (Less red pen, more cheer)`
        };
        return byLang[l] || byLang.en;
    };

    const SANTA_HAT_SVG = `
        <svg viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
             class="gradaly-holiday-hat" style="position:absolute;top:-10px;right:-8px;width:21px;height:21px;transform:rotate(16deg);pointer-events:none;filter:drop-shadow(0 1px 1.5px rgba(15,23,42,0.22));">
            <path d="M5 23C6.5 12.5 14 5.5 23.5 6.5C27.5 7 30.5 9.5 31.5 13.5C28 11.8 24.5 12.2 22.8 14.5C21.5 16.2 21.8 19.5 22.2 23H5Z" fill="#DC2626"/>
            <path d="M14 9.5C18.5 7 24.5 7.5 29.2 11.2C26.5 10.6 23.5 11.3 21.8 13.5C20.5 15.2 20.5 18.8 20.9 22.2H15.5C15.2 17.5 15.6 12.6 14 9.5Z" fill="#B91C1C" fill-opacity="0.32"/>
            <rect x="3.5" y="21.5" width="20.5" height="5.2" rx="2.6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="0.7"/>
            <circle cx="31.3" cy="14.2" r="3.2" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="0.7"/>
        </svg>`;

    const HOLIDAY_FAVICON_DATA_URI = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">' +
        '<rect x="2" y="6" width="28" height="28" rx="7" fill="#4F46E5"/>' +
        '<text x="16" y="25.5" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="17" fill="#FFFFFF">G</text>' +
        '<g transform="translate(13,-1) rotate(14) scale(0.66)">' +
        '<path d="M5 23C6.5 12.5 14 5.5 23.5 6.5C27.5 7 30.5 9.5 31.5 13.5C28 11.8 24.5 12.2 22.8 14.5C21.5 16.2 21.8 19.5 22.2 23H5Z" fill="#DC2626"/>' +
        '<rect x="3.5" y="21.5" width="20.5" height="5.2" rx="2.6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="0.8"/>' +
        '<circle cx="31.3" cy="14.2" r="3.2" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="0.8"/>' +
        '</g></svg>'
    );

    const styleEl = document.createElement('style');
    styleEl.textContent = `
        @keyframes gradaly-web-snowfall {
            0% { transform: translate3d(0, -10px, 0); }
            50% { transform: translate3d(var(--snow-drift, 14px), 260px, 0); }
            100% { transform: translate3d(calc(var(--snow-drift, 14px) * -0.5), 540px, 0); }
        }
        .gradaly-web-snowflake {
            position: absolute;
            top: -10px;
            border-radius: 9999px;
            background: radial-gradient(circle, rgba(147,197,253,0.9) 0%, rgba(129,140,248,0.35) 70%, transparent 100%);
            animation: gradaly-web-snowfall linear infinite;
            pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
            .gradaly-web-snow-layer { display: none !important; }
        }
        html.gradaly-holiday-off .gradaly-holiday-decor { display: none !important; }
    `;
    document.head.appendChild(styleEl);

    const originalFaviconLink = document.querySelector('link[rel="icon"]');
    const originalFaviconHref = originalFaviconLink ? originalFaviconLink.getAttribute('href') : 'favicon.svg';

    const syncFavicon = (active) => {
        if (!originalFaviconLink) return;
        originalFaviconLink.setAttribute('href', active ? HOLIDAY_FAVICON_DATA_URI : originalFaviconHref);
    };

    const mount = () => {
        const active = isEnabled();
        document.documentElement.classList.toggle('gradaly-holiday-off', !active);
        syncFavicon(active);

        const nav = document.querySelector('nav');
        if (nav) {
            // Subtle festive top accent line on navbar
            const strip = document.createElement('div');
            strip.className = 'gradaly-holiday-decor';
            strip.setAttribute('aria-hidden', 'true');
            strip.style.cssText = 'position:absolute;top:0;left:0;right:0;height:2px;pointer-events:none;background:linear-gradient(90deg,rgba(16,185,129,0.75),rgba(251,191,36,0.85),rgba(244,63,94,0.75));';
            nav.appendChild(strip);

            // Santa hat on the "G" logo badge
            const logoBox = nav.querySelector('a > div.bg-indigo-600');
            if (logoBox) {
                logoBox.style.position = 'relative';
                const hatWrap = document.createElement('span');
                hatWrap.className = 'gradaly-holiday-decor';
                hatWrap.innerHTML = SANTA_HAT_SVG;
                logoBox.appendChild(hatWrap);
            }

            // Discreet snowflake toggle button in navbar right controls
            const rightControls = nav.querySelector('.flex.items-center.space-x-4, .flex.items-center.gap-3');
            if (rightControls) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.id = 'gradaly-holiday-toggle-btn';
                const updateBtnStyle = (on) => {
                    btn.className = on
                        ? 'inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sky-50 text-sky-600 border border-sky-200 hover:bg-sky-100 transition cursor-pointer text-xs'
                        : 'inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white text-slate-400 border border-slate-200 hover:text-sky-600 hover:bg-slate-50 transition cursor-pointer text-xs';
                    const l = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
                    btn.title = l === 'fr'
                        ? (on ? 'Habillage Fêtes actif — Cliquer pour désactiver' : "Activer l'habillage Fêtes de fin d'année")
                        : (on ? 'Holiday theme active — Click to disable' : 'Enable holiday theme');
                    btn.setAttribute('aria-label', btn.title);
                };
                btn.innerHTML = '<i class="fas fa-snowflake"></i>';
                updateBtnStyle(active);
                btn.addEventListener('click', () => {
                    const next = !isEnabled();
                    try { localStorage.setItem(PREF_KEY, next ? 'true' : 'false'); } catch (_) {}
                    document.documentElement.classList.toggle('gradaly-holiday-off', !next);
                    syncFavicon(next);
                    updateBtnStyle(next);
                });
                rightControls.appendChild(btn);
            }
        }

        // Gentle Hero snowfall & greeting pill on home page
        const hero = document.querySelector('body > div.relative.overflow-hidden');
        if (hero) {
            const snowLayer = document.createElement('div');
            snowLayer.className = 'gradaly-holiday-decor gradaly-web-snow-layer';
            snowLayer.setAttribute('aria-hidden', 'true');
            snowLayer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;';
            const flakes = [
                { left: '6%', size: 5, dur: 14, delay: -2, op: 0.45, drift: 16 },
                { left: '15%', size: 4, dur: 18, delay: -8, op: 0.35, drift: -14 },
                { left: '25%', size: 6, dur: 16, delay: -4, op: 0.4, drift: 20 },
                { left: '38%', size: 4, dur: 19, delay: -11, op: 0.35, drift: -12 },
                { left: '52%', size: 5, dur: 15, delay: -6, op: 0.42, drift: 14 },
                { left: '66%', size: 6, dur: 20, delay: -13, op: 0.34, drift: -18 },
                { left: '78%', size: 4, dur: 14, delay: -3, op: 0.44, drift: 16 },
                { left: '89%', size: 5, dur: 17, delay: -9, op: 0.38, drift: -14 }
            ];
            flakes.forEach((f) => {
                const s = document.createElement('span');
                s.className = 'gradaly-web-snowflake';
                s.style.cssText = `left:${f.left};width:${f.size}px;height:${f.size}px;opacity:${f.op};animation-duration:${f.dur}s;animation-delay:${f.delay}s;--snow-drift:${f.drift}px;`;
                snowLayer.appendChild(s);
            });
            hero.insertBefore(snowLayer, hero.firstChild);

            const heroInner = hero.querySelector('.max-w-6xl');
            if (heroInner) {
                heroInner.style.position = 'relative';
                heroInner.style.zIndex = '1';
                const pillWrap = document.createElement('div');
                pillWrap.className = 'gradaly-holiday-decor mb-3';
                const pill = document.createElement('span');
                pill.id = 'gradaly-holiday-greeting-pill';
                pill.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-50/90 text-slate-700 border border-sky-200/80 shadow-2xs';
                pill.textContent = getGreeting(document.documentElement.lang);
                pillWrap.appendChild(pill);
                heroInner.insertBefore(pillWrap, heroInner.firstChild);
            }
        }
    };

    window.__gradalyUpdateHolidayLang = (langCode) => {
        const pill = document.getElementById('gradaly-holiday-greeting-pill');
        if (pill) pill.textContent = getGreeting(langCode);
        const btn = document.getElementById('gradaly-holiday-toggle-btn');
        if (btn) {
            const on = isEnabled();
            const l = (langCode || 'en').toLowerCase().slice(0, 2);
            btn.title = l === 'fr'
                ? (on ? 'Habillage Fêtes actif — Cliquer pour désactiver' : "Activer l'habillage Fêtes de fin d'année")
                : (on ? 'Holiday theme active — Click to disable' : 'Enable holiday theme');
            btn.setAttribute('aria-label', btn.title);
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
})();
