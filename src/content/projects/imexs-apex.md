---
title: "IMEXS WEB (Oracle APEX)"
summary: "Core Oracle APEX & PL/SQL shopfloor modules covering Unusual Transaction Activity (UTA) logging, Stock Opname (Snapshot PID) reconciliation, and Push to Batch SAP integration."
category: "Work Project"
role: "Full-Stack / Oracle APEX Developer"
year: "2025 — 2026"
featured: true
order: 2
thumbnail: "/images/projects/imexs-apex/thumbnail.png"
tech: ["Oracle APEX (19.2+)", "PL/SQL", "Oracle Database", "SAP Queues / RFC", "JavaScript"]
confidentialNote: "Sensitive operational data (plant names, SAP client IDs, usernames, PO/SAP numbers, and transaction IDs) has been blurred to protect company confidentiality."
highlights:
  - "UTA Log for auditing unusual transaction alerts (e.g., Exceed GI/GR) with Before/After/Diff quantity breakdowns and backend-validated data cleansing."
  - "Stock Opname (Snapshot PID) enabling periodic book-balance cut-offs, locking controls, force close actions, and physical-to-system PID reconciliation."
  - "Push to Batch SAP workflow with multi-parameter filtering, By PO / By Unique Key views, batch execution, and status/error tracking."
  - "Optimized PL/SQL stored procedures, indexing, and analytical aggregations — reducing average dashboard load times from ~8s to under 1.5s."
gallery:
  - section: "UTA Log"
    description: "Unusual Transaction Alert (UTA) monitoring module built to help operations teams audit quantity discrepancies and safely purge resolved logs."
    images:
      - src: "/images/projects/imexs-apex/uta-log-1.png"
        caption: "UTA Log List — Filterable anomaly log by Material, Feature, Category, ID Type, PID reference, and quantity sorting."
      - src: "/images/projects/imexs-apex/uta-log-2.png"
        caption: "Event Detail — Full anomaly metadata with Quantity Details summary (Before, After, and Diff)."
      - src: "/images/projects/imexs-apex/uta-log-3.png"
        caption: "Clear Data UTA — Confirmation modal displaying affected record estimates and requiring backend permission validation."
  - section: "StockOpname (Snapshot PID)"
    description: "Periodic inventory snapshot system comparing system book-balance against physical shopfloor scans."
    images:
      - src: "/images/projects/imexs-apex/stockopname-1.png"
        caption: "Snapshot PID — Snapshot lifecycle management with locking status (Unfreeze/Freeze), scan progress, and Force Close controls."
      - src: "/images/projects/imexs-apex/stockopname-2.png"
        caption: "Snapshot Detail — Reconciliation breakdown tracking Total, Scanned, Match, Not Match, Found, Lost, and Moved PIDs."
  - section: "Push to Batch SAP"
    description: "Batch queue interface for pushing validated production transactions to SAP with end-to-end status tracking."
    images:
      - src: "/images/projects/imexs-apex/push-sap-1.png"
        caption: "Push to Batch SAP (Awaiting) — Multi-filter batch queue (Date, Operation, Cut Off ID, Priority) with multi-PO selection and Push Data action."
      - src: "/images/projects/imexs-apex/push-sap-2.png"
        caption: "Push to Batch SAP (Complete) — Completed batch status per Unique Key with itemized GI, Side Product, GR Finished Goods, STO, and Blasting quantities."
---

## Project Overview

Within **IMEXS WEB (Oracle APEX)**, I designed, developed, and tuned mission-critical shopfloor modules powered by **Oracle APEX** and **PL/SQL**. These modules streamline inventory audits, safeguard transaction integrity, and minimize pipeline latency when synchronizing production data with SAP.

## Key Modules & Engineering Impact

- **UTA Log**: Tracks unusual transactions (such as *Exceed GI/GR*) with granular Before/After/Diff visibility and a permission-gated cleansing modal to maintain clean audit tables.
- **StockOpname (Snapshot PID)**: Facilitates periodic book-balance cut-offs and physical stock reconciliation across operations and stations, minimizing audit discrepancies.
- **Push to Batch SAP**: Manages staged SAP batch submissions (*Awaiting*, *In Progress*, *Complete*, *Revert*) in both *By PO* and *By Unique Key* views, complete with Material GI/GR and OID previews.
- **Performance Optimization**: Refactored PL/SQL stored procedures, indexing strategies, and analytical aggregations to cut average dashboard load times from **~8 seconds down to under 1.5 seconds**.
