'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing customer interactions to identify key trends and insights.
 *
 * - analyzeCustomerInteractions - A function that handles the analysis of customer interactions.
 * - AnalyzeCustomerInteractionsInput - The input type for the analyzeCustomerInteractions function.
 * - AnalyzeCustomerInteractionsOutput - The return type for the analyzeCustomerInteractions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCustomerInteractionsInputSchema = z.object({
  customerInteractionsData: z
    .string()
    .describe(
      'A string containing customer interaction data, such as chat logs, survey responses, or email conversations.'
    ),
});
export type AnalyzeCustomerInteractionsInput = z.infer<
  typeof AnalyzeCustomerInteractionsInputSchema
>;

const AnalyzeCustomerInteractionsOutputSchema = z.object({
  keyTrends: z
    .string()
    .describe('A summary of the key trends and insights identified in the customer interaction data.'),
  customerNeeds:
    z.string().describe('A description of the primary customer needs and pain points.'),
  recommendations:
    z.string().describe('Recommendations for how to improve services based on the analysis.'),
});
export type AnalyzeCustomerInteractionsOutput = z.infer<
  typeof AnalyzeCustomerInteractionsOutputSchema
>;

export async function analyzeCustomerInteractions(
  input: AnalyzeCustomerInteractionsInput
): Promise<AnalyzeCustomerInteractionsOutput> {
  return analyzeCustomerInteractionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCustomerInteractionsPrompt',
  input: {schema: AnalyzeCustomerInteractionsInputSchema},
  output: {schema: AnalyzeCustomerInteractionsOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing customer interaction data to identify trends and provide actionable insights.

  Analyze the provided customer interaction data and identify key trends, customer needs, and recommendations for service improvements.

  Customer Interaction Data: {{{customerInteractionsData}}}

  Respond with a summary of the key trends, a description of customer needs, and specific recommendations.

  Ensure the output is well-structured and easy to understand.
  Trends:
  CustomerNeeds:
  Recommendations:`,
});

const analyzeCustomerInteractionsFlow = ai.defineFlow(
  {
    name: 'analyzeCustomerInteractionsFlow',
    inputSchema: AnalyzeCustomerInteractionsInputSchema,
    outputSchema: AnalyzeCustomerInteractionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
