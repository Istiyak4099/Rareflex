'use server';

/**
 * @fileOverview AI-powered workflow automation suggestion flow.
 *
 * - automateWorkflowCreation - A function that suggests workflow automations based on user input.
 * - AutomateWorkflowCreationInput - The input type for the automateWorkflowCreation function.
 * - AutomateWorkflowCreationOutput - The return type for the automateWorkflowCreation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateWorkflowCreationInputSchema = z.object({
  businessScenario: z
    .string()
    .describe('A description of the business scenario for workflow automation.'),
});
export type AutomateWorkflowCreationInput = z.infer<typeof AutomateWorkflowCreationInputSchema>;

const AutomateWorkflowCreationOutputSchema = z.object({
  workflowSuggestions: z
    .string()
    .describe('Suggested workflow automations based on the business scenario.'),
});
export type AutomateWorkflowCreationOutput = z.infer<typeof AutomateWorkflowCreationOutputSchema>;

export async function automateWorkflowCreation(
  input: AutomateWorkflowCreationInput
): Promise<AutomateWorkflowCreationOutput> {
  return automateWorkflowCreationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automateWorkflowCreationPrompt',
  input: {schema: AutomateWorkflowCreationInputSchema},
  output: {schema: AutomateWorkflowCreationOutputSchema},
  prompt: `You are an AI assistant designed to suggest workflow automations for businesses.

  Based on the business scenario provided, suggest workflow automations that can help automate routine tasks.

  Business Scenario: {{{businessScenario}}}

  Workflow Automation Suggestions:`, // The string after Business Scenario was missing.
});

const automateWorkflowCreationFlow = ai.defineFlow(
  {
    name: 'automateWorkflowCreationFlow',
    inputSchema: AutomateWorkflowCreationInputSchema,
    outputSchema: AutomateWorkflowCreationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
