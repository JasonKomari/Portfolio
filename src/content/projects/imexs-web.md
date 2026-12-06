---
title: "IMEXS WEB"
summary: "Enterprise Manufacturing Execution System (MES) & ShopFloor web platform featuring SAP multi-plant master data synchronization, PO Reporting analytics, and a real-time production Live Dashboard."
category: "Work Project"
role: "Full-Stack Developer"
year: "2025 — 2026"
featured: true
order: 1
thumbnail: "/images/projects/imexs-web/thumbnail.png"
tech: ["Vue.js", "Vuetify", "TypeScript", "Node.js", "REST API", "SAP Integration"]
confidentialNote: "Sensitive operational data (plant names, SAP IDs, PO/PID numbers, vendors, and user accounts) has been blurred to protect company confidentiality."
highlights:
  - "Data Sync Panel for pulling master data from SAP and pushing updates across multiple plants with per-plant status tracking, retry controls, and audit trails."
  - "PO Reporting dashboard with Weight & Head Accuracy visualizations, multi-criteria filters, and a slide-over drawer detailing Time-Based Breakdown and QTY Details."
  - "Real-time ShopFloor Live Dashboard tracking Awaiting, In Process, and Completed PIDs with overtime and unusual transaction alerts."
gallery:
  - section: "Data Sync"
    description: "Centralized master data synchronization (Material, Material Group, Storage Location, BOM, Product Journey) between SAP and multiple plants, including Materials Master management, field configuration, and multi-tab material creation."
    images:
      - src: "/images/projects/imexs-web/data-sync-1.png"
        caption: "Master Sync Panel — Per-plant synchronization monitoring with Pull from SAP and Push to Plant actions."
      - src: "/images/projects/imexs-web/data-sync-2.jpg"
        caption: "Materials Master — Filterable master data grid with SAP distribution status, Audit Trail, and Field Configuration."
      - src: "/images/projects/imexs-web/data-sync-3.png"
        caption: "New Materials — Multi-tab material creation form (Basic Info, Additional Info, Label Related, Weighing Control, UoM Conversion)."
      - src: "/images/projects/imexs-web/data-sync-4.png"
        caption: "Material Detail — SAP-synced material detail view with Copy to Other Plant capability."
  - section: "PO Reporting"
    description: "Purchase Order analytics dashboard tracking fulfillment rates, delivery accuracy, truck unloading timelines, and quantity loss breakdowns."
    images:
      - src: "/images/projects/imexs-web/po-reporting-1.jpg"
        caption: "PO Reporting Overview — Order vs. Delivered comparison chart, Weight Accuracy, Head Accuracy, and searchable PO table."
      - src: "/images/projects/imexs-web/po-reporting-2.jpg"
        caption: "PO Detail Drawer — Time-Based Breakdown (Truck In/Out, Delay, Unloading Time) and QTY Details (Alive, Dead, Total Loss)."
  - section: "Live Dashboard"
    description: "Live shopfloor monitoring board displaying production status across stations and highlighting overdue transactions."
    images:
      - src: "/images/projects/imexs-web/live-dashboard-1.jpg"
        caption: "Live ShopFloor Dashboard — Real-time Awaiting, In Process, and Completed PID tracking per station with overtime indicators."
---

## Project Overview

**IMEXS WEB** is an enterprise web platform built for manufacturing and shopfloor operations at PT Japfa Comfeed Indonesia Tbk. It bridges ERP/SAP master data with plant-level execution, providing operations teams and management with reliable synchronization, analytical reporting, and live production visibility.

## Key Modules Delivered

- **Data Sync**: Orchestrates *Pull from SAP* and *Push to Plant* workflows with version tracking, per-plant sync statuses, retry mechanisms, audit trails, and a multi-tab Materials Master interface.
- **PO Reporting**: Delivers actionable procurement and receiving analytics through interactive charts, multi-parameter filtering, and a slide-over detail drawer covering truck turnaround times and quantity reconciliation.
- **Live Dashboard**: Streams real-time station and PID progress (*Awaiting*, *In Process*, *Completed*) so shopfloor supervisors can immediately spot bottlenecks and overtime transactions.
