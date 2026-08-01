import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Footer } from '@/components/layout/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Post Generator AI | Create Viral Social Media Content',
  description: 'AI-powered social media post generator for Facebook, Instagram, and LinkedIn. Create high-quality captions and matching AI images in one click.',
  keywords: ['AI post generator', 'social media content', 'Facebook posts', 'Instagram content', 'LinkedIn posts', 'AI content creation'],
  authors: [{ name: 'Post Generator AI' }],
  creator: 'Post Generator AI',
  publisher: 'Post Generator AI',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://postgeneratorai.com',
    title: 'Post Generator AI | Create Viral Social Media Content',
    description: 'AI-powered social media post generator for Facebook, Instagram, and LinkedIn.',
    siteName: 'Post Generator AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Post Generator AI | Create Viral Social Media Content',
    description: 'AI-powered social media post generator for Facebook, Instagram, and LinkedIn.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Post Generator AI",
              "description": "AI-powered social media content creation platform",
              "url": "https://postgeneratorai.com",
              "applicationCategory": "SocialMediaApplication",
              "operatingSystem": "Web",
              "permissions": "None",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            })
          }}
        />
      </head>
      <body className={`${inter.className} min-h-screen bg-background font-sans antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  )
}
