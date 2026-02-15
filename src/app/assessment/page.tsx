'use client';

import React, { useState } from 'react';
import {
  personalityQuestions,
  skillQuestions,
  workStylePreferences,
  interestQuestions,
} from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  recommendITCareers,
  AICareerRecommendationOutput,
  AICareerRecommendationInput,
} from '@/ai/flows/ai-career-recommendation-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

type Step =
  | 'start'
  | 'personality'
  | 'workStyle'
  | 'difficulty'
  | 'interests'
  | 'skills'
  | 'submitting'
  | 'results'
  | 'error';

const TOTAL_STEPS = 5; // Personality, Work Style, Difficulty, Interests, Skills

export default function AssessmentPage() {
  const [step, setStep] = useState<Step>('start');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // State for answers
  const [personalityAnswers, setPersonalityAnswers] = useState<
    Record<string, number>
  >({});
  const [workStyleAnswers, setWorkStyleAnswers] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState('beginner');
  const [interestAnswers, setInterestAnswers] = useState<string[]>([]);
  const [skillAnswers, setSkillAnswers] = useState<Record<string, string>>({});

  // State for results
  const [recommendations, setRecommendations] =
    useState<AICareerRecommendationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleNextStep = () => {
    switch (step) {
      case 'start':
        setStep('personality');
        setCurrentStepIndex(1);
        break;
      case 'personality':
        setStep('workStyle');
        setCurrentStepIndex(2);
        break;
      case 'workStyle':
        setStep('difficulty');
        setCurrentStepIndex(3);
        break;
      case 'difficulty':
        setStep('interests');
        setCurrentStepIndex(4);
        break;
      case 'interests':
        setStep('skills');
        setCurrentStepIndex(5);
        break;
    }
  };
  
  const calculateSkillScores = (answers: Record<string, string>) => {
    const scores: Record<string, {correct: number, total: number}> = {
      programmingLogic: { correct: 0, total: 0 },
      problemSolving: { correct: 0, total: 0 },
      math: { correct: 0, total: 0 },
      analyticalThinking: { correct: 0, total: 0 },
    };

    const questionsToScore = skillQuestions.filter(q => {
        if (difficulty === 'beginner') return q.difficulty === 'beginner';
        if (difficulty === 'intermediate') return ['beginner', 'intermediate'].includes(q.difficulty);
        if (difficulty === 'advanced') return true;
        return false;
    });

    questionsToScore.forEach(q => {
        if (scores[q.skill]) {
            scores[q.skill].total++;
            if (answers[q.question] === q.answer) {
                scores[q.skill].correct++;
            }
        }
    });

    return {
      programmingLogicScore: scores.programmingLogic.total > 0 ? (scores.programmingLogic.correct / scores.programmingLogic.total) * 100 : 50,
      problemSolvingScore: scores.problemSolving.total > 0 ? (scores.problemSolving.correct / scores.problemSolving.total) * 100 : 50,
      mathScore: scores.math.total > 0 ? (scores.math.correct / scores.math.total) * 100 : 50,
      analyticalThinkingScore: scores.analyticalThinking.total > 0 ? (scores.analyticalThinking.correct / scores.analyticalThinking.total) * 100 : 50,
    };
  };

  const calculatePersonalityScores = (answers: Record<string, number>) => {
    const scores: Record<string, number[]> = {
      openness: [],
      conscientiousness: [],
      extraversion: [],
      agreeableness: [],
      neuroticism: [],
    };
    personalityQuestions.forEach((q, i) => {
      scores[q.trait].push(answers[i] || 3); // Default to neutral if not answered
    });
    const avgScores: Record<string, number> = {};
    for (const trait in scores) {
      const sum = scores[trait].reduce((a, b) => a + b, 0);
      avgScores[trait] = (sum / scores[trait].length / 5) * 100;
    }
    return avgScores;
  };

  const handleSubmit = async () => {
    setStep('submitting');
    setError(null);

    const { programmingLogicScore, problemSolvingScore, mathScore, analyticalThinkingScore } = calculateSkillScores(skillAnswers);
    const personalityScores = calculatePersonalityScores(personalityAnswers);

    const input: AICareerRecommendationInput = {
      programmingLogicScore,
      problemSolvingScore,
      mathScore,
      analyticalThinkingScore,
      difficultyLevel: difficulty as 'beginner' | 'intermediate' | 'advanced',
      opennessScore: personalityScores.openness || 50,
      conscientiousnessScore: personalityScores.conscientiousness || 50,
      extraversionScore: personalityScores.extraversion || 50,
      agreeablenessScore: personalityScores.agreeableness || 50,
      neuroticismScore: personalityScores.neuroticism || 50,
      workStylePreferences: workStyleAnswers,
      itInterests: interestAnswers,
    };

    try {
      const result = await recommendITCareers(input);
      setRecommendations(result);
      setStep('results');
    } catch (e) {
      setError('An error occurred while generating recommendations. Please try again.');
      setStep('error');
      console.error(e);
    }
  };

  const progressValue =
    step === 'start' ? 0 : (currentStepIndex / TOTAL_STEPS) * 100;

  const questionsForLevel = skillQuestions.filter(q => {
      if (difficulty === 'beginner') return q.difficulty === 'beginner';
      if (difficulty === 'intermediate') return ['beginner', 'intermediate'].includes(q.difficulty);
      if (difficulty === 'advanced') return true;
      return false;
  });

  return (
    <div className="container py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center">
            Career Path Assessment
          </CardTitle>
          <CardDescription className="text-center">
            Answer a few questions to find the perfect IT career for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step !== 'start' &&
            step !== 'submitting' &&
            step !== 'results' &&
            step !== 'error' && (
              <Progress value={progressValue} className="mb-8" />
            )}

          {step === 'start' && (
            <div className="text-center">
              <p className="mb-6 text-muted-foreground">
                This assessment consists of several sections: a personality
                quiz, work style preferences, and a quick skill check. Please
                answer honestly to get the most accurate results.
              </p>
              <Button onClick={handleNextStep} size="lg">
                Start Assessment
              </Button>
            </div>
          )}

          {step === 'personality' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center">Personality Quiz</h3>
              {personalityQuestions.map((q, index) => (
                <div key={index}>
                  <p className="font-medium mb-3">{q.question}</p>
                  <RadioGroup
                    onValueChange={(value) =>
                      setPersonalityAnswers((prev) => ({
                        ...prev,
                        [index]: parseInt(value),
                      }))
                    }
                    className="flex justify-between"
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <div className="flex flex-col items-center space-y-2" key={value}>
                        <RadioGroupItem value={String(value)} id={`q${index}-v${value}`} />
                        <Label htmlFor={`q${index}-v${value}`} className="text-xs text-muted-foreground">
                          {value === 1 && 'Strongly Disagree'}
                          {value === 2 && 'Disagree'}
                          {value === 3 && 'Neutral'}
                          {value === 4 && 'Agree'}
                          {value === 5 && 'Strongly Agree'}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              ))}
              <div className="flex justify-end">
                <Button onClick={handleNextStep}>Next</Button>
              </div>
            </div>
          )}

          {step === 'workStyle' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center">Work Style Preferences</h3>
              <p className="text-muted-foreground text-center">Select all that apply.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {workStylePreferences.map((pref) => (
                  <div className="flex items-center space-x-2" key={pref.id}>
                    <Checkbox
                      id={pref.id}
                      onCheckedChange={(checked) => {
                        setWorkStyleAnswers((prev) =>
                          checked
                            ? [...prev, pref.label]
                            : prev.filter((p) => p !== pref.label)
                        );
                      }}
                    />
                    <Label htmlFor={pref.id}>{pref.label}</Label>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <Button onClick={handleNextStep}>Next</Button>
              </div>
            </div>
          )}

          {step === 'difficulty' && (
            <div className="space-y-6 text-center">
              <h3 className="text-xl font-semibold">Select Your Skill Level</h3>
              <p className="text-muted-foreground">This helps us tailor the skill questions.</p>
              <Select onValueChange={setDifficulty} defaultValue={difficulty}>
                <SelectTrigger className="w-[180px] mx-auto">
                  <SelectValue placeholder="Select a level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex justify-end">
                <Button onClick={handleNextStep}>Next</Button>
              </div>
            </div>
          )}
          
          {step === 'interests' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center">Your Interests</h3>
              <p className="text-muted-foreground text-center">Which of these IT areas sound most interesting to you? Select all that apply.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {interestQuestions.map((interest) => (
                  <div className="flex items-center space-x-2" key={interest.id}>
                    <Checkbox
                      id={interest.id}
                      onCheckedChange={(checked) => {
                        setInterestAnswers((prev) =>
                          checked
                            ? [...prev, interest.label]
                            : prev.filter((p) => p !== interest.label)
                        );
                      }}
                    />
                    <Label htmlFor={interest.id}>{interest.label}</Label>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <Button onClick={handleNextStep}>Next</Button>
              </div>
            </div>
          )}

          {step === 'skills' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center">Skill Check</h3>
              {questionsForLevel
                .map((q, index) => (
                  <div key={index}>
                    <p className="font-medium mb-3">{q.question}</p>
                    <RadioGroup
                      onValueChange={(value) =>
                        setSkillAnswers((prev) => ({
                          ...prev,
                          [q.question]: value,
                        }))
                      }
                      className="space-y-2"
                    >
                      {q.options.map((option, i) => (
                        <div className="flex items-center space-x-2" key={i}>
                          <RadioGroupItem value={option} id={`q${index}-o${i}`} />
                          <Label htmlFor={`q${index}-o${i}`}>{option}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}
              <div className="flex justify-end">
                <Button onClick={handleSubmit}>Get My Recommendations</Button>
              </div>
            </div>
          )}

          {step === 'submitting' && (
            <div className="flex flex-col items-center justify-center gap-4 p-8">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-lg text-muted-foreground">
                Analyzing your results...
              </p>
            </div>
          )}

          {step === 'error' && (
             <CardFooter>
                 <Alert variant="destructive">
                   <AlertTitle>Error</AlertTitle>
                   <AlertDescription>{error}</AlertDescription>
                 </Alert>
             </CardFooter>
          )}

          {step === 'results' && recommendations && (
            <div>
              <h2 className="text-3xl font-bold text-center mb-6">
                Your Recommended Career Paths
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.recommendations
                  .sort((a, b) => b.matchScore - a.matchScore)
                  .map((rec) => (
                  <Card key={rec.careerName} className="flex flex-col">
                    <CardHeader>
                      <CardTitle>{rec.careerName}</CardTitle>
                      <CardDescription>Match Score: {rec.matchScore}%</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground mb-4">{rec.reasoning}</p>
                      <h4 className="font-semibold mb-2">Top Skills:</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground">
                        {rec.topSkillsNeeded.map(skill => <li key={skill}>{skill}</li>)}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button asChild className="w-full">
                        <Link href={`/careers/${rec.careerName.toLowerCase().replace(/ /g, '-')}`}>
                            View Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
