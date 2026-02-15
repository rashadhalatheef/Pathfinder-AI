import { aiCareerAdvisorChatbot } from '@/ai/flows/ai-career-advisor-chatbot-flow';
import ChatUI from '@/components/chat-ui';

export default function AdvisorPage() {
  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="container mx-auto py-8 text-center">
        <h1 className="text-3xl font-bold font-headline">AI Career Advisor</h1>
        <p className="text-muted-foreground mt-2">
          Ask me anything about IT careers, learning paths, or job market trends!
        </p>
      </div>
      <div className="flex-grow flex flex-col bg-muted/50 rounded-t-lg">
        <ChatUI serverAction={aiCareerAdvisorChatbot} />
      </div>
    </div>
  );
}
