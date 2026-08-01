/**
 * API Keys Configuration
 *
 * This file manages all API keys required for AI services.
 * Keys are loaded from environment variables for security.
 * Rotate keys by updating environment variables only — never modify this file directly.
 *
 * Rules:
 * - Never commit real keys to Git
 * - All AI calls go through this layer
 * - Keys are server-side only
 */

export interface ApiKeys {
  anthropic: string
  openai: string
}

export interface Config {
  apiKeys: ApiKeys
  openaiFallback?: boolean
  rateLimitDelay?: number
}

// Load API keys from environment variables
// Returns empty string if key is not configured (not an error, just not available)
function loadApiKey(keyName: string, defaultValue = ''): string {
  const key = process.env[keyName]
  if (!key) {
    return defaultValue
  }
  return key.trim()
}

export const API_KEYS: ApiKeys = {
  anthropic: loadApiKey('ANTHROPIC_API_KEY', ''),
  openai: loadApiKey('OPENAI_API_KEY', ''),
}

export const CONFIG: Config = {
  apiKeys: API_KEYS,
  openaiFallback: process.env.USE_OPENAI_FALLBACK === 'true',
  rateLimitDelay: parseInt(process.env.RATE_LIMIT_DELAY || '2000', 10),
}

/**
 * Check if Anthropic API is configured
 */
export function hasAnthropicKey(): boolean {
  return API_KEYS.anthropic.length > 0
}

/**
 * Check if OpenAI API is configured
 */
export function hasOpenAIKey(): boolean {
  return API_KEYS.openai.length > 0
}

/**
 * Get the primary text generation provider (Claude preferred)
 */
export function getPrimaryTextProvider(): 'anthropic' | 'openai' {
  if (hasAnthropicKey()) {
    return 'anthropic'
  }
  if (hasOpenAIKey()) {
    return 'openai'
  }
  throw new Error('No AI provider configured. Set ANTHROPIC_API_KEY or OPENAI_API_KEY in .env.local')
}

/**
 * Get the primary image generation provider (OpenAI preferred)
 */
export function getPrimaryImageProvider(): 'openai' {
  if (hasOpenAIKey()) {
    return 'openai'
  }
  throw new Error('OpenAI API key required for image generation')
}

/**
 * Get API keys as object (for admin dashboard only)
 * WARNING: This should only be used for health checks, never exposed in UI
 */
export function getApiKeysForHealthCheck() {
  return {
    anthropic: hasAnthropicKey() ? 'Key present' : 'Key missing',
    openai: hasOpenAIKey() ? 'Key present' : 'Key missing',
  }
}
