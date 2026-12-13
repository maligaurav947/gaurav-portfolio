# Gaurav Mali portfolio

React 19 and Vite 8, with static HTML generated at build time and hydrated in the browser. Use Node 24 and npm 11.

- Run `npm ci` and `npm run dev` for development.
- Run `npm run lint`, `npm run build` and `npm run preview` for local release checks.
- For the separate browser suite and performance runs see TEST_REPORT.md and PERFORMANCE_REPORT.md. For the release URL and hosting controls see DEPLOYMENT.md.
- Edit projects, stats, roles and contact details in `src/portfolio.js`. Page composition lives in `src/App.jsx`. Each section has its own file in `src/components/`. Hero and Work share the Phone component. Theme and scroll hooks live in `src/hooks/`. Edit global colors in `src/index.css`. Update the PDF, social card and scripts/render.mjs metadata with any profile changes.
