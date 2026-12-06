---
title: "IMEXS Mobile"
summary: "Cross-platform Flutter & Dart mobile application built to digitize real-time shopfloor operations, including Trolley-to-Trolley merge and transfer workflows."
category: "Work Project"
role: "Mobile & Frontend Developer (Flutter)"
year: "2025 — 2026"
featured: true
order: 4
thumbnail: "/images/projects/imex-mobile/thumbnail.png"
portrait: true
tech: ["Flutter", "Dart", "Mobile UI", "REST API", "ShopFloor Operations"]
confidentialNote: "Trolley IDs, OID numbers, and storage location codes have been blurred to protect operational confidentiality."
highlights:
  - "Trolley-to-Trolley workflow UI enabling shopfloor operators to inspect trolley contents (Total OID, Total QTY Kg, Storage Location, Next Operation) and execute Merge or Transfer actions."
  - "Clean, thumb-friendly mobile interface tailored for fast operational scanning and multi-trolley batch confirmation."
  - "Built as a cross-platform Flutter & Dart application to digitize real-time field data collection."
gallery:
  - section: "Trolley to Trolley UI"
    description: "Mobile interface screens for reviewing trolley metadata, itemized OIDs, and executing merge/transfer operations on the shopfloor."
    images:
      - src: "/images/projects/imex-mobile/trolley-detail.png"
        caption: "Trolley Detail & Actions — Displays Trolley ID, Frozen/Fresh badge, Total OID & QTY summary, itemized OID cards, and Merge / Transfer actions."
      - src: "/images/projects/imex-mobile/trolley-summary.png"
        caption: "Multi-Trolley Summary — Expandable trolley cards with Storage Location, Next Operation, and Done confirmation CTA."
---

## Project Overview

**IMEXS Mobile** is a cross-platform mobile application developed with **Flutter & Dart** to digitize field data collection and shopfloor material handling. The interface is designed for clarity and speed in fast-paced manufacturing environments.

## UI & Workflow Focus

- **Trolley to Trolley Transfer & Merge**: Guides operators step-by-step from selecting a source Trolley ID to assigning a New Trolley ID, with clear visual summaries of Total OID, Total QTY (Kg), Storage Location (`Sloc`), and Next Operation (`Blasting`).
- **Operator-First Mobile UX**: High-contrast status badges, scannable itemized OID cards, expandable trolley summaries, and prominent bottom action buttons (`Merge`, `Transfer`, `Done`).
