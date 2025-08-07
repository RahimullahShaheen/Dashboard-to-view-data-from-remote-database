import { DatabaseService } from './database';
import { AuthUser, LoginCredentials } from '../types';

export class AuthService {
  private static currentUser: AuthUser | null = null;

  // Get current user session
  static async getCurrentUser(): Promise<AuthUser | null> {
    // Check localStorage for stored user session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        // Verify user still exists in database
        const verifiedUser = await DatabaseService.getUserById(user.id);
        if (verifiedUser) {
          this.currentUser = verifiedUser;
          return verifiedUser;
        } else {
          // User no longer exists, clear session
          this.clearSession();
          return null;
        }
      } catch (error) {
        this.clearSession();
        return null;
      }
    }
    return null;
  }

  // Sign in with email and password
  static async signIn(credentials: LoginCredentials): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      const result = await DatabaseService.authenticateUser(credentials);
      
      if (result.user) {
        this.currentUser = result.user;
        this.setSession(result.user);
      }
      
      return result;
    } catch (error) {
      console.error('Sign in error:', error);
      return { user: null, error: 'An unexpected error occurred' };
    }
  }

  // Sign out
  static async signOut(): Promise<{ error: string | null }> {
    try {
      this.clearSession();
      this.currentUser = null;
      return { error: null };
    } catch (error) {
      console.error('Sign out error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }

  // Sign up with email and password
  static async signUp(credentials: LoginCredentials): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      const result = await DatabaseService.createUserCredentials(credentials);
      
      if (result.user) {
        this.currentUser = result.user;
        this.setSession(result.user);
      }
      
      return result;
    } catch (error) {
      console.error('Sign up error:', error);
      return { user: null, error: 'An unexpected error occurred' };
    }
  }

  // Set user session in localStorage
  private static setSession(user: AuthUser): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  // Clear user session
  private static clearSession(): void {
    localStorage.removeItem('currentUser');
  }

  // Simple method to check current user (for compatibility)
  static onAuthStateChange(callback: (user: AuthUser | null) => void) {
    // Just call the callback once with current user
    this.getCurrentUser().then(callback);
    
    // Return a mock subscription object for compatibility
    return {
      data: {
        subscription: {
          unsubscribe: () => {
            // No cleanup needed
          }
        }
      }
    };
  }
} 