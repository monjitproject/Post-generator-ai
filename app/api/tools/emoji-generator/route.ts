import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sentence, platform } = body

    if (!sentence) {
      return NextResponse.json({ error: 'Sentence is required' }, { status: 400 })
    }

    const platformName = platform || 'Instagram'
    const prompt = `Suggest relevant emojis for the following sentence:

"${sentence}"

**Platform:** ${platformName}

Requirements:
- Add 3-5 relevant emojis inline
- Keep the text readable
- Make it visually appealing for ${platformName}
- Use emojis that match the tone and context

Provide:
1. The emojis inline in the text
2. A bulleted list of all suggested emojis`

    const result = await generateTextForTool(prompt, 'emoji-generator')
    return NextResponse.json({ result: result.text })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
