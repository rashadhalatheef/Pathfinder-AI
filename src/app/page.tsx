import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BrainCircuit, Lightbulb, ListChecks } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(
    (image) => image.id === 'hero-background'
  );

  const features = [
    {
      icon: <ListChecks className="h-10 w-10 text-primary" />,
      title: '1. Take Assessments',
      description:
        'Complete our comprehensive skill and personality quizzes to discover your strengths and preferences.',
    },
    {
      icon: <BrainCircuit className="h-10 w-10 text-primary" />,
      title: '2. Get AI Recommendations',
      description:
        'Our AI analyzes your results to suggest IT career paths that are the perfect fit for you.',
    },
    {
      icon: <Lightbulb className="h-10 w-10 text-primary" />,
      title: '3. Follow Your Roadmap',
      description:
        'Receive a personalized learning roadmap with courses and resources to start your journey.',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
        <div className="container relative mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Find Your Future in IT with{' '}
              <span className="text-primary">Pathfinder AI</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Your personalized guide to a successful career in technology.
              Discover your skills, get AI-powered recommendations, and start
              your learning journey today.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/assessment">
                  Get Started <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/advisor">Ask Advisor</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              In three simple steps, you can get on the right path to your dream
              IT career.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <CardHeader className="items-center">
                  {feature.icon}
                  <CardTitle className="mt-4 text-center">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
