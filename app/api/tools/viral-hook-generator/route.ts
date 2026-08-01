import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, niche } = body

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const prompt = `Generate 10 viral hooks for a ${topic} content piece.

**Niche:** ${niche || 'General'}

Hook Categories:
1. Curiosity hooks
2. Shock/value hooks
3. Relatable hooks
4. Question hooks
5. Controversial-but-safe hooks

For each hook, include:
- The hook text (punchy, under 140 characters)
- Hook type in parentheses at the end

Make hooks scroll-stopping and platform-optimized (Instagram Reels, TikTok, YouTube Shorts).`

    const result = await generateTextForTool(prompt, 'viral-hook-generator')

    return NextResponse.json({
      hooks: result.text.split('\n\n').filter(Boolean)
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
