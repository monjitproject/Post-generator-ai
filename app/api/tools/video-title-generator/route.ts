import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, platform } = body

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    const platformName = platform || 'YouTube'
    const prompt = `Generate 10 YouTube video titles for a ${platformName} video about ${topic}.

**Platform:** ${platformName}

Title Requirements:
- Optimized for click-through rate (CTR)
- Under 60 characters (YouTube)
- Include numbers or power words where appropriate
- Avoid clickbait without substance

For each title, provide:
1. The title
2. Why it works (1-2 sentence explanation)

Make titles catchy and platform-specific.`

    const result = await generateTextForTool(prompt, 'video-title-generator')
    return NextResponse.json({ titles: result.text.split('\n\n').filter(Boolean) })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
