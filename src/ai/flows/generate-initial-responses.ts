'use server';

/**
 * @fileOverview A flow for generating initial response templates tailored to a business type.
 *
 * - generateInitialResponses - A function that generates initial response templates.
 * - GenerateInitialResponsesInput - The input type for the generateInitialResponses function.
 * - GenerateInitialResponsesOutput - The return type for the generateInitialResponses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialResponsesInputSchema = z.object({
  businessType: z.string().describe('The type of business (e.g., restaurant, salon, etc.)'),
});
export type GenerateInitialResponsesInput = z.infer<typeof GenerateInitialResponsesInputSchema>;

const GenerateInitialResponsesOutputSchema = z.object({
  responses: z.array(z.string()).describe('A list of initial response templates.'),
});
export type GenerateInitialResponsesOutput = z.infer<typeof GenerateInitialResponsesOutputSchema>;

export async function generateInitialResponses(
  input: GenerateInitialResponsesInput
): Promise<GenerateInitialResponsesOutput> {
  return generateInitialResponsesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialResponsesPrompt',
  input: {schema: GenerateInitialResponsesInputSchema},
  output: {schema: GenerateInitialResponsesOutputSchema},
  prompt: `You are an AI assistant helping businesses automate their customer messaging.

  Generate a set of 5 initial response templates tailored to the following type of business: {{{businessType}}}.

  These templates should be suitable for common customer inquiries and tasks such as:
  - Answering frequently asked questions
  - Booking appointments
  - Providing basic information about the business

  Format each response as a concise and professional message.
  Return only the responses in an array of strings.
  Do not include any additional explanation or conversational text.
  `,
});

const generateInitialResponsesFlow = ai.defineFlow(
  {
    name: 'generateInitialResponsesFlow',
    inputSchema: GenerateInitialResponsesInputSchema,
    outputSchema: GenerateInitialResponsesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
