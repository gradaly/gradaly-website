# 📋 Gradaly — Release History & Changelog

Complete chronological log of all Gradaly releases, metadata, and release notes.

## Gradaly v5.0.2 (`v5.0.2`) — 2026-11-30

### What's New in Gradaly v5.0.2
- **Responsive Low-Resolution Layout**: Adaptive top navigation bar ensuring Settings, AI Usage, and Shortcuts buttons remain accessible at all window sizes and font scaling levels.
- **Resizable & Collapsible Workspace Columns**: Added drag-to-resize splitters (with double-click reset and persistent widths) and quick-collapse toggles for side panels in the Grading, Canvas & Questions, and Matching tabs.
- **Cumulative Update Changelog & Version History**: The update dialog now displays all changes accumulated since your currently installed version, and a complete Version History viewer is available in the About dialog.

---

## Gradaly v5.0.1 (`v5.0.1`) — 2026-11-24

### 🚀 Gradaly v5.0.1 — Smooth PDF Viewer Scrolling & Layout Stability
- **Fixed PDF Viewer Rapid Scroll Oscillation & CPU Spike**: Eliminated an asynchronous page state echo loop and redundant PDF canvas re-renders when scrolling rapidly up and down through multi-page student copies in the Grading and Review tabs.
- **Stabilized Grading Right-Panel Page Indicator**: Fixed the height of the page mismatch indicator banner in the Grading tab so that crossing page boundaries while scrolling never shifts the rubric criteria or feedback editors below it.

---

## Gradaly v5.0.0 (`v5.0.0`) — 2026-11-19

### 🚀 Gradaly v5.0.0 — Multi-Model Benchmark Suites, Mutually Exclusive `OR` Criteria & Local AI Token Usage Ledger

- **Multi-Model Benchmark & Regression Test Suites**: Capture human-validated exam copies and questions (`⭐`) into reusable benchmark suites to evaluate and compare AI models side-by-side (Google Gemini, OpenAI, Anthropic Claude, OpenRouter, institutional servers, and local Ollama). Includes a structured provider/model selector, mandatory pre-flight Vision & Python sandbox verification before campaign launch, configurable multi-threaded execution (`1–16` parallel workers with VRAM protection for local Ollama), a live multi-phase progress bar, detailed accuracy metrics (MAE, exact match rate, per-criterion F1, latency, token usage), and 1-click opening of any benchmark suite as a full Gradaly project to inspect and refine ground truth.
- **Mutually Exclusive Rubric Criteria (`OR` Groups) & Malus Tiers**: Link consecutive positive criteria (e.g., partial credit *OR* full credit tiers) or negative malus criteria into mutually exclusive `OR` groups — manually or via the AI Rubric Assistant. Checking one criterion in an `OR` group automatically unchecks the others, `Max possible` / `Min possible` bounds are computed accurately per group, and `OR` groups are clearly displayed across the Grading Console, Annotated PDFs, Review Portal, and Encrypted Student Web Portals.
- **Gap-Insertion Drag-and-Drop & Unified Render / Edit KaTeX Toggle**: Reorder questions, PDF pages, individual criteria, or entire `OR` criterion groups together with an explicit visual gap-insertion indicator. Added a unified **Render / Edit** button across criterion descriptions, question grading instructions, project AI prompts, AI justifications, and student feedback to seamlessly switch between live Markdown + KaTeX math rendering and source editing.
- **100% Local AI Token Usage Ledger, Time-Series Charts & Custom Pricing (`~/.gradaly_ai_usage.jsonl`)**: Every AI call (single & batch grading, rubric assistant, prompt coherence checks, diagnostics, and benchmark campaigns) automatically logs input and output/reasoning tokens, date, provider, and model locally on your machine with zero student personal data. Open **AI Usage & Costs** (`Coins` icon in the header or in Settings) to view daily/monthly bar charts and cumulative curves, filter by provider/model/category, export to CSV, reset the ledger, and configure custom `$ / 1M` input/output token rates strictly for providers and models you have previously used.

---

## Gradaly v4.6.0 (`v4.6.0`) — 2026-11-19

### 🌍 Dedicated Project Language (Independent of UI Language) & OpenRouter Python Sandbox
- **Dedicated Project Language (`v4.6.0`)**: Each project now carries its own explicit language (chosen at project creation and configurable at any time via the header language badge or *Project AI Settings*), completely independent of Gradaly's interface language. An instructor can work in a French UI while designing rubrics, running AI grading, generating individualized student feedback, and exporting annotated PDFs, Excel gradebooks, Moodle CSVs, QR slips, or Web Portals in English (or any of the 10 supported languages) — and vice versa. Removed the ambiguous `auto` prompt language mode, with automatic migration for existing projects.
- **OpenRouter Native Python Code Execution (`openrouter:shell`)**: Enabling *Python Code Execution (Calculations & Verification)* in Advanced Settings now works natively with OpenRouter models via `openrouter:shell` on `/api/v1/responses` (during grading, rubric design, and the 1-click sandbox test), alongside a dedicated computation status dot in the header (sky-blue when active & supported, red when disabled or unsupported).
- **Core Runtime & UI Refinements**: Upgraded Tauri runtime and plugins to `v2.12.7` and simplified the Settings text size selector to clean `A-` / `A+` controls.

---

## Gradaly v4.5.0 (`v4.5.0`) — 2026-11-18

### 🌍 10-Language Support, Native Cloud Demo Projects & Unicode/CJK PDF Engine
- **10-Language Support Across Gradaly**: Full localization of the Desktop interface, AI grading & rubric assistant prompts, student & teacher web portals, Excel/Word/CSV/Moodle exports, and offline OCR matching in **French, English, Dutch, German, Spanish, Italian, Turkish, Simplified Chinese, Japanese, and Korean**.
- **Native Cloud Demo Projects in All 10 Languages**: Creating an Exam or QR Practice demo project now automatically fetches a 100% natively localized demo (canvas, 20 handwritten student copies, roster, rubric, and AI feedbacks) matching your active language, with local caching and seamless offline fallback while reducing installer size by ~4 MB.
- **Cross-Platform Unicode & CJK PDF Engine**: Bundled Noto Sans Unicode & CJK fonts with automatic kinsoku line wrapping and glyph fallback for zero-crash annotated PDF and QR slip generation on macOS, Windows, and Linux.

---

## Gradaly v4.4.0 (`v4.4.0`) — 2026-11-17

### New Features & Improvements
- **Native Python Code Execution Sandbox (`code_execution` / `code_interpreter`) & Compatibility Test**: Added an advanced setting (disabled by default) enabling native server-side Python code execution during rubric design and copy evaluation across Google Gemini (`code_execution`), OpenAI (`/v1/responses` `code_interpreter`), and Anthropic (`/v1/messages` `code_execution_20250825`), complete with a one-click model compatibility diagnostic button.
- **Live AI Query & Image Inspector (`👁️ AI Query`) & Statement Source Selector (`Student Copy` vs. `Canvas`)**: Added a per-question `AI Statement: [Student Copy] / [Canvas]` option (essential when student copies contain individualized numerical parameters) and an interactive `👁️ AI Query` modal in the Grading and Review tabs to inspect the exact cropped/stitched image, its source breakdown, System & User prompts, and the full HTTP JSON payload.
- **Enhanced `.debug/grading/inspect.html` Diagnostic Reports**: When AI Debug Mode is enabled, every evaluation generates a standalone visual `inspect.html` report alongside `image_source.json`, `request_payload.json`, `prompt.txt`, `image.jpg`, and `raw_api_response.json` (including any executed Python code and stdout).
- **Single-Question Evaluation Interrupt (`✕ Stop`) & Flexible Annotated PDF Filenames**: Added an instant interrupt button when evaluating a single question on a single copy, customizable filename patterns (`{nom}`, `{prenom}`, `{id}`, `{projet}`, `{copie}`, `{groupe}`) for annotated PDF exports, full pagination for Vision model discovery, and bounded timeouts for local Apple Vision OCR matching.

---

## Gradaly v4.3.0 (`v4.3.0`) — 2026-11-15

### 🎓 Moodle Gradebook & Assignment Export (with Online Copy Links)
- **Direct Moodle Gradebook CSV Export**: Generate UTF-8 CSV files tailored for *Moodle Gradebook → Import → CSV file*, including Student ID (`ID number`), Email, Name, Group, scaled total Grade (raw scale, `/20`, or `/100`), optional per-question columns (`Q1, Q2...`), and rich Feedback.
- **Moodle Assignment Grading Worksheet Auto-Fill**: Load an existing *"Offline grading worksheet"* CSV downloaded from a Moodle *Assignment*, automatically match students by ID number or Email, and populate the `Grade` and `Feedback comments` columns in-place.
- **Embedded Personal Consultation Links in Moodle**: Automatically include each student's clickable encrypted Web Portal link (`portal.gradaly.io`) and per-question score breakdown inside Moodle's Feedback field — giving students 1-click access to their graded copy directly from Moodle without relying on email delivery.

---

## Gradaly v4.2.0 (`v4.2.0`) — 2026-11-14

### 🚀 New Features & Improvements
- **High-Speed Parallel Online Copy Synchronization**: Replaced sequential copy syncing with a hardware-aware 2-stage pipeline (multi-core CPU preparation pool + 10 concurrent HTTP/2 binary `application/octet-stream` upload streams), off-thread JPEG encoding, and KaTeX/MathJax caching, cutting sync times for large exams (600+ copies) by up to 8x.
- **Full 2D Keyboard Navigation & Fast Grading Shortcuts**: Navigate between copies/students (`↑` / `↓` or `K` / `J`) across all tabs, switch questions or PDF pages (`←` / `→` or `H` / `L`), toggle rubric criteria directly with number keys `1`–`9`, validate manually with `V`, and press `?` at any time to open the Keyboard Shortcuts cheat sheet.
- **High-DPI Scan Detection & One-Click 200 DPI Optimization**: Automatically detects scans above 220 DPI during import and offers native downscaling to 200 DPI to significantly reduce project size and speed up sharing and AI grading.
- **Resend Batch Email Delivery & Quota Diagnostics**: Upgraded student notification emails to use the Resend Batch API (up to 10x faster delivery for large cohorts) with precise quota/rate-limit diagnostics, Test/Dry-Run mode, and seamless resume for unsent recipients.
- **Faster Cloud Project Sharing & Large Archive Support**: Switched cloud project sharing to raw binary transfers (`application/octet-stream`) with 5 MB chunks, 4x parallel workers, automatic retry, and chunked IPC transfers supporting 400+ MB archives.
- **Question-Level Parallel AI Grading & Optional Anomaly Detection**: Parallelized AI evaluation across `(copy, question)` pairs with shared PDF caching, plus optional automatic detection and filtering of grading anomalies.

---

## Gradaly v4.1.0 (`v4.1.0`) — 2026-11-11

### New Features & Improvements
- **On-Demand Copy Integrity Audit & Thumbnail Strip (Copies Tab)**: Added an on-demand verification tool to detect missing pages, extra pages, swapped pages, upside-down (180°) pages, landscape pages, and optional blank pages before grading, complete with anomaly filtering and one-click PDF repair.
- **High-Precision Multi-Scale RANSAC + Web Worker Pool**: Uses 2x2 supersampled template corner anchors, soft-clamped ink normalization for thin LaTeX box templates, cycle-based swap validation (including swaps with blank/draft pages), and multi-scale similarity RANSAC across a parallel Web Worker pool for fast, zero-false-positive detection.

---

## Gradaly v4.0.3 (`v4.0.3`) — 2026-11-11

### Improvements & Fixes
- **Academic License Activation & Network Diagnostics**: Migrated the academic license authority to `portal.gradaly.io` with automatic fallback, added native OS root certificate support (`rustls-tls-native-roots`) for enterprise proxies/firewalls, and introduced an interactive network diagnostic & troubleshooting assistant when a local firewall or antivirus blocks activation.
- **AI Grading Settings**: Updated the recommended OpenAI model to `gpt-5.6-sol`, simplified the model selector with a direct link to https://benchlm.ai/compare, and increased the maximum parallel grading workers limit up to 64.

---

## Gradaly v4.0.2 (`v4.0.2`) — 2026-11-07

### ✨ What's New in Gradaly v4.0.2
- **Terms of Use, Disclaimer of Liability & EU AI Act / GDPR / FERPA Compliance**: Added a comprehensive 7-point legal notice and first-launch acceptance dialog covering "As Is" software warranty, instructor responsibility for rubric design and final grades, mandatory human oversight under the European AI Act (EU AI Act High-Risk education framework), third-party AI provider / API key billing disclaimer, GDPR & FERPA/COPPA data controller obligations and endpoint/decryption-link security, liability cap, and indemnification.
- **Rubric & Grading Data Integrity**: Deleting a question strictly removes only that question across all grading JSON files (`gradings/*.json`, `solution_grading.json`, `rubric_chats.json`). Deleting a criterion within a question automatically resets the grading for that specific question (`pending`) across all graded copies.
- **Clean `.gradaly` Archive Export & Import + SemVer Protection**: `.gradaly` project exports strictly exclude AI chat history (`rubric_chats.json`) and export/import only active questions from `config.json`. Added strict SemVer protection blocking imports from newer Gradaly versions while migrating older archives.
- **AI Grading Reliability & Linux Stability**: Added automatic multi-step fallback for Google Gemini (`gemini-3.8-flash`) and tuned token budgets for OpenRouter `z-ai/glm-5.3-flash`, plus Linux X11/WebKitGTK stability improvements.

---

## Gradaly v4.0.1 (`v4.0.1`) — 2026-11-04

### ✨ What's New in Gradaly v4.0.1
- **Rubric & Grading Data Integrity**: Deleting a question now strictly removes only that question across all grading JSON files (`gradings/*.json`, `solution_grading.json`, `rubric_chats.json`) without affecting other questions. Deleting a criterion within a question now automatically resets the grading for that specific question (`pending`) across all graded copies so outdated evaluations are never retained.
- **Clean `.gradaly` Archive Export & Import + SemVer Protection**: `.gradaly` project exports now strictly exclude AI chat history (`rubric_chats.json`) and export/import only active questions from `config.json` and their corresponding gradings. Added strict SemVer protection blocking imports from newer Gradaly versions while automatically migrating archives exported from older versions.
- **Instant Project List Refresh**: Importing a `.gradaly` archive now immediately updates the sidebar and welcome screen project lists without requiring an application restart.
- **AI Grading Reliability (Gemini & OpenRouter GLM-5.3 Flash)**: Added automatic multi-step fallback for Google Gemini (`gemini-3.8-flash`) when safety/recitation filters return an empty candidate, and tuned reasoning effort (`low`) and token budgets for OpenRouter `z-ai/glm-5.3-flash` to prevent truncated JSON responses.
- **Linux AppImage & Ubuntu 22.04 Focus/Display Stability**: Enabled X11/XWayland fallback (`GDK_BACKEND=x11`), disabled WebKitGTK DMA-BUF compositing (`WEBKIT_DISABLE_COMPOSITING_MODE=1`), and suppressed `canberra-gtk-module` warnings on Linux to prevent window focus loss when switching from fullscreen terminals.

---

## Gradaly v4.0.0 (`v4.0.0`) — 2026-10-26

### ✨ What's New in Gradaly v4.0.0
- **2-in-1 Dual-Mode Architecture (Exam Grading & Practice QR)**: Gradaly now combines two complementary tools in one native desktop app: (1) **Summative Exam Mode** for teachers to grade scanned student copies (100% human, AI-assisted, or in a team), and (2) **Formative Practice & Self-Assessment QR Mode** for students to practice autonomously on paper with their smartphone.
- **Printable QR Exercise Worksheets & Student Smartphone App (Zero Key Required on Portal)**: Stamp general and per-question QR codes (`?q=Q1`) onto your PDF exercise sheets. Students solve on paper, scan the QR code, photograph their handwritten work, and receive instant rubric feedback and Reference Solution (`Solutionnaire`) unlocking after their 1st attempt — with **zero API key required on `portal.gradaly.io`** (built-in anonymous AI relay) or an optional personal Gemini API key.
- **Built-In Smartphone Simulator (Free) & Zero-Knowledge Publication (Pro)**: Preview and test the mobile student experience directly inside Gradaly for free, and publish encrypted sessions to `portal.gradaly.io` (60/180/365 days) or export standalone `.zip` packages with Gradaly Pro.
- **Split Statement & Answer Zones (`ANSWER_ZONES`) and Reference Solution Zones (`SOLUTION_ZONES`)**: Define separate statement and student answer bounding boxes when questions and answer spaces are on different pages, and draw dedicated bounding boxes on the Reference Solution PDF.
- **Practice Project Sharing & Selective Merge**: Share `.gradaly` archives or encrypted Cloud links and selectively merge rubrics, criteria, and QR settings for Practice projects.
- **4 Built-In Demo Projects (FR & EN)**: Explore `Demo Exam FR`, `Demo Exam EN`, `Demo Entraînement FR`, and `Demo Practice EN` out of the box.

---

## Gradaly v3.0.2 (`v3.0.2`) — 2026-10-24

### ✨ New Features & Improvements
- **Geometric Copy Alignment (2D RANSAC)**: Automatically detect and correct printer scaling, rotation, and scanner offsets across student copies relative to the reference canvas, with instant cancellation support during per-copy calibration.
- **1-Click PDF Page Reordering & Rotation**: Swap adjacent pages directly from the PDF viewer separator or open the thumbnail grid modal to reorder and rotate pages (`+90°`, `180°`, `-90°`) for one or multiple copies.
- **Filter by Selected Copies in Grading**: Added a symmetric 2×2 filter bar (`All`, `Selected (N)`, `To grade`, `Graded`) and reorganized the copies list header for a cleaner workspace.
- **Unified Solutionnaire & AI Rubric Editing**: Unified `Solutionnaire` terminology across the UI, redesigned the criteria toolbar with a full-width *Design / Edit with AI* button, and enabled direct conversational editing of existing rubrics.
- **Enhanced OCR & Automatic Student Matching**: Rendered identification zone crops at 2.5× resolution (180 DPI), added multiset canvas token subtraction, improved spaced student ID reassembly, supported `"Last, First"` CSV rosters, and preserved live matching progress across tab switches.

---

## Gradaly v3.0.1 (`v3.0.1`) — 2026-10-23

## What's New in Gradaly v3.0.1

- **Adjustable Interface & Grading Text Size (`90%` to `130%`)**: Customize the font size of the application (rubrics, criteria descriptions, AI justifications, student feedback, and student lists) directly in **Settings (⚙️)** or anytime via keyboard shortcuts (`Ctrl/Cmd +`, `Ctrl/Cmd -`, `Ctrl/Cmd + 0`).
- **Windows / Parallels Desktop Shared Folders Support**: Improved directory deletion and project renaming compatibility on network and virtualized drives (`\\Mac\Home\Documents`).
- **Unified Multi-Platform Application Icons**: Unified high-resolution Gradaly desktop icons across macOS, Windows, and Linux.

---

## Gradaly v3.0.0 (`v3.0.0`) — 2026-10-23

### 🚀 Gradaly v3.0.0 — Collaborative Exam Grading & Selective Merge

#### ✨ New Features (Gradaly Pro)
- **Collaborative Project Sharing (`.gradaly` Archives & Encrypted Cloud Links)**: Share a full exam project or a lightweight subset (e.g., rubric & gradings only, `< 500 KB`) with colleagues and teaching assistants. Cloud links use client-side **Zero-Knowledge AES-256-GCM encryption** (`#k=...` URL fragment) with real-time progress bars.
- **Selective Per-Question Import & Merge**: Import a colleague's `.gradaly` archive or Cloud link as a new project, or selectively merge specific questions (rubrics and/or student gradings) into your existing project with SHA-256 canvas verification, conflict protection, and automatic backups.

#### 🛠️ Improvements & Fixes
- **Windows & Linux Application Icons**: Unified the Windows (`.ico`) and Linux (`.deb`, `.rpm`, `.AppImage`) application icons with the official macOS Gradaly icon.
- **Parallels Desktop & Shared Folders Compatibility (Windows)**: Fixed `os error 87` (`The parameter is incorrect`) when deleting or renaming projects stored in Parallels Shared Folders (`\\Mac\Home\Documents`) or network drives.
- **Interactive Bilingual User Manual**: Expanded documentation with step-by-step API key setup, rubric creation guidelines, AI Rubric Assistant workflow, and comprehensive FAQ.

---

## Gradaly v2.1.2 (`v2.1.2`) — 2026-10-21

### 🚀 Highlights & Improvements (v2.1.2)

- **Vertical Multi-Page Web Viewer**: Upgraded student web exports, online portal copies, and teacher review portals to display all copy pages stacked vertically (just like the Grading tab), supporting questions that span multiple pages with accurate per-page bounding box overlays and smooth auto-scrolling.
- **Bounding Box Normalization Fix**: Fixed an issue where question zones defined in PDF coordinates were not displayed in web exports.
- **External Links & Document Opening Fix**: Fixed the "View this copy online" and "Open document" buttons across macOS, Windows, and Linux.
- **UI Wording Simplification**: Replaced technical "Zero-Knowledge" terminology with clearer "End-to-End Encryption" phrasing across the interface.

---

## Gradaly v2.1.1 (`v2.1.1`) — 2026-10-19

### 🚀 Highlights & Improvements (v2.1.1)

- **Ultra-Lightweight 100% Vector PDF Grading Reports & Math**: Grading report pages (summary cover page, evaluation cards, rubrics, justifications, feedback, and LaTeX mathematical formulas) are now generated as native PDF vector text and vector Bézier curves instead of rasterized images across all PDF and Web export modes, reducing report page size by over 98% while delivering razor-sharp print and zoom quality.
- **Faster Web Portal Publishing & Instant Cancellation**: Reuses compressed scan pages for heavy multi-megabyte exam scans during Web Portal publishing, adds intra-copy cancellation with immediate HTTP abort when clicking "Cancel", and saves publishing progress incrementally.
- **Anthropic Model List Cleanup**: Removed retired Claude 3.5 Haiku, Claude 3.7 Sonnet, and Claude Sonnet 4 fallback identifiers in favor of Claude Sonnet 4.6, Claude Opus 4.6, and Claude Haiku 4.5.

---

## Gradaly v2.1.0 (`v2.1.0`) — 2026-10-17

### Multi-Provider AI Support & Linux Arch/CachyOS Compatibility (v2.1.0)

- **Multi-Provider AI Ecosystem**:
  - Native support for **Anthropic Claude** (Claude Sonnet 4.6, Claude Haiku 4.5, Claude Opus 4.6 with asynchronous Message Batches API), **OpenRouter** (Qwen 3.6 Plus, Qwen 3.5 Flash, Gemma 4 31B, Llama 4 Maverick), and **Ollama** (100% local vision models) alongside **Google Gemini** and **OpenAI**.
- **Linux Arch / CachyOS AppImage Compatibility**:
  - Excluded conflicting low-level libraries (`libpcre2`, `libmount`, `libblkid`, `libsystemd`, `libudev`) from the AppImage bundle to ensure native compatibility with recent rolling-release distributions (Arch Linux, CachyOS, Fedora).
- **AI Batch Integration & JSON Resilience**:
  - Improved asynchronous batch tracking, automatic result integration across Gemini, OpenAI, and Anthropic, and hardened JSON response repair.

---

## Gradaly v2.0.1 (`v2.0.1`) — 2026-10-13

### ⚡ Robustesse & Évaluation IA

• **Résilience accrue des requêtes Gemini** : Augmentation du délai d'attente à 120s et réessais automatiques avec backoff exponentiel en cas de micro-coupure réseau ou de questions mathématiques complexes nécessitant un temps de réflexion prolongé.
• **Assistant Barème IA** : Affichage exclusif du rendu final typographique et des formules mathématiques dans la grille des critères proposés.

---

## Gradaly v2.0.0 (`v2.0.0`) — 2026-10-13

### 🎉 Gradaly v2.0.0 — Portail Web Zero-Knowledge, Fiches QR & Assistant Barème IA

#### 🌐 Portail de Consultation Web Zero-Knowledge
- **Publication en ligne sécurisée** : Publiez les copies d'examen corrigées sur le portail web chiffré de bout en bout.
- **Confidentialité absolue** : Tout ce qui est stocké en ligne est chiffré localement en AES-256 (Zero-Knowledge). La clé secrète réside exclusivement dans le fragment d'URL (`#k=...`) côté étudiant.

#### ✉️ Notification Automatisée par E-mail
- **Envoi automatisé des résultats** : Notification directe et élégante des étudiants avec leur note et leur lien magique personnalisé en 1 clic.

#### 🖨️ Fiches d'accès individuelles avec QR Code (Idéal Secondaire)
- **Planches de fiches découpables** : Génération de planches A4 de fiches à découper (jusqu'à 16 élèves par page) pour les écoles ou classes sans adresse e-mail.

#### ✨ Assistant Barème IA & Corrigé Type
- **Co-création interactive de critères** : Glissez-déposez votre corrigé PDF, copiez vos énoncés ou fournissez des exemples de bonnes et mauvaises réponses pour construire des critères fins au demi-point.

#### 🖥️ Consultation Directe Enseignant
- **Accès instantané** : Liens directs vers les copies publiées directement accessibles depuis le tableau de notation et l'export hub.

---

## Gradaly v1.0.27 (`v1.0.27`) — 2026-10-13

### Assistant Barème & Modernisation Gemini / Rubric Assistant & Gemini Migration (v1.0.27)

- **Glisser-déposer de PDF dans l'aide au barème / Drag-and-Drop PDF in Rubric Assistant** :
  - Possibilité de glisser-déposer directement un document PDF ou des images dans le dialogue d'aide au barème IA.
  - Conversion haute définition des pages pour une analyse visuelle et contextuelle instantanée par l'IA.
  - Drag-and-drop PDF documents or images directly into the AI rubric chat dialog with high-resolution page rendering.

- **Modernisation API Gemini 3+ / Gemini 3+ API Modernization** :
  - Migration vers `thinking_level` sémantique pour une meilleure rigueur de notation et suppression des paramètres d'échantillonnage obsolètes.
  - Migration to semantic `thinking_level` for enhanced evaluation reasoning and complete removal of deprecated sampling parameters.

---

## Gradaly v1.0.26 (`v1.0.26`) — 2026-10-12

Release v1.0.26

---

## Gradaly v1.0.25 (`v1.0.25`) — 2026-10-10

### Améliorations de l'interface et de la Correction IA

- **Tri naturel des questions** : Les questions sont désormais ordonnées chronologiquement par page et position verticale dans la modale d'évaluation IA et la navigation.
- **Bouton Question active seule** : Coche automatiquement la question ouverte en un clic dans la modale IA.
- **Sélecteur de portée** : Choix direct entre l'évaluation de toutes les copies cochées ou uniquement de la copie active affichée.
- **Remplacement complet par défaut** : L'évaluation IA remplace intégralement les critères et feedbacks sans blocage silencieux.

---

## Gradaly v1.0.24 (`v1.0.24`) — 2026-10-10

### ✨ Nouveautés & Améliorations
- **Estimation dynamique du temps restant** : affichage en direct du temps restant estimé et de la durée écoulée lors de la correction IA par lots.
- **Rendu haute fidélité des formules mathématiques LaTeX** : intégration des polyfills ECMAScript (Math.sumPrecise, Uint8Array, Set) assurant la compilation et l'affichage parfaits des polices Type 1 / CFF dans PDF.js.
- **Compatibilité étendue macOS** : résolution de l'écran blanc sur macOS Sonoma (Safari 17) via le polyfill global Iterator.

---

## Gradaly v1.0.23 (`v1.0.23`) — 2026-10-08

Release v1.0.23

---

## Gradaly v1.0.22 (`v1.0.22`) — 2026-10-08

### Nouveautés (v1.0.22) / What's New (v1.0.22)

- **Assistant de Barème Interactif & Banc d'Essai / Interactive Rubric Assistant & Solution Testing** :
  - Nouvel assistant conversationnel IA pour élaborer, challenger et affiner interactivement les critères d'évaluation d'une question.
  - Possibilité de tester le barème sur un corrigé type (solutionnaire PDF) avec retour immédiat sur les critères et la notation suggérée.
  - Remplacement direct et sécurisé des critères du barème en 1 clic.
  - Interactive AI Rubric Assistant dialog to co-design and refine fine-grained evaluation criteria.
  - Benchmark and test your rubric against a reference solution PDF before grading student copies.

- **Export Sélectif des Copies / Selective Copy Export** :
  - Export ciblé vers Excel, PDF et Portail Web pour une sélection de copies (via les cases à cocher de l'onglet Notation).
  - Génération facilitée de rapports de rattrapage, de groupes spécifiques ou d'échantillons de contrôle.
  - Export only selected copies to Excel, PDF, and Zero-Knowledge Web Portal.

- **Performances, CI & Raffinements / Performance & Infrastructure** :
  - Intégration de la compilation, signature et notarisation macOS automatisées dans GitHub Actions CI.
  - Réinitialisation instantanée et vectorisée des évaluations par question via Rust natif.
  - Pied de page cliquable discret `Gradaly • gradaly.io` intégré aux PDF annotés et au portail de consultation web.
  - Automated notarized macOS DMG builds via GitHub Actions CI and discreet gradaly.io links in exported assets.

---

## Gradaly v1.0.21 (`v1.0.21`) — 2026-09-30

### Nouveautés (v1.0.21) / What's New (v1.0.21)

- **Offre Académique UCLouvain / UCLouvain Academic Program** :
  - Nouveau système d'obtention de licence Pro sans carte bancaire pour les membres de l'UCLouvain (vérification par code OTP e-mail).
  - Gestion automatique des quotas (1 licence par personne, plafond de 2 appareils enregistrés).
  - Routage transparent des licences académiques (`UCL-PRO-...`) dans l'application avec maintien de la compatibilité Lemon Squeezy et mode hors-ligne préservé.
  - New zero-credit-card academic Pro license flow for UCLouvain faculty via email OTP verification.
  - Strict quota enforcement (1 license per person, 2 registered devices max) and seamless in-app activation.

- **Performances & Ergonomie / Performance & Usability** :
  - Optimisation du défilement des copies et pré-chargement en arrière-plan des copies adjacentes dans l'onglet Notation.
  - Intégration d'un lien d'accès direct vers l'offre académique dans la modale de licence.
  - Smooth copy scrolling and adjacent background pre-fetching in Grading tab.
  - Direct shortcut link to the academic program inside the license modal.

---

## Gradaly v1.0.20 (`v1.0.20`) — 2026-09-26

### Nouveautés (v1.0.20) / What's New (v1.0.20)

- **Ergonomie du canevas & Navigation / Canvas Ergonomics & Navigation** :
  - Nouveau sélecteur vertical et compact de questions au-dessus du canevas avec liste déroulante ergonomique et boutons de navigation rapide précédent/suivant (◀ / ▶).
  - New ergonomic and compact question dropdown selector above the canvas with fast previous/next navigation buttons (◀ / ▶).

- **Sécurisation du barème & Protection anti-molette / Rubric Protection & Anti-Wheel Safety** :
  - Désactivation stricte des ajustements accidentels de points lors du défilement à la souris ou au trackpad (mouse wheel) sur les contrôles numériques de critères.
  - Strict removal of unintended rubric points alteration caused by mouse wheel or trackpad scrolling over numerical steppers.

---

## Gradaly v1.0.19 (`v1.0.19`) — 2026-09-25

### Nouveautés (v1.0.19) / What's New (v1.0.19)

- **Gestion des copies & Sécurité / Copies Management & Safety** :
  - La suppression de copies (fichiers scannés PDF) est désormais strictement réservée à l'onglet Copies, avec sélection multiple et suppression en lot sécurisée.
  - PDF copy file deletion is now strictly restricted to the Copies tab, with multiple selection and safe batch deletion.

- **Réinitialisation granulaire des notations / Fine-grained Grading Reset** :
  - Dans l'onglet Notation, nouvelle modale permettant d'effacer les notes/critères (remise au statut 'UNGRADED'), les feedbacks et/ou les justificatifs pour la question active ou pour l'ensemble des copies.
  - In Grading tab, new modal allowing teachers to reset grades/criteria (setting questions to 'UNGRADED'), student feedback, and/or grader justifications for the active question or all copies.

- **Bilinguisme intégral (FR / EN) / Full Bilingual Support** :
  - Audit complet de l'interface avec traductions ajoutées pour l'intégralité des boutons (Reset), modales et infobulles.
  - Complete UI audit with full English translations for all buttons (Reset), modals and tooltips.

- **Positionnement pédagogique / Pedagogical Slogan** :
  - Adoption du slogan officiel « Mieux corriger, pour mieux former » / "Grade Smarter, not Harder".

---

## Gradaly v1.0.18 (`v1.0.18`) — 2026-09-24

### Nouveautés & Améliorations
- **Protection sélective de correction IA** : Précision du libellé de protection des notes (« Don't override grades » / « Ne pas écraser les notes »).
- **Internationalisation complète** : Traduction intégrale en anglais des dialogues d'exportation web Zero-Knowledge et de sélection de profils.
- **Documentation & Site Web** : Mise à jour des captures d'écran illustrant le flux de travail en 8 étapes et la publication sur pages personnelles universitaires.

---

## Gradaly v1.0.17 (`v1.0.17`) — 2026-09-24

### Nouveautés & Améliorations (v1.0.17)

- **Contrôle granulaire de l'écrasement IA (Override)** :
  - L'écrasement complet est désormais la norme par défaut, avec des options explicites "Ne pas écraser" distinctes pour les critères, le feedback et le justificatif.
  - Disponible aussi bien pour la notation par lot que pour la réévaluation unitaire d'une question dans le poste de travail.

- **Tri & Visualisation par note de question** :
  - Ajout d'une colonne dédiée à la note de la question active dans la liste des étudiants de l'onglet Notation.
  - Tri dynamique ascendant et descendant pour identifier instantanément les copies ayant tout bon, tout faux ou une note ciblée.

- **Support des questions multi-pages & Export PDF annoté** :
  - Résolution de la persistance multi-page des zones de question lors de la réouverture d'un projet.
  - Génération des PDF annotés prenant fidèlement en compte l'étendue multi-pages des questions pour insérer les pages de synthèse.

- **Robustesse LaTeX & KaTeX** :
  - Nettoyage et préservation stricte des antislashs `\` dans les retours IA (feedback et justification) pour éliminer les caractères de contrôle indésirables et fiabiliser le rendu des formules.

- **Standardisation `canvas.pdf` & Migration automatique** :
  - Renommage officiel du fichier canevas en `canvas.pdf` (projets de démo FR/EN) et migration automatique et transparente des anciens projets utilisateur à l'ouverture.

- **Fiabilité des mises à jour multiplateforme** :
  - Fiabilisation du vérificateur de mises à jour in-app sous Linux et Windows.

---

## Gradaly v1.0.16 (`v1.0.16`) — 2026-09-24

### Nouveautés et Améliorations (v1.0.16)

- **Onglet dédié à l'Import et la Gestion des Copies** :
  - Séparation ergonomique de l'import et de la gestion des copies dans un onglet autonome avec indicateurs d'état.
  - Guides contextuels et astuces d'utilisation intégrés pour assister l'enseignant à chaque étape.

- **Mémorisation Intelligente des Répertoires** :
  - Système générique mémorisant les derniers dossiers par catégorie et par projet pour tous les imports (copies, scans, canevas, étudiants) et exports (Excel, PDF annotés, portail web).
  - Préservation du nom de fichier par défaut lors des dialogues de sauvegarde.

- **OCR Gemini Vision Accéléré** :
  - Intégration du modèle ultra-rapide Flash-Lite (temps de réponse ~1,2s par copie, suppression du raisonnement superflu pour l'extraction d'en-tête).
  - Robustesse et tolérance accrues contre les délais réseau.

- **Robustesse du Rendu PDF & Scans** :
  - Rendu fiabilisé et optimisé pour les scans de copies haute résolution.

---

## Gradaly v1.0.15 (`v1.0.15`) — 2026-09-23

### Nouveautés (v1.0.15) / What's New (v1.0.15)

- **Portail de Restitution Étudiant Zéro-Knowledge / Zero-Knowledge Student Portal** :
  - Restitution interactive en ligne des copies d'examen chiffrées localement (AES-256-GCM).
  - Hébergement statique 100% libre sans serveur ni base de données (Cloudflare Pages, Netlify, Université).
  - Liens magiques 1-clic transmis aux étudiants avec fragment d'URL sécurisé (#k=).
  - Navigation par question, boîtes englobantes des réponses manuscrites, barème et critères validés.

- **Hub d'Exportation & Mode Découverte / Export Hub & Discovery Mode** :
  - Hub d'export unifié regroupant Excel officiel, archive ZIP des copies PDF annotées et Portail Web.
  - Mode Découverte permettant d'évaluer gratuitement chaque modalité d'exportation sur 1 copie test.
  - Gestion et test de désactivation de licence directement depuis l'application.

- **Robustesse & Corrections / Robustness & Fixes** :
  - Tolérance et auto-réparation intelligente des réponses JSON tronquées des LLMs.
  - Amélioration de la persistance de l'état de correction et de notation.

---

## Gradaly v1.0.14 (`v1.0.14`) — 2026-09-22

### Nouveautés (v1.0.14) / What's New (v1.0.14)

- **Persistance et navigation fluide entre Canevas et Copies / Seamless Navigation State Persistence** :
  - Maintien et restauration automatique de la copie étudiante sélectionnée, de la question active et de la page visualisée lors des allers-retours entre l'onglet Canevas et l'onglet Copies.
  - Transition instantanée sans rechargement des documents PDF en mémoire.
  - Automatically preserves and restores active student copy, question, and viewer page when toggling between Canvas and Copies tabs.

- **Ergonomie des paramètres avancés / Streamlined Advanced Settings** :
  - Suppression de l'option globale redondante de ton IA dans les paramètres avancés (le ton se configure désormais au niveau de chaque canevas d'examen).
  - Removed redundant global AI tone selector from advanced settings modal.

---

## Gradaly v1.0.13 (`v1.0.13`) — 2026-09-22

### Nouveautés (v1.0.13) / What's New (v1.0.13)

- **Instructions générales du prompt par projet / Project-Level Global AI Prompt Settings** :
  - Configuration transversale des consignes du prompt pour toutes les questions de l'examen depuis l'onglet « Canevas & Barème ».
  - Choix du ton pédagogique pour le feedback élève : 2e personne directe (« tu / you ») ou 3e personne neutre (« l'élève / the student »).
  - Directives personnalisées transversales pour le feedback destiné à l'élève et la justification pour l'enseignant.
  - Global AI prompt settings configurable per project in the "Canvas & Rubrics" tab, including feedback tone (2nd person "you" or neutral 3rd person "The student") and transversal custom directives.

- **Formatage mathématique LaTeX commutable / Toggleable LaTeX Math Formatting** :
  - Option permettant d'activer ou de désactiver les consignes de notation LaTeX (`$...$` et `$$...$$`) pour les disciplines purement textuelles ou littéraires.
  - Aperçu interactif en temps réel du prompt d'évaluation selon la question active et les paramètres choisis.
  - Option to enable or disable LaTeX math notation instructions for non-mathematical or purely textual subjects, paired with a live interactive prompt preview.

---

## Gradaly v1.0.12 (`v1.0.12`) — 2026-09-21

### Nouveautés (v1.0.12) / What's New (v1.0.12)

- **Exportation PDF haute performance & haute définition (288 DPI) / Ultra-Fast High-DPI (288 DPI) PDF Export** :
  - Vitesse d'exportation multipliée par 50 à 100 via un pipeline asynchrone direct (`canvas.toBlob()`), générant chaque copie corrigée en une fraction de seconde.
  - Rendu d'impression 288 DPI net et contrasté avec équations KaTeX/LaTeX vectorielles suréchantillonnées et polices agrandies pour une lisibilité optimale.
  - Barre de progression précise en deux temps : rendu des copies jusqu'à 90 %, puis compression et archivage ZIP jusqu'à 100 % avec animation d'état dédiée.
  - Optimisation de la création d'archive ZIP en streaming rapide dans le backend Rust (`compression_level = 1`).
  - 50x–100x faster PDF export pipeline with direct asynchronous `canvas.toBlob()`, crisp 288 DPI rendering, enlarged readable typography, two-stage progress bar (PDF generation up to 90%, ZIP packaging to 100%), and fast streaming ZIP deflate.

- **Directives IA & Support Mathématique KaTeX/LaTeX / KaTeX & LaTeX Math AI Directives** :
  - Directives système IA actualisées pour formater systématiquement les équations, formules et explications en Markdown avec notation mathématique LaTeX/KaTeX (`$...$` et `$$...$$`).
  - Prévisualisation mathématique en direct dans l'interface de correction et l'éditeur de barème.
  - AI evaluation prompts now systematically instruct models to typeset mathematical explanations using standard LaTeX/KaTeX within Markdown.

---

## Gradaly v1.0.11 (`v1.0.11`) — 2026-09-19

Release v1.0.11

---

## Gradaly v1.0.10 (`v1.0.10`) — 2026-09-19

### Nouveautés (v1.0.10) / What's New (v1.0.10)

- **OCR Manuscrit Haute Précision via Apple Vision (macOS) / Native Apple Vision Handwriting OCR** :
  - Intégration native du framework Apple Vision (`VNRecognizeTextRequest`) sur macOS pour une reconnaissance exceptionnelle des écritures manuscrites (noms, prénoms, matricules, classes) à 100% en local et hors-ligne.
  - Native Apple Vision framework integration on macOS for superior offline handwriting OCR (student names, IDs, and groups) with zero cloud dependency.
  - Bascule automatique et transparente vers le moteur pur-Rust `ocrs` en cas d'erreur ou sur Windows et Linux.
  - Seamless automatic fallback to pure-Rust `ocrs` engine on non-macOS platforms (Windows/Linux) or in case of error.

- **Reconnaissance Multimodale Gemini Vision (Optionnelle) / Optional Gemini Vision OCR** :
  - Possibilité d'utiliser la vision multimodale de Google Gemini avec votre propre clé API pour décoder les en-têtes manuscrits complexes.
  - Option to use Google Gemini multimodal vision with your API key for challenging handwritten copy headers.
  - Avertissement RGPD et de confidentialité explicite avant activation : vos données étudiantes restent locales par défaut et ne sont transmises que si vous choisissez ce mode.
  - Explicit GDPR & privacy warning modal before activation to guarantee full transparency and student data protection.

- **Création Manuelle d'Étudiants / Manual Student Creation** :
  - **Dans l'onglet Étudiants** : Bouton « Ajouter un étudiant » avec génération automatique d'identifiant unique, détection des doublons en temps réel et normalisation des accents.
  - Manual student creation directly in the Students tab with real-time collision detection, accent normalization, and auto-generated unique IDs.
  - **Dans l'onglet Appariement** : Bouton d'action rapide « Créer et associer » directement depuis le résultat de l'OCR pour créer un étudiant manquant et l'associer instantanément à la copie sélectionnée.
  - Quick "Create & Match" button directly from the OCR inspector to add missing students and link them to the active copy in one click.
  - Bouton « Nouveau » permanent dans le volet d'association et lors de recherches infructueuses.
  - Permanent "New" button in the roster picker and within empty search states.

- **Export PDF Personnalisable / Customizable PDF Export** :
  - Nouvelle boîte de dialogue de configuration pour l'export des copies corrigées (ZIP).
  - L'enseignant peut désormais choisir d'inclure ou d'exclure : les critères de notation, le justificatif de l'IA, le feedback élève et le barème détaillé.
  - Customizable PDF grading reports: choose whether to include rubric criteria, AI justification, student feedback, and detailed scoring.

- **Duplication de Projet (Canevas & Critères) / Project Canvas Duplication** :
  - Possibilité de dupliquer un projet existant en conservant uniquement le canevas, les questions, la grille de critères, le barème et la zone d'identification (sans les étudiants ni les copies), idéal pour une nouvelle session d'examen ou une nouvelle année.
  - Duplicate projects keeping only the rubric canvas, criteria weights, and ID zones—without carrying over students or copies.

- **Recherche Améliorée & Gestion des Doublons / Improved Search & Duplicate ID Resolution** :
  - Moteur de recherche accent-insensible et multi-mots fluide pour le trombinoscope.
  - Détection automatique et stratégies de désambiguïsation (classe, nom, numérotation) lors de l'import de listes d'étudiants contenant des identifiants non uniques.
  - Accent-insensitive and multi-word student search, plus automatic disambiguation options for non-unique CSV IDs.

---

## Gradaly v1.0.9 (`v1.0.9`) — 2026-09-17

### Nouveautés (v1.0.9) / What's New (v1.0.9)

- **Gestion des Coûts & Paliers d'Inférence Gemini / Cost Management & Service Tiers** :
  - Choix transparent du palier d'inférence avant chaque lot de correction : **Free Tier** (100% gratuit, 0,00 $), **Mode Flex** (-50% économique), **Mode Standard** et **Mode Prioritaire**.
  - Transparent inference tier selection before batch grading: **Free Tier** (100% free, $0.00), **Flex Mode** (50% discount), **Standard**, and **Priority**.
  - **Sécurité Free Tier absolue** : Régulation automatique à ~14 req/min (délai de 4 200 ms) et exécution sur un seul thread séquentiel pour respecter le quota strict de 15 RPM sans risque de dépassement.
  - Absolute Free Tier safety: Strict single-thread execution and automatic 4,200 ms pacing (~14 req/min) to honor the 15 RPM free quota.

- **Parallélisation Multi-Workers / Multi-Worker Parallel Grading** :
  - Pour les modes payants (Flex, Standard, Prioritaire), correction simultanée de plusieurs copies en parallèle selon le nombre de workers configurés (2 à 8), divisant le temps de traitement par 4 à 8.
  - Multi-worker concurrent grading for paid tiers (2 to 8 configurable workers), speeding up batch evaluation by 4x to 8x.

- **Estimation Préalable / Pre-Flight Estimation** :
  - Modale d'analyse interactive avant le lancement affichant le nombre total d'évaluations, les tokens estimés, la durée prévisionnelle (selon le nombre de workers) et le coût estimé par copie et au total.
  - Interactive pre-flight estimation cards showing total evaluations, tokens, estimated duration (based on worker count), and projected cost per student and total.

- **Suivi en Direct & Arrêt Instantané / Live Tracking & Reactive Stop** :
  - Bandeau dynamique affichant les tokens réels consommés (`usageMetadata`) et le coût progressif en direct.
  - Arrêt réactif immédiat (< 100 ms) sans blocage sur les temporisations, avec état visuel explicite et possibilité de fermer la modale en toute sécurité.
  - Live progress ribbon tracking actual prompt and candidate tokens with real-time cost accumulation.
  - Instant cancellation (< 100 ms) without waiting on delays or retry backoffs.

- **Modèles Supportés / Optimized Models** :
  - Support de **Google Gemini 3.8 Flash** (recommandé par défaut) et **Gemini 3.7 Flash**. Retrait de Gemini 3.1 Pro Preview (dépourvu de Free Tier).
  - Native support for **Gemini 3.8 Flash** (recommended default) and **Gemini 3.7 Flash**. Dropped Gemini 3.1 Pro Preview to ensure Free Tier accessibility.

---

## Gradaly v1.0.8 (`v1.0.8`) — 2026-09-16

### Nouveautés (v1.0.8) / What's New (v1.0.8)

- **Projets 100% Portables & Partageables / 100% Portable & Shareable Projects** :
  - Suppression des chemins absolus locaux (`COPIES_DIR`) dans les fichiers de métadonnées `project.json`.
  - Vous pouvez désormais simplement copier, déplacer ou compresser (zip) vos projets d'examens pour les échanger avec des collègues ou changer d'ordinateur (macOS, Windows, Linux) sans aucun conflit de chemin.
  - Removed local absolute file paths from project configuration files, making projects fully portable and self-contained for easy sharing and collaboration across different machines and operating systems.

- **Calcul Dynamique des Notes / Dynamic Lazy Grade Evaluation** :
  - Les notes finales de chaque question sont désormais calculées dynamiquement à la volée par projection sur la grille d'évaluation (`config.json`), sans figer de note numérique sur disque.
  - Toute modification de barème (note de base, points d'un critère, ajout/suppression, note maximale) se répercute instantanément sur l'ensemble des copies, statistiques et exports.
  - Lazy evaluation architecture: question scores are always computed dynamically against the exam rubric. Adjusting criteria points, base scores, or limits immediately updates all student copies, statistics, and reports with zero manual migration.

- **Migration Automatique des Projets Antérieurs / Automatic Project Upgrades** :
  - Tout projet créé avec une version antérieure est automatiquement mis à niveau à son ouverture (normalisation des demi-points, purge des scores résiduels, synchronisation des critères) avec dialogue informatif.
  - Automatic seamless project migration upon opening older projects with informative notification.

- **Sécurisation du Cycle de Vie des Critères / Safe Criteria Lifecycle** :
  - Boîte de confirmation native avant la suppression d'un critère du canevas pour éviter toute fausse manipulation.
  - Répercussion structurelle instantanée dans l'ensemble des copies de l'examen.
  - Native confirmation dialog before deleting criteria, with automatic cleanup across all student copies.

- **Binaire Universel macOS / Universal macOS Binary** :
  - Compatible nativement avec Apple Silicon (M1 à M4) et les processeurs Intel.
  - Native support for both Apple Silicon and Intel Macs.

- **Optimisations Linux & Windows / Linux & Windows Enhancements** :
  - **Linux** : L'exécutable s'appelle désormais `gradaly` (au lieu du nom générique `app`) et s'installe proprement dans `/usr/bin/gradaly`. Fichier `.desktop` et icône hicolor harmonisés.
  - **Windows** : Binaire renommé en `gradaly.exe`, création automatique du raccourci sur le Bureau (`Gradaly.lnk`) avec icône et entrée dédiée dans le Menu Démarrer.
  - **Linux**: Renamed main binary to `gradaly` and ensured clean installation to `/usr/bin/gradaly` with official desktop entry.
  - **Windows**: Renamed binary to `gradaly.exe` with automatic Desktop and Start Menu shortcut generation.

---

## Gradaly v1.0.7 (`v1.0.7`) — 2026-09-15

### Nouveautés (v1.0.7) / What's New (v1.0.7)

- **Remplacement dynamique du canevas PDF / Dynamic Canvas Replacement** :
  - Remplacez le canevas d'un projet ouvert à tout moment depuis l'onglet « Canevas & Questions ».
  - Gestion intelligente des questions orphelines : si le nouveau canevas comporte moins de pages, toutes les questions définies sur des pages supprimées sont automatiquement conservées et rapatriées sur la dernière page disponible sans aucune perte de données (barèmes, critères, points, consignes IA).
  - Replace the canvas PDF of an open project at any time from the Canvas & Questions tab with automated handling of orphaned questions to preserve your rubrics and criteria without data loss.

- **Nombre de tranches (bins) ajustable pour les histogrammes / Configurable Histogram Bins** :
  - Contrôle interactif `[-] [N tranches] [+]` directement sur chaque histogramme dans l'onglet Synthèse.
  - Recalcul dynamique et instantané pour ajuster la finesse de la distribution des notes (examen global et questions individuelles), avec bouton `Auto` pour revenir au découpage par défaut.
  - Interactive stepper controls on every histogram card in Summary & Stats to dynamically adjust bin resolution in real time.

- **Zoom par sélection rectangulaire / Marquee Box Zoom** :
  - Nouvel outil de cadrage dans le visualiseur PDF de l'évaluation (icône Scan).
  - Tracez un rectangle à la souris sur une zone de la copie pour l'agrandir et la centrer automatiquement avec une lisibilité optimale.
  - Click and drag a rectangular box on any student copy to instantly zoom and fit that region in the viewer.

- **En-tête d'évaluation épuré / Cleaner Grading Header** :
  - Suppression du bouton de pagination éphémère à côté du nom de l'étudiant pour une interface plus épurée.
  - Streamlined grading view header by removing transient page buttons.

- **Support Linux Fedora / RHEL (RPM) / Fedora & RHEL RPM Packages** :
  - Disponibilité des paquets officiels `.rpm` en architecture x86_64 et aarch64 pour Fedora, CentOS et Red Hat Enterprise Linux.
  - Native `.rpm` packages for Fedora and RHEL distributions on both x86_64 and aarch64 architectures.

---

## Gradaly v1.0.6 (`v1.0.6`) — 2026-09-15

### Nouveautés (v1.0.6)
- **Score maximum par question (`MAX_SCORE`) et plafonnement automatique** :
  - Définition d'un score maximum (`MAX_SCORE`) pour chaque question dans la configuration du canevas.
  - Plafonnement strict et automatique de la note finale si la somme des critères sélectionnés excède le barème maximum.
  - Alerte visuelle et badge d'avertissement en cas de barème à options ou dépassement sur une copie.
  - Affichage et ventilation claire du score total maximal dans la vue canevas.
- **Clarification des histogrammes et intervalles (Onglet Synthèse)** :
  - Notation mathématique rigoureuse sur l'axe des abscisses (`[a, b[` pour les tranches semi-ouvertes et `[a, b]` pour la dernière tranche).
  - Infobulle interactive et badge d'en-tête affichant l'inégalité explicite au survol (`a ≤ note < b pts`) pour lever toute ambiguïté sur les bornes.
  - Légende explicative bilingue (français et anglais).
  - Précision numérique renforcée sur les frontières de tranches.
- **Paramètres & Mode Debug** :
  - Mode debug déplacé dans une section déroulante « Paramètres avancés » dans les réglages globaux (désactivé par défaut).
  - Séparation propre des sorties de debug en sous-dossiers dédiés (`debug/matching` et `debug/grading`).
- **Support multilingue étendu** :
  - Traduction intégrale de l'onglet Synthèse, des Justificatifs IA et des messages d'avertissement en français et anglais.

---

## Gradaly v1.0.5 (`v1.0.5`) — 2026-09-14

### Nouveautés
- **Exportation des copies annotées (ZIP)** *(Version PRO)* : Exportez l'ensemble des copies annotées des étudiants en un clic sous forme d'archive `.zip`.
- **Page de synthèse & de garde** : Première page dédiée avec les coordonnées de l'étudiant, la note globale et le tableau récapitulatif par question.
- **Mise en page économique (Print-Friendly)** : Design optimisé pour l'impression sans consommation excessive d'encre (fonds clairs, contours nets).
- **Entrelacement chronologique** : Les pages de correction détaillée s'intercalent après chaque page de copie correspondante, sans répétition superflue du nom.
- **Nommage standardisé** : Fichiers nommés au format `(Prénom)_Nom_Matricule.pdf`.
- **Support multilingue** : Rapports disponibles en français et en anglais selon les paramètres.

---

## Gradaly v1.0.4 (`v1.0.4`) — 2026-09-11

Release v1.0.4 with Lemon Squeezy Pro & Linux Wayland fix

---

## Gradaly v1.0.3 (`v1.0.3`) — 2026-09-11

Release v1.0.3

---

## Gradaly v1.0.2 (`v1.0.2`) — 2026-09-11

Release v1.0.2:
• Appariement global optimal (Algorithme Hongrois / Kuhn-Munkres) avec seuil de réserve pour copies anonymes.
• Bouton Tout dissocier pour réinitialiser les appariements.
• Moteur OCR 100% local, hors-ligne et optimisé multi-plateforme.
• Filtre rapide étudiants non assignés.

---

## Gradaly v1.0.1 (`v1.0.1`) — 2026-09-10

Release v1.0.1:
- Support universel macOS natif : Binaire Universal 2 compatible à 100% avec les processeurs Intel (x86_64) et Apple Silicon (M1-M4)
- Correctifs de compatibilité WebKit / ECMAScript polyfills pour les Mac Intel
- Nouvel onglet de synthèse et statistiques globales / par question (histogrammes, taux de réussite par critère, export)
- Synchronisation dynamique des scores et restriction des points par pas de 0.5
- Mise à jour immédiate des badges étudiants lors de l'édition du feedback
- Conservation du focus sur la question et du niveau de zoom lors de la navigation entre étudiants
- Recentrage automatique de la vue sur la zone de la question active avec bouton 'Centrer'
- Navigation fluide entre copies d'étudiants sans rechargement intempestif du visualiseur
- Résolution du problème de recadrage pour les copies numérisées à résolution/DPI variable (> 1 page)
- Mode débogage dans les Paramètres avec exportation directe (prompt, image recadrée, réponse LLM) dans un dossier .debug
- Sélection des modèles Google Gemini optimisés (gemini-3.8-flash, gemini-3.7-flash, gemini-3.1-pro-preview)

---

## Gradaly v1.0.0 (`v1.0.0`) — 2026-09-09

Release v1.0.0 (Tauri 2.0 native macOS build)

---

## [v6.0.1] - 2026-12-02

### What's New in Gradaly v6.0.1
- **Linux GPU Acceleration & Wayland Performance (AMD / Intel Mesa)**: Re-enabled WebKitGTK hardware GPU compositing and native Wayland support on modern Linux desktops (such as CachyOS, Arch, Fedora, and Ubuntu on AMD Radeon / Strix Halo and Intel GPUs), keeping automatic DMA-BUF fallback only for proprietary NVIDIA drivers.
- **Fixed Blank PDF Pages Under Linux GPU Compositing**: Switched Linux WebKitGTK PDF page display to offscreen-rendered `<img>` Blob URLs so student copies never turn blank when switching between the Copies and Grading tabs while preserving smooth GPU-accelerated scrolling and UI responsiveness.

## [v6.0.0] - 2026-11-30

### What's New in Gradaly v6.0.0
- **Grading Archives & Pairwise Comparison (Gradaly Pro)**: Save lightweight, named snapshots of your questions, rubrics, and gradings without duplicating PDFs, restore any archive safely (with optional automatic backup and defensive handling of added/removed copies), and compare one or more AI models against each other or benchmark a manual teacher grading against an AI grading with Pearson r, Spearman ρ, MAE, RMSE, bias, Cohen's κ per criterion, interactive scatter/difference plots, and standalone HTML report export (with Anonymous Mode).
- **Share & Import Grading Archives**: Optionally include grading archives (`snapshots/`) in `.gradaly` local exports and encrypted Cloud shares, with non-destructive collision-safe merging on import.
- **Graded Question Protection Warnings**: Added an in-place warning banner and explicit confirmation dialogs in the Questions & Rubric editor before deleting questions, deleting criteria, or overwriting a rubric that already has graded copies.
- **Complete 10-Language Localization**: Updated all 10 UI languages (`fr`, `en`, `nl`, `de`, `es`, `it`, `tr`, `zh`, `ja`, `ko`) with 100% coverage for the new Archives & Comparison view and recent UI improvements.

