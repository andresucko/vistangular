
import { Component, ChangeDetectionStrategy, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-form',
  template: `
    <form (ngSubmit)="addItem()" class="flex items-center gap-3">
      <input 
        #itemInput
        type="text" 
        (input)="newItemText.set(itemInput.value)"
        [value]="newItemText()"
        placeholder="e.g., 2 large avocados"
        class="flex-grow w-full px-4 py-3 bg-gray-100 border-2 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
      >
      <button 
        type="submit" 
        [disabled]="!newItemText().trim()"
        class="px-5 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all">
        <i class="fa-solid fa-plus mr-2"></i> Add
      </button>
    </form>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FIX: Make the component standalone by adding the imports array.
  imports: [CommonModule]
})
export class ItemFormComponent {
  itemAdded = output<string>();
  newItemText = signal('');

  addItem() {
    const text = this.newItemText().trim();
    if (text) {
      this.itemAdded.emit(text);
      this.newItemText.set('');
    }
  }
}
