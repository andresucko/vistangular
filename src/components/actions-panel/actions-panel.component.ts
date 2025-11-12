import { Component, ChangeDetectionStrategy, output, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-actions-panel',
  template: `
    <div class="bg-white rounded-xl shadow-lg p-4 mt-6">
      <h3 class="text-lg font-bold text-gray-800 mb-4">List Actions</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button 
          (click)="findRecipes.emit()"
          [disabled]="itemCount() === 0"
          class="flex flex-col items-center justify-center gap-2 p-3 bg-fuchsia-100 text-fuchsia-800 font-semibold rounded-lg hover:bg-fuchsia-200 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed transition-all">
          <i class="fa-solid fa-utensils text-2xl"></i>
          <span>Find Recipes</span>
        </button>
        <button 
          (click)="share.emit()"
          [disabled]="itemCount() === 0"
          class="flex flex-col items-center justify-center gap-2 p-3 bg-sky-100 text-sky-800 font-semibold rounded-lg hover:bg-sky-200 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed transition-all">
          <i class="fa-solid fa-share-nodes text-2xl"></i>
          <span>Share List</span>
        </button>
        <button 
          (click)="clearCompleted.emit()"
          [disabled]="completedCount() === 0"
          class="flex flex-col items-center justify-center gap-2 p-3 bg-emerald-100 text-emerald-800 font-semibold rounded-lg hover:bg-emerald-200 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed transition-all">
          <i class="fa-solid fa-check-double text-2xl"></i>
          <span>Clear Done</span>
        </button>
        <button
          (click)="clearAll.emit()"
          [disabled]="itemCount() === 0"
          class="flex flex-col items-center justify-center gap-2 p-3 bg-red-100 text-red-800 font-semibold rounded-lg hover:bg-red-200 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed transition-all">
          <i class="fa-solid fa-trash-can-arrow-up text-2xl"></i>
          <span>Clear All</span>
        </button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ActionsPanelComponent {
  itemCount = input.required<number>();
  completedCount = input.required<number>();
  findRecipes = output<void>();
  share = output<void>();
  clearCompleted = output<void>();
  clearAll = output<void>();
}
