import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-header',
  template: `
    <header class="bg-white shadow-md">
      <nav class="container mx-auto px-6 py-3 flex justify-between items-center">
        <a routerLink="/" class="flex items-center gap-2">
          <!-- NOTE: Assuming logo is in assets folder -->
          <img src="https://storage.googleapis.com/app-host-statics/vistalist/assets/logo.svg" alt="VistaList Logo" class="h-8 w-auto">
          <span class="text-2xl font-bold text-gray-800">VistaList</span>
        </a>
        
        <div class="flex items-center gap-4">
          @if (isAuthenticated()) {
            @if (currentUser(); as user) {
              <div class="flex items-center gap-3">
                @if (user.avatar_url) {
                  <img [src]="user.avatar_url" alt="User Avatar" class="h-10 w-10 rounded-full object-cover">
                }
                <div>
                  <p class="font-semibold text-gray-700">{{ user.first_name }} {{ user.last_name }}</p>
                  <p class="text-sm text-gray-500">{{ user.email }}</p>
                </div>
              </div>
            }
            <button (click)="logout.emit()" class="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors">
              Logout
            </button>
          } @else {
            <a routerLink="/auth" class="px-4 py-2 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
              Sign In
            </a>
          }
        </div>
      </nav>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule]
})
export class HeaderComponent {
  currentUser = input<User | null>();
  isAuthenticated = input.required<boolean>();
  logout = output<void>();
}
