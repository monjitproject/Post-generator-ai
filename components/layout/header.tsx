'use client'

import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from './theme-toggle'
import Link from 'next/link'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="font-semibold text-lg">Post Generator AI</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/generator" className="text-sm font-medium hover:text-primary transition-colors">
            Generator
          </Link>
          <Link href="/tools" className="text-sm font-medium hover:text-primary transition-colors">
            Tools
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild>
            <Link href="/generator">Start Creating</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
