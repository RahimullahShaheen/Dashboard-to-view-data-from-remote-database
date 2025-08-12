export interface User {
  id: number;
  name: string;
  email: string;
  age: number | null;
  education: string | null;
  institute: string | null;
  created_at: string;
  notes?: string;
}

export interface AssessmentResult {
  id: number;
  user_id: number;
  holland_code: string;
  riasec_scores: {
    R?: number;
    I?: number;
    A?: number;
    S?: number;
    E?: number;
    C?: number;
  };
  created_at: string;
}

export interface UserWithAssessment extends User {
  assessment_results?: AssessmentResult[];
}

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface TableColumn {
  key: keyof User | keyof AssessmentResult;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
}

export interface SortConfig {
  key: keyof User | keyof AssessmentResult | null;
  direction: 'asc' | 'desc';
}

export interface FilterConfig {
  key: keyof User | keyof AssessmentResult;
  value: string;
} 