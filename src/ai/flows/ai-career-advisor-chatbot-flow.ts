'use server';
/**
 * @fileOverview An AI-powered chatbot career advisor that provides personalized guidance.
 *
 * - aiCareerAdvisorChatbot - A function that handles the AI career advisor chatbot interaction.
 * - AICareerAdvisorChatbotInput - The input type for the aiCareerAdvisorChatbot function.
 * - AICareerAdvisorChatbotOutput - The return type for the aiCareerAdvisorChatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AICareerAdvisorChatbotFlowInputSchema = z.object({
  question: z
    .string()
    .describe(
      "The user's question about IT careers, learning resources, or general career advice."
    ),
});
export type AICareerAdvisorChatbotInput = z.infer<
  typeof AICareerAdvisorChatbotFlowInputSchema
>;

export type AICareerAdvisorChatbotOutput = string;

export async function aiCareerAdvisorChatbot(
  input: AICareerAdvisorChatbotInput
): Promise<AICareerAdvisorChatbotOutput> {
  return aiCareerAdvisorChatbotFlow(input);
}

const aiCareerAdvisorChatbotPrompt = ai.definePrompt({
  name: 'aiCareerAdvisorChatbotPrompt',
  input: { schema: AICareerAdvisorChatbotFlowInputSchema },
  output: { schema: z.string() },
  prompt: `You are an AI Career Advisor specialized in Information Technology (IT) careers.
Your goal is to provide helpful, personalized, and actionable guidance to users asking questions about IT career paths, recommended learning resources, and general career advice.

Respond to the user's question clearly and concisely, offering insightful information. If you need more context to give a better answer, you can ask follow-up questions.

User's question: {{{question}}}`,
});

const aiCareerAdvisorChatbotFlow = ai.defineFlow(
  {
    name: 'aiCareerAdvisorChatbotFlow',
    inputSchema: AICareerAdvisorChatbotFlowInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const { output } = await aiCareerAdvisorChatbotPrompt(input);
      if (!output) {
        return "I'm sorry, I could not generate a response. Please try again.";
      }
      return output;
    } catch (e) {
      console.error("Error in aiCareerAdvisorChatbotFlow:", e);
      return "I'm having trouble processing that request right now. Please try rephrasing your question."
    }
  }
);
