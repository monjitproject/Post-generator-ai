'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { generateImageForPlatform, IMAGE_SIZES } from '@/lib/ai/imageGenerator'
import { toast } from 'react-hot-toast'
import { Download, Copy, Save, RefreshCw, Sparkles } from 'lucide-react'
import { CardSkeleton, ImageSkeleton, TextSkeleton } from '@/lib/utils/skeletonLoader'

interface GeneratedContent {
  captions: string[]
  imageUrl?: string
  isLoading: boolean
  error?: string
}

export default function PostGenerator() {
  const [platform, setPlatform] = useState<'facebook' | 'instagram' | 'linkedin'>('instagram')
  const [postType, setPostType] = useState('')
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('Professional')
  const [targetAudience, setTargetAudience] = useState('')
  const [language, setLanguage] = useState('English')
  const [keywords, setKeywords] = useState('')
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent>({
    captions: [],
    isLoading: false,
  })

  const postTypes = [
    'Promotional',
    'Educational',
    'Storytelling',
    'Festival/Occasion',
    'Testimonial',
    'Product Launch',
    'Motivational',
    'Meme/Humor',
    'Poll',
    'Carousel',
    'Announcement'
  ]

  const tones = ['Professional', 'Casual', 'Funny', 'Bold', 'Inspirational']
  const languages = ['English', 'Hindi', 'Hinglish']

  const generateContent = async () => {
    if (!topic || !postType) {
      toast.error('Please provide a topic and select a post type')
      return
    }

    setGeneratedContent({
      captions: [],
      isLoading: true,
      error: undefined,
    })

    try {
      const prompt = `Generate 3 social media post captions for ${platform}.

**Post Type:** ${postType}
**Topic:** ${topic}
**Tone:** ${tone}
**Target Audience:** ${targetAudience}
**Language:** ${language}
${keywords ? `**Keywords:** ${keywords}` : ''}

Requirements:
- Length optimized for ${platform} (LinkedIn: professional and detailed, Instagram: punchy with emojis, Facebook: conversational)
- ${tone.toLowerCase()} and engaging tone
- Include platform-specific best practices
- Add relevant hashtags

Provide 3 distinct options. Keep each caption concise and focused.`

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate content')
      }

      const data = await response.json()
      const captions = data.captions.split('\n\n\n').filter((c: string) => c.trim())

      // Generate image
      const imageResponse = await generateImageForPlatform(
        `A ${platform} post image about ${topic}, ${postType} style, professional photography`,
        platform
      )

      setGeneratedContent({
        captions,
        imageUrl: imageResponse.url,
        isLoading: false,
      })

      toast.success('Content generated successfully!')
    } catch (error) {
      console.error('Generation error:', error)
      setGeneratedContent(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to generate content. Please try again.'
      }))
      toast.error('Failed to generate content. Please try again.')
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const downloadImage = async () => {
    if (!generatedContent.imageUrl) return

    try {
      const response = await fetch(generatedContent.imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${platform}-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast.success('Image downloaded!')
    } catch (error) {
      toast.error('Failed to download image')
    }
  }

  const regenerateContent = () => {
    setGeneratedContent({
      captions: [],
      isLoading: true,
      error: undefined,
    })
    generateContent()
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">AI Post Generator</h1>
        <p className="text-muted-foreground">
          Generate viral social media posts and matching images in one click
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Post Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Platform</label>
              <Select value={platform} onValueChange={(v: any) => setPlatform(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Post Type</label>
              <Select value={postType} onValueChange={setPostType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select post type" />
                </SelectTrigger>
                <SelectContent>
                  {postTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Topic</label>
              <Input
                placeholder="e.g., Product launch, Personal brand, Business update"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tone</label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tones.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Target Audience</label>
              <Input
                placeholder="e.g., Young professionals, Students, Parents"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Language</label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map(l => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Keywords (optional)</label>
              <Input
                placeholder="e.g., AI, marketing, productivity, health"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
              />
            </div>
          </div>

          <Button
            onClick={generateContent}
            disabled={generatedContent.isLoading || !topic || !postType}
            className="w-full"
            size="lg"
          >
            {generatedContent.isLoading ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Content
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {generatedContent.isLoading && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generating your content...</CardTitle>
            </CardHeader>
            <CardContent>
              <ImageSkeleton className="mb-4" />
              <TextSkeleton lines={3} />
            </CardContent>
          </Card>
        </div>
      )}

      {generatedContent.error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive">{generatedContent.error}</p>
            <Button onClick={regenerateContent} variant="outline" className="mt-4">
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {!generatedContent.isLoading && !generatedContent.error && generatedContent.captions.length > 0 && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Generated Content</CardTitle>
                <div className="flex gap-2">
                  <Button onClick={regenerateContent} variant="outline" size="sm">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Regenerate
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {generatedContent.imageUrl && (
                <div className="space-y-2">
                  <div className="relative rounded-lg overflow-hidden border">
                    <img
                      src={generatedContent.imageUrl}
                      alt="Generated post image"
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={copyToClipboard} variant="outline" size="sm" asChild>
                      <a href={generatedContent.imageUrl} download>
                        <Download className="mr-2 h-4 w-4" />
                        Download Image
                      </a>
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Caption Options</h3>
                {generatedContent.captions.map((caption, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Option {index + 1}</span>
                      <Button
                        onClick={() => copyToClipboard(caption)}
                        variant="ghost"
                        size="sm"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                    <Card className="border">
                      <CardContent className="pt-4">
                        <p className="text-sm whitespace-pre-wrap">{caption}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
