# VeloxTrip Web

AI-powered travel planning frontend - Static Web Application built with Astro and React.

## Features

- ⚡ **Static Site**: Pre-built HTML for fast loading
- ⚛️ **React Components**: Interactive UI with React
- 🎨 **TailwindCSS**: Modern, responsive design
- 🌙 **Dark Mode**: Beautiful dark theme
- 📱 **Responsive**: Works on all devices

## Getting Started

### Prerequisites

- Node.js 18+
- VeloxTrip API running (see `veloxtrip-api` project)

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file:

```bash
cp .env.example .env
```

Update `PUBLIC_API_URL` to point to your API service:

| Environment | URL |
|-------------|-----|
| Development | `http://localhost:3001` |
| Production | `https://api.veloxtrip.com` |

### Development

```bash
npm run dev
```

Frontend will start at `http://localhost:4321`

### Production Build

```bash
npm run build
npm run preview  # Preview the build locally
```

The built files will be in the `dist/` folder, ready to deploy to any static hosting:
- AWS S3 + CloudFront
- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages

## Project Structure

```
veloxtrip-web/
├── public/               # Static assets
│   ├── favicon.svg
│   └── ...
├── src/
│   ├── components/       # React components
│   │   └── TravelPlanner.tsx
│   ├── layouts/          # Astro layouts
│   │   └── Layout.astro
│   ├── pages/            # Astro pages
│   │   └── index.astro
│   └── styles/           # Global styles
├── astro.config.mjs      # Astro configuration
├── tailwind.config.mjs   # TailwindCSS configuration
└── package.json
```

## Architecture

```
┌─────────────────┐         ┌─────────────────┐
│                 │  HTTP   │                 │
│  veloxtrip-web  │ ──────► │  veloxtrip-api  │
│  (Static Site)  │         │  (Hono Server)  │
│                 │         │                 │
└─────────────────┘         └─────────────────┘
        │                           │
        ▼                           ▼
   Static Host              AWS Bedrock
   (S3/Netlify)             (Claude 3.5)
```

## Deployment

### AWS S3 + CloudFront

1. Build the project: `npm run build`
2. Upload `dist/` to S3 bucket
3. Configure CloudFront distribution
4. Set up custom domain (optional)

### Netlify / Vercel

1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variable: `PUBLIC_API_URL`

## License

MIT
