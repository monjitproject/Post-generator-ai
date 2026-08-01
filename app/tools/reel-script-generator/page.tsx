'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'react-hot-toast'
import { Copy, Video } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

export default function ReelScriptGenerator() {
  const [topic, setTopic] = useState('')
  const [duration, setDuration] = useState<'15s' | '30s' | '60s'>('30s')
  const [hookType, setHookType] = useState<string>('')
  const [script, setScript] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const hookTypes = ['Curiosity', 'Shock', 'Relatable', 'Question', 'Controversial']

  const generateScript = async () => {
    if (!topic) {
      toast.error('Please provide a topic')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/tools/reel-script-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, duration, hookType }),
      })

      if (!response.ok) throw new Error('Failed to generate script')

      const data = await response.json()
      setScript(data.script)
      toast.success('Script generated!')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate script')
    } finally {
      setIsLoading(false)
    }
  }

  const copyScript = () => {
    navigator.clipboard.writeText(script)
    toast.success('Script copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Reel Script Generator</h1>
        <p className="text-muted-foreground">
          Write complete Reel scripts with hooks, body, and CTAs
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Script</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Topic</label>
            <Input
              placeholder="e.g., Weight loss tips, Product review"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Duration</label>
            <Select value={duration} onValueChange={(v: any) => setDuration(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15s">15 Seconds</SelectItem>
                <SelectItem value="30s">30 Seconds</SelectItem>
                <SelectItem value="60s">60 Seconds</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Hook Type (optional)</label>
            <Select value={hookType} onValueChange={setHookType}>
              <SelectTrigger>
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {hookTypes.map(t => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={generateScript} disabled={isLoading || !topic} className="w-full" size="lg">
            {isLoading ? (
              <>
                <Video className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Video className="mr-2 h-4 w-4" />
                Generate Script
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <div>
          <TextSkeleton lines={10} />
        </div>
      )}

      {!isLoading && script && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Generated Script</h2>
            <Button onClick={copyScript} variant="outline" size="sm">
              <Copy className="mr-2 h-4 w-4" />
              Copy Script
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">{script}</pre>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
