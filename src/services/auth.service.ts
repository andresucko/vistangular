import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private premiumUser: User = {
    id: 1,
    email: 'premium.user@vistalist.com',
    first_name: 'Alex',
    last_name: 'Smith',
    is_premium: true,
    language_preference: 'en',
    is_active: true,
    avatar_url: 'https://i.pravatar.cc/150?u=premium'
  };

  private normalUser: User = {
    id: 2,
    email: 'normal.user@vistalist.com',
    first_name: 'Casey',
    last_name: 'Jones',
    is_premium: false,
    language_preference: 'es',
    is_active: true,
    avatar_url: 'https://i.pravatar.cc/150?u=normal'
  };
  
  // Private signal to hold the current user state
  currentUser = signal<User | null>(null);
  
  // Public computed signal to derive authentication status
  isAuthenticated = computed(() => !!this.currentUser());

  constructor() {
    // For demo purposes, automatically log in the premium user on startup.
    // In a real app, you would check for a token in localStorage.
    this.currentUser.set(this.premiumUser);
  }

  // Mock login function
  login(email: string, password: string):boolean {
    if (email.startsWith('premium')) {
      this.currentUser.set(this.premiumUser);
      return true;
    } else if (email.startsWith('normal')) {
      this.currentUser.set(this.normalUser);
      return true;
    }
    return false;
  }

  // Mock register function
  register(userData: any) {
    // In a real app, this would make an API call.
    // Here, we'll just log the user in as a new "normal" user.
    console.log('Registering user:', userData);
    this.currentUser.set(this.normalUser);
  }

  logout() {
    this.currentUser.set(null);
  }
}
