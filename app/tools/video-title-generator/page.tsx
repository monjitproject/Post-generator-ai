'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'react-hot-toast'
import { Copy, FileText } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

interface TitleItem {
  title: string
  explanation: string
}

export default function VideoTitleGenerator() {
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState<'youtube' | 'tiktok' | 'instagram'>('youtube')
  const [titles, setTitles] = useState<TitleItem[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const platforms = [
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'instagram', label: 'Instagram' }
  ]

  const generateTitles = async () => {
    if (!topic) {
      toast.error('Please provide a topic')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/tools/video-title-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform }),
      })

      if (!response.ok) throw new Error('Failed to generate titles')

      const data = await response.json()

      // Parse titles and explanations
      const parsedTitles = data.titles.map((t: string) => {
        const parts = t.split('\n\n')
        return {
          title: parts[0]?.trim() || '',
          explanation: parts[1]?.trim() || ''
        }
      })

      setTitles(parsedTitles)
      toast.success(`${parsedTitles.length} titles generated!`)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate titles')
    } finally {
      setIsLoading(false)
    }
  }

  const copyTitle = (title: string) => {
    navigator.clipboard.writeText(title)
    toast.success('Title copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Video Title Generator</h1>
        <p className="text-muted-foreground">
          Optimize your video titles for maximum CTR
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Titles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Topic</label>
            <Input
              placeholder="e.g., How to lose weight, Product review, Tech tips"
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

          <Button onClick={generateTitles} disabled={isLoading || !topic} className="w-full" size="lg">
            {isLoading ? (
              <>
                <FileText className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileText className="mr-2 h-4 w-4" />
                Generate Titles
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <div>
          {[...Array(10)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-4">
                <TextSkeleton lines={3} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!isLoading && titles.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Generated Titles</h2>
          {titles.map((title, index) => (
            <Card key={index} className="border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-lg font-medium">{title.title}</p>
                    <p className="text-sm text-muted-foreground mt-2">{title.explanation}</p>
                  </div>
                  <Button
                    onClick={() => copyTitle(title.title)}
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
