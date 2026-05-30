/**
 * AI Client Configuration
 *
 * Centralized config for AI service integration (OpenAI, Anthropic, etc.)
 */

export interface AIConfig {
  provider: "openai" | "anthropic" | "custom";
  apiKey?: string;
  model: string;
  maxTokens: number;
  temperature: number;
}

const defaultConfig: AIConfig = {
  provider: "openai",
  model: "gpt-4",
  maxTokens: 2048,
  temperature: 0.7,
};

export function getAIConfig(): AIConfig {
  // TODO: Load from environment variables or user settings
  return {
    ...defaultConfig,
    apiKey: process.env.NEXT_PUBLIC_AI_API_KEY,
  };
}

export function createPrompt(systemPrompt: string, userMessage: string): string {
  return `${systemPrompt}\n\nUser: ${userMessage}`;
}