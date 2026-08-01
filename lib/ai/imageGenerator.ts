/**
 * Image Generation Service
 *
 * Manages image generation requests to OpenAI DALL·E API.
 * This service is the single point of entry for all image-based AI generation.
 * Always use this layer instead of calling OpenAI directly.
 */

import { API_KEYS, hasOpenAIKey } from '@/lib/config/apiKeys'

export interface ImageGenerationOptions {
  size?: string
  quality?: 'standard' | 'hd'
  n?: number
}

export interface ImageGenerationResponse {
  url: string
  prompt: string
  size: string
}

/**
 * Validate OpenAI API key is configured
 */
function validateApiKey(): void {
  if (!hasOpenAIKey()) {
    throw new Error('OPENAI_API_KEY is not configured. Please set it in .env.local')
  }
}

/**
 * Platform-specific image sizes
 */
export const IMAGE_SIZES = {
  facebook: '1024x1024',
  instagram: '1024x1024',
  linkedin: '1200x627',
} as const

/**
 * Generate an image using OpenAI DALL·E API
 */
export async function generateImage(
  prompt: string,
  options: ImageGenerationOptions = {}
): Promise<ImageGenerationResponse> {
  validateApiKey()

  const size = options.size || IMAGE_SIZES.instagram
  const quality = options.quality || 'standard'
  const n = options.n || 1

  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEYS.openai}`,
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt,
        n,
        size,
        quality,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(
        `OpenAI image API error: ${response.status} - ${JSON.stringify(error)}`
      )
    }

    const data = await response.json()
    const image = data.data[0]

    return {
      url: image.url,
      prompt,
      size,
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to generate image')
  }
}

/**
 * Generate an image optimized for a specific platform
 */
export async function generateImageForPlatform(
  prompt: string,
  platform: keyof typeof IMAGE_SIZES,
  options: ImageGenerationOptions = {}
): Promise<ImageGenerationResponse> {
  const size = options.size || IMAGE_SIZES[platform]

  return generateImage(prompt, {
    ...options,
    size,
  })
}

/**
 * Generate multiple variations of an image
 */
export async function generateImageVariations(
  prompt: string,
  options: ImageGenerationOptions = {}
): Promise<ImageGenerationResponse[]> {
  const variations: ImageGenerationResponse[] = []

  try {
    const result = await generateImage(prompt, options)
    variations.push(result)
  } catch (error) {
    console.error('First image generation failed:', error)
  }

  return variations
}
