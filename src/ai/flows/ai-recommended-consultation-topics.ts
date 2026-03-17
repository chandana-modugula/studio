'use server';
/**
 * @fileOverview An AI agent that suggests consultation topics or cloud solutions based on customer input.
 *
 * - suggestConsultationTopics - A function that handles the generation of suggested consultation topics.
 * - AIRecommendedConsultationTopicsInput - The input type for the suggestConsultationTopics function.
 * - AIRecommendedConsultationTopicsOutput - The return type for the suggestConsultationTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIRecommendedConsultationTopicsInputSchema = z.object({
  companyName: z
    .string()
    .optional()
    .describe('The name of the company requesting consultation.'),
  industry: z
    .string()
    .optional()
    .describe('The industry the company operates in.'),
  currentCloudUsage: z
    .string()
    .optional()
    .describe('Brief description of current cloud infrastructure or services used.'),
  needsAndChallenges: z
    .string()
    .describe('A detailed description of the company\'s specific needs, pain points, or challenges related to cloud services.'),
});
export type AIRecommendedConsultationTopicsInput = z.infer<
  typeof AIRecommendedConsultationTopicsInputSchema
>;

const AIRecommendedConsultationTopicsOutputSchema = z.object({
  suggestedTopics: z
    .array(z.string())
    .describe(
      'An array of specific cloud solutions or discussion topics relevant to the company\'s needs and challenges.'
    ),
});
export type AIRecommendedConsultationTopicsOutput = z.infer<
  typeof AIRecommendedConsultationTopicsOutputSchema
>;

export async function suggestConsultationTopics(
  input: AIRecommendedConsultationTopicsInput
): Promise<AIRecommendedConsultationTopicsOutput> {
  return aiRecommendedConsultationTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiRecommendedConsultationTopicsPrompt',
  input: {schema: AIRecommendedConsultationTopicsInputSchema},
  output: {schema: AIRecommendedConsultationTopicsOutputSchema},
  prompt: `You are an expert cloud solutions architect, skilled in identifying core business needs and recommending appropriate cloud services.

Analyze the provided company information and their stated needs and challenges. Based on this, suggest specific cloud solutions, services, or discussion topics that would be highly relevant for a consultation.

Focus on precision and actionable suggestions. Provide at least 3 distinct suggestions.

Company Name: {{{companyName}}}
Industry: {{{industry}}}
Current Cloud Usage: {{{currentCloudUsage}}}
Needs and Challenges: {{{needsAndChallenges}}}`,
});

const aiRecommendedConsultationTopicsFlow = ai.defineFlow(
  {
    name: 'aiRecommendedConsultationTopicsFlow',
    inputSchema: AIRecommendedConsultationTopicsInputSchema,
    outputSchema: AIRecommendedConsultationTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
