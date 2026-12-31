---
sidebar_position: 3
title: "🖨️ Import & Batch Print"
description: "CSV/Excel/ZIP photo imports, custom columns, A4/Letter/CR80 batch PDF print matrix, ZIP PNG export, and JSON backups."
---

# 🖨️ Data Import, Batch Printing & Backups

Go from a raw spreadsheet to print-ready cut sheets in seconds—all directly inside the browser.

---

## 📥 Importing Data & Bulk Photos

### 1. CSV & Excel (`.csv`, `.xlsx`, `.xls`)
Upload any spreadsheet via **Import Data / JSON / ZIP**. Column headers are normalized and mapped automatically into dynamic template fields. You can also download a pre-formatted `.xlsx` template tailored to the active department.

### 2. Bulk ZIP Archive + Photos (`.zip`)
Package your spreadsheet alongside cardholder portrait images in a single `.zip` file:

```text
id-cards.zip
├── students.xlsx
└── photos/
    ├── aarav_sharma.jpg
    └── diya_patel.jpg
```

The importer (`processZipUpload`) matches image filenames against each row automatically.

### 3. Live Roster Directory & Custom Columns
* **Full Roster CRUD & Search:** Add records manually with photo upload (`+ Add Record`), edit entries inline, delete individual or selected rows, and search/sort across columns with smooth pagination (`10`, `25`, `50`, `100`, `All`).
* **Custom Columns (`+ Add Column`):** Add dynamic fields at runtime with automatic variable key generation (`{{busRoute}}`) and optional default values.
* **Export Directory:** Export all or selected rows back to `.xlsx` or `.csv`.

---

## ⚡ Batch PDF & High-Res PNG ZIP Export

* **Multi-Page Print Sheets (`generateIdCardsPdf`):** Supports `A3`, `A4`, `A5`, `Letter`, `Legal`, and single-card `CR80` thermal PVC output.
* **Live Sheet Matrix Math:** Calculates rows × columns automatically from card size, page margins, and gap spacing, with toggleable **corner crop marks**, **cut outlines**, **X/Y printer calibration offsets**, and **Front & Back** interleaved or mirrored layouts.
* **High-Res PNG ZIP (`generateIdCardsZip`):** Exports individual 300 DPI PNG card renders bundled into a downloadable `.zip`.

```javascript
import { generateIdCardsPdf } from '@stratametriq/id-card-designer';

await generateIdCardsPdf({
  records: selectedRecords,
  templateSchema: activeTemplate,
  orientation: 'vertical',
  fileName: 'Batch_Cards.pdf',
  pageOptions: { format: 'a4', showCropMarks: true, showCutOutline: true }
});
```

---

## 💾 Portable `.json` Backup (with Legacy `.stmq` Support)

* Click **Backup (.json)** in the header to download your complete workspace (records, templates, custom columns, and organization branding) as a portable `.json` file.
* Restore via **Import Data / JSON / ZIP**—both `.json` and legacy `.stmq` backup files are supported seamlessly.
