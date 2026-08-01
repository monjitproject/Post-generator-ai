import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, keywords } = body

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    const prompt = `Write an SEO-optimized YouTube video description for a video about ${topic}.

**Keywords:** ${keywords.join(', ') || 'N/A'}

Structure:
1. **Hook** (first 2 lines - keyword-rich, engaging)
2. **Main Content** (full description)
3. **Timestamps** (placeholder for chapter markers)
4. **Hashtags** (relevant, grouped)
5. **CTA** (call-to-action block)

Requirements:
- Keyword-rich first 2 lines
- 400-500 words total
- Clear chapter markers
- Relevant hashtags (20-30)
- Strong CTA

Format the response with clear section headers.`

    const result = await generateTextForTool(prompt, 'youtube-description-generator')
    return NextResponse.json({ description: result.text })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
