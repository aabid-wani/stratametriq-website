---
sidebar_position: 5
title: "🔒 Security & FAQ"
description: "Client-side data privacy, dual licensing (Community vs Commercial), and frequently asked questions."
---

# 🔒 Architecture, Security & FAQ

---

## 🛡️ Client-Side Privacy Architecture

ID-card workflows process sensitive personal data (names, photos, student/employee IDs, phone numbers).

* **100% Local Processing:** CSV/Excel/ZIP parsing, AI background removal (`@imgly/background-removal`), canvas previews, and multi-page PDF/ZIP generation execute natively inside the user's browser.
* **No Mandatory Backend:** The core NPM package makes zero external API calls for card generation—workspace data persists locally in browser IndexedDB (`localforage`) unless your host application explicitly connects its own backend via callback props.
* **Portable Backups:** Export and restore workspaces locally with `.json` (and legacy `.stmq`) backup files in offline or air-gapped environments.

---

## ⚖️ Dual Licensing

`@stratametriq/id-card-designer` operates under a **Dual Licensing Model**:

1. **Community Tier (Free):** Free for personal projects, students, open-source initiatives, and non-profit organizations (non-commercial use only).
2. **Commercial / Enterprise Tier (Paid Perpetual):** Required for commercial SaaS applications, school/college ERPs, HR suites, internal corporate production deployments, and white-label products.

👉 **[View Commercial Plans & Purchase License](/products/id-card-designer/pricing)**

---

## ❓ Frequently Asked Questions

**How is this different from Canva?**
Canva is built for designing one graphic at a time. `@stratametriq/id-card-designer` is built for automated data-driven credential workflows: *One Template + Hundreds of Spreadsheet Records = Print-Ready A4/CR80 Sheets in seconds.*

**Is it safe to upload Excel or CSV data?**
Yes. Spreadsheet parsing and PDF rendering run locally in the browser using HTML5 APIs—your roster data is not uploaded to a StrataMetriq server by the core library.

**Does it work on mobile phones and tablets?**
Yes (`v1.20.0+`). The dashboard stacks cleanly on smaller viewports and the Designer Studio switches to a touch-friendly 3-tab layout (`Presets & Tools` | `Canvas` | `Inspector`).
