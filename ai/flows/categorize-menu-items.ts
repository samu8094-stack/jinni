// categorize-menu-items.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for categorizing menu items.
 *
 * The flow takes a list of menu items and categorizes them based on their descriptions.
 * This allows customers to easily find menu items that match their preferences.
 *
 * @exports categorizeMenuItems - An async function that takes a list of menu items and returns a categorized list.
 * @exports CategorizeMenuItemsInput - The input type for the categorizeMenuItems function.
 * @exports CategorizeMenuItemsOutput - The output type for the categorizeMenuItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MenuItemSchema = z.object({
  name: z.string().describe('The name of the menu item.'),
  description: z.string().describe('A description of the menu item.'),
});

const CategorizeMenuItemsInputSchema = z.array(MenuItemSchema).describe('A list of menu items to categorize.');
export type CategorizeMenuItemsInput = z.infer<typeof CategorizeMenuItemsInputSchema>;

const CategorizeMenuItemsOutputSchema = z.record(z.string(), z.array(MenuItemSchema)).describe('A record of categories and their associated menu items.');
export type CategorizeMenuItemsOutput = z.infer<typeof CategorizeMenuItemsOutputSchema>;


export async function categorizeMenuItems(menuItems: CategorizeMenuItemsInput): Promise<CategorizeMenuItemsOutput> {
  return categorizeMenuItemsFlow(menuItems);
}

const categorizeMenuItemsPrompt = ai.definePrompt({
  name: 'categorizeMenuItemsPrompt',
  input: {schema: CategorizeMenuItemsInputSchema},
  output: {schema: CategorizeMenuItemsOutputSchema},
  prompt: `You are an expert menu item categorizer for Jinni's Coffee. Given the following list of menu items, categorize each item into one or more of the following categories: "Café de especialidad", "Bebidas frías", "Pastelería", "Ediciones limitadas".

Menu Items:
{{#each this}}
- Name: {{name}}, Description: {{description}}
{{/each}}

Return a JSON object where the keys are the categories and the values are arrays of menu items belonging to that category.  Each menu item in the array should have the name and description.
`,
});

const categorizeMenuItemsFlow = ai.defineFlow(
  {
    name: 'categorizeMenuItemsFlow',
    inputSchema: CategorizeMenuItemsInputSchema,
    outputSchema: CategorizeMenuItemsOutputSchema,
  },
  async menuItems => {
    const {output} = await categorizeMenuItemsPrompt(menuItems);
    return output!;
  }
);
