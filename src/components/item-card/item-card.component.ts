import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShoppingItem } from '../../models/shopping-item.model';

@Component({
  selector: 'app-item-card',
  template: `
    <div 
      class="flex items-center justify-between p-4 bg-white rounded-xl shadow-md transition-all"
      [class.bg-gray-100]="item().completed"
      [class.opacity-60]="item().completed">
      
      <div class="flex items-center gap-4 flex-grow">
        <input 
          type="checkbox" 
          [checked]="item().completed"
          (change)="toggle.emit(item().id)"
          class="h-6 w-6 rounded-md border-gray-300 text-green-600 focus:ring-green-500 cursor-pointer"
        >
        @if (isEditing()) {
          <input 
            #editInput
            type="text"
            [value]="item().text"
            (blur)="saveEdit(editInput.value)"
            (keydown.enter)="saveEdit(editInput.value)"
            (keydown.escape)="cancelEdit()"
            class="flex-grow w-full px-2 py-1 bg-white border-2 border-green-500 rounded-md focus:outline-none"
            (focus)="$event.target.select()"
          >
        } @else {
          <span 
            class="flex-grow cursor-pointer"
            [class.line-through]="item().completed"
            (dblclick)="startEditing()">
            {{ item().text }}
          </span>
        }
      </div>

      <div class="flex items-center gap-2 ml-4">
        <button (click)="getNutrition.emit(item())" title="Get Nutrition Info" class="w-9 h-9 flex items-center justify-center text-blue-500 hover:bg-blue-100 rounded-full transition-colors">
          <i class="fa-solid fa-circle-info"></i>
        </button>
        <button (click)="remove.emit(item().id)" title="Remove Item" class="w-9 h-9 flex items-center justify-center text-red-500 hover:bg-red-100 rounded-full transition-colors">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ItemCardComponent {
  item = input.required<ShoppingItem>();
  toggle = output<number>();
  remove = output<number>();
  update = output<{ id: number; text: string }>();
  getNutrition = output<ShoppingItem>();

  isEditing = signal(false);

  startEditing() {
    this.isEditing.set(true);
  }

  saveEdit(newText: string) {
    if (this.isEditing() && newText.trim() && newText.trim() !== this.item().text) {
      this.update.emit({ id: this.item().id, text: newText.trim() });
    }
    this.isEditing.set(false);
  }

  cancelEdit() {
    this.isEditing.set(false);
  }
}
