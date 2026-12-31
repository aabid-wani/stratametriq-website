---
sidebar_position: 2
title: "🎨 Designer & Mobile UI"
description: "Drag-and-drop card studio, mobile 3-tab layout, AI background removal, webcam capture, watermarks, and version history."
---

# 🎨 Card Designer & Mobile + Desktop UI

The visual studio (`<IdCardDesignerModal />`) works smoothly across desktop monitors, tablets, and mobile phones.

---

## 📱 Desktop + Mobile Responsive Architecture

* **Desktop (`> 1024px`):** Classic 3-pane workspace with **Presets & Elements** on the left, **Live Vector Canvas** in the center, and **Property Inspector** on the right.
* **Mobile & Tablet (`<= 1024px`):** Automatically switches to a full-width 3-tab layout (**Presets & Tools** | **Canvas** | **Inspector**) with `100dvh` framing, responsive zoom defaults, and `touch-action: none` on canvas elements so touch dragging never fights page scrolling.
* **Dashboard Stacking:** Below `1100px`, the Live Preview Stage and Batch A4 Print Engine stack vertically, header utilities scroll smoothly, and modal forms adapt to 1-column layouts.

---

## ✨ Built-in Design & Photo Capabilities

* **Standard PVC & Badge Sizing:** Supports **Vertical (`54×86 mm`)** and **Horizontal (`86×54 mm`)** CR80 cards, plus custom dimensions (`90×50 mm`, `100×70 mm`) and Front/Back dual-sided editing.
* **Dynamic Field Placeholders:** Bind elements directly to imported spreadsheet columns:
  ```text
  {{studentName}}
  ```
* **Conditional Text Expressions:** Render dynamic text values using inline expressions:
  ```text
  {{ department === 'HR' ? 'Priority' : 'Standard' }}
  ```
* **QR Codes & 1D Barcodes:** Generate dynamic QR codes (`qrcode` — Dynamic Field, Static URL, or vCard 3.0) and Code 128 barcodes (`jsbarcode`).
* **AI Background Removal:** Client-side portrait background removal powered by `@imgly/background-removal` (dynamically imported only when clicked).
* **Webcam Photo Capture (`<WebcamCaptureModal />`):** Capture square-cropped portraits directly from a laptop webcam or phone camera.
* **Brand & Security Watermarks (`<WatermarkLayer />`):** Add text watermarks, uploaded seal logos, or repeating SVG pattern tiles across front, back, or both sides with adjustable opacity and rotation.
* **Template Version History (`<VersionHistoryModal />`):** Automatically saves up to 12 template snapshots per category in IndexedDB for 1-click rollback.
* **Smart Guides & Keyboard Shortcuts:** Snap-to-grid (`1mm / 5mm / Free`), center/edge alignment guides, Undo/Redo (`Ctrl+Z` / `Ctrl+Y`), Copy/Paste (`Ctrl+C` / `Ctrl+V`), Delete, and Arrow Key nudging.
