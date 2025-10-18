import AuthPage from '../AuthPage';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Router } from 'wouter';

export default function AuthPageExample() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AuthPage />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
