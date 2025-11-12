import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShoppingItem } from '../../models/shopping-item.model';
import { NutritionInfo } from '../../models/nutrition-info.model';

@Component({
  selector: 'app-nutrition-modal',
  template: `
    <div class="fixed inset-0 bg-black bg-opacity-60 z-40 flex items-center justify-center p-4" (click)="closeModal.emit()">
      <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full" (click)="$event.stopPropagation()">
        <div class="border-b border-gray-200 p-5 flex justify-between items-center">
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-circle-info text-2xl text-blue-500"></i>
            <h2 class="text-2xl font-bold text-gray-800">Nutrition Info</h2>
          </div>
          <button (click)="closeModal.emit()" class="text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
            <i class="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div class="p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">{{ item().text }}</h3>

          @if (isLoading()) {
            <div class="flex flex-col items-center justify-center h-48">
              <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              <p class="mt-4 text-gray-600">Fetching nutrition data...</p>
            </div>
          } @else if (error()) {
            <div class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md">
              <p class="font-bold">Error</p>
              <p>{{ error() }}</p>
            </div>
          } @else if (nutritionInfo(); as info) {
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4 text-gray-700">
                <div class="bg-gray-100 p-3 rounded-lg"><strong>Serving Size:</strong> {{ info.servingSize }}</div>
                <div class="bg-gray-100 p-3 rounded-lg"><strong>Calories:</strong> {{ info.calories }}</div>
                <div class="bg-gray-100 p-3 rounded-lg"><strong>Protein:</strong> {{ info.protein }}</div>
                <div class="bg-gray-100 p-3 rounded-lg"><strong>Carbs:</strong> {{ info.carbohydrates }}</div>
                <div class="bg-gray-100 p-3 rounded-lg col-span-2"><strong>Fat:</strong> {{ info.fat }}</div>
              </div>

              @if (info.allergens && info.allergens.length > 0) {
                <div>
                  <h4 class="font-semibold text-gray-800">Common Allergens</h4>
                  <div class="flex flex-wrap gap-2 mt-2">
                    @for (allergen of info.allergens; track allergen) {
                      <span class="px-3 py-1 bg-yellow-200 text-yellow-800 text-sm font-medium rounded-full">{{ allergen }}</span>
                    }
                  </div>
                </div>
              }

              @if (info.dietaryConsiderations && info.dietaryConsiderations.length > 0) {
                <div>
                  <h4 class="font-semibold text-gray-800">Dietary Considerations</h4>
                  <div class="flex flex-wrap gap-2 mt-2">
                    @for (diet of info.dietaryConsiderations; track diet) {
                      <span class="px-3 py-1 bg-green-200 text-green-800 text-sm font-medium rounded-full">{{ diet }}</span>
                    }
                  </div>
                </div>
              }
            </div>
          } @else {
             <div class="flex flex-col items-center justify-center h-48">
              <i class="fa-solid fa-question-circle text-5xl text-gray-300 mb-4"></i>
              <p class="text-gray-600">No nutrition information available.</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class NutritionModalComponent {
  item = input.required<ShoppingItem>();
  nutritionInfo = input<NutritionInfo | null>();
  isLoading = input.required<boolean>();
  error = input.required<string | null>();
  closeModal = output<void>();
}
