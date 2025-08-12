import { createClient } from '@supabase/supabase-js';
import { User, AssessmentResult, UserWithAssessment, AuthUser, LoginCredentials } from '../types';
// Supabase configuration
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

export class DatabaseService {
  static async getAssessmentResultsByUserId(userId: number): Promise<AssessmentResult[]> {
  try {
    const { data, error } = await supabase
      .from('assessment_results')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching assessment results by user ID:', error);
      throw error;
    }
    return data || [];
  } catch (error) {
    console.error('Assessment results by user error:', error);
    throw error;
  }
}
    /**
   * Update an existing user record
   */
  static async updateUser(user: User): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .update({
        name: user.name,
        email: user.email,
        age: user.age,
        education: user.education,
        institute: user.institute,
        notes: user.notes
      })
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('Error updating user:', error);
      throw error;
    }
    return data as User;
  }
  // Get all users from Supabase
  static async getUsers(): Promise<User[]> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching users:', error);
        throw error;
      }
      
      return data || [];
    } catch (error) {
      console.error('Database error:', error);
      throw error;
    }
  }

  // Get users with their assessment results
  static async getUsersWithAssessments(): Promise<UserWithAssessment[]> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select(`
          *,
          assessment_results (*)
        `)
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching users with assessments:', error);
        throw error;
      }
      
      return data || [];
    } catch (error) {
      console.error('Database error:', error);
      throw error;
    }
  }

  // Get all assessment results
  static async getAssessmentResults(): Promise<AssessmentResult[]> {
    try {
      const { data, error } = await supabase
        .from('assessment_results')
        .select(`
          *,
          users (name, email)
        `)
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching assessment results:', error);
        throw error;
      }
      
      return data || [];
    } catch (error) {
      console.error('Assessment results error:', error);
      throw error;
    }
  }

  // Search users across multiple fields
  static async searchUsers(query: string): Promise<User[]> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .or(`name.ilike.%${query}%,email.ilike.%${query}%,education.ilike.%${query}%`)
        .order('name', { ascending: true });
      
      if (error) {
        console.error('Error searching users:', error);
        throw error;
      }
      
      return data || [];
    } catch (error) {
      console.error('Search error:', error);
      throw error;
    }
  }

  // Filter users by education
  static async getUsersByEducation(education: string): Promise<User[]> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('education', education)
        .order('name', { ascending: true });
      
      if (error) {
        console.error('Error filtering by education:', error);
        throw error;
      }
      
      return data || [];
    } catch (error) {
      console.error('Education filter error:', error);
      throw error;
    }
  }

  // Filter users by age range
  static async getUsersByAgeRange(minAge: number, maxAge: number): Promise<User[]> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .gte('age', minAge)
        .lte('age', maxAge)
        .order('age', { ascending: true });
      
      if (error) {
        console.error('Error filtering by age range:', error);
        throw error;
      }
      
      return data || [];
    } catch (error) {
      console.error('Age range filter error:', error);
      throw error;
    }
  }

  // Get assessment results by Holland code
  static async getAssessmentsByHollandCode(hollandCode: string): Promise<AssessmentResult[]> {
    try {
      const { data, error } = await supabase
        .from('assessment_results')
        .select(`
          *,
          users (name, email)
        `)
        .eq('holland_code', hollandCode)
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error filtering by Holland code:', error);
        throw error;
      }
      
      return data || [];
    } catch (error) {
      console.error('Holland code filter error:', error);
      throw error;
    }
  }

  // Get unique education levels for filtering
  static async getEducationLevels(): Promise<string[]> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('education')
        .not('education', 'is', null)
        .order('education', { ascending: true });
      
      if (error) {
        console.error('Error fetching education levels:', error);
        throw error;
      }
      
      const educationLevels = Array.from(new Set(data?.map(user => user.education) || []));
      return educationLevels;
    } catch (error) {
      console.error('Education levels error:', error);
      throw error;
    }
  }

  // Get unique Holland codes for filtering
  static async getHollandCodes(): Promise<string[]> {
    try {
      const { data, error } = await supabase
        .from('assessment_results')
        .select('holland_code')
        .order('holland_code', { ascending: true });
      
      if (error) {
        console.error('Error fetching Holland codes:', error);
        throw error;
      }
      
      const hollandCodes = Array.from(new Set(data?.map(result => result.holland_code) || []));
      return hollandCodes;
    } catch (error) {
      console.error('Holland codes error:', error);
      throw error;
    }
  }

  // Get user statistics
  static async getUserStats(): Promise<{
    totalUsers: number;
    usersWithAssessments: number;
    averageAge: number;
    topEducation: string | null;
  }> {
    try {
      // Get total users
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('id, age, education');
      
      // Get users with assessments
      const { data: assessments, error: assessmentsError } = await supabase
        .from('assessment_results')
        .select('user_id');
      
      if (usersError || assessmentsError) {
        console.error('Error getting user stats:', { usersError, assessmentsError });
        throw usersError || assessmentsError;
      }
      
      const totalUsers = users?.length || 0;
      const uniqueUsersWithAssessments = new Set(assessments?.map(a => a.user_id)).size;
      
      // Calculate average age
      const usersWithAge = users?.filter(u => u.age !== null) || [];
      const averageAge = usersWithAge.length > 0 
        ? usersWithAge.reduce((sum, user) => sum + (user.age || 0), 0) / usersWithAge.length
        : 0;
      
      // Get top education level
      const educationCounts = users?.reduce((acc, user) => {
        if (user.education) {
          acc[user.education] = (acc[user.education] || 0) + 1;
        }
        return acc;
      }, {} as Record<string, number>) || {};
      
      const topEducation = Object.entries(educationCounts)
        .sort(([,a], [,b]) => b - a)[0]?.[0] || null;
      
      return {
        totalUsers,
        usersWithAssessments: uniqueUsersWithAssessments,
        averageAge: Math.round(averageAge),
        topEducation
      };
    } catch (error) {
      console.error('User stats error:', error);
      throw error;
    }
  }

  // Authentication methods for custom credentials table
  static async authenticateUser(credentials: LoginCredentials): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      console.log('Attempting authentication for:', credentials.email);
      
      const { data, error } = await supabase
        .from('user_credentials')
        .select('*')
        .eq('email', credentials.email)
        .eq('password', credentials.password) // In production, use hashed passwords
        .single();
      
      console.log('Database response:', { data, error });
      
      if (error) {
        console.error('Authentication error:', error);
        return { user: null, error: 'Invalid credentials' };
      }
      
      if (!data) {
        console.log('No user found with these credentials');
        return { user: null, error: 'Invalid credentials' };
      }
      
      console.log('User authenticated successfully:', data);
      
      const user: AuthUser = {
        id: data.id.toString(),
        email: data.email,
        role: data.role
      };
      
      return { user, error: null };
    } catch (error) {
      console.error('Authentication error:', error);
      return { user: null, error: 'Authentication failed' };
    }
  }

  // Create new user credentials
  static async createUserCredentials(credentials: LoginCredentials): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      // Check if user already exists
      const { data: existingUser, error: checkError } = await supabase
        .from('user_credentials')
        .select('id')
        .eq('email', credentials.email)
        .single();
      
      if (existingUser) {
        return { user: null, error: 'User already exists' };
      }
      
      // Create new user
      const { data, error } = await supabase
        .from('user_credentials')
        .insert({
          email: credentials.email,
          password: credentials.password, // In production, hash the password
          role: 'user',
          created_at: new Date().toISOString()
        })
        .select()
        .single();
      
      if (error) {
        console.error('User creation error:', error);
        return { user: null, error: 'Failed to create user' };
      }
      
      const user: AuthUser = {
        id: data.id.toString(),
        email: data.email,
        role: data.role
      };
      
      return { user, error: null };
    } catch (error) {
      console.error('User creation error:', error);
      return { user: null, error: 'Failed to create user' };
    }
  }

  // Get user by ID
  static async getUserById(id: string): Promise<AuthUser | null> {
    try {
      const { data, error } = await supabase
        .from('user_credentials')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error || !data) {
        return null;
      }
      
      return {
        id: data.id.toString(),
        email: data.email,
        role: data.role
      };
    } catch (error) {
      console.error('Get user error:', error);
      return null;
    }
  }
} 