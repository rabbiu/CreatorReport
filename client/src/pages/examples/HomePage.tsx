import HomePage from '../HomePage';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Router } from 'wouter';

export default function HomePageExample() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <HomePage />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
