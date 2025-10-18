import DepositPage from '../DepositPage';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Router } from 'wouter';

export default function DepositPageExample() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <DepositPage />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
