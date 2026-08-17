# PigeonBid React Production Package

This package is the React/Tailwind version of the PigeonBid marketplace, designed to match the preview shown in Copilot canvas much more closely than the plain HTML export.

## What is included
- Vite React app
- Tailwind CSS setup
- Local Button and Card UI components
- Framer Motion animations
- Lucide React icons
- Netlify config
- Vercel config
- Responsive marketplace layout
- Search and category filtering
- Featured pigeon gallery

## Run locally
```bash
npm install
npm run dev
```

## Create a production build
```bash
npm run build
```

The production output will be created in the `dist` folder.

## Deploy to Netlify
1. Upload this project to GitHub.
2. Create a Netlify site from the repo.
3. Netlify should detect the build settings from `netlify.toml`.
4. Build command: `npm run build`.
5. Publish directory: `dist`.

## Deploy to Vercel
1. Upload this project to GitHub.
2. Import it in Vercel.
3. Vercel should detect Vite automatically.
4. Build command: `npm run build`.
5. Output directory: `dist`.

## Important notes
- The pigeon images currently load from external placeholder URLs. Replace them with your own properly licensed pigeon photos before launch.
- This is still a front-end marketplace demo. User accounts, payments, real bidding persistence and seller verification require a backend.
