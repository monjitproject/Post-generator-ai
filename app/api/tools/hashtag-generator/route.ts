import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, platform, niche } = body

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    const prompt = `Generate hashtag sets for a ${platform || 'Instagram'} post about ${topic}.

**Niche:** ${niche || 'General'}
**Platform:** ${platform || 'Instagram'}

Generate 3 sets of hashtags:

1. **High Volume** (10 hashtags - broad appeal)
2. **Niche-Specific** (10 hashtags - targeted)
3. **Branded** (5 hashtags - community-focused)

Requirements:
- Mix of broad and specific hashtags
- Platform-specific formatting
- Relevant to the topic and niche
- Current, trending hashtags where appropriate

Format as:
### High Volume
#tag1 #tag2 #tag3...

### Niche-Specific
#tag1 #tag2 #tag3...

### Branded
#tag1 #tag2 #tag3...`

    const result = await generateTextForTool(prompt, 'hashtag-generator')
    return NextResponse.json({ hashtags: result.text })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
