import { Injectable, signal, computed } from '@angular/core';
import { ShoppingItem } from '../models/shopping-item.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private _idCounter = 4;
  
  items = signal<ShoppingItem[]>([
    { id: 1, text: '2 lbs of fresh strawberries', completed: false },
    { id: 2, text: 'Whole milk (1 gallon)', completed: true },
    { id: 3, text: 'Sourdough bread loaf', completed: false },
  ]);

  completedCount = computed(() => this.items().filter(item => item.completed).length);

  addItem(text: string) {
    if (!text.trim()) return;
    const newItem: ShoppingItem = {
      id: this._idCounter++,
      text: text,
      completed: false
    };
    this.items.update(items => [...items, newItem]);
  }

  removeItem(id: number) {
    this.items.update(items => items.filter(item => item.id !== id));
  }

  toggleItem(id: number) {
    this.items.update(items =>
      items.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  updateItemText(id: number, text: string) {
    this.items.update(items =>
      items.map(item =>
        item.id === id ? { ...item, text: text } : item
      )
    );
  }

  clearCompleted() {
    this.items.update(items => items.filter(item => !item.completed));
  }

  clearAll() {
    this.items.set([]);
  }
}
