import Link from 'next/link'
import { Instagram, Facebook, Linkedin, Youtube, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="container py-12 space-y-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Post Generator AI</h3>
            <p className="text-sm text-muted-foreground">
              Generate viral social media content with AI. Create posts, images, and strategies in seconds.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Tools</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  Post Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/viral-hook-generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  Viral Hook Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/reel-script-generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  Reel Script Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/video-title-generator" className="text-muted-foreground hover:text-foreground transition-colors">
                  Video Title Generator
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-muted-foreground hover:text-foreground transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://instagram.com" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" className="text-muted-foreground hover:text-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" className="text-muted-foreground hover:text-foreground transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Post Generator AI. All rights reserved.</p>
          <p className="mt-2">AI-generated content should be reviewed for accuracy before use.</p>
        </div>
      </div>
    </footer>
  )
}
