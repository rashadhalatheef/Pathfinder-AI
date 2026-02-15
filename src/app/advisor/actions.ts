'use server';

import { aiCareerAdvisorChatbot } from '@/ai/flows/ai-career-advisor-chatbot-flow';

export async function handleChatSubmit(input: string) {
  try {
    const result = await aiCareerAdvisorChatbot({ question: input });
    return result.response;
  } catch (e) {
    console.error(e);
    // The user will see the 'Sorry, I encountered an error' message in the UI.
    // Re-throw the error to be caught by the client-side form handler.
    throw new Error('Failed to get response from AI advisor.');
  }
}
