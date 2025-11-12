import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  template: `
    <div class="bg-white rounded-xl shadow-lg p-6 md:p-8 max-w-md mx-auto">
      <div class="text-center mb-6">
        <h2 class="text-3xl font-bold text-gray-800">{{ isLoginView() ? 'Welcome Back!' : 'Create Account' }}</h2>
        <p class="text-gray-500">{{ isLoginView() ? 'Sign in to access your lists' : 'Get started with VistaList' }}</p>
      </div>

      <!-- FIX: Pass event to handleSubmit to access form data. -->
      <form (ngSubmit)="handleSubmit($event)" class="space-y-4">
        @if (!isLoginView()) {
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label for="firstName" class="block text-sm font-medium text-gray-700">First Name</label>
              <input id="firstName" name="firstName" type="text" required class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500">
            </div>
            <div>
              <label for="lastName" class="block text-sm font-medium text-gray-700">Last Name</label>
              <input id="lastName" name="lastName" type="text" required class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500">
            </div>
          </div>
        }
        
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">Email Address</label>
          <input #emailInput id="email" name="email" type="email" autocomplete="email" required class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500">
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
          <input #passwordInput id="password" name="password" type="password" autocomplete="current-password" required class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500">
        </div>
        
        @if (authError()) {
          <div class="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded-md">
            <p>{{ authError() }}</p>
          </div>
        }

        <div>
          <button type="submit" class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
            {{ isLoginView() ? 'Sign In' : 'Register' }}
          </button>
        </div>
      </form>

      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          <!-- FIX: Use double quotes to avoid escaping single quote. -->
          {{ isLoginView() ? "Don't have an account?" : 'Already have an account?' }}
          <button (click)="toggleView()" class="font-medium text-green-600 hover:text-green-500">
            {{ isLoginView() ? 'Sign Up' : 'Sign In' }}
          </button>
        </p>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class AuthComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoginView = signal(true);
  authError = signal<string | null>(null);

  toggleView() {
    this.isLoginView.update(value => !value);
    this.authError.set(null);
  }

  // FIX: Accept event argument to handle form submission and prevent use of deprecated global 'event'.
  handleSubmit(event: Event) {
    this.authError.set(null);
    const form = event.target as HTMLFormElement;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;

    if (this.isLoginView()) {
      const success = this.authService.login(email, password);
      if (success) {
        this.router.navigate(['/list']);
      } else {
        this.authError.set('Invalid credentials. Try "premium@test.com" or "normal@test.com".');
      }
    } else {
      // Mock registration
      const firstName = (form.elements.namedItem('firstName') as HTMLInputElement).value;
      const lastName = (form.elements.namedItem('lastName') as HTMLInputElement).value;
      this.authService.register({ email, password, firstName, lastName });
      this.router.navigate(['/list']);
    }
  }
}
