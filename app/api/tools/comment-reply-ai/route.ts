import { NextRequest, NextResponse } from 'next/server'
import { generateTextForTool } from '@/lib/ai/textGenerator'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { comment, tone, platform } = body

    if (!comment) {
      return NextResponse.json({ error: 'Comment is required' }, { status: 400 })
    }

    const prompt = `Write 3 different comment replies for the following comment:

"${comment}"

**Tone:** ${tone || 'friendly'}
**Platform:** ${platform || 'Instagram'}

Tone Guidelines:
- **Friendly**: Warm, approachable, casual
- **Professional**: Polite, respectful, business-appropriate
- **Witty**: Clever, humorous, playfully sarcastic

For each reply:
- Respond directly to the comment
- Match the original tone
- Keep responses concise (under 100 characters)
- Add appropriate emoji usage

Format as numbered list: 1. Reply 2. Reply 3. Reply`

    const result = await generateTextForTool(prompt, 'comment-reply-ai')
    return NextResponse.json({ replies: result.text.split('\n\n').filter(Boolean) })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
