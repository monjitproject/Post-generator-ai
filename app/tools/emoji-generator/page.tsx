'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'react-hot-toast'
import { Copy, Smile } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

export default function EmojiGenerator() {
  const [sentence, setSentence] = useState('')
  const [platform, setPlatform] = useState<'instagram' | 'facebook' | 'linkedin'>('instagram')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const platforms = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'linkedin', label: 'LinkedIn' }
  ]

  const generateEmojis = async () => {
    if (!sentence) {
      toast.error('Please provide a sentence')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/tools/emoji-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sentence, platform }),
      })

      if (!response.ok) throw new Error('Failed to generate emojis')

      const data = await response.json()
      setResult(data.result)
      toast.success('Emojis generated!')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate emojis')
    } finally {
      setIsLoading(false)
    }
  }

  const copyResult = () => {
    navigator.clipboard.writeText(result)
    toast.success('Copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Emoji Generator</h1>
        <p className="text-muted-foreground">
          Add relevant emojis to your social media content
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Emojis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Your Text</label>
            <Textarea
              placeholder="e.g., Just launched my new product! So excited to share this with you all."
              value={sentence}
              onChange={(e) => setSentence(e.target.value)}
              rows={4}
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

          <Button onClick={generateEmojis} disabled={isLoading || !sentence} className="w-full" size="lg">
            {isLoading ? (
              <>
                <Smile className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Smile className="mr-2 h-4 w-4" />
                Generate Emojis
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="pt-6">
            <TextSkeleton lines={3} />
          </CardContent>
        </Card>
      )}

      {!isLoading && result && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Enhanced Text</h2>
            <Button onClick={copyResult} variant="outline" size="sm">
              <Copy className="mr-2 h-4 w-4" />
              Copy
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <pre className="whitespace-pre-wrap text-lg leading-relaxed">{result}</pre>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
