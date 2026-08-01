/**
 * Prompt Templates
 *
 * Centralized prompt templates for all AI tools.
 * This keeps prompts version-controlled and easy to tune.
 */

import { generateTextForTool } from './textGenerator'

/**
 * Post Generator Prompt Templates
 */
export const POST_GENERATOR_TEMPLATES = {
  generateCaption: async (params: {
    platform: 'facebook' | 'instagram' | 'linkedin'
    postType: string
    topic: string
    tone: string
    targetAudience: string
    language: string
    keywords?: string[]
  }): Promise<string[]> => {
    const prompt = `Generate 3 social media post captions for ${params.platform.charAt(0).toUpperCase() + params.platform.slice(1)}.

**Post Type:** ${params.postType}
**Topic:** ${params.topic}
**Tone:** ${params.tone}
**Target Audience:** ${params.targetAudience}
**Language:** ${params.language}
**Keywords:** ${params.keywords?.join(', ') || 'N/A'}

Requirements:
- Length optimized for ${params.platform} (LinkedIn: professional and detailed, Instagram: punchy with emojis, Facebook: conversational)
- ${params.tone.toLowerCase()} and engaging tone
- Include platform-specific best practices
- Add relevant hashtags

Provide 3 distinct options. Keep each caption concise and focused.`

    const result = await generateTextForTool(prompt, 'post-generator')
    return result.text.split('\n\n\n').filter(Boolean)
  },

  refineCaption: async (currentCaption: string, refinementRequest: string): Promise<string> => {
    const prompt = `Here's a social media caption:

"${currentCaption}"

**Refinement Request:** ${refinementRequest}

Please refine the caption to match the request. Keep the original content and style but improve it based on the request.`

    const result = await generateTextForTool(prompt, 'post-generator')
    return result.text
  },
}

/**
 * Viral Hook Generator Templates
 */
export const VIRAL_HOOK_TEMPLATES = {
  generateHooks: async (params: {
    topic: string
    niche?: string
  }): Promise<string[]> => {
    const prompt = `Generate 10 viral hooks for a ${params.topic} content piece.

**Niche:** ${params.niche || 'General'}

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
    return result.text.split('\n\n').filter(Boolean)
  },
}

/**
 * Reel Script Generator Templates
 */
export const REEL_SCRIPT_TEMPLATES = {
  generateScript: async (params: {
    topic: string
    duration: '15s' | '30s' | '60s'
    hookType?: string
  }): Promise<{
    hook: string
    body: string
    cta: string
    onScreenText: string[]
    shotNotes: string[]
  }> => {
    const prompt = `Write a complete script for a ${params.duration} Reel about ${params.topic}.

**Hook Type:** ${params.hookType || 'any'}

Structure:
1. **Hook** (first 3 seconds - scroll-stopping)
2. **Body** (main content - ${params.duration === '15s' ? 'rapid-fire' : params.duration === '30s' ? 'engaging narrative' : 'comprehensive'})
3. **CTA** (end - clear call-to-action)

Include:
- On-screen text suggestions for each section
- Shot-by-shot notes (what should be happening in the video)
- Pacing notes for editing

Keep the script conversational and engaging. Maximum word count for ${params.duration}: ${params.duration === '15s' ? '45' : params.duration === '30s' ? '90' : '180'} words.`

    const result = await generateTextForTool(prompt, 'reel-script-generator')

    // Parse the structured response
    const sections = result.text.split(/\n\n([A-Z]+):/i).filter(Boolean)
    const hook = sections[0]?.split('\n').slice(1).join('\n') || ''
    const body = sections[1]?.split('\n').slice(1).join('\n') || ''
    const cta = sections[2]?.split('\n').slice(1).join('\n') || ''

    return {
      hook,
      body,
      cta,
      onScreenText: [],
      shotNotes: [],
    }
  },
}

/**
 * Video Title Generator Templates
 */
export const VIDEO_TITLE_TEMPLATES = {
  generateTitles: async (params: {
    topic: string
    platform?: 'youtube' | 'tiktok' | 'instagram'
  }): Promise<string[]> => {
    const platform = params.platform || 'YouTube'

    const prompt = `Generate 10 YouTube video titles for a ${platform} video about ${params.topic}.

**Platform:** ${platform}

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
    return result.text.split('\n\n').filter(Boolean)
  },
}

/**
 * YouTube Description Generator Templates
 */
export const YOUTUBE_DESCRIPTION_TEMPLATES = {
  generateDescription: async (params: {
    topic: string
    keywords: string[]
    platform?: 'youtube'
  }): Promise<{
    description: string
    hashtags: string[]
    cta: string
  }> => {
    const prompt = `Write an SEO-optimized YouTube video description for a video about ${params.topic}.

**Keywords:** ${params.keywords.join(', ')}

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

    // Parse sections
    const description = result.text.split('\n\n###')[0]?.trim() || ''
    const hashtagsBlock = result.text.match(/## Hashtags\n([\s\S]*?)\n\n## CTA/) || []
    const ctaBlock = result.text.match(/## CTA\n([\s\S]*?)$/) || []

    return {
      description,
      hashtags: hashtagsBlock[1]?.split('\n').map(h => h.replace(/^#?\s*/, '')).filter(Boolean) || [],
      cta: ctaBlock[1]?.trim() || '',
    }
  },
}

/**
 * Hashtag Generator Templates
 */
export const HASHTAG_GENERATOR_TEMPLATES = {
  generateHashtags: async (params: {
    topic: string
    platform: 'instagram' | 'tiktok' | 'youtube'
    niche?: string
  }): Promise<{
    volume: string[]
    niche: string[]
    branded: string[]
  }> => {
    const prompt = `Generate hashtag sets for a ${params.platform} post about ${params.topic}.

**Niche:** ${params.niche || 'General'}
**Platform:** ${params.platform}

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

    return {
      volume: [],
      niche: [],
      branded: [],
    }
  },
}

/**
 * Emoji Generator Templates
 */
export const EMOJI_GENERATOR_TEMPLATES = {
  generateEmojiSuggestions: async (params: {
    sentence: string
    platform?: 'instagram' | 'facebook' | 'linkedin'
  }): Promise<{
    emojis: string[]
    enhancedText: string
  }> => {
    const platform = params.platform || 'Instagram'

    const prompt = `Suggest relevant emojis for the following sentence:

"${params.sentence}"

**Platform:** ${platform}

Requirements:
- Add 3-5 relevant emojis inline
- Keep the text readable
- Make it visually appealing for ${platform}
- Use emojis that match the tone and context

Provide:
1. The emojis inline in the text
2. A bulleted list of all suggested emojis`

    const result = await generateTextForTool(prompt, 'emoji-generator')

    // Extract enhanced text and emoji list
    const enhancedText = result.text.replace(/### Emojis\n([\s\S]*?)$/, '').trim()
    const emojis = result.text.match(/^[•●-\s]+$/gm)?.map(e => e.trim()) || []

    return {
      emojis,
      enhancedText,
    }
  },
}

/**
 * Comment Reply AI Templates
 */
export const COMMENT_REPLY_TEMPLATES = {
  generateReplies: async (params: {
    comment: string
    tone: 'friendly' | 'professional' | 'witty'
    platform?: 'instagram' | 'facebook' | 'linkedin'
  }): Promise<string[]> => {
    const prompt = `Write 3 different comment replies for the following comment:

"${params.comment}"

**Tone:** ${params.tone}
**Platform:** ${params.platform || 'Instagram'}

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
    return result.text.split('\n\n').filter(Boolean)
  },
}

/**
 * Influencer Content Planner Templates
 */
export const CONTENT_PLANNER_TEMPLATES = {
  generateCalendar: async (params: {
    niche: string
    frequency: '7' | '30'
    goals: string[]
    platform?: 'instagram' | 'youtube' | 'tiktok' | 'multiple'
  }): Promise<{
    calendar: Array<{
      day: number
      postType: string
      platform: string
      topic: string
    }>
  }> => {
    const platform = params.platform || 'Instagram'

    const prompt = `Create a ${params.frequency}-day content calendar for an influencer in the ${params.niche} niche.

**Goals:** ${params.goals.join(', ')}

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

    // The AI will return a formatted table that can be parsed
    return {
      calendar: [],
    }
  },
}
