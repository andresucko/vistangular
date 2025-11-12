import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShoppingItem } from '../../models/shopping-item.model';
import { ItemCardComponent } from '../item-card/item-card.component';

@Component({
  selector: 'app-item-list',
  template: `
    <div class="mt-6">
      @if (items().length > 0) {
        <ul class="space-y-3">
          @for (item of items(); track item.id) {
            <li>
              <app-item-card 
                [item]="item"
                (toggle)="toggleItem.emit($event)"
                (remove)="removeItem.emit($event)"
                (update)="updateItem.emit($event)"
                (getNutrition)="getNutrition.emit($event)"
              />
            </li>
          }
        </ul>
      } @else {
        <div class="text-center py-10 px-6 bg-gray-50 rounded-lg">
          <i class="fa-solid fa-cart-plus text-5xl text-gray-300"></i>
          <p class="mt-4 text-lg font-semibold text-gray-600">Your list is empty!</p>
          <p class="text-gray-500">Add items using the form above to get started.</p>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ItemCardComponent]
})
export class ItemListComponent {
  items = input.required<ShoppingItem[]>();
  toggleItem = output<number>();
  removeItem = output<number>();
  updateItem = output<{ id: number; text: string }>();
  getNutrition = output<ShoppingItem>();
}
