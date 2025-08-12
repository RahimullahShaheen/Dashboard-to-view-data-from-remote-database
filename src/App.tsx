import React, { useState, useEffect } from 'react';
import DataTable from './components/DataTable';
import Header from './components/Header';
import LoginPage from './components/LoginPage';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';
import { AuthUser } from './types';
import { AuthService } from './services/auth';

function App() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        const user = await AuthService.getCurrentUser();
        setCurrentUser(user);
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = () => {
    console.log('Login success handler called');
    // Manually check for the current user after successful login
    const checkUser = async () => {
      const user = await AuthService.getCurrentUser();
      console.log('Setting current user:', user);
      setCurrentUser(user);
    };
    checkUser();
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner message="Checking authentication..." />
      </div>
    );
  }

  if (!currentUser) {
    return (
      <ErrorBoundary>
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header currentUser={currentUser} onLogout={handleLogout} />
        <main className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <DataTable currentUser={currentUser}/>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App; 