'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized IT career recommendations.
 *
 * - recommendITCareers - A function that analyzes user assessment results and provides career suggestions.
 * - AICareerRecommendationInput - The input type for the recommendITCareers function.
 * - AICareerRecommendationOutput - The return type for the recommendITCareers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { careerData } from '@/lib/data';

const AICareerRecommendationInputSchema = z.object({
  programmingLogicScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Score for programming logic skills (0-100).'),
  problemSolvingScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Score for problem-solving skills (0-100).'),
  mathScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Score for mathematical aptitude (0-100).'),
  analyticalThinkingScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Score for analytical thinking skills (0-100).'),
  difficultyLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('Overall difficulty level preferred or assessed.'),
  opennessScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Big Five personality trait: Openness (0-100).'),
  conscientiousnessScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Big Five personality trait: Conscientiousness (0-100).'),
  extraversionScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Big Five personality trait: Extraversion (0-100).'),
  agreeablenessScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Big Five personality trait: Agreeableness (0-100).'),
  neuroticismScore: z
    .number()
    .min(0)
    .max(100)
    .describe('Big Five personality trait: Neuroticism (0-100).'),
  workStylePreferences: z
    .array(z.string())
    .describe(
      'An array of strings describing preferred work styles (e.g., collaborative, independent, structured, flexible).'
    ),
  itInterests: z
    .array(z.string())
    .describe(
      "An array of strings describing the user's interests in IT fields (e.g., development, data, security)."
    ),
});
export type AICareerRecommendationInput = z.infer<
  typeof AICareerRecommendationInputSchema
>;

const AICareerRecommendationOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        careerName: z.string().describe('The name of the recommended IT career.'),
        matchScore: z
          .number()
          .min(0)
          .max(100)
          .describe('A score indicating how well this career matches the user (0-100).'),
        reasoning: z
          .string()
          .describe(
            "A detailed explanation of why this career is a good fit based on the user's skills and personality."
          ),
        suitableForYou: z
          .boolean()
          .describe('True if this career is highly suitable, false otherwise.'),
        topSkillsNeeded: z
          .array(z.string())
          .describe('A list of top skills required for this career.'),
      })
    )
    .describe('A list of personalized IT career recommendations.'),
});
export type AICareerRecommendationOutput = z.infer<
  typeof AICareerRecommendationOutputSchema
>;

export async function recommendITCareers(
  input: AICareerRecommendationInput
): Promise<AICareerRecommendationOutput> {
  return aiCareerRecommendationFlow(input);
}

const availableCareers = Object.values(careerData).map(c => c.title).join(', ');

const aiCareerRecommendationPrompt = ai.definePrompt({
  name: 'aiCareerRecommendationPrompt',
  input: {schema: AICareerRecommendationInputSchema},
  output: {schema: AICareerRecommendationOutputSchema},
  prompt: `You are an expert IT career advisor.
Your task is to analyze a user's skill assessment results and personality quiz results to provide personalized IT career recommendations.

Here are the user's details:

Skill Assessment Results:
- Programming Logic Score: {{{programmingLogicScore}}}/100
- Problem-Solving Score: {{{problemSolvingScore}}}/100
- Math Score: {{{mathScore}}}/100
- Analytical Thinking Score: {{{analyticalThinkingScore}}}/100
- Preferred Difficulty Level: {{{difficultyLevel}}}

Personality Quiz Results (Big Five Scores):
- Openness: {{{opennessScore}}}/100
- Conscientiousness: {{{conscientiousnessScore}}}/100
- Extraversion: {{{extraversionScore}}}/100
- Agreeableness: {{{agreeablenessScore}}}/100
- Neuroticism: {{{neuroticismScore}}}/100

User Preferences:
- Work Style Preferences: {{#each workStylePreferences}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Stated IT Interests: {{#each itInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Based on these results, especially the user's stated interests, recommend a list of suitable IT careers. You MUST choose careers from the following list: ${availableCareers}.

For each recommendation, provide:
1.  The career name (e.g., 'Web Developer', 'Data Scientist'). The name MUST be an exact match from the list of available careers provided above.
2.  A match score from 0-100, indicating alignment.
3.  Detailed reasoning explaining why this career is a good fit, explicitly referencing the user's scores, preferences, and interests.
4.  A boolean flag 'suitableForYou' (true if highly suitable, false otherwise).
5.  A list of top 3-5 essential skills required for that career.

Ensure the recommendations are diverse and cover various aspects of the IT field, considering both technical aptitude and personal fit. Focus on careers relevant to the current IT job market.`,
});

const aiCareerRecommendationFlow = ai.defineFlow(
  {
    name: 'aiCareerRecommendationFlow',
    inputSchema: AICareerRecommendationInputSchema,
    outputSchema: AICareerRecommendationOutputSchema,
  },
  async input => {
    const {output} = await aiCareerRecommendationPrompt(input);
    return output!;
  }
);
