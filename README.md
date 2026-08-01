# Post Generator AI

A production-grade AI-powered social media content creation platform with chatbot-style UI, generating high-quality posts and images for Facebook, Instagram, and LinkedIn.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion
- **Backend**: Next.js API Routes
- **AI Providers**: Anthropic (Claude) for text, OpenAI (GPT + DALL·E) for images
- **Database**: PostgreSQL (via Supabase or Neon)
- **Auth**: Clerk or NextAuth
- **Hosting**: Vercel
- **Image Storage**: Cloudinary or Supabase Storage

## Features

### Core Post Generator
- Platform selector: Facebook / Instagram / LinkedIn
- Post type selector: Promotional, Educational, Storytelling, Festival/Occasion, Testimonial, Product Launch, Motivational, Meme/Humor, Poll, Carousel, Announcement
- Customizable inputs: Topic, tone, target audience, language
- One-click generation with AI images
- 3 caption variations
- AI-powered refinement

### 8 Companion AI Tools
1. Viral Hook Generator
2. Reel Script Generator
3. Video Title Generator
4. YouTube Description Generator
5. Hashtag Generator
6. Emoji Generator
7. Comment Reply AI
8. Influencer Content Planner

### Additional Features
- Dark/Light mode toggle
- Fully responsive (mobile-first)
- Animations with Framer Motion
- Chat-style conversational refinement
- AI-powered content calendar

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.local` and add your API keys:
```bash
cp .env.local .env.local.example
# Edit .env.local with your actual keys
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
post-generator/
├── app/
│   ├── api/
│   │   ├── generate/
│   │   │   └── route.ts
│   │   └── tools/
│   │       ├── viral-hook-generator/
│   │       ├── reel-script-generator/
│   │       └── ... (other tools)
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── sitemap.ts
├── components/
│   ├── ui/           # Reusable UI components
│   ├── layout/       # Sidebar, Header, Footer
│   └── tools/        # Tool-specific components
├── lib/
│   ├── ai/           # AI service layer
│   ├── config/       # Configuration
│   └── utils/        # Utility functions
└── public/
```

## SEO Setup

- robots.txt configured
- sitemap.xml auto-generated
- Open Graph and Twitter Card meta tags
- Structured data (JSON-LD)
- Google Search Console ready

## Legal Pages

- About Us
- Contact Us
- Privacy Policy
- Disclaimer
- Terms & Conditions

## Deployment

Deploy to Vercel for optimal performance with their edge network.

## License

[Your License Here]
