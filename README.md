# OphVox Marketing Website

Modern, fast marketing website for OphVox built with Next.js 15, React 19, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19 + Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Development

```bash
# Install dependencies
npm install

# Run development server (localhost:3001)
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

## Project Structure

```
ophvox-marketing/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles + Tailwind
├── components/
│   └── ui/                 # shadcn/ui components
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── logo-*.png          # Brand assets
└── tailwind.config.ts      # Tailwind configuration
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repository in Vercel
3. Deploy (automatic)

### Custom Deployment

```bash
npm run build
# Upload .next/ folder to your hosting provider
```

## Features

- ✅ Modern, responsive design
- ✅ Fast loading with Next.js optimizations
- ✅ SEO-friendly with metadata
- ✅ Tailwind CSS for styling
- ✅ shadcn/ui components
- ✅ TypeScript support
- ✅ Ready for Vercel deployment

## Pages

- `/` - Landing page (hero, features, how it works, benefits, CTA)
- More pages coming soon (features detail, demo request form, etc.)

## Contact

For questions about OphVox, visit [premnetgroup.com](https://premnetgroup.com)
