---
description: Implementation plan to overhaul ReportZA UI with Uber-like aesthetics and Material Design principles.
---

# 🎨 ReportZA UI/UX Overhaul: "Civic Uber" Edition

This plan outlines the steps to transform ReportZA into a premium, map-centric application inspired by Uber's design language and Material Design principles.

## 🎯 Objectives
1.  **Uber-like Aesthetic**: Minimalist, map-first design, high contrast (Black/White), clean typography, floating elements.
2.  **Top Navigation**: Move primary navigation/menu access to the top.
3.  **Map Integration**: Seamless transitions between lists and the map; distinct visualization of reports on the map.
4.  **Material Polish**: Elevation, ripples, grounded interactions.

---

---

## 🛠 Step 1: Design System & Assets Update
**Goal**: Establish the "Uber" visual language.
- [x] **Colors**: Update `constants/colors.ts`.
    -   Primary: Black (`#000000`) and White (`#FFFFFF`).
    -   Accent: Main "Civic Purple" (`#6200EE`) but used sparingly (buttons/highlights).
    -   Status Colors: Desaturated/Professional versions of Green/Red/Orange.
    -   Surface: Off-white/Gray for cards.
- [x] **Components**:
    -   Create `FloatingPanel`: A bottom-sheet style container for content over the map.
    -   Update `PrimaryButton`: Full width, squared-off corners (or slightly rounded), bold text.
    -   Create `TopNavBar`: Custom floating header for the Map screen.

## 🗺 Step 2: Map-Centric Navigation Architecture
**Goal**: Make the Map the "Home" and everything else secondary/overlay.
- [x] **Refactor Navigation**:
    -   Modify `(tabs)/_layout.tsx` to potentially remove standard bottom tabs or style them to be very minimal.
    -   *Crucial Item*: "Menu at the top". We will implement a **Custom Top Tab Bar** or a **Floating Top Header** that switches views, keeping the bottom free for map interactions.
    -   Let's go with a **Top Tab Navigator** approach for "Home/Map", "My Reports", "Profile" to strictly satisfy "Menu at the top", styled elegantly.

## 📍 Step 3: Advanced Map Features
**Goal**: "Show the report on the Map" & Better Markers.
- [x] **Custom Markers**: Replace default pins with "Bubble" markers (Icon inside a shape).
- [x] **Interactive Markers**:
    -   Clicking a marker opens a "Preview Card" at the bottom of the screen (Uber style) instead of navigating away immediately.
- [x] **Link to Map**:
    -   Update "My Reports" list: Clicking a report should navigate to the Map tab and `animateCamera` to that specific report's coordinates.

## 📱 Step 4: Screen Redesigns

### A. The Map Screen (Home)
-   **Old**: Full map with bottom tabs.
-   **New**:
    -   Full-screen map.
    -   **Top**: Floating bar with "ReportZA" branding + Profile Avatar + Notification bell.
    -   **Bottom**: "Where is the issue?" floating search/action bar (similar to "Where to?").
    -   **FAB**: Large, floating "Report" button (Material style).

### B. Report Creation Flow (The "Uber Ride" Request)
-   **Old**: Separate screen.
-   **New**:
    -   Make `report.tsx` feel like a bottom sheet.
    -   Step 1 (Photo): Full screen viewfinder or large thumbnail.
    -   Step 2 (Details): Clean form with large touch targets.

### C. My Reports
-   **Style**: flat list, minimal dividers, bold status text.

## 📝 Execution Plan

1.  **Update Colors & Tailwind Config**: Set the foundation. (Done)
2.  **Refactor Navigation Layout**: Move tabs to top / Create Top Navigation. (Done)
3.  **Enhance Map Screen**: Add custom markers and floating UI. (Done)
4.  **Connect "Show on Map"**: Global state or query param handling to focus map on specific ID. (Done)
5.  **Polish Components**: Buttons, Cards, Inputs. (Done)
6.  **Cleanup**: Removed legacy `app/screens` and `app/components` causing build issues. (Done)

---
