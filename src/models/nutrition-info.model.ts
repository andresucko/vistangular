export interface NutritionInfo {
  itemName: string;
  calories: string;
  protein: string;
  carbohydrates: string;
  fat: string;
  servingSize: string;
  allergens?: string[];
  dietaryConsiderations?: string[];
}
