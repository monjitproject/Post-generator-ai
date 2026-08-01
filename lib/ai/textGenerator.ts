/**
 * Text Generation Service
 *
 * Manages text generation requests to Anthropic Claude API.
 * This service is the single point of entry for all text-based AI generation.
 * Always use this layer instead of calling Anthropic directly.
 */

import { API_KEYS, getPrimaryTextProvider, hasAnthropicKey, hasOpenAIKey } from '@/lib/config/apiKeys'

export interface TextGenerationOptions {
  model?: string
  systemPrompt?: string
  temperature?: number
  maxTokens?: number
}

export interface GenerationResponse {
  text: string
  provider: 'anthropic' | 'openai'
}

/**
 * Validate API keys are configured
 */
function validateApiKey(provider: 'anthropic' | 'openai'): void {
  if (provider === 'anthropic' && !hasAnthropicKey()) {
    throw new Error('ANTHROPIC_API_KEY is not configured. Please set it in .env.local')
  }
  if (provider === 'openai' && !hasOpenAIKey()) {
    throw new Error('OPENAI_API_KEY is not configured. Please set it in .env.local')
  }
}

/**
 * Generate text using Anthropic Claude API
 */
async function generateWithAnthropic(
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>,
  options: TextGenerationOptions = {}
): Promise<string> {
  validateApiKey('anthropic')

  const model = options.model || 'claude-3-5-sonnet-20241022'

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEYS.anthropic,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        system: options.systemPrompt || 'You are a helpful AI assistant.',
        messages,
        max_tokens: options.maxTokens || 4096,
        temperature: options.temperature ?? 0.7,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(
        `Anthropic API error: ${response.status} - ${JSON.stringify(error)}`
      )
    }

    const data = await response.json()
    return data.content[0].text
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to call Anthropic API')
  }
}

/**
 * Generate text using OpenAI GPT API (fallback)
 */
async function generateWithOpenAI(
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>,
  options: TextGenerationOptions = {}
): Promise<string> {
  validateApiKey('openai')

  const model = options.model || 'gpt-4o-mini'

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEYS.openai}`,
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: options.maxTokens || 4096,
        temperature: options.temperature ?? 0.7,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(
        `OpenAI API error: ${response.status} - ${JSON.stringify(error)}`
      )
    }

    const data = await response.json()
    return data.choices[0].message.content
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to call OpenAI API')
  }
}

/**
 * Generate text with automatic fallback between providers
 */
export async function generateText(
  prompt: string,
  options: TextGenerationOptions = {}
): Promise<GenerationResponse> {
  const provider = getPrimaryTextProvider()

  try {
    const messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }> = [
      {
        role: 'user',
        content: prompt,
      },
    ]

    let text: string

    if (provider === 'anthropic') {
      text = await generateWithAnthropic(messages, options)
    } else {
      text = await generateWithOpenAI(messages, options)
    }

    return {
      text,
      provider,
    }
  } catch (error) {
    // Fallback to OpenAI if Anthropic fails (if configured)
    if (provider === 'anthropic' && hasOpenAIKey()) {
      try {
        const text = await generateWithOpenAI(messages, options)
        return {
          text,
          provider: 'openai',
        }
      } catch (fallbackError) {
        throw fallbackError
      }
    }
    throw error
  }
}

/**
 * Generate text for a specific tool with custom system prompt
 */
export async function generateTextForTool(
  prompt: string,
  toolName: string,
  options: TextGenerationOptions = {}
): Promise<GenerationResponse> {
  const systemPrompts: Record<string, string> = {
    'viral-hook-generator': 'You are an expert at crafting viral hooks for social media content. Create 10 scroll-stopping opening lines. Tag each hook with its type (curiosity, shock, relatable, controversial-but-safe, etc.). Keep hooks punchy and platform-specific.',
    'reel-script-generator': 'You are a professional video scriptwriter for short-form content. Write complete scripts with Hook, Body, and CTA sections. Include on-screen text suggestions and shot-by-shot notes. Keep scripts under 60 seconds.',
    'video-title-generator': 'You are a YouTube optimization expert. Create 10 attention-grabbing video titles optimized for CTR. For each title, provide a brief explanation of why it works.',
    'youtube-description-generator': 'You are an SEO specialist. Write engaging YouTube descriptions with keyword-rich first 2 lines, timestamps placeholder, relevant hashtags, and a clear CTA block.',
    'hashtag-generator': 'You are a social media hashtag expert. Generate mixed sets of hashtags (high-volume, niche, and branded) for the given topic and platform.',
    'emoji-generator': 'You are a social media copywriter. Suggest relevant emojis for a given sentence/topic, and provide an emoji-enhanced version of the text.',
    'comment-reply-ai': 'You are a social media manager. Write 3 professional comment replies based on the comment and desired tone (friendly, professional, witty).',
    'influencer-content-planner': 'You are a content strategist. Create a detailed 7 or 30-day content calendar with post types, platforms, and topics. Format as a structured table.',
  }

  const systemPrompt = systemPrompts[toolName] || 'You are a helpful AI assistant.'

  return generateText(
    `${systemPrompt}\n\n${prompt}`,
    options
  )
}

/**
 * Generate text variations (for testing different generations)
 */
export async function generateTextVariations(
  prompt: string,
  options: TextGenerationOptions = {}
): Promise<string[]> {
  const variations: string[] = []

  for (let i = 0; i < 3; i++) {
    try {
      const result = await generateText(prompt, options)
      variations.push(result.text)
    } catch (error) {
      console.error(`Variation ${i + 1} failed:`, error)
    }
  }

  return variations
}
