
export interface RecipeIngredient {
  name: string;
  quantity: string;
  status: 'owned' | 'missing';
}

export interface Recipe {
  name: string;
  description: string;
  prep_time_minutes: number;
  cuisine_type: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: RecipeIngredient[];
  instructions: string[];
}
