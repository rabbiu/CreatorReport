import TeamPage from '../TeamPage';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Router } from 'wouter';

export default function TeamPageExample() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <TeamPage />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
