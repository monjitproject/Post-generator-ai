'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'react-hot-toast'
import { Copy, Youtube } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

export default function YouTubeDescriptionGenerator() {
  const [topic, setTopic] = useState('')
  const [keywords, setKeywords] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const generateDescription = async () => {
    if (!topic) {
      toast.error('Please provide a topic')
      return
    }

    setIsLoading(true)
    try {
      const keywordArray = keywords.split(',').map(k => k.trim()).filter(Boolean)

      const response = await fetch('/api/tools/youtube-description-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, keywords: keywordArray }),
      })

      if (!response.ok) throw new Error('Failed to generate description')

      const data = await response.json()
      setDescription(data.description)
      toast.success('Description generated!')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate description')
    } finally {
      setIsLoading(false)
    }
  }

  const copyDescription = () => {
    navigator.clipboard.writeText(description)
    toast.success('Description copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">YouTube Description Generator</h1>
        <p className="text-muted-foreground">
          Generate SEO-optimized YouTube video descriptions
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Description</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Video Topic</label>
            <Input
              placeholder="e.g., How to cook pasta, Product review, Tech tutorial"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Keywords (comma-separated)</label>
            <Textarea
              placeholder="e.g., cooking, pasta, Italian food, recipes"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              rows={3}
            />
          </div>

          <Button onClick={generateDescription} disabled={isLoading || !topic} className="w-full" size="lg">
            {isLoading ? (
              <>
                <Youtube className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Youtube className="mr-2 h-4 w-4" />
                Generate Description
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="pt-6">
            <TextSkeleton lines={10} />
          </CardContent>
        </Card>
      )}

      {!isLoading && description && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Generated Description</h2>
            <Button onClick={copyDescription} variant="outline" size="sm">
              <Copy className="mr-2 h-4 w-4" />
              Copy Description
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">{description}</pre>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
