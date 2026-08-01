'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'react-hot-toast'
import { Copy, MessageSquare } from 'lucide-react'
import { TextSkeleton } from '@/lib/utils/skeletonLoader'

export default function CommentReplyAI() {
  const [comment, setComment] = useState('')
  const [tone, setTone] = useState<'friendly' | 'professional' | 'witty'>('friendly')
  const [platform, setPlatform] = useState<'instagram' | 'facebook' | 'linkedin'>('instagram')
  const [replies, setReplies] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const tones = [
    { value: 'friendly', label: 'Friendly' },
    { value: 'professional', label: 'Professional' },
    { value: 'witty', label: 'Witty' }
  ]

  const platforms = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'linkedin', label: 'LinkedIn' }
  ]

  const generateReplies = async () => {
    if (!comment) {
      toast.error('Please provide a comment')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/tools/comment-reply-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment, tone, platform }),
      })

      if (!response.ok) throw new Error('Failed to generate replies')

      const data = await response.json()
      setReplies(data.replies)
      toast.success(`${data.replies.length} replies generated!`)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate replies')
    } finally {
      setIsLoading(false)
    }
  }

  const copyReply = (reply: string) => {
    navigator.clipboard.writeText(reply)
    toast.success('Reply copied to clipboard!')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Comment Reply AI</h1>
        <p className="text-muted-foreground">
          Generate thoughtful replies to comments on your posts
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Replies</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Comment</label>
            <Textarea
              placeholder="e.g., Love this product! Where can I buy it?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Tone</label>
              <Select value={tone} onValueChange={(v: any) => setTone(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tones.map(t => (
                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
          </div>

          <Button onClick={generateReplies} disabled={isLoading || !comment} className="w-full" size="lg">
            {isLoading ? (
              <>
                <MessageSquare className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <MessageSquare className="mr-2 h-4 w-4" />
                Generate Replies
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-4">
                <TextSkeleton lines={2} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!isLoading && replies.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Reply Options</h2>
          {replies.map((reply, index) => (
            <Card key={index} className="border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      Option {index + 1}
                    </span>
                    <p className="text-lg mt-2">{reply}</p>
                  </div>
                  <Button
                    onClick={() => copyReply(reply)}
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
