---
sidebar_position: 4
title: "⚙️ NPM API Reference"
description: "Core components, IdCardManager props, public exports, and template JSON schema for v1.20.0."
---

# ⚙️ NPM API Reference (`v1.20.0`)

Build custom portals using the turnkey `<IdCardManager />` dashboard or embed standalone modular components and utilities.

---

## 🧩 Core Components

| Component | Purpose |
| :--- | :--- |
| `<IdCardManager />` | Turnkey responsive dashboard (Import → Design → Preview → Batch PDF/ZIP). |
| `<IdCardDesignerModal />` | Drag-and-drop card studio modal (3-pane desktop / 3-tab mobile). |
| `<IdCardPreview />` | Lightweight read-only card renderer bound to a record + `templateSchema`. |
| `<IdCardCanvas />` | Interactive drag-and-drop vector canvas used inside the studio. |
| `<ElementPropertyEditor />` | Right-hand inspector for typography, QR/barcodes, backgrounds, and watermarks. |
| `<PresetsSidebar />` | Template preset selector and element toolbox. |
| `<WatermarkLayer />` | Text, logo, and repeating SVG pattern watermark renderer. |
| `<WebcamCaptureModal />` | Square-crop webcam photo capture dialog. |
| `<VersionHistoryModal />` | Template snapshot viewer and 1-click restore modal. |

---

## 🎛️ `<IdCardManager />` Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `sampleRecords` | `object` | Default data | Records grouped by category key (`{ student: [], staff: [] }`). |
| `categories` | `object` | Default config | Custom department categories and field definitions. |
| `organization` | `object` | `DEFAULT_ORGANIZATION` | Organization profile (Name, Code, Logo, Signatory, Signature). |
| `onSaveOrganization` | `function` | `undefined` | `(orgData) => void` fired when organization branding is saved. |
| `onSaveCategoryTemplate` | `function` | `undefined` | `(category, templateSchema) => void` fired when a template is saved. |
| `onBatchExportComplete` | `function` | `undefined` | `(category, records) => void` fired after batch PDF or ZIP export. |
| `initialCloudTemplates` | `object` | `undefined` | Pre-loaded templates per category from your backend. |
| `userProfileNode` | `ReactNode` | `undefined` | Optional custom header node for your host app's user profile. |
| `showFooter` | `boolean` | `true` | Toggle visibility of the bottom footer bar. |
| `theme` / `defaultTheme` | `'enterprise' \| 'dark'` | `'enterprise'` | Light (`enterprise`) or `dark` theme mode. |

---

## 📦 Public Exports

```javascript
// Core Components & Utilities
import {
  IdCardManager,
  IdCardDesignerModal,
  IdCardPreview,
  IdCardCanvas,
  ElementPropertyEditor,
  PresetsSidebar,
  WatermarkLayer,
  WebcamCaptureModal,
  VersionHistoryModal,
  generateIdCardsPdf,
  generateIdCardsZip,
  processCsvUpload,
  processExcelUpload,
  processZipUpload,
  VERTICAL_PRESETS,
  HORIZONTAL_PRESETS,
  ALL_PRESETS,
  getDefaultPreset,
  getPresetsByOrientation
} from '@stratametriq/id-card-designer';
```

### Template JSON Schema
```json
{
  "id": "tpl_school_vertical",
  "orientation": "vertical",
  "width": 54,
  "height": 86,
  "elements": []
}
```
