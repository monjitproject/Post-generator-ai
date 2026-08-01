'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'react-hot-toast'
import { Calendar, Download } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

export default function InfluencerContentPlanner() {
  const [niche, setNiche] = useState('')
  const [frequency, setFrequency] = useState<'7' | '30'>('7')
  const [goals, setGoals] = useState('')
  const [platform, setPlatform] = useState('instagram')
  const [calendar, setCalendar] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const frequencies = [
    { value: '7', label: '7 Days' },
    { value: '30', label: '30 Days' }
  ]

  const platforms = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'multiple', label: 'Multiple Platforms' }
  ]

  const generateCalendar = async () => {
    if (!niche) {
      toast.error('Please provide a niche')
      return
    }

    setIsLoading(true)
    try {
      const goalsArray = goals.split(',').map(g => g.trim()).filter(Boolean)

      const response = await fetch('/api/tools/influencer-content-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          niche,
          frequency,
          goals: goalsArray.length > 0 ? goalsArray : ['Build audience', 'Increase engagement'],
          platform
        }),
      })

      if (!response.ok) throw new Error('Failed to generate calendar')

      const data = await response.json()
      setCalendar(data.calendar)
      toast.success('Content calendar generated!')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate calendar')
    } finally {
      setIsLoading(false)
    }
  }

  const downloadCalendar = () => {
    const blob = new Blob([calendar], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `content-calendar-${frequency}-days.txt`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
    toast.success('Calendar downloaded!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Influencer Content Planner</h1>
        <p className="text-muted-foreground">
          Plan your content strategy with an AI-generated calendar
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Content Calendar</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Niche</label>
            <Input
              placeholder="e.g., Fitness, Beauty, Tech, Travel"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Duration</label>
              <Select value={frequency} onValueChange={(v: any) => setFrequency(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {frequencies.map(f => (
                    <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Platform</label>
              <Select value={platform} onValueChange={setPlatform}>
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
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Goals (comma-separated)</label>
            <Textarea
              placeholder="e.g., Build audience, Increase engagement, Drive sales"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              rows={2}
            />
          </div>

          <Button onClick={generateCalendar} disabled={isLoading || !niche} className="w-full" size="lg">
            {isLoading ? (
              <>
                <Calendar className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Calendar className="mr-2 h-4 w-4" />
                Generate Calendar
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardContent className="pt-6">
            <TextSkeleton lines={15} />
          </CardContent>
        </Card>
      )}

      {!isLoading && calendar && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Your Content Calendar</h2>
            <Button onClick={downloadCalendar} variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed overflow-x-auto">{calendar}</pre>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
