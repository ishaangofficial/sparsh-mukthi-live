/**
 * AI API Stub
 * UI-only stub for future AI integration
 */

import type { AIResponse } from '@/types/ui';

/**
 * Stub function for AI requests
 * This will be replaced with actual API integration when backend is ready
 */
export async function aiRequest(prompt: string): Promise<AIResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Return mock response
  return {
    content: `AI response for: "${prompt}"\n\nThis is a stub response. Connect to your AI backend to enable this feature.`,
    success: true,
  };
}

/**
 * Stub function for contextual AI actions
 */
export async function contextualAI(
  action: 'summarize' | 'expand' | 'rewrite',
  text: string
): Promise<AIResponse> {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const responses = {
    summarize: `Summary of: ${text.substring(0, 50)}...`,
    expand: `Expanded version of: ${text}`,
    rewrite: `Rewritten version of: ${text}`,
  };
  
  return {
    content: responses[action],
    success: true,
  };
}

