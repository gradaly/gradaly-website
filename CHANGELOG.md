# 📋 Gradaly — Release History & Changelog

## [v6.0.3] - 2026-12-03

### Improvements & Fixes
- **Linux PDF Rendering Fix (WebKitGTK 2.46+ / AMD & Mesa)**: Enabled `WEBKIT_SKIA_ENABLE_CPU_RENDERING=1` by default on Linux to prevent blank white scanned PDF pages in Copies and Grading on modern WebKitGTK (Arch, CachyOS, Fedora 41+, Ubuntu 24.10+) while keeping full DMA-BUF GPU compositing speed for the UI.
- **Dedicated Grading Archives Modal & Full-Width Comparison Tab (Pro)**:
  - Managing grading archives (create, rename, restore with automatic safety backup, delete) now lives in a dedicated modal accessible from any tab via the Archive button in the project header bar.
  - The **Comparison** tab now uses 100% of the screen width for pairwise statistics, scatter plots, and discrepancy tables, with a one-click "Manage archives" shortcut and direct "Compare" action from each archive.
- **Smarter CSV Student Import**:
  - **Headerless CSV support**: Automatically detects CSV files without a header row, preserves the first row as a student entry, numbers columns with sample values in dropdowns, and infers columns from content (with a manual toggle).
  - **Combined Full-Name column**: Automatically detects or lets you enable single-column "Full Name" mode with live preview and smart splitting (`Auto` for comma/`UPPERCASE` surnames, `Last First`, `First Last`, or `Do not split`).
  - **Privacy-first extra columns (opt-in)**: Unmapped CSV columns are ignored by default (keeping student rosters clean and GDPR-friendly), with a one-click option to keep extra columns for Excel export without duplicating mapped fields.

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

