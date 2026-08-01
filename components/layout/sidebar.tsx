'use client'

import {
  Sparkles,
  Link as LinkIcon,
  Video,
  FileText,
  Hashtag,
  Smile,
  MessageSquare,
  Calendar
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils/cn'
import { usePathname } from 'next/navigation'

const tools = [
  {
    href: '/generator',
    icon: Sparkles,
    label: 'Post Generator',
    description: 'Create social media posts'
  },
  {
    href: '/tools/viral-hook-generator',
    icon: LinkIcon,
    label: 'Viral Hook Generator',
    description: 'Create scroll-stopping hooks'
  },
  {
    href: '/tools/reel-script-generator',
    icon: Video,
    label: 'Reel Script Generator',
    description: 'Write Reel scripts'
  },
  {
    href: '/tools/video-title-generator',
    icon: FileText,
    label: 'Video Title Generator',
    description: 'Optimize video titles'
  },
  {
    href: '/tools/youtube-description-generator',
    icon: MessageSquare,
    label: 'YouTube Description Generator',
    description: 'Generate SEO descriptions'
  },
  {
    href: '/tools/hashtag-generator',
    icon: Hashtag,
    label: 'Hashtag Generator',
    description: 'Find relevant hashtags'
  },
  {
    href: '/tools/emoji-generator',
    icon: Smile,
    label: 'Emoji Generator',
    description: 'Add emoji suggestions'
  },
  {
    href: '/tools/comment-reply-ai',
    icon: MessageSquare,
    label: 'Comment Reply AI',
    description: 'Generate comment replies'
  },
  {
    href: '/tools/influencer-content-planner',
    icon: Calendar,
    label: 'Content Planner',
    description: 'Plan your content calendar'
  },
]

export function Sidebar({ isOpen }: { isOpen: boolean }) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'fixed left-0 top-14 z-40 h-[calc(100vh-3.5rem)] w-64 border-r bg-background transition-transform duration-300 ease-in-out lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}
    >
      <div className="flex h-full flex-col p-4">
        <div className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Main Generator
          </h2>
        </div>

        <nav className="space-y-1">
          {tools.map((tool) => {
            const Icon = tool.icon
            const isActive = pathname === tool.href ||
              (tool.href !== '/generator' && pathname?.startsWith(tool.href))

            return (
              <Link
                key={tool.href}
                href={tool.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                <div className="flex-1">
                  <div>{tool.label}</div>
                  <div className="text-xs opacity-60">{tool.description}</div>
                </div>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto pt-4 border-t">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">
              Need more features? Contact us for custom solutions.
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
