import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, duration, hookType } = body

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    const prompt = `Write a complete script for a ${duration} Reel about ${topic}.

**Hook Type:** ${hookType || 'any'}

Structure:
1. **Hook** (first 3 seconds - scroll-stopping)
2. **Body** (main content - ${duration === '15s' ? 'rapid-fire' : duration === '30s' ? 'engaging narrative' : 'comprehensive'})
3. **CTA** (end - clear call-to-action)

Include:
- On-screen text suggestions for each section
- Shot-by-shot notes (what should be happening in the video)
- Pacing notes for editing

Keep the script conversational and engaging. Maximum word count for ${duration}: ${duration === '15s' ? '45' : duration === '30s' ? '90' : '180'} words.`

    const result = await generateTextForTool(prompt, 'reel-script-generator')
    return NextResponse.json({ script: result.text })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
