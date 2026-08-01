'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { toast } from 'react-hot-toast'
import { Copy, Sparkles } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

interface Hook {
  text: string
  type: string
}

export default function ViralHookGenerator() {
  const [topic, setTopic] = useState('')
  const [niche, setNiche] = useState('')
  const [hooks, setHooks] = useState<Hook[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const generateHooks = async () => {
    if (!topic) {
      toast.error('Please provide a topic')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/tools/viral-hook-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, niche }),
      })

      if (!response.ok) throw new Error('Failed to generate hooks')

      const data = await response.json()

      // Parse hooks from the response
      const parsedHooks = data.hooks.map((h: string) => {
        const match = h.match(/^(.*?)(?:\(([^)]+)\))?\s*$/)
        return {
          text: match?.[1] || h,
          type: match?.[2]?.trim() || 'General'
        }
      })

      setHooks(parsedHooks)
      toast.success(`${parsedHooks.length} hooks generated!`)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate hooks')
    } finally {
      setIsLoading(false)
    }
  }

  const copyHook = (hook: string) => {
    navigator.clipboard.writeText(hook)
    toast.success('Copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Viral Hook Generator</h1>
        <p className="text-muted-foreground">
          Create scroll-stopping hooks for your social media content
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Hooks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Topic</label>
            <Input
              placeholder="e.g., Weight loss tips, Product launch, Personal brand"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Niche (optional)</label>
            <Input
              placeholder="e.g., Fitness, Technology, Finance"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
          </div>

          <Button
            onClick={generateHooks}
            disabled={isLoading || !topic}
            className="w-full"
            size="lg"
          >
            {isLoading ? (
              <>
                <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Hooks
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="space-y-4">
          {[...Array(10)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-4">
                <TextSkeleton lines={2} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!isLoading && hooks.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Generated Hooks</h2>
          {hooks.map((hook, index) => (
            <Card key={index} className="border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {hook.type}
                    </span>
                    <p className="text-lg mt-2">{hook.text}</p>
                  </div>
                  <Button
                    onClick={() => copyHook(hook.text)}
                    variant="ghost"
                    size="sm"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
