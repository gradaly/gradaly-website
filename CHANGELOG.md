# 📋 Gradaly — Release History & Changelog

## [v7.1.1] - 2026-12-21

## What's New in Gradaly v7.1.1

### ✨ New Features & Improvements
- **Customizable Exam Reference Denominator ("Graded out of")**: In Advanced Mode under *Summary & Stats*, you can now set a reference denominator different from the sum of question maximums (for example, an exam with 22 reachable points graded out of `/20`, allowing grades like `21/20` or `22/20`). When export score scaling is also enabled (e.g., scaling to `/5`), it scales directly from this reference denominator.
- **Live 50% Pass Rate KPI**: The *Summary & Stats* tab now displays the cohort pass rate (proportion of copies reaching at least 50% of the reference denominator) alongside mean, median, standard deviation, and min/max.
- **Complete 7-Step Guided Flow in Simple Mode**: Step 6 (*Summary*) now displays a green completion badge once reviewed, includes a direct **Publish & Exports →** button, and guides you seamlessly to Step 7 (*Publication & Exports*).
- **Clearer Step-by-Step Tutorial Badges**: Step numbers in the interactive tutorial modal are now displayed as crisp, readable numbered badges.

### 🐛 Bug Fixes
- **Project Settings Persistence**: Fixed an issue where custom student-facing exam titles, export scaling targets, reference denominators, and overflow-criteria settings were not restored when reopening a project.

## [v7.1.0] - 2026-12-21

## What's New in Gradaly v7.1.0

*A warm thank you to **François Glineur** for his many insightful suggestions that helped shape this release!*

### Grading Workspace & Ergonomics
- **Flexible Grading Layout**: The live score and human validation header stay pinned at the top while rubric criteria scroll independently. Toggle an optional side-by-side 4th column dedicated to Justification & Feedback (with resizable splitters), while the single-question AI Grading panel stays pinned and always visible at the bottom of the main column.
- **Stale Feedback & Justification Tracking**: Manually adjusting criteria automatically flags existing AI justification and feedback as needing an update (persisted across copies), with a dedicated filter pill and one-click or bulk AI regeneration that keeps your selected criteria untouched.
- **Auto-Advance on Human Validation & "To Validate" Filter**: Validating a copy automatically moves to the next copy in the list, and a new **To validate** filter isolates AI-graded copies still awaiting human validation for the active question.
- **Smarter Copy Selection & Filtering**: Larger copy checkboxes with Shift+Click range selection, one-click selection inversion, per-question To Grade / Graded filters, and a multi-criteria filter popup.
- **Natural Copy Sorting**: Copies like `copy_2` now sort before `copy_10`.
- **Persistent Zoom in Matching**: Zoom in on student name areas during matching and keep the zoom level as you step through copies with the arrow keys.
- **Duplicate Student Assignment Warnings**: Clear alerts and conflict resolution when multiple copies are assigned to the same student.

### Dedicated Publication & Exports Tab
- **New Publication & Exports Tab**: Manage the Online Web Portal and all file exports (Excel, Moodle, PDF ZIP, Static Web, Review Web) from one dedicated workspace, with updated contextual tips across all 7 workflow steps.
- **Custom Student-Facing Exam Title**: Set a clear display title for published portals and exports without renaming your project folder.
- **Optional Cohort Histograms**: Let students see how their score compares to the class distribution (overall and/or per question) in the Online Web Portal, static web export, and PDF reports.
- **Global Export Score Scaling (Advanced Mode)**: Scale exported grades to a custom target maximum score across all export formats.

### AI Workflow, Reliability & Seasonal Touch
- **Quick AI Switcher & Favorites (Advanced Mode)**: Pin your favorite AI providers/models (including Python code execution preference) and switch between them in one click from the header or the Rubric Assistant.
- **Intentional Score Cap Option**: For questions whose compatible criteria sum above the maximum score, an optional setting lets the AI check every genuinely met criterion factually while Gradaly automatically caps the final score without false overflow warnings.
- **Batch Grading Recovery & Resume**: Interrupt a stalled batch run while saving already-completed sub-batches, then resume only the remaining ungraded questions. Batch mode is now an opt-in advanced setting supporting Gemini, OpenAI, and Anthropic Claude.
- **Safer Rubric Assistant & Clearer Student Feedback**: Unapplied changes warning when closing the Rubric Assistant after chatting or editing criteria, a wider Rubric Assistant window with a taller global prompt editor, improved default feedback guidance explaining why points were missed, and customizable short labels for question pills.
- **Universal `Esc` Shortcut & Subtle Holiday Theme**: Press `Esc` to close dialogs and popovers across the app, safer post-grading dialog actions, a stabilized histogram bin-count control, and a subtle seasonal holiday theme (Dec 15 – Jan 15) that can be toggled off in one click.

## [v7.0.0] - 2026-12-17

## What's New in Gradaly v7.0.0

### Simple & Advanced Interface Modes
- **Guided Simple Mode (default for new users)**: A streamlined, numbered workflow (*Rubric → Copies → Students → Matching → Grading → Summary*) that hides advanced options so anyone can grade their first exam in minutes.
- **Advanced Mode**: Switch anytime from the top bar or Settings to unlock all power-user tools (comparison snapshots, general AI instructions, self-hosted exports, and Practice QR mode).
- **Cleaner navigation bar**: Tabs now share the exact same order and names across both modes — showing both icons and labels in Simple Mode to help you learn, and staying compact on a single row with icons and tooltips in Advanced Mode. Project sharing, duplication, and merging now live solely on the home screen.

### Free Discovery AI Trial (No API Key Required)
- **Try AI immediately**: New users without an API key can now try the AI Rubric Assistant (up to 2 times) and AI single-question grading (up to 2 copies) right out of the box, with a clear indicator of remaining trial credits.

### Step-by-Step Guided Question Wizard & Interactive Tutorial
- **3-step Question Wizard** *(now default in both Simple and Advanced modes for exams)*: Pick your layout visually (single box vs. separate question & answer boxes), draw with color-coded guides and an inline confirmation card, then choose between AI rubric design or manual setup.
- **Downloadable Step-by-Step Tutorial Packs (10 languages)**: Download a ready-to-use geometry exam (blank sheet, 20 handwritten copies, answer key, and student list) and practice every step yourself.
- **Pre-flight file checklist**: Both the Tutorial and the New Exam dialog now include an interactive checklist explaining required files, accepted formats (PDF, CSV/Excel), page alignment, and how Gradaly automatically handles un-scanned prefix question pages.
- **Refreshed 10-language demo projects**: Lighter, clearer geometry demos available across all 10 supported languages.

### Sharper AI Grading & Easier Reviewing
- **Configurable AI image resolution (Settings → Advanced)**: Default resolution is now upgraded from **72 DPI to 144 DPI** (*4× more pixels*) for much sharper reading of handwritten math, formulas, and superscripts — with **Economy (72 DPI)** and **High (216 DPI)** presets available globally.
- **Zoom & resolution preview in AI Query Inspector**: Inspect the exact image sent to the AI with zoom controls (50%–400%, pixel-accurate 1:1 view) and instant 72 / 144 / 216 DPI comparison.
- **Safer target copy selection when grading**: Checking specific copies in the list now properly defaults to grading those checked copies (showing the student names explicitly) instead of switching back to the currently displayed copy.
- **Streamlined interface & unified editing**:
  - The student identification box now lives exclusively in the **Matching** tab (Step 1 of automatic matching) in both Simple and Advanced modes.
  - Consistent click-to-edit and pencil/check toggle across rubrics, AI rubric proposals, justifications, and feedback, plus resizable criterion description fields.
  - Full-width student names in the grading panel and full-width criterion titles in the rubric editor.
  - Benchmarking and AI Query Inspector are now opt-in under *Settings → Advanced*.
  - Simple Mode exports now directly highlight Excel, Moodle, Annotated PDFs, and the Online Web Portal.

### Fixes & Reliability
- **Online Web Portal reliability & security**: Prevents valid publishing sessions from being invalidated on republish or cancellation, clearly warns when a local management key is missing or mismatched (with a guided option to publish under a new exam ID), and distinguishes temporary storage issues from expired exams.
- **Histogram labels**: Fixed clipped score range labels underneath histogram bars.
- **Clearer button label**: Renamed the single-question AI grading button from *"Re-run AI for this question"* to *"AI grading for this question"*.

## [v6.2.7] - 2026-12-11

### Bug Fixes
- **Reliable Per-Student Prompt Variables in AI Grading**: Fixed an issue where AI grading could falsely report a matched copy as unmatched when using per-student variables (`{{variable}}`) right after importing or updating the student roster without reopening the project.

## [v6.2.6] - 2026-12-10

### Smarter Student Copy Matching & 3-Tier Confidence Review
- **Combined Name & Student ID Matching**: Automatic copy matching now evaluates handwritten names and student ID numbers together to resolve partial or noisy handwriting much more accurately while avoiding false matches.
- **New "To Review" Tier**: Copies with moderate certainty are now pre-matched in a dedicated **To review** filter instead of being left completely unassigned, while high-certainty matches stay strictly verified.
- **1-Click & Keyboard Confirmation**: Review pre-matched copies side-by-side and confirm them instantly with the **Confirm** button or by pressing **Enter** / **V** (automatically advancing to the next copy to review), or switch to a suggested student in one click.

## [v6.2.5] - 2026-12-10

### Improvements
- **Higher Accuracy & Near-Zero False Positives in Student Name Matching**:
  - Restored native **Apple Vision** as the default offline handwriting recognition engine on macOS, with an optional switcher in **Settings → Advanced** (macOS only) to test the cross-platform embedded OCR engine used on Windows and Linux.
  - Eliminated false matches on exams with short 2- or 3-digit student numbers by requiring name corroboration, while improving recall on cursive names with minor OCR typos.
  - Enhanced student ID (NOMA / registration number) matching across macOS, Windows, and Linux to automatically rejoin spaced or punctuated digit groups (e.g. `98 59 26 00`) and leverage partial or near-exact long IDs alongside handwritten names.
  - Improved offline handwriting recognition on Windows and Linux for ultra-wide single-line exam headers.

## [v6.2.4] - 2026-12-09

### New Features
- **Automatic Canvas-Page Prefixing on Import**: When your exam canvas starts with unscanned question pages (making student copies or your reference solution shorter than the canvas), Gradaly now automatically detects the page difference during bulk scan splitting, individual PDF import, and reference solution import, and offers to prepend the missing canvas pages so every stored PDF matches the canvas page numbering.

### Bug Fixes
- **Reliable Answer-Zone Centering in Grading**: Clicking any question in **Question Overview** (including Question 1 or re-clicking the currently selected question) now always centers the PDF viewer directly on the student's answer box.

## [v6.2.3] - 2026-12-09

### Improvements
- **Unified 100% Offline Student Matching Across All Platforms**: Gradaly now uses a single built-in high-accuracy offline handwriting recognition engine across macOS, Windows, and Linux.
- **Simplified Matching Experience & Strict Privacy by Design**: Removed the OCR engine selector and cloud AI Vision matching option from the Matching tab—simply click **Auto-match Copies** for instant, zero-cost, 100% offline name recognition where student identities never leave your computer.

## [v6.2.2] - 2026-12-09

### What's Improved
- **High-Accuracy Offline Handwriting Recognition on Windows & Linux**: Upgraded the built-in offline name-matching engine on Windows and Linux to accurately read handwritten student names and IDs right out of the box — matching macOS recognition quality with zero cloud calls and no extra setup required.

## [v6.2.1] - 2026-12-09

### What's New & Improved
- **Much Faster Automatic Student Name Matching on Windows**: Offline name recognition on scanned exam papers is now dramatically faster on Windows, matching the responsiveness of macOS.
- **Faster Batch Matching on Both macOS and Windows**: Gradaly now processes multiple student headers at the same time in the background, noticeably reducing waiting time when matching large classes.
- **OpenRouter Regional Routing (EU / US) & Zero Data Retention Option**: Choose between Global/US and European (EU / EEA / UK / Switzerland) processing endpoints in Settings, and optionally enforce Zero Data Retention (ZDR) routing.
- **Direct Azure AI Foundry / Azure OpenAI Support & Institutional Cloud Guide**: Seamless connection to Azure AI Foundry / Azure OpenAI endpoints under University Server, plus clear guidance in Settings and the User Manual (10 languages) for European institutional clouds (OpenRouter EU, Azure AI Foundry, Google Vertex AI, and Amazon Bedrock).

## [v6.2.0] - 2026-12-08

### What's New
- **Step-by-Step Grading Cost Estimate**: Enabled by default when grading multiple copies, Gradaly grades one sample copy per selected question first, shows you the estimated cost for the rest of the batch (including Standard and Flex options), and lets you continue or stop right away — without ever grading the sample copies twice.
- **Built-In Model Pricing & Live Editing**: Includes up-to-date default pricing for major AI providers and popular vision models. You can view, edit, or override prices directly before launching a grading run, and reset to defaults in one click.
- **AI Activity History**: Review your recent AI interactions (batch grading runs, rubric assistant sessions, and checks) with the model used and estimated cost in one place.
- **Multiple Workspaces & Storage Guide**: Organize your projects into separate folders (for example by academic year or course) directly from the Welcome Screen, with a clear indicator of your active folder, recovery options if a folder is moved, and an updated User Manual in all 10 languages.

## [v6.1.1] - 2026-12-08

### Improvements & Privacy
- **Compact Share Codes**: Cloud project sharing now produces a short, easy-to-copy code so email and chat apps don't accidentally alter links when you collaborate with colleagues.
- **Enhanced License Privacy**: License activation no longer transmits your computer's local username.

## [v6.1.0] - 2026-12-04

### New Features
- **Excel Student Roster Import**: Import your class list directly from Excel workbooks (including multi-sheet files) in addition to CSV files, with automatic column detection.
- **Per-Student Exam Variables**: Use extra columns from your class roster inside your question instructions and criteria to grade individualized or parameterized exams, while keeping student identity fields strictly private.

## [v6.0.4] - 2026-12-03

### New Features
- **Convert an Exam into a Practice (QR) Activity**: Turn any Exam project into a self-assessment Practice (QR) project in one click, reusing your questions, zones, rubrics, and reference solution without carrying over student data.
- **Flexible Question & Photo Zones in Practice Mode**: Combine multiple question statement areas with a dedicated photo answer box featuring clear corner framing markers on printable QR sheets.

## [v6.0.3] - 2026-12-03

### Improvements & Fixes
- **Linux PDF Display Fix**: Fixed an issue on some modern Linux systems where scanned exam pages could appear blank in Copies and Grading.
- **Dedicated Grading Archives & Full-Width Comparison (Pro)**: Manage grading snapshots from a dedicated dialog accessible from any tab, and enjoy a full-width Comparison view for side-by-side statistics and discrepancy analysis.
- **Smarter CSV Student Import**: Added support for headerless CSV files, automatic full-name column splitting, and cleaner opt-in handling of extra columns.

## [v6.0.1] - 2026-12-02

### Improvements
- **Smoother Linux Graphics Performance**: Improved display responsiveness and rendering smoothness on modern Linux desktops.

## [v6.0.0] - 2026-11-30

### New Features
- **Grading Archives & Comparison (Pro)**: Save named snapshots of your rubrics and gradings at any point, restore previous versions safely, and compare two grading runs side-by-side with correlation, agreement statistics, and discrepancy tables.

## [v5.0.2] - 2026-11-30

### Improvements
- **Adaptive Layout for Smaller Screens**: Improved top navigation bar responsiveness so Settings, AI Usage, and Shortcuts remain easy to reach at all window sizes and text zoom levels.

## [v5.0.1] - 2026-11-24

### Fixes
- **Smoother PDF Scrolling**: Fixed rapid scrolling stutter and high CPU usage when flipping quickly through multi-page exam booklets.

## [v5.0.0] - 2026-11-19

### New Features
- **AI Benchmark & Test Suites**: Save validated exam copies as reusable test cases to compare grading accuracy and consistency across different AI models.
- **Mutually Exclusive Criteria (OR Groups)**: Group alternative criteria (such as partial credit vs. full credit) so checking one automatically unchecks the others.
- **Local AI Usage & Cost Dashboard**: Track your local AI token usage and estimated costs over time, with charts and CSV export.

## [v4.6.0] - 2026-11-19

### New Features
- **Independent Project Language**: Set a dedicated language per project (used for rubrics, AI feedback, annotated PDFs, and student portals) independently of the app's interface language.
- **Expanded Python Calculation Support**: Extended optional Python-assisted math verification to additional AI providers.

## [v4.5.0] - 2026-11-18

### New Features
- **10-Language Interface & Exports**: Full localization across 10 languages for the desktop app, student portals, annotated PDFs, and AI feedback.
- **Localized Demo Projects**: Built-in demo projects now load directly in your chosen language with complete sample copies and rubrics.
- **International Script Support in PDFs**: Seamless rendering of accented, European, and Asian scripts in exported annotated PDFs and QR slips.

## [v4.4.0] - 2026-11-17

### New Features & Improvements
- **Optional Python Calculation Support**: Enable server-side Python calculation checks during rubric design and grading for math-heavy exams, with a one-click compatibility check.
- **AI Query Inspector & Statement Source Option**: Inspect the exact image and instructions sent to the AI on any question, and choose whether the question statement comes from each student's copy or the blank exam template.
- **Instant Cancel & Custom Export Filenames**: Stop a single-question AI grading run anytime and customize exported PDF filenames with student and project fields.

## [v4.3.0] - 2026-11-15

### New Features
- **Moodle Gradebook & Assignment Export**: Export grades and feedback directly for Moodle Gradebook, or automatically fill in an existing Moodle Assignment offline grading worksheet.
- **Direct Student Portal Links in Moodle**: Optionally include each student's personal online copy link directly inside Moodle's feedback comments.

## [v4.2.0] - 2026-11-14

### New Features & Improvements
- **Much Faster Online Copy Publishing**: Dramatically reduced sync times when publishing graded copies to the student web portal for large exams.
- **Full Keyboard Navigation & Grading Shortcuts**: Navigate across students, questions, and pages with the keyboard, toggle criteria with number keys, and press `?` anytime to view all shortcuts.
- **High-Resolution Scan Optimization**: Automatically detects oversized scans on import and offers one-click optimization to keep projects fast and lightweight.
- **Faster Student Email Delivery**: Significantly faster batch email sending for large cohorts, with test mode and safe resume.
- **Faster Team Sharing & Anomaly Detection**: Improved speed and reliability when sharing large projects, plus optional flagging of unusual grading cases.

## [v4.1.0] - 2026-11-11

### New Features & Improvements
- **Copy Integrity Check & Page Thumbnails**: Quickly spot missing, extra, swapped, or upside-down pages across scanned exam booklets before grading.

## [v4.0.3] - 2026-11-11

### Improvements & Fixes
- **More Reliable License Activation**: Improved institutional license activation reliability and network diagnostics on campus networks.

## [v4.0.2] - 2026-11-07

### Improvements
- **Terms of Use & Compliance Notice**: Added a clear first-launch terms and privacy notice outlining data handling and educational compliance.

## [v4.0.1] - 2026-11-04

### Fixes
- **Safer Question Deletion**: Fixed an issue so deleting a question cleanly updates all saved gradings without affecting other questions.

## [v4.0.0] - 2026-10-26

### Major Release
- **2-in-1 Exam Grading & Practice (QR) Mode**: Gradaly now includes both **Exam Mode** (for teachers grading scanned exams) and **Practice Mode** (printable QR exercise sheets where students snap a photo of their handwritten work for instant formative feedback).

## [v3.0.2] - 2026-10-24

### New Features & Improvements
- **Automatic Copy Alignment**: Automatically detects and corrects slight scanner shifts, rotation, or printer scaling differences between student copies and the blank exam template.

## [v3.0.1] - 2026-10-23

### Improvements
- **Adjustable Text Size**: Scale the interface and grading text size from 90% to 130% in Settings for comfortable reading on any screen.

## [v3.0.0] - 2026-10-23

### Major Release
- **Collaborative Team Grading & Selective Merge (Pro)**: Share an exam project (complete or lightweight) with teaching assistants via file or encrypted link, and selectively merge rubrics and gradings back into your project with automatic safety backups.

## [v2.1.2] - 2026-10-21

### Improvements
- **Multi-Page Vertical Web Viewer**: Student web exports and online portals now display all pages stacked vertically, making multi-page answers effortless to read.

## [v2.1.1] - 2026-10-19

### Improvements
- **Crisper, Lighter Annotated PDFs**: Exported student grading reports and mathematical formulas are now sharper and much smaller in file size.

## [v2.1.0] - 2026-10-17

### New Features
- **Multi-Provider AI Support**: Added support for Anthropic Claude, OpenAI, OpenRouter, university-hosted servers, and local AI servers in addition to Google Gemini.
- **Broader Linux Compatibility**: Improved compatibility across modern Linux distributions.

## [v2.0.1] - 2026-10-13

### Improvements
- **More Resilient AI Grading**: Improved automatic retry handling during temporary network hiccups or complex math questions.

## [v2.0.0] - 2026-10-13

### Major Release
- **Encrypted Student Web Portal & QR Slips**: Publish graded copies online with end-to-end encryption and distribute personal access links or printable QR slips to students.
- **AI Rubric Assistant**: Co-design and refine your grading criteria interactively with AI.

## [v1.0.27] - 2026-10-13

### Improvements
- **Drag-and-Drop in Rubric Assistant**: Drop reference PDFs or images directly into the AI Rubric Assistant chat.

## [v1.0.26] - 2026-10-12

### Improvements
- General stability improvements and minor fixes.

## [v1.0.25] - 2026-10-10

### Improvements
- **Natural Question Ordering**: Questions now appear in natural page-and-position order across navigation and batch grading dialogs.

## [v1.0.24] - 2026-10-10

### New Features & Improvements
- **Live Remaining Time Estimate**: See elapsed time and estimated remaining duration during batch AI grading.
- **Crisp Math Formula Rendering**: Improved display of mathematical expressions in criteria, justifications, and student feedback.

## [v1.0.23] - 2026-10-08

### Improvements
- General stability improvements and minor fixes.

## [v1.0.22] - 2026-10-08

### New Features
- **Interactive Rubric Assistant & Reference Solution Testing**: Draft and refine grading criteria in a conversation with AI and verify your rubric against your own reference solution.

## [v1.0.21] - 2026-09-30

### New Features
- **Academic Licensing Program**: Added streamlined Pro license activation for partner universities.

## [v1.0.20] - 2026-09-26

### Improvements
- **Streamlined Question Navigation**: Added a compact question selector above the exam canvas for faster switching between questions.

## [v1.0.19] - 2026-09-25

### Improvements
- **Safer Copy Management**: Centralized scanned copy deletion inside the Copies tab to prevent accidental removals while grading.

## [v1.0.18] - 2026-09-24

### Improvements
- **Clearer Grading Protection Options**: Clarified options to protect existing grades, feedback, and justifications when running AI grading.

## [v1.0.17] - 2026-09-24

### Improvements
- **Granular Overwrite Controls**: Independently choose whether AI grading should preserve existing criteria, feedback, or justifications.

## [v1.0.16] - 2026-09-24

### New Features
- **Dedicated Copies Tab**: Separated PDF copy import and management into its own dedicated workflow tab with clear status indicators.

## [v1.0.15] - 2026-09-23

### New Features
- **Encrypted Student Consultation Portal**: Added interactive online viewing of graded exam copies protected by end-to-end encryption.

## [v1.0.14] - 2026-09-22

### Improvements
- **Smoother Navigation Between Tabs**: Automatically preserves your current student and question selection when switching between tabs.

## [v1.0.13] - 2026-09-22

### New Features
- **Project-Wide AI Prompt Settings**: Configure global grading instructions, feedback tone, and language preferences once for the entire project.

## [v1.0.12] - 2026-09-21

### Improvements
- **High-Definition Fast PDF Export**: Greatly accelerated annotated PDF generation with crisp print-ready output.

## [v1.0.11] - 2026-09-19

### Improvements
- General stability improvements and minor fixes.

## [v1.0.10] - 2026-09-19

### New Features
- **Offline Handwriting Recognition on macOS**: Fast, fully offline recognition of handwritten student names and IDs on macOS.

## [v1.0.9] - 2026-09-17

### New Features
- **Flexible Grading Modes & Cost Control**: Choose between direct Standard grading and discounted asynchronous Flex batch grading before launching a run.

## [v1.0.8] - 2026-09-16

### Improvements
- **Portable Projects**: Projects are now fully self-contained and easy to move or back up.

## [v1.0.7] - 2026-09-15

### New Features
- **Replace Exam Template Anytime**: Update the blank exam PDF template of an open project without losing your questions or rubric.

## [v1.0.6] - 2026-09-15

### New Features
- **Per-Question Maximum Score**: Define a maximum score per question with automatic score clamping.

## [v1.0.5] - 2026-09-14

### New Features
- **Bulk Annotated PDF Export (ZIP)**: Export all students' annotated copies in one click with a clear summary cover page.

## [v1.0.4] - 2026-09-11

### Improvements
- Added Pro license activation and Linux display compatibility fixes.

## [v1.0.3] - 2026-09-11

### Improvements
- General stability improvements and minor fixes.

## [v1.0.2] - 2026-09-11

### New Features
- **Automatic Student-to-Copy Matching**: Added automatic matching of scanned copies against your class roster, with offline recognition and one-click reset.

## [v1.0.1] - 2026-09-10

### Improvements
- **Universal macOS Support**: Native support for both Apple Silicon and Intel Macs, plus compatibility fixes.

## [v1.0.0] - 2026-09-09

### Initial Release
- First public desktop release of Gradaly.
