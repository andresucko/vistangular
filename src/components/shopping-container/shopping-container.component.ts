import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { GeminiService } from '../../services/gemini.service';
import { AuthService } from '../../services/auth.service';

import { ShoppingItem } from '../../models/shopping-item.model';
import { NutritionInfo } from '../../models/nutrition-info.model';

import { ItemFormComponent } from '../item-form/item-form.component';
import { ItemListComponent } from '../item-list/item-list.component';
import { ActionsPanelComponent } from '../actions-panel/actions-panel.component';
import { RecipeModalComponent } from '../recipe-modal/recipe-modal.component';
import { ShareModalComponent } from '../share-modal/share-modal.component';
import { NutritionModalComponent } from '../nutrition-modal/nutrition-modal.component';

@Component({
  selector: 'app-shopping-container',
  template: `
    <div class="max-w-3xl mx-auto mt-8 p-4 md:p-0">
      <div class="bg-white rounded-xl shadow-lg p-6">
        <h2 class="text-3xl font-bold text-gray-800 mb-4">My Shopping List</h2>
        <app-item-form (itemAdded)="dataService.addItem($event)"></app-item-form>
      </div>

      <app-item-list 
        class="block mt-6"
        [items]="items()"
        (toggleItem)="dataService.toggleItem($event)"
        (removeItem)="dataService.removeItem($event)"
        (updateItem)="dataService.updateItemText($event.id, $event.text)"
        (getNutrition)="handleGetNutrition($event)">
      </app-item-list>

      <app-actions-panel 
        [itemCount]="items().length"
        [completedCount]="completedCount()"
        (findRecipes)="handleFindRecipes()"
        (share)="showShareModal.set(true)"
        (clearCompleted)="dataService.clearCompleted()"
        (clearAll)="dataService.clearAll()">
      </app-actions-panel>
    </div>

    @if (showRecipeModal()) {
      <app-recipe-modal 
        [recipes]="geminiService.recipes()"
        [isLoading]="geminiService.isLoading()"
        [error]="geminiService.error()"
        (closeModal)="showRecipeModal.set(false)">
      </app-recipe-modal>
    }

    @if (showShareModal()) {
      <app-share-modal 
        [isPremium]="isPremiumUser()"
        (closeModal)="showShareModal.set(false)">
      </app-share-modal>
    }

    @if (selectedItemForNutrition()) {
      <app-nutrition-modal 
        [item]="selectedItemForNutrition()!"
        [nutritionInfo]="currentNutritionInfo()"
        [isLoading]="geminiService.isLoading()"
        [error]="geminiService.error()"
        (closeModal)="selectedItemForNutrition.set(null); currentNutritionInfo.set(null);">
      </app-nutrition-modal>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ItemFormComponent,
    ItemListComponent,
    ActionsPanelComponent,
    RecipeModalComponent,
    ShareModalComponent,
    NutritionModalComponent
  ]
})
export class ShoppingContainerComponent {
  dataService = inject(DataService);
  geminiService = inject(GeminiService);
  authService = inject(AuthService);

  items = this.dataService.items;
  completedCount = this.dataService.completedCount;
  isPremiumUser = computed(() => this.authService.currentUser()?.is_premium ?? false);

  showRecipeModal = signal(false);
  showShareModal = signal(false);
  selectedItemForNutrition = signal<ShoppingItem | null>(null);
  currentNutritionInfo = signal<NutritionInfo | null>(null);

  handleFindRecipes() {
    const itemNames = this.items()
      .filter(item => !item.completed)
      .map(item => item.text);
    
    if (itemNames.length > 0) {
      this.showRecipeModal.set(true);
      this.geminiService.generateRecipes(itemNames);
    } else {
      alert("Add some items to your list first or uncheck completed items you want to use!");
    }
  }

  async handleGetNutrition(item: ShoppingItem) {
    this.selectedItemForNutrition.set(item);
    this.currentNutritionInfo.set(null); // Reset previous info
    const info = await this.geminiService.getNutritionInfo(item.text);
    // Only update if the modal for this item is still open
    if (this.selectedItemForNutrition()?.id === item.id) {
        this.currentNutritionInfo.set(info);
    }
  }
}
