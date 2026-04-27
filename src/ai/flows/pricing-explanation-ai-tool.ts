'use server';
/**
 * @fileOverview An AI tool that explains dynamic pricing rules for a specific venue and sport in natural language.
 *
 * - explainPricing - A function that interprets pricing rules and provides clear, natural language explanations.
 * - PricingExplanationInput - The input type for the explainPricing function.
 * - PricingExplanationOutput - The return type for the explainPricing function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PricingRuleSchema = z.object({
  dayType: z.enum(['weekday', 'weekend', 'holiday']).describe('The type of day the rule applies to (weekday, weekend, or holiday).'),
  timeType: z.enum(['before6', 'after6']).describe('The time period the rule applies to (before 6 PM or after 6 PM).'),
  amount: z.number().describe('The price amount for this specific rule.'),
});

const PricingExplanationInputSchema = z.object({
  venueName: z.string().describe('The name of the venue.'),
  sportName: z.string().describe('The name of the sport.'),
  pricingRules: z.array(PricingRuleSchema).describe('An array of pricing rules for the venue and sport.'),
});
export type PricingExplanationInput = z.infer<typeof PricingExplanationInputSchema>;

const PricingExplanationOutputSchema = z.object({
  explanation: z.string().describe('A natural language explanation of the pricing rules for the given venue and sport.'),
});
export type PricingExplanationOutput = z.infer<typeof PricingExplanationOutputSchema>;

export async function explainPricing(input: PricingExplanationInput): Promise<PricingExplanationOutput> {
  return pricingExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pricingExplanationPrompt',
  input: { schema: PricingExplanationInputSchema },
  output: { schema: PricingExplanationOutputSchema },
  prompt: `You are an AI assistant specialized in explaining complex pricing rules in simple, natural language.
Your task is to provide a clear and concise explanation of the dynamic pricing for '{{{venueName}}}' for the sport of '{{{sportName}}}'.

Here are the pricing rules, each defined by a day type, time type, and amount:
{{#each pricingRules}}
- On {{this.dayType}}s, {{#if (eq this.timeType "before6")}}before 6 PM{{else}}after 6 PM{{/if}}, the price is {{this.amount}}.
{{/each}}

Based on these rules, please explain how the slot costs are determined. Highlight any differences between weekdays, weekends, holidays, and times (before/after 6 PM) in your explanation.`,
});

const pricingExplanationFlow = ai.defineFlow(
  {
    name: 'pricingExplanationFlow',
    inputSchema: PricingExplanationInputSchema,
    outputSchema: PricingExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate pricing explanation.');
    }
    return output;
  }
);
