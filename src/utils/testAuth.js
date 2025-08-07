// Test script to check user_credentials table
// Run this in browser console to debug authentication

import { supabase } from '../services/database';

export const testAuth = async () => {
  console.log('Testing authentication...');
  
  try {
    // Check if table exists and has data
    const { data: users, error: usersError } = await supabase
      .from('user_credentials')
      .select('*');
    
    console.log('All users in table:', users);
    console.log('Users error:', usersError);
    
    // Test authentication with sample user
    const testCredentials = {
      email: 'admin@example.com',
      password: 'admin123'
    };
    
    const { data: authData, error: authError } = await supabase
      .from('user_credentials')
      .select('*')
      .eq('email', testCredentials.email)
      .eq('password', testCredentials.password)
      .single();
    
    console.log('Authentication test result:', { authData, authError });
    
    return { users, authData, authError };
  } catch (error) {
    console.error('Test error:', error);
    return { error };
  }
};

// Export for use in browser console
window.testAuth = testAuth; 