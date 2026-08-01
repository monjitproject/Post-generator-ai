'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'react-hot-toast'
import { Copy, Hash } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

export default function HashtagGenerator() {
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState<'instagram' | 'tiktok' | 'youtube'>('instagram')
  const [niche, setNiche] = useState('')
  const [hashtags, setHashtags] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const platforms = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'youtube', label: 'YouTube' }
  ]

  const generateHashtags = async () => {
    if (!topic) {
      toast.error('Please provide a topic')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/tools/hashtag-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform, niche }),
      })

      if (!response.ok) throw new Error('Failed to generate hashtags')

      const data = await response.json()
      setHashtags(data.hashtags)
      toast.success('Hashtags generated!')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate hashtags')
    } finally {
      setIsLoading(false)
    }
  }

  const copyHashtags = () => {
    navigator.clipboard.writeText(hashtags)
    toast.success('Hashtags copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Hashtag Generator</h1>
        <p className="text-muted-foreground">
          Find the perfect hashtags for your social media posts
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Hashtags</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Topic</label>
            <Input
              placeholder="e.g., Fitness, Travel, Food"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Platform</label>
            <Select value={platform} onValueChange={(v: any) => setPlatform(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {platforms.map(p => (
                  <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Niche (optional)</label>
            <Input
              placeholder="e.g., Vegan recipes, Budget travel, Home workouts"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
          </div>

          <Button onClick={generateHashtags} disabled={isLoading || !topic} className="w-full" size="lg">
            {isLoading ? (
              <>
                <Hash className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Hash className="mr-2 h-4 w-4" />
                Generate Hashtags
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="pt-6">
            <TextSkeleton lines={5} />
          </CardContent>
        </Card>
      )}

      {!isLoading && hashtags && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Generated Hashtags</h2>
            <Button onClick={copyHashtags} variant="outline" size="sm">
              <Copy className="mr-2 h-4 w-4" />
              Copy All
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">{hashtags}</pre>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
