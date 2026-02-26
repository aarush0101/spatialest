dated 27th February 2026.

# Spatialest

**Calendly/Cal.com for Maps** — A developer-first location platform that turns map data into explainable, privacy-first location decisions.

Live demo: [https://location-decision-app-m0sot9rl.devinapps.com](https://location-decision-app-m0sot9rl.devinapps.com)

## What It Does

Enter multiple starting locations, and Spatialest finds the optimal meeting point where everyone arrives fairly — with transparent scoring, interactive maps, and shareable links (no sign-up required to view).

## Features

- **Spatiotemporal Decision Engine** — Weiszfeld algorithm computes the weighted geometric median, generates candidate points, and scores each on efficiency (40%), fairness (40%), and convenience (20%)
- **Interactive Map** — MapLibre GL + OpenStreetMap tiles with markers, route visualization, and popups
- **Geocoding** — Address autocomplete via Nominatim (OpenStreetMap)
- **Shareable Artifacts** — Generate Calendly-style links anyone can open, no sign-up required
- **Explainable Decisions** — Every recommendation shows transparent scoring factors and reasoning
- **Privacy-First** — All computation is client-side. No data sent to any server. Shared links encode only minimal coordinates
- **Multi-Mode** — Driving, cycling, and walking with realistic speed/distance estimates

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn/ui patterns
- **Maps:** MapLibre GL JS + OpenStreetMap raster tiles
- **Geocoding:** Nominatim (OpenStreetMap)
- **Routing:** Client-side estimation with Haversine + road distance factors

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

## Project Structure

```
src/
  lib/
    engine.ts       # Spatiotemporal Decision Engine (Weiszfeld, scoring)
    geocoding.ts    # Nominatim geocoding service
    storage.ts      # Shareable artifact encoding/decoding
    types.ts        # Core TypeScript interfaces
    colors.ts       # Origin marker color palette
  components/
    map/            # MapLibre GL map component
    planner/        # Location inputs, decision panel
    shared/         # Navbar, Footer
    ui/             # Button, Card, Input, Badge
  pages/
    LandingPage.tsx # Product landing page
    PlannerPage.tsx # Meeting point finder
    SharePage.tsx   # Shareable artifact viewer
    AboutPage.tsx   # How it works / architecture
```

## Use Cases

- **Real Estate** — Plan multi-property visits with minimal driving
- **Meetings** — Find where all parties arrive simultaneously and fairly
- **Logistics** — Route vehicles accounting for driver welfare
- **Field Trips** — Keep groups together with adaptive pacing

## License

MIT
