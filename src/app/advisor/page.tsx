'use client';
import { aiCareerAdvisorChatbot } from '@/ai/flows/ai-career-advisor-chatbot-flow';
import ChatUI from '@/components/chat-ui';

export default function AdvisorPage() {
  const handleChatSubmit = async (input: string) => {
    'use server';
    try {
      const result = await aiCareerAdvisorChatbot({ question: input });
      return result.response;
    } catch (e) {
      console.error(e);
      // The user will see the 'Sorry, I encountered an error' message in the UI.
      // Re-throw the error to be caught by the client-side form handler.
      throw new Error("Failed to get response from AI advisor.");
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="container mx-auto py-8 text-center">
        <h1 className="text-3xl font-bold font-headline">AI Career Advisor</h1>
        <p className="text-muted-foreground mt-2">
          Ask me anything about IT careers, learning paths, or job market trends!
        </p>
      </div>
      <div className="flex-grow flex flex-col bg-muted/50 rounded-t-lg">
        <ChatUI serverAction={handleChatSubmit} />
      </div>
    </div>
  );
}
