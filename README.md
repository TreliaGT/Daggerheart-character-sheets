# Daggerheart Character Sheet & Party Manager

A modern, responsive, static-exported Next.js application designed to manage and track Daggerheart character sheets and party stats. Features live auto-saving via a lightweight PHP backend, multi-character switching, and robust state management.

## Features

- **Multi-Character Party Management:** Easily switch between party members to view and edit stats, traits, inventory, weapons, armor, and domain cards.
- **Dynamic Auto-Saving:** Automatically persists changes to the server without needing manual save button clicks (includes a 1-second debounce timer to optimize requests).
- **Static Export Support:** Configured for static hosting (`output: "export"`) while supporting backend file writing through a lightweight PHP script (`save.php`).
- **Interactive UI Components:**
  - Vital stats tracking (HP, Stress, Hope, Armor Slots)
  - Weapon & Armor manager
  - Domain cards & vault toggle
  - Inventory and currency management (`handfuls`, `bags`, `chests`)
  - Expandable text fields with **Read More** toggles for character backstories

---

## Project Structure

```text
.
├── app/
│   ├── api/             # Stubs for static export compatibility
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main PartyViewerPage component
├── components/          # UI cards and managers (VitalStats, Inventory, etc.)
├── data/
│   └── characters.ts    # Initial fallback party data
├── lib/
│   └── api.ts           # Frontend fetch & save routines
├── public/
│   ├── CNAME            # Custom domain configuration
│   ├── save.php         # PHP backend script for writing party.json
│   └── data/
│       └── party.json   # Live server-stored party state
├── next.config.mjs      # Next.js export configurations
└── package.json