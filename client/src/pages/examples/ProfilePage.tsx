import ProfilePage from '../ProfilePage';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Router } from 'wouter';

export default function ProfilePageExample() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <ProfilePage />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
