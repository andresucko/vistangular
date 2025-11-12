import { Injectable, signal } from '@angular/core';
import { GoogleGenAI, GenerateContentResponse, Type } from '@google/genai';
import { Recipe } from '../models/recipe.model';
import { NutritionInfo } from '../models/nutrition-info.model';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;
  recipes = signal<Recipe[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);

  constructor() {
    // The API key is injected via environment variables.
    // Ensure `process.env.API_KEY` is available in your build environment.
    if (!process.env.API_KEY) {
      console.error('Gemini API key is not configured in process.env.API_KEY');
      this.error.set('Gemini API key is not configured.');
    }
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  }

  async getNutritionInfo(itemName: string): Promise<NutritionInfo | null> {
    this.isLoading.set(true);
    this.error.set(null);

    try {
      const prompt = `Provide the nutritional information for "${itemName}". I need calories, protein, carbohydrates, fat, and serving size. Also list any common allergens and dietary considerations (e.g., gluten-free, vegan).`;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          itemName: { type: Type.STRING },
          calories: { type: Type.STRING },
          protein: { type: Type.STRING },
          carbohydrates: { type: Type.STRING },
          fat: { type: Type.STRING },
          servingSize: { type: Type.STRING },
          allergens: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'List of common allergens' },
          dietaryConsiderations: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'List of dietary considerations like vegan, gluten-free' }
        },
        required: ["itemName", "calories", "protein", "carbohydrates", "fat", "servingSize"]
      };

      const result: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema
        }
      });
      
      const jsonStr = result.text.trim();
      const nutritionInfo: NutritionInfo = JSON.parse(jsonStr);
      return nutritionInfo;
    } catch (e) {
      console.error('Error fetching nutrition info:', e);
      this.error.set('Failed to fetch nutritional information. Please try again.');
      return null;
    } finally {
      this.isLoading.set(false);
    }
  }

  async generateRecipes(items: string[]): Promise<void> {
    this.isLoading.set(true);
    this.error.set(null);
    this.recipes.set([]);

    try {
      const ownedItems = items.join(', ');
      const prompt = `
        I have the following ingredients: ${ownedItems}. 
        Generate 3 diverse recipes I can make. 
        For each recipe, provide a name, description, prep time in minutes, cuisine type, difficulty (Easy, Medium, or Hard), 
        a list of all ingredients (marking the ones I have as "owned" and others as "missing" based on the provided list), and a list of instructions.
      `;

      const recipeSchema = {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          prep_time_minutes: { type: Type.NUMBER },
          cuisine_type: { type: Type.STRING },
          difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
          ingredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                quantity: { type: Type.STRING },
                status: { type: Type.STRING, enum: ['owned', 'missing'] },
              },
              required: ['name', 'quantity', 'status']
            }
          },
          instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ['name', 'description', 'prep_time_minutes', 'cuisine_type', 'difficulty', 'ingredients', 'instructions']
      };

      const responseSchema = {
        type: Type.ARRAY,
        items: recipeSchema
      };

      const result: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema
        }
      });

      const jsonStr = result.text.trim();
      const recipes: Recipe[] = JSON.parse(jsonStr);
      this.recipes.set(recipes);

    } catch (e) {
      console.error('Error generating recipes:', e);
      this.error.set('Failed to generate recipes. The model may be unavailable or the request timed out. Please try again later.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
