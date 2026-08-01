import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { niche, frequency, goals, platform } = body

    if (!niche || !frequency) {
      return NextResponse.json(
        { error: 'Niche and frequency are required' },
        { status: 400 }
      )
    }

    const platformName = platform || 'Instagram'
    const prompt = `Create a ${frequency}-day content calendar for an influencer in the ${niche} niche.

**Goals:** ${goals?.join(', ') || 'Build audience, increase engagement'}
**Platform:** ${platformName}

Requirements:
- Mix of different content types (educational, promotional, engagement, behind-the-scenes)
- Variety of platforms if applicable
- Strategic posting schedule
- Platform-specific content ideas

Format as a structured table with columns:
| Day | Post Type | Platform | Topic/Content Idea |
|---|---|---|---|
| 1 | Educational | Instagram | ... |

For each day, provide a concrete content idea that aligns with the goals.`

    const result = await generateTextForTool(prompt, 'influencer-content-planner')
    return NextResponse.json({ calendar: result.text })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
