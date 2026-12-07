# SpectraCal AR: Complete Antigravity IDE Project Package

## 1. Product Brief and Positioning

* **Project Name:** SpectraCal AR (Spatial Lab Diagnostics and Calibration)
* **Role and Author:** Alex Chiujdea, UX/UI and Visual Designer (`alexandruchiujdea.eu`)
* **Core Problem:** Clinical laboratory technicians and field engineers servicing automated blood chemistry and immunoassay analyzers lose valuable turnaround time and risk human error by repeatedly looking away from open hardware bays to cross reference dense PDF service manuals while wearing nitrile gloves.
* **UX Solution:** A tablet and mobile augmented reality diagnostic assistant that anchors live sensor telemetry (pressure in `bar`, thermal load in `°C`, calibration drift in `%`), physical access latches, and explainable AI fault recovery directly onto physical instrument submodules. Technicians inspect any flagged bay in any sequence, verify root cause sensor evidence, and lock the spatial overlay in **Freeze Frame** mode so they can place the tablet on the bench for two handed calibration.
* **Target Audience:** Clinical laboratory technicians, biomedical equipment specialists (BMETs), and OEM field service engineers (FSEs) operating in sterile, high stakes hospital laboratories.
* **Commercial Naming and Evidence Guardrail:** *SpectraCal* is a registered trademark of Portrait Displays, Inc. Retain *SpectraCal AR* strictly as a clearly labeled educational portfolio concept codename (commercial alternatives: *OptiTrace AR* or *MetroLens AR*). Separate published domain precedents from prototype validation targets across all case study claims.
* **Copy Hygiene Rule:** Avoid punctuation hyphens, en dashes, and em lines across all visible UI microcopy, headings, labels, and documentation prose; use commas, colons, periods, or parentheses instead.

---

## 2. IBM Carbon Monochrome Design System Specification

Every component, spatial pin, container, and case study visual enforces the **IBM Carbon Design System** adapted into a strict **Monochrome Theme** for legibility over brushed stainless steel and white polycarbonate instruments.

### Grid, Spacing, Geometry, and Typography

* **Spatial Grid:** `8px` (`0.5rem`) mini unit grid, `2px` (`0.125rem`) micro increments, and `24px` (`1.5rem`) section padding.
* **Sharp Geometry:** Crisp `0px` border radius across all structural containers, cards, pins, inputs, and buttons.
* **Typography Stack:**
  * **Spatial Headers and Submodule Titles:** `Geist` (`600`, `700`)
  * **Instructional Body Copy:** `Inter` (`400`, `500`, `600`)
  * **Live Sensor Telemetry, Error Codes, and Coordinates:** `IBM Plex Mono` (`400`, `500`, `600`, `700`) enforcing `font-variant-numeric: tabular-nums slashed-zero` so live digits align vertically with zero horizontal jitter.

### Monochrome Surface and Primary Accent Tokens

| Semantic Token Role | Dark Mode (Default) | Light Mode | WCAG 2.2 Contrast Verification |
| :--- | :--- | :--- | :--- |
| Canvas Background | `#161616` (Gray 100) | `#F4F4F4` (Gray 10) | Neutral non distracting backdrop |
| Elevated Layer 01 | `#262626` (Gray 90) | `#FFFFFF` (White) | Primary card surface |
| Elevated Layer 02 | `#393939` (Gray 80) | `#E0E0E0` (Gray 20) | Secondary buttons, borders, and inset controls |
| Translucent HUD Scrim | `rgba(22, 22, 22, 0.92)` + `12px` blur | `rgba(255, 255, 255, 0.94)` + `12px` blur | Stabilizes `1,000 lux` overhead specular glare |
| Primary Text | `#F4F4F4` (Gray 10) | `#161616` (Gray 100) | `13.8:1` Dark / `18.1:1` Light (AAA) |
| Secondary Telemetry Labels | `#C6C6C6` (Gray 30) | `#393939` (Gray 80) | `8.9:1` Dark / `11.5:1` Light (AAA) |
| Primary CTA Button (Rest / Hover / Ink) | `#3DDBD9` / `#08BDBA` / `#161616` | `#7833F0` / `#6222D4` / `#FFFFFF` | `11.1:1` Dark rest (`8.2:1` hover) / `6.4:1` Light rest (`8.4:1` hover) |
| Secondary and Ghost Buttons | `#393939` fill / `#F4F4F4` ink | `#E0E0E0` fill / `#161616` ink | Strictly monochrome grayscale |

### Semantic Alert Tokens (Dual Encoded, Never Decorative)

| Hardware State | Dark Mode Token | Light Mode Token | Dual Encoded Shape Glyph |
| :--- | :--- | :--- | :--- |
| **Critical Alarm / Fault** | `#FA4D56` | `#DA1E28` | Solid Octagon + `!` |
| **Warning / Calibration Drift** | `#F1C21B` (`#161616` ink on fill) | `#B28600` border/icon (`#7A5C00` text, `#161616` on `#F1C21B` badge) | Solid Triangle + `~` |
| **Verified / Within Tolerance** | `#42BE65` | `#198038` | Solid Circle + `OK` |

---

## 3. Master OOUX System Architecture (5 Core Objects)

All spatial pins (`Zone 1`), contextual inspection panels (`Zone 2`), fallback object drawers (`Zone 3`), and calibration logs derive from one unified five object contract:

| Object | Core Attributes | Relationships | Primary Actions (CTAs) |
| :--- | :--- | :--- | :--- |
| **Analyzer Unit** | Model ID (`AU480 CHEM 02`), serial number (`SN 480 9921`), operating state (`STANDBY`, `SERVICE`, `CLEARED`), ambient temp (`°C`), active fault count | Contains 4 **Submodule Bays**; logs **Diagnostic Faults** | Anchor Spatial Mesh, Toggle Service Mode, Export Calibration Log |
| **Submodule Bay** | Bay name (`BAY 01: Fluidics Manifold`, `BAY 02: Optical Reader`, `BAY 03: Reagent Rotor`, `BAY 04: Centrifuge Drive`), latch state (`LOCKED`, `OPEN`), internal pressure (`bar`), thermal load (`°C`), drift (`%`) | Belongs to **Analyzer Unit**; houses **Consumable Cartridges** and **Calibration Targets** | Unlock Service Latch, Prime Fluid Line, Isolate Module |
| **Consumable Cartridge** | Reagent name (`CELLPACK DCL`, `Fluorocell WDF`, `ISE Buffer Pack`), lot number, expiration countdown (`days`), remaining volume (`mL`) | Installed inside **Submodule Bay**; triggers low stock or expiry alerts | Scan and Verify Lot, Prime Reagent Line, Eject Cartridge |
| **Calibration Target** | Sensor ID (`P SENS 01`, `OPT WAV 02`, `TH ROT 03`, `RPM DRV 04`), physical offset coordinates (`x, y, z mm`), live reading, acceptable tolerance band | Anchored to **Submodule Bay**; resolves **Diagnostic Faults** | Zero Optical Sensor, Capture Baseline, Confirm Alignment |
| **Diagnostic Fault** | Error code (`ERR 2015`, `ERR 3042`, `ERR 4091`, `ERR 5110`), severity tier, root cause confidence (`%`), multi channel sensor evidence, affected downstream bays | Linked to **Submodule Bay** and **Calibration Target** | Inspect XAI Evidence, Launch Non Linear Recovery, Override and Log |

---

## 4. Spatial HUD Zones and WCAG 2.2 Ergonomic Guardrails

1. **Zone 1: World Anchored Hardware Pins**
   * Pins (`BAY 01` through `BAY 04`) anchor directly to latches, valves, and sensors on the open chassis CAD vector schematic or live WebRTC camera feed.
   * Healthy pins remain calm monochrome with an `OK` glyph; flagged pins surface dual encoded `!` (Red) or `~` (Yellow) markers.
   * Minimum `48x48px` hit targets with at least `8px` spacing between adjacent pins and controls for nitrile gloved hands.
2. **Zone 2: Contextual Inspection Card**
   * Right docked progressive disclosure panel displaying live `IBM Plex Mono` pressure, thermal load, and calibration drift gauges, tolerance range envelopes, nested **Consumable Cartridge** and **Calibration Target** specs, and counterfactual XAI guidance (for example: *"Manifold pressure dropped 0.38 bar below baseline while pump housing temperature rose 3.6 °C above nominal threshold"*).
   * Pairs every range slider with `48x48px` single tap `−` and `+` steppers (WCAG 2.2 SC 2.5.7).
3. **Zone 3: Screen Anchored Utility Dock**
   * Persistent bottom bar hosting the **Freeze Frame** toggle, **Tracking Loss** graceful degradation trigger (auto opens the cached Object Inventory Drawer when SLAM drops), live session verification counter (`X / 4 BAYS VERIFIED`), and **Export Calibration Log** JSON downloader.

---

## 5. Eight Stage Execution Summary

| Stage | Deliverable | Implementation Status and Artifact Location |
| :--- | :--- | :--- |
| **Stage 1: UX Research** | Technician Persona Card (nitrile gloves, acoustic checks, manual friction) + Current State Eye Shift Pain Map (`43` gaze shifts audited across 6 manual phases) | Documented in `spectracal_ar_case_study.html` Section 01 |
| **Stage 2: UI Research** | 10 Inch Tablet Reach and Gloved Touch Target Spec (`48x48px` floor, `8px` gap) + Lab Lighting Contrast Board (`92%` Dark / `94%` Light scrims over stainless steel and white polymer) | Documented in `spectracal_ar_case_study.html` Section 02 |
| **Stage 3: UX Design** | Non Linear Fault Recovery Flow (topographic good vs. bad chassis map) + Grayscale Three Zone Spatial Wireframes (including Tracking Lost and Freeze Frame states) | Documented in `spectracal_ar_case_study.html` Section 03 |
| **Stage 4: UI Design** | IBM Carbon Monochrome Design System Tokens + High Fidelity Dark and Light Screens + Functional Coded Prototype (`spectracal_ar_prototype.html`) | Delivered live in `spectracal_ar_prototype.html` and embedded in `spectracal_ar_case_study.html` Section 04 |
| **Stage 5: OOUX Design** | Master 5 Object OOUX Matrix + Automatic Threshold State Transition Map (`Critical` -> `Warning` -> `Stabilizing` -> `Verified` without manual clicks) | Implemented live in `spectracal_ar_prototype.html` and mapped in `spectracal_ar_case_study.html` Section 05 |
| **Stage 6: AI Design** | Counterfactual XAI Fault Cards (confidence + corroborating pressure/heat evidence + physical recovery + Override and Log) + AI Delegation Matrix (Automated vs. Human Only) | Implemented live in Zone 2 of `spectracal_ar_prototype.html` and charted in `spectracal_ar_case_study.html` Section 06 |
| **Stage 7: Marketing Research** | Competitive Positioning Matrix (PDF Manuals vs. Basic AR Viewers vs. SpectraCal AR) + Stakeholder Value Cards (Lab Directors, Service Engineers, Hiring Managers) | Built into `spectracal_ar_case_study.html` Section 07 |
| **Stage 8: Marketing and Visual** | Geometric Optical Reticle Brand Mark + Open Chassis CAD Vector Hardware Schematics + Portfolio Case Study (`spectracal_ar_case_study.html`) + 5 Slide LinkedIn Carousel Plan | Built into `spectracal_ar_case_study.html` Section 08 |

---

## 6. Antigravity IDE Workspace Setup and QA Checklist

### Folder Structure for `alexandruchiujdea.eu`

```text
/projects/spectracal-ar/
  index.html                         (Copy or rename spectracal_ar_case_study.html)
  spectracal_ar_prototype.html       (Standalone coded prototype: CAD schematic + optional live camera)
  SPECTRACAL_AR_ANTIGRAVITY_HANDOFF.md (Master build and QA specification)
```

### Verification Checklist for Antigravity Agents

1. **Design Token Fidelity:** Confirm `0px` border radius on all cards, pins, inputs, and buttons; verify Dark Mode CTA uses `#3DDBD9` fill (`#08BDBA` hover) with `#161616` ink, and Light Mode CTA uses `#7833F0` fill (`#6222D4` hover) with `#FFFFFF` ink.
2. **Typography Loading:** Confirm `Geist` (headers), `Inter` (body), and `IBM Plex Mono` (`tabular-nums` telemetry) load cleanly with system fallbacks and zero horizontal digit jitter during slider movement.
3. **Interactive Prototype Tests (`spectracal_ar_prototype.html`):**
   * Switch across `BAY 01: Fluidics Manifold`, `BAY 02: Optical Reader`, `BAY 03: Reagent Rotor`, and `BAY 04: Centrifuge Drive` in non linear order and verify the orthogonal SVG tether redraws cleanly.
   * Drag Pressure, Thermal Load, and Calibration Drift sliders (or tap `48x48px` `−` / `+` steppers) inside OEM tolerance bands and verify automatic transition through `STABILIZING` into `VERIFIED (OK)` without manual clicks.
   * Test all four Scenario Presets (`Intake Occlusion`, `Optical Drift`, `Rotor Thermal`, `All Nominal`).
   * Toggle **Freeze Frame** in both CAD Schematic mode and Live Camera mode (`getUserMedia`); confirm canvas snapshot locks in 2D, bench notice appears, and single tap `+` / `−` / `1:1` zoom controls work.
   * Trigger **Tracking Lost**; verify all Zone 1 world pins hide immediately and the Fallback Object Inventory Drawer opens automatically from cached object data.
   * Inspect **Consumable Cartridges**, test `Scan and Verify Lot`, `Override and Log`, and click **Export Calibration Log** to confirm `.json` download.
4. **Case Study Integration (`spectracal_ar_case_study.html`):**
   * Confirm `<iframe src="spectracal_ar_prototype.html" allow="camera">` loads the prototype seamlessly when served over `localhost` or HTTPS GitHub Pages.
   * Verify Dark and Light Monochrome switching and responsive stacking at `1440px`, `1024px`, and `375px` viewports.
5. **Prose Lint:** Confirm zero punctuation hyphens, en dashes, or em dashes appear in any visible UI copy or case study prose.