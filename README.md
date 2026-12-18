# SarkariGuide Pakistan
An independent public-service navigator and React prototype for Pakistani citizens.

## Run locally
```bash
npm install
npm run build
npx serve dist
```

The directory contains 11 curated guide entries across 7 service categories, an English/English and Urdu navigation, guide steps and checklists are available.

## Architecture / next steps for MERN
React UI in src/main.jsx, curated typed-by-convention service records in src/data.js, standalone static build in dist. For a production MERN deployment, add an authenticated Express/Node.js API backed by MongoDB (service records, source revisions, optional user-owned workspaces), source review workflow, privacy controls, and a retrieval-grounded AI assistant. Do not store identity numbers or payment credentials. The current release is frontend-only and does not call external AI or government APIs. The voice controls rely on browser support and permissions. English and Urdu navigation, guide steps and checklists are available.
