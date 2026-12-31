---
sidebar_position: 1
title: "🌟 Overview & Quick Start"
description: "Overview, SaaS Studio access, and 2-line NPM quick start for @stratametriq/id-card-designer v1.20.0."
---

# 📦 @stratametriq/id-card-designer (v1.20.0)

A lightweight, **mobile & desktop responsive ID Card Designer & Batch Print Dashboard** for React, Next.js, Vue, Angular, and Vanilla JS.

> **Current release:** `v1.20.0` — streamlined core, ~48% smaller bundle (`184.81 kB` gzipped ESM), and full desktop + mobile responsive UI.

---

## 💡 Why Use This?

Organizations and ERP developers typically spend weeks stitching together canvas drag-and-drop editors, spreadsheet parsers, QR/barcode generators, and A4 PDF imposition math. `@stratametriq/id-card-designer` packages the complete workflow into one fast, client-side engine:

```text
CSV / Excel / ZIP / JSON
          ↓
Import Records & Clean Photos (AI Background Removal / Webcam)
          ↓
Design Template (Desktop 3-Pane or Mobile 3-Tab Studio)
          ↓
Live Preview + Watermarks + Version History
          ↓
Batch A4 / Letter / CR80 PDF or High-Res PNG ZIP
```

---

## 🌍 Live SaaS & Interactive Demo

* **Hosted SaaS Studio:** [studio.stratametriq.com](https://studio.stratametriq.com) — zero-install browser studio for schools, HR teams, hospitals, and events.
* **Interactive Developer Sandbox:** [Try Live on StackBlitz](https://stackblitz.com/edit/vitejs-vite-jtyvdj5g?file=src%2FApp.tsx)

---

## ⚡ 2-Line NPM Quick Start

### Install
```bash
npm install @stratametriq/id-card-designer
```

### Turnkey Dashboard (`<IdCardManager />`)
```jsx
import { IdCardManager } from '@stratametriq/id-card-designer';
import '@stratametriq/id-card-designer/dist/index.css';

export default function App() {
  return <IdCardManager showFooter={false} />;
}
```

Connect your own backend database or API by passing `sampleRecords` and callbacks (`onSaveCategoryTemplate`, `onBatchExportComplete`, `onSaveOrganization`):

```jsx
<IdCardManager
  sampleRecords={{ student: dbStudents, staff: dbStaff }}
  onSaveCategoryTemplate={(category, templateSchema) => saveTemplateToDb(category, templateSchema)}
  onBatchExportComplete={(category, records) => markPrintedInDb(category, records)}
/>
```
